-- REF-7b.9 — Contexte service/SQL direct pour les triggers de garde-fou.
-- Les triggers `enforce_reviewer_transition` et `enforce_feedback_guards` doivent
-- laisser passer le service role (Edge Function) et les sessions SQL directes
-- (postgres / supabase_admin), en plus des contrôles par JWT.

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
  v_service :=
    COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin')
    OR session_user IN ('postgres', 'supabase_admin');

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
    IF OLD.status IN ('submitted', 'closed') AND NEW.status = 'draft' THEN
      NEW.submission_notified_at := NULL;
    END IF;
    RETURN NEW;
  END IF;

  IF NEW.user_id IS DISTINCT FROM v_actor THEN
    RAISE EXCEPTION 'Modification du participant non autorisée';
  END IF;

  IF NEW.status IS DISTINCT FROM OLD.status THEN
    IF OLD.status = 'draft' AND NEW.status = 'submitted' THEN
      NEW.submitted_at := COALESCE(NEW.submitted_at, now());
    ELSIF OLD.status = 'pending' AND NEW.status = 'draft' THEN
      NULL;
    ELSE
      RAISE EXCEPTION 'Transition de statut du participant non autorisée';
    END IF;
  END IF;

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

CREATE OR REPLACE FUNCTION public.enforce_feedback_guards()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_service boolean;
BEGIN
  v_service :=
    COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin')
    OR session_user IN ('postgres', 'supabase_admin');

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

      NEW.reaction_acknowledged_at := OLD.reaction_acknowledged_at;
      IF NEW.kind = 'reaction' AND NEW.comment IS DISTINCT FROM OLD.comment THEN
        NEW.reaction_acknowledged_at := NULL;
      END IF;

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

REVOKE ALL ON FUNCTION public.enforce_reviewer_transition() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.enforce_feedback_guards() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.enforce_reviewer_transition() TO authenticated;
GRANT EXECUTE ON FUNCTION public.enforce_feedback_guards() TO authenticated;
