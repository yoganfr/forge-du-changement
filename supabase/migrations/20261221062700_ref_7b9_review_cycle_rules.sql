-- REF-7b.9 — Écarts base ↔ règles du cycle de revue (story révision 2, plan révision 2)
--
-- Objet :
--   * resserrer les droits de gestion des revues (gestion normale CODIR owner,
--     dépannage consultant du dossier / admin de l'espace / superadmin) ;
--   * transitions participants : reviewer = démarrer/soumettre seulement ;
--   * réaction modifiable tant que la revue est ouverte + reset du « lu » ;
--   * suppression de ses propres retours en brouillon non déjà soumis ;
--   * journal : trace de fermeture de campagne (`snapshot_review_closed`) et
--     réouverture étendue `submitted`/`closed` → `draft` ;
--   * retrait du statut `noted` et interdiction de statut d'arbitrage sur réaction ;
--   * colonnes de déduplication des notifications et `version` (verrou optimiste).

-- ---------------------------------------------------------------------------
-- 1. Colonnes, nettoyage de données et contrainte de statut
-- ---------------------------------------------------------------------------

ALTER TABLE public.roadmap_snapshot_reviewers
  ADD COLUMN IF NOT EXISTS invitation_sent_at timestamptz NULL,
  ADD COLUMN IF NOT EXISTS submission_notified_at timestamptz NULL,
  ADD COLUMN IF NOT EXISTS reviewer_notified_contributions_arbitrated_at timestamptz NULL;

ALTER TABLE public.roadmap_review_feedbacks
  ADD COLUMN IF NOT EXISTS version integer NOT NULL DEFAULT 1;

-- Les réactions n'ont pas de statut d'arbitrage : nettoyer les éventuelles
-- valeurs historiques (2 réactions `pending` constatées le 21 déc. 2026).
UPDATE public.roadmap_review_feedbacks
SET codir_status = NULL,
    codir_motivation = NULL,
    codir_user_id = NULL,
    codir_at = NULL
WHERE kind = 'reaction'
  AND (
    codir_status IS NOT NULL
    OR codir_motivation IS NOT NULL
    OR codir_user_id IS NOT NULL
    OR codir_at IS NOT NULL
  );

ALTER TABLE public.roadmap_review_feedbacks
  DROP CONSTRAINT IF EXISTS roadmap_review_feedbacks_codir_status_check;

ALTER TABLE public.roadmap_review_feedbacks
  ADD CONSTRAINT roadmap_review_feedbacks_codir_status_check
  CHECK (
    (kind = 'reaction' AND codir_status IS NULL)
    OR (
      kind IN ('decision', 'proposition_chantier')
      AND (
        codir_status IS NULL
        OR codir_status IN ('pending', 'ok', 'nok', 'sous_condition')
      )
    )
  );

-- ---------------------------------------------------------------------------
-- 2. Helpers de droits (SECURITY DEFINER, search_path verrouillé)
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_snapshot_owner(p_snapshot_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.roadmap_snapshots rs
    JOIN public.users u ON u.id = rs.created_by
    WHERE rs.id = p_snapshot_id
      AND rs.created_by = public.current_app_user_id()
      AND u.workspace_id = rs.workspace_id
      AND u.role = 'codir'
  );
$$;

CREATE OR REPLACE FUNCTION public.can_manage_snapshot_review(p_snapshot_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE((
    SELECT
      public.is_platform_superadmin()
      OR public.is_snapshot_owner(rs.id)
      OR public.has_workspace_consultant_access(rs.workspace_id)
      OR public.is_workspace_org_admin(rs.workspace_id)
    FROM public.roadmap_snapshots rs
    WHERE rs.id = p_snapshot_id
  ), false);
$$;

CREATE OR REPLACE FUNCTION public.can_arbitrate_snapshot(p_snapshot_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT COALESCE((
    SELECT
      public.is_platform_superadmin()
      OR public.has_workspace_consultant_access(rs.workspace_id)
      OR public.is_workspace_org_admin(rs.workspace_id)
      OR (
        rs.workspace_id = public.current_member_workspace_id()
        AND EXISTS (
          SELECT 1
          FROM public.users u
          WHERE u.id = public.current_app_user_id()
            AND u.workspace_id = rs.workspace_id
            AND u.role IN ('codir', 'pilote')
        )
      )
    FROM public.roadmap_snapshots rs
    WHERE rs.id = p_snapshot_id
  ), false);
$$;

REVOKE ALL ON FUNCTION public.is_snapshot_owner(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.can_manage_snapshot_review(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.can_arbitrate_snapshot(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_snapshot_owner(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.can_manage_snapshot_review(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.can_arbitrate_snapshot(uuid) TO authenticated;

-- ---------------------------------------------------------------------------
-- 3. Transitions et garde-fous des participants
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.enforce_reviewer_transition()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_service boolean;
  v_actor uuid := public.current_app_user_id();
  v_can_manage boolean;
BEGIN
  v_service := COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin');

  IF NEW.snapshot_id IS DISTINCT FROM OLD.snapshot_id
     OR NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.invited_at IS DISTINCT FROM OLD.invited_at
     OR NEW.invited_by IS DISTINCT FROM OLD.invited_by
     OR NEW.invited_by_email IS DISTINCT FROM OLD.invited_by_email
     OR NEW.closed_at IS DISTINCT FROM OLD.closed_at
  THEN
    IF NOT v_service THEN
      RAISE EXCEPTION 'Champs protégés du participant non modifiables';
    END IF;
    RETURN NEW;
  END IF;

  IF v_service THEN
    RETURN NEW;
  END IF;

  v_can_manage := public.can_manage_snapshot_review(NEW.snapshot_id);

  IF v_can_manage THEN
    -- Réouverture : la trace de notification de soumission est réinitialisée ;
    -- `submitted_at` est conservé comme borne de gel des retours déjà soumis.
    IF OLD.status IN ('submitted', 'closed') AND NEW.status = 'draft' THEN
      NEW.submission_notified_at := NULL;
    END IF;
    RETURN NEW;
  END IF;

  -- Un participant ne peut agir que sur sa propre ligne.
  IF NEW.user_id IS DISTINCT FROM v_actor THEN
    RAISE EXCEPTION 'Modification du participant non autorisée';
  END IF;

  -- Seules les transitions draft → submitted et pending → draft sont permises.
  IF NEW.status IS DISTINCT FROM OLD.status THEN
    IF OLD.status = 'draft' AND NEW.status = 'submitted' THEN
      NEW.submitted_at := COALESCE(NEW.submitted_at, now());
    ELSIF OLD.status = 'pending' AND NEW.status = 'draft' THEN
      NULL;
    ELSE
      RAISE EXCEPTION 'Transition de statut du participant non autorisée';
    END IF;
  END IF;

  -- Le participant ne peut modifier que son statut / sa date de soumission.
  IF NEW.submitted_at IS DISTINCT FROM OLD.submitted_at
     AND NOT (OLD.status = 'draft' AND NEW.status = 'submitted')
     AND NOT public.can_manage_snapshot_review(NEW.snapshot_id)
  THEN
    RAISE EXCEPTION 'Champ du participant non modifiable';
  END IF;

  IF NEW.invitation_sent_at IS DISTINCT FROM OLD.invitation_sent_at
     OR NEW.submission_notified_at IS DISTINCT FROM OLD.submission_notified_at
     OR NEW.reviewer_notified_contributions_arbitrated_at IS DISTINCT FROM OLD.reviewer_notified_contributions_arbitrated_at
  THEN
    RAISE EXCEPTION 'Champ de notification non modifiable par le participant';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_reviewer_transition ON public.roadmap_snapshot_reviewers;
CREATE TRIGGER trg_enforce_reviewer_transition
  BEFORE UPDATE ON public.roadmap_snapshot_reviewers
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_reviewer_transition();

-- ---------------------------------------------------------------------------
-- 4. Garde-fous des retours (champs CODIR, « lu », version, updated_at)
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.enforce_feedback_guards()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_service boolean;
BEGIN
  v_service := COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin');

  IF NOT v_service THEN
    IF NEW.snapshot_id IS DISTINCT FROM OLD.snapshot_id
       OR NEW.reviewer_user_id IS DISTINCT FROM OLD.reviewer_user_id
       OR NEW.kind IS DISTINCT FROM OLD.kind
       OR NEW.created_at IS DISTINCT FROM OLD.created_at
       OR NEW.parent_id IS DISTINCT FROM OLD.parent_id
    THEN
      RAISE EXCEPTION 'Identité du retour non modifiable';
    END IF;

    IF NOT public.can_arbitrate_snapshot(NEW.snapshot_id) THEN
      IF NEW.codir_status IS DISTINCT FROM OLD.codir_status
         OR NEW.codir_motivation IS DISTINCT FROM OLD.codir_motivation
         OR NEW.codir_user_id IS DISTINCT FROM OLD.codir_user_id
         OR NEW.codir_at IS DISTINCT FROM OLD.codir_at
      THEN
        RAISE EXCEPTION 'Champs d''arbitrage non modifiables par le participant';
      END IF;

      -- Le participant ne pilote pas directement le « lu » : on conserve
      -- l'ancienne valeur, puis on remet à zéro si le texte de la réaction change.
      NEW.reaction_acknowledged_at := OLD.reaction_acknowledged_at;
      IF NEW.kind = 'reaction' AND NEW.comment IS DISTINCT FROM OLD.comment THEN
        NEW.reaction_acknowledged_at := NULL;
      END IF;

      -- Un participant ne peut pas modifier une réaction qui n'est plus ouverte.
      IF NEW.kind = 'reaction' AND OLD.comment IS DISTINCT FROM NEW.comment THEN
        IF NOT EXISTS (
          SELECT 1
          FROM public.roadmap_snapshots rs
          WHERE rs.id = NEW.snapshot_id
            AND rs.status = 'in_review'
        ) THEN
          RAISE EXCEPTION 'Réaction non modifiable : la revue est fermée';
        END IF;
      END IF;
    END IF;
  END IF;

  NEW.version := OLD.version + 1;
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_feedback_guards ON public.roadmap_review_feedbacks;
CREATE TRIGGER trg_enforce_feedback_guards
  BEFORE UPDATE ON public.roadmap_review_feedbacks
  FOR EACH ROW
  EXECUTE FUNCTION public.enforce_feedback_guards();

-- ---------------------------------------------------------------------------
-- 5. Journal : fermeture de campagne et réouverture
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.set_snapshot_closed_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF OLD.status = 'in_review' AND NEW.status = 'draft' THEN
    NEW.closed_at := now();
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_set_snapshot_closed_at ON public.roadmap_snapshots;
CREATE TRIGGER trg_set_snapshot_closed_at
  BEFORE UPDATE ON public.roadmap_snapshots
  FOR EACH ROW
  EXECUTE FUNCTION public.set_snapshot_closed_at();

CREATE OR REPLACE FUNCTION public.audit_snapshot_review_closed()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF OLD.status = 'in_review' AND NEW.status = 'draft' THEN
    INSERT INTO public.audit_events (workspace_id, actor_user_id, action, payload)
    VALUES (
      NEW.workspace_id,
      public.current_app_user_id(),
      'snapshot_review_closed',
      jsonb_build_object(
        'snapshot_id', NEW.id,
        'previous_status', OLD.status,
        'new_status', NEW.status,
        'closed_at', NEW.closed_at,
        'closed_by', public.current_app_user_id()
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_audit_snapshot_review_closed ON public.roadmap_snapshots;
CREATE TRIGGER trg_audit_snapshot_review_closed
  AFTER UPDATE ON public.roadmap_snapshots
  FOR EACH ROW
  EXECUTE FUNCTION public.audit_snapshot_review_closed();

CREATE OR REPLACE FUNCTION public.audit_reviewer_reopened()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  ws_id uuid;
BEGIN
  IF NEW.status = 'draft' AND OLD.status IN ('submitted', 'closed') THEN
    SELECT rs.workspace_id INTO ws_id
    FROM public.roadmap_snapshots rs
    WHERE rs.id = NEW.snapshot_id;

    INSERT INTO public.audit_events (workspace_id, actor_user_id, action, payload)
    VALUES (
      ws_id,
      public.current_app_user_id(),
      'snapshot_review_reopened',
      jsonb_build_object(
        'snapshot_id', NEW.snapshot_id,
        'reviewer_user_id', NEW.user_id,
        'previous_status', OLD.status,
        'reopened_by', public.current_app_user_id()
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

REVOKE ALL ON FUNCTION public.enforce_reviewer_transition() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.enforce_feedback_guards() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.set_snapshot_closed_at() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.audit_snapshot_review_closed() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.audit_reviewer_reopened() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.enforce_reviewer_transition() TO authenticated;
GRANT EXECUTE ON FUNCTION public.enforce_feedback_guards() TO authenticated;
GRANT EXECUTE ON FUNCTION public.set_snapshot_closed_at() TO authenticated;
GRANT EXECUTE ON FUNCTION public.audit_snapshot_review_closed() TO authenticated;
GRANT EXECUTE ON FUNCTION public.audit_reviewer_reopened() TO authenticated;

-- ---------------------------------------------------------------------------
-- 6. Policies RLS : gestion des revues, participants, campagnes, retours
-- ---------------------------------------------------------------------------

-- Participants : gestion réservée aux gestionnaires de revue.
DROP POLICY IF EXISTS roadmap_snapshot_reviewers_insert ON public.roadmap_snapshot_reviewers;
CREATE POLICY roadmap_snapshot_reviewers_insert ON public.roadmap_snapshot_reviewers
  FOR INSERT
  WITH CHECK (
    public.is_platform_superadmin()
    OR public.can_manage_snapshot_review(snapshot_id)
  );

DROP POLICY IF EXISTS roadmap_snapshot_reviewers_update ON public.roadmap_snapshot_reviewers;
CREATE POLICY roadmap_snapshot_reviewers_update ON public.roadmap_snapshot_reviewers
  FOR UPDATE
  USING (
    public.is_platform_superadmin()
    OR public.can_manage_snapshot_review(snapshot_id)
    OR user_id = public.current_app_user_id()
  )
  WITH CHECK (
    public.is_platform_superadmin()
    OR public.can_manage_snapshot_review(snapshot_id)
    OR user_id = public.current_app_user_id()
  );

DROP POLICY IF EXISTS roadmap_snapshot_reviewers_delete ON public.roadmap_snapshot_reviewers;
CREATE POLICY roadmap_snapshot_reviewers_delete ON public.roadmap_snapshot_reviewers
  FOR DELETE
  USING (
    (public.is_platform_superadmin() OR public.can_manage_snapshot_review(snapshot_id))
    AND status NOT IN ('submitted', 'closed')
  );

-- Campagnes (snapshots) : ouverture/fermeture réservées aux gestionnaires de revue.
DROP POLICY IF EXISTS roadmap_snapshots_update ON public.roadmap_snapshots;
CREATE POLICY roadmap_snapshots_update ON public.roadmap_snapshots
  FOR UPDATE
  USING (public.can_manage_snapshot_review(id))
  WITH CHECK (public.can_manage_snapshot_review(id));

-- Retours : mise à jour par les arbitres ou par le reviewer sur son brouillon /
-- sa réaction tant que la revue est ouverte.
DROP POLICY IF EXISTS roadmap_review_feedbacks_update ON public.roadmap_review_feedbacks;
CREATE POLICY roadmap_review_feedbacks_update ON public.roadmap_review_feedbacks
  FOR UPDATE
  USING (
    public.is_platform_superadmin()
    OR public.can_arbitrate_snapshot(snapshot_id)
    OR (
      reviewer_user_id = public.current_app_user_id()
      AND (
        (
          kind = 'reaction'
          AND EXISTS (
            SELECT 1
            FROM public.roadmap_snapshots rs
            WHERE rs.id = roadmap_review_feedbacks.snapshot_id
              AND rs.status = 'in_review'
          )
        )
        OR (
          kind IN ('decision', 'proposition_chantier')
          AND EXISTS (
            SELECT 1
            FROM public.roadmap_snapshot_reviewers rsr
            WHERE rsr.snapshot_id = roadmap_review_feedbacks.snapshot_id
              AND rsr.user_id = public.current_app_user_id()
              AND rsr.status = 'draft'
              AND (
                rsr.submitted_at IS NULL
                OR roadmap_review_feedbacks.created_at > rsr.submitted_at
              )
          )
        )
      )
    )
  )
  WITH CHECK (
    public.is_platform_superadmin()
    OR public.can_arbitrate_snapshot(snapshot_id)
    OR (
      reviewer_user_id = public.current_app_user_id()
      AND (
        (
          kind = 'reaction'
          AND EXISTS (
            SELECT 1
            FROM public.roadmap_snapshots rs
            WHERE rs.id = roadmap_review_feedbacks.snapshot_id
              AND rs.status = 'in_review'
          )
        )
        OR (
          kind IN ('decision', 'proposition_chantier')
          AND EXISTS (
            SELECT 1
            FROM public.roadmap_snapshot_reviewers rsr
            WHERE rsr.snapshot_id = roadmap_review_feedbacks.snapshot_id
              AND rsr.user_id = public.current_app_user_id()
              AND rsr.status = 'draft'
              AND (
                rsr.submitted_at IS NULL
                OR roadmap_review_feedbacks.created_at > rsr.submitted_at
              )
          )
        )
      )
    )
  );

-- Retours : suppression de ses propres brouillons non déjà soumis
-- (+ superadmin et consultant conservés).
DROP POLICY IF EXISTS roadmap_review_feedbacks_delete ON public.roadmap_review_feedbacks;
CREATE POLICY roadmap_review_feedbacks_delete ON public.roadmap_review_feedbacks
  FOR DELETE
  USING (
    public.is_platform_superadmin()
    OR EXISTS (
      SELECT 1
      FROM public.roadmap_snapshots rs
      WHERE rs.id = roadmap_review_feedbacks.snapshot_id
        AND public.has_workspace_consultant_access(rs.workspace_id)
    )
    OR (
      reviewer_user_id = public.current_app_user_id()
      AND EXISTS (
        SELECT 1
        FROM public.roadmap_snapshot_reviewers rsr
        WHERE rsr.snapshot_id = roadmap_review_feedbacks.snapshot_id
          AND rsr.user_id = public.current_app_user_id()
          AND rsr.status = 'draft'
          AND (
            rsr.submitted_at IS NULL
            OR roadmap_review_feedbacks.created_at > rsr.submitted_at
          )
      )
    )
  );
