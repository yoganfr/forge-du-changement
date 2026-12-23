-- REF-7b.10 — Volets 2, 3 et 4 : création de version figée par le CODIR/pilote,
-- validation transversale par version et dérogation tracée.
--
-- Objet :
--   * `roadmap_snapshots.direction_id` (direction porteuse de la version) et
--     `validation_completed_at` (version figée quand toutes les validations
--     CODIR co-owners requises — ou dérogations tracées — sont acquises) ;
--   * `is_snapshot_owner` reconnaît le créateur `codir` ou `pilote` du même
--     workspace (pilote responsable de sa campagne) ;
--   * retrait des INSERT directs client sur `roadmap_snapshots` et
--     `roadmap_snapshot_items` : seule la fonction serveur atomique
--     `create_roadmap_snapshot_version` écrit versions et éléments ;
--   * tables `roadmap_snapshot_validations` et
--     `roadmap_snapshot_validation_waivers`, RLS SELECT explicite, aucune
--     écriture directe (RPC uniquement) ;
--   * fonctions de calcul des directions co-owners requises, état de validation,
--     validation et dérogation tracée (audit_events) ;
--   * garde-fou : ouverture de revue impossible tant que la version n'est pas
--     figée (`validation_completed_at` NULL) et champs protégés non modifiables
--     directement par le client.
--
-- Retour arrière (écrit avant application) :
--   -- DROP TRIGGER IF EXISTS trg_guard_roadmap_snapshot_update ON public.roadmap_snapshots;
--   -- DROP FUNCTION IF EXISTS public.guard_roadmap_snapshot_update();
--   -- DROP FUNCTION IF EXISTS public.create_roadmap_snapshot_version(uuid, uuid, uuid, text);
--   -- DROP FUNCTION IF EXISTS public.grant_snapshot_validation_waiver(uuid, uuid);
--   -- DROP FUNCTION IF EXISTS public.register_snapshot_validation(uuid);
--   -- DROP FUNCTION IF EXISTS public.roadmap_snapshot_validation_state(uuid);
--   -- DROP FUNCTION IF EXISTS public.roadmap_snapshot_validation_state_internal(uuid);
--   -- DROP FUNCTION IF EXISTS public.snapshot_co_owner_required_directions(uuid);
--   -- DROP FUNCTION IF EXISTS public.can_view_snapshot_validations(uuid);
--   -- DROP FUNCTION IF EXISTS public.is_service_or_sql_admin();
--   -- DROP FUNCTION IF EXISTS public.is_workspace_pilote(uuid);
--   -- DROP FUNCTION IF EXISTS public.is_workspace_codir(uuid);
--   -- DROP TABLE IF EXISTS public.roadmap_snapshot_validation_waivers;
--   -- DROP TABLE IF EXISTS public.roadmap_snapshot_validations;
--   -- ALTER TABLE public.roadmap_snapshots DROP COLUMN IF EXISTS validation_completed_at;
--   -- ALTER TABLE public.roadmap_snapshots DROP COLUMN IF EXISTS direction_id;
--   -- Restauration des policies INSERT précédentes :
--   -- CREATE POLICY roadmap_snapshots_insert ON public.roadmap_snapshots FOR INSERT
--   --   WITH CHECK (is_platform_superadmin() OR is_workspace_org_admin(workspace_id) OR has_workspace_consultant_access(workspace_id));
--   -- CREATE POLICY roadmap_snapshot_items_insert ON public.roadmap_snapshot_items FOR INSERT
--   --   WITH CHECK (EXISTS (SELECT 1 FROM public.roadmap_snapshots rs WHERE rs.id = roadmap_snapshot_items.snapshot_id
--   --     AND (is_platform_superadmin() OR is_workspace_org_admin(rs.workspace_id) OR has_workspace_consultant_access(rs.workspace_id))));
--   -- CREATE OR REPLACE FUNCTION public.is_snapshot_owner(p_snapshot_id uuid) ... (rôle codir seul, version REF-7b.9)

-- ---------------------------------------------------------------------------
-- 1. Colonnes de version et de figement
-- ---------------------------------------------------------------------------

ALTER TABLE public.roadmap_snapshots
  ADD COLUMN IF NOT EXISTS direction_id uuid NULL REFERENCES public.directions(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS validation_completed_at timestamptz NULL;

-- Les versions existantes, créées avant REF-7b.10, étaient figées dès leur
-- création (ancien modèle) : on les considère comme validées pour ne pas les
-- bloquer à l'ouverture de revue.
UPDATE public.roadmap_snapshots
SET validation_completed_at = frozen_at
WHERE validation_completed_at IS NULL;

-- ---------------------------------------------------------------------------
-- 2. Helpers de rôles et de lecture
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_workspace_codir(p_workspace_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.users u
    WHERE u.id = public.current_app_user_id()
      AND u.workspace_id = p_workspace_id
      AND u.role = 'codir'
      AND u.status = 'actif'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_workspace_pilote(p_workspace_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.users u
    WHERE u.id = public.current_app_user_id()
      AND u.workspace_id = p_workspace_id
      AND u.role = 'pilote'
      AND u.status = 'actif'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_service_or_sql_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin')
    OR session_user IN ('postgres', 'supabase_admin');
$$;

CREATE OR REPLACE FUNCTION public.can_view_snapshot_validations(p_workspace_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    public.is_service_or_sql_admin()
    OR public.is_platform_superadmin()
    OR public.has_workspace_consultant_access(p_workspace_id)
    OR public.is_workspace_org_admin(p_workspace_id)
    OR EXISTS (
      SELECT 1
      FROM public.users u
      WHERE u.id = public.current_app_user_id()
        AND u.workspace_id = p_workspace_id
        AND u.role IN ('codir', 'pilote')
    );
$$;

-- Pilote créateur responsable de sa campagne, comme le CODIR créateur.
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
      AND u.role IN ('codir', 'pilote')
  );
$$;

REVOKE ALL ON FUNCTION public.is_workspace_codir(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_workspace_pilote(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_service_or_sql_admin() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.can_view_snapshot_validations(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.is_snapshot_owner(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_workspace_codir(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_workspace_pilote(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_service_or_sql_admin() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_view_snapshot_validations(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_snapshot_owner(uuid) TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 3. Tables validations et dérogations (lecture seule côté client)
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.roadmap_snapshot_validations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_id uuid NOT NULL REFERENCES public.roadmap_snapshots(id) ON DELETE CASCADE,
  validator_user_id uuid NOT NULL REFERENCES public.users(id),
  validator_direction_id uuid NOT NULL REFERENCES public.directions(id),
  validated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (snapshot_id, validator_user_id)
);

CREATE INDEX IF NOT EXISTS idx_roadmap_snapshot_validations_snapshot
  ON public.roadmap_snapshot_validations (snapshot_id);
CREATE INDEX IF NOT EXISTS idx_roadmap_snapshot_validations_direction
  ON public.roadmap_snapshot_validations (validator_direction_id);

CREATE TABLE IF NOT EXISTS public.roadmap_snapshot_validation_waivers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  snapshot_id uuid NOT NULL REFERENCES public.roadmap_snapshots(id) ON DELETE CASCADE,
  missing_direction_id uuid NOT NULL REFERENCES public.directions(id),
  granted_by_user_id uuid NOT NULL REFERENCES public.users(id),
  granted_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (snapshot_id, missing_direction_id)
);

CREATE INDEX IF NOT EXISTS idx_roadmap_snapshot_validation_waivers_snapshot
  ON public.roadmap_snapshot_validation_waivers (snapshot_id);

ALTER TABLE public.roadmap_snapshot_validations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmap_snapshot_validation_waivers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS roadmap_snapshot_validations_select ON public.roadmap_snapshot_validations;
CREATE POLICY roadmap_snapshot_validations_select
  ON public.roadmap_snapshot_validations
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.roadmap_snapshots rs
      WHERE rs.id = snapshot_id
        AND public.can_view_snapshot_validations(rs.workspace_id)
    )
  );

DROP POLICY IF EXISTS roadmap_snapshot_validation_waivers_select ON public.roadmap_snapshot_validation_waivers;
CREATE POLICY roadmap_snapshot_validation_waivers_select
  ON public.roadmap_snapshot_validation_waivers
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.roadmap_snapshots rs
      WHERE rs.id = snapshot_id
        AND public.can_view_snapshot_validations(rs.workspace_id)
    )
  );

REVOKE ALL ON TABLE public.roadmap_snapshot_validations FROM PUBLIC, anon;
REVOKE ALL ON TABLE public.roadmap_snapshot_validation_waivers FROM PUBLIC, anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.roadmap_snapshot_validations FROM authenticated;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON TABLE public.roadmap_snapshot_validation_waivers FROM authenticated;
GRANT SELECT ON TABLE public.roadmap_snapshot_validations TO authenticated;
GRANT SELECT ON TABLE public.roadmap_snapshot_validation_waivers TO authenticated;
GRANT ALL ON TABLE public.roadmap_snapshot_validations TO service_role;
GRANT ALL ON TABLE public.roadmap_snapshot_validation_waivers TO service_role;

-- ---------------------------------------------------------------------------
-- 4. Retrait des INSERT directs client (écriture uniquement par les RPC)
-- ---------------------------------------------------------------------------

DROP POLICY IF EXISTS roadmap_snapshots_insert ON public.roadmap_snapshots;
DROP POLICY IF EXISTS roadmap_snapshot_items_insert ON public.roadmap_snapshot_items;

-- ---------------------------------------------------------------------------
-- 5. Garde-fou de mise à jour des versions (champs protégés + ouverture revue)
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.guard_roadmap_snapshot_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_internal boolean;
BEGIN
  v_internal :=
    COALESCE(current_setting('app.ref7b10_internal_snapshot_update', true), '') = 'on';

  IF NOT v_internal THEN
    IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id
       OR NEW.created_by IS DISTINCT FROM OLD.created_by
       OR NEW.created_at IS DISTINCT FROM OLD.created_at
       OR NEW.direction_id IS DISTINCT FROM OLD.direction_id
       OR NEW.validation_completed_at IS DISTINCT FROM OLD.validation_completed_at
       OR NEW.frozen_at IS DISTINCT FROM OLD.frozen_at
    THEN
      RAISE EXCEPTION 'Champs protégés de la version non modifiables';
    END IF;
  END IF;

  IF NEW.status = 'in_review' AND OLD.status IS DISTINCT FROM 'in_review' THEN
    IF OLD.status = 'draft' THEN
      IF NEW.validation_completed_at IS NULL THEN
        RAISE EXCEPTION 'Impossible d''ouvrir la revue : la version n''est pas figée (validations CODIR co-owners incomplètes).';
      END IF;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_roadmap_snapshot_update ON public.roadmap_snapshots;
CREATE TRIGGER trg_guard_roadmap_snapshot_update
  BEFORE UPDATE ON public.roadmap_snapshots
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_roadmap_snapshot_update();

REVOKE ALL ON FUNCTION public.guard_roadmap_snapshot_update() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.guard_roadmap_snapshot_update() TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 6. Directions co-owners requises et état de validation
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.snapshot_co_owner_required_directions(p_snapshot_id uuid)
RETURNS SETOF uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  WITH snap AS (
    SELECT rs.id, rs.workspace_id
    FROM public.roadmap_snapshots rs
    WHERE rs.id = p_snapshot_id
  ),
  item_projects AS (
    SELECT i.snapshot_id, c.projet_id
    FROM public.roadmap_snapshot_items i
    JOIN public.chantiers c ON c.id = i.source_id
    WHERE i.kind = 'chantier'
    UNION
    SELECT i.snapshot_id, COALESCE(j.projet_id, c.projet_id)
    FROM public.roadmap_snapshot_items i
    JOIN public.jalons j ON j.id = i.source_id
    LEFT JOIN public.chantiers c ON c.id = j.chantier_id
    WHERE i.kind = 'jalon'
  ),
  transverse AS (
    SELECT DISTINCT p.id, p.direction_id, p.workspace_id
    FROM item_projects ip
    JOIN snap s ON s.id = ip.snapshot_id
    JOIN public.projets p ON p.id = ip.projet_id AND p.workspace_id = s.workspace_id
    WHERE EXISTS (
      SELECT 1
      FROM public.projet_directions_contributrices pdc
      WHERE pdc.projet_id = p.id
        AND pdc.workspace_id = p.workspace_id
    )
  ),
  dirs AS (
    SELECT t.direction_id
    FROM transverse t
    WHERE t.direction_id IS NOT NULL
    UNION
    SELECT pdc.direction_id
    FROM transverse t
    JOIN public.projet_directions_contributrices pdc ON pdc.projet_id = t.id
    JOIN public.directions d ON d.id = pdc.direction_id AND d.workspace_id = t.workspace_id
  )
  SELECT DISTINCT d.id
  FROM dirs dd
  JOIN public.directions d ON d.id = dd.direction_id
  JOIN snap s ON s.workspace_id = d.workspace_id;
$$;

REVOKE ALL ON FUNCTION public.snapshot_co_owner_required_directions(uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.snapshot_co_owner_required_directions(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.roadmap_snapshot_validation_state_internal(p_snapshot_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_rs public.roadmap_snapshots%ROWTYPE;
  v_dirs jsonb;
  v_ready boolean;
BEGIN
  SELECT * INTO v_rs FROM public.roadmap_snapshots WHERE id = p_snapshot_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Version introuvable';
  END IF;

  SELECT COALESCE(jsonb_agg(s.d_obj ORDER BY s.d_nom), '[]'::jsonb)
  INTO v_dirs
  FROM (
    SELECT
      d.nom AS d_nom,
      jsonb_build_object(
        'direction_id', d.id,
        'direction_nom', d.nom,
        'has_active_codir', (
          SELECT count(*) > 0
          FROM public.users u
          WHERE u.workspace_id = v_rs.workspace_id
            AND u.role = 'codir'
            AND u.status = 'actif'
            AND u.direction_id = d.id
        ),
        'validators', COALESCE((
          SELECT jsonb_agg(
            jsonb_build_object(
              'user_id', u.id,
              'email', u.email,
              'prenom', u.prenom,
              'nom', u.nom,
              'validated', EXISTS (
                SELECT 1
                FROM public.roadmap_snapshot_validations v
                WHERE v.snapshot_id = v_rs.id
                  AND v.validator_user_id = u.id
                  AND v.validator_direction_id = d.id
              ),
              'validated_at', (
                SELECT v.validated_at
                FROM public.roadmap_snapshot_validations v
                WHERE v.snapshot_id = v_rs.id
                  AND v.validator_user_id = u.id
                  AND v.validator_direction_id = d.id
                LIMIT 1
              )
            )
            ORDER BY u.email
          )
          FROM public.users u
          WHERE u.workspace_id = v_rs.workspace_id
            AND u.role = 'codir'
            AND u.status = 'actif'
            AND u.direction_id = d.id
        ), '[]'::jsonb),
        'waiver', (
          SELECT jsonb_build_object(
            'id', w.id,
            'granted_by_user_id', w.granted_by_user_id,
            'granted_at', w.granted_at
          )
          FROM public.roadmap_snapshot_validation_waivers w
          WHERE w.snapshot_id = v_rs.id
            AND w.missing_direction_id = d.id
          LIMIT 1
        ),
        'satisfied', (
          CASE
            WHEN EXISTS (
              SELECT 1
              FROM public.users u
              WHERE u.workspace_id = v_rs.workspace_id
                AND u.role = 'codir'
                AND u.status = 'actif'
                AND u.direction_id = d.id
            ) THEN
              NOT EXISTS (
                SELECT 1
                FROM public.users u
                WHERE u.workspace_id = v_rs.workspace_id
                  AND u.role = 'codir'
                  AND u.status = 'actif'
                  AND u.direction_id = d.id
                  AND NOT EXISTS (
                    SELECT 1
                    FROM public.roadmap_snapshot_validations v
                    WHERE v.snapshot_id = v_rs.id
                      AND v.validator_user_id = u.id
                      AND v.validator_direction_id = d.id
                  )
              )
            ELSE
              EXISTS (
                SELECT 1
                FROM public.roadmap_snapshot_validation_waivers w
                WHERE w.snapshot_id = v_rs.id
                  AND w.missing_direction_id = d.id
              )
          END
        )
      ) AS d_obj
    FROM public.directions d
    WHERE d.id IN (
      SELECT public.snapshot_co_owner_required_directions(p_snapshot_id)
    )
  ) s;

  v_ready := NOT EXISTS (
    SELECT 1
    FROM jsonb_array_elements(v_dirs) e
    WHERE (e ->> 'satisfied')::boolean IS NOT TRUE
  );

  RETURN jsonb_build_object(
    'snapshot_id', v_rs.id,
    'workspace_id', v_rs.workspace_id,
    'direction_id', v_rs.direction_id,
    'is_transverse', jsonb_array_length(v_dirs) > 0,
    'directions', v_dirs,
    'ready', v_ready,
    'completed_at', v_rs.validation_completed_at,
    'status', v_rs.status
  );
END;
$$;

REVOKE ALL ON FUNCTION public.roadmap_snapshot_validation_state_internal(uuid)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.roadmap_snapshot_validation_state_internal(uuid) TO service_role;

CREATE OR REPLACE FUNCTION public.roadmap_snapshot_validation_state(p_snapshot_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_ws uuid;
BEGIN
  SELECT rs.workspace_id INTO v_ws
  FROM public.roadmap_snapshots rs
  WHERE rs.id = p_snapshot_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Version introuvable';
  END IF;

  IF NOT public.can_view_snapshot_validations(v_ws) THEN
    RAISE EXCEPTION 'Accès refusé à l''état de validation de cette version';
  END IF;

  RETURN public.roadmap_snapshot_validation_state_internal(p_snapshot_id);
END;
$$;

REVOKE ALL ON FUNCTION public.roadmap_snapshot_validation_state(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.roadmap_snapshot_validation_state(uuid) TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 7. RPC de validation et de dérogation
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.register_snapshot_validation(p_snapshot_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_rs public.roadmap_snapshots%ROWTYPE;
  v_actor uuid := public.current_app_user_id();
  v_user public.users%ROWTYPE;
  v_allowed boolean;
  v_state jsonb;
  v_ready boolean;
BEGIN
  IF v_actor IS NULL THEN
    RAISE EXCEPTION 'Authentification requise';
  END IF;

  SELECT * INTO v_rs
  FROM public.roadmap_snapshots rs
  WHERE rs.id = p_snapshot_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Version introuvable';
  END IF;

  IF v_rs.status <> 'draft' THEN
    RAISE EXCEPTION 'Validation impossible : cette version est déjà ouverte en revue ou fermée';
  END IF;

  IF v_rs.validation_completed_at IS NOT NULL THEN
    RAISE EXCEPTION 'Cette version est déjà figée';
  END IF;

  SELECT * INTO v_user FROM public.users u WHERE u.id = v_actor;
  IF NOT FOUND
     OR v_user.workspace_id IS DISTINCT FROM v_rs.workspace_id
     OR v_user.role <> 'codir'
     OR v_user.status <> 'actif'
  THEN
    RAISE EXCEPTION 'Seul un membre CODIR actif de l''entreprise peut valider une version';
  END IF;

  IF v_user.direction_id IS NULL THEN
    RAISE EXCEPTION 'Direction du membre CODIR manquante';
  END IF;

  v_allowed :=
    v_user.direction_id = v_rs.direction_id
    OR v_user.direction_id IN (
      SELECT public.snapshot_co_owner_required_directions(p_snapshot_id)
    );

  IF NOT v_allowed THEN
    RAISE EXCEPTION 'Cette direction n''est pas co-owner de la version';
  END IF;

  INSERT INTO public.roadmap_snapshot_validations (
    snapshot_id,
    validator_user_id,
    validator_direction_id,
    validated_at
  )
  VALUES (p_snapshot_id, v_actor, v_user.direction_id, now())
  ON CONFLICT (snapshot_id, validator_user_id)
  DO UPDATE SET
    validator_direction_id = EXCLUDED.validator_direction_id,
    validated_at = now();

  PERFORM set_config('app.ref7b10_internal_snapshot_update', 'on', true);
  v_state := public.roadmap_snapshot_validation_state_internal(p_snapshot_id);
  v_ready := (v_state ->> 'ready')::boolean;
  IF COALESCE(v_ready, false) AND v_rs.validation_completed_at IS NULL THEN
    UPDATE public.roadmap_snapshots
    SET validation_completed_at = now()
    WHERE id = p_snapshot_id;
  END IF;
  PERFORM set_config('app.ref7b10_internal_snapshot_update', 'off', true);

  RETURN public.roadmap_snapshot_validation_state_internal(p_snapshot_id);
END;
$$;

CREATE OR REPLACE FUNCTION public.grant_snapshot_validation_waiver(
  p_snapshot_id uuid,
  p_missing_direction_id uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_rs public.roadmap_snapshots%ROWTYPE;
  v_actor uuid := public.current_app_user_id();
  v_state jsonb;
  v_ready boolean;
BEGIN
  IF v_actor IS NULL THEN
    RAISE EXCEPTION 'Authentification requise';
  END IF;

  SELECT * INTO v_rs
  FROM public.roadmap_snapshots rs
  WHERE rs.id = p_snapshot_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Version introuvable';
  END IF;

  IF v_rs.status <> 'draft' THEN
    RAISE EXCEPTION 'Dérogation impossible : cette version est déjà ouverte en revue ou fermée';
  END IF;

  IF v_rs.validation_completed_at IS NOT NULL THEN
    RAISE EXCEPTION 'Cette version est déjà figée';
  END IF;

  IF NOT (
    public.is_platform_superadmin()
    OR public.is_workspace_org_admin(v_rs.workspace_id)
    OR public.has_workspace_consultant_access(v_rs.workspace_id)
  ) THEN
    RAISE EXCEPTION 'Dérogation réservée à l''admin de l''espace, au consultant du dossier ou au superadmin';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.directions d
    WHERE d.id = p_missing_direction_id
      AND d.workspace_id = v_rs.workspace_id
  ) THEN
    RAISE EXCEPTION 'Direction introuvable dans l''entreprise';
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.snapshot_co_owner_required_directions(p_snapshot_id) d
    WHERE d = p_missing_direction_id
  ) THEN
    RAISE EXCEPTION 'Cette direction n''est pas une direction co-owner requise de la version';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.users u
    WHERE u.workspace_id = v_rs.workspace_id
      AND u.role = 'codir'
      AND u.status = 'actif'
      AND u.direction_id = p_missing_direction_id
  ) THEN
    RAISE EXCEPTION 'La direction dispose d''un CODIR actif : la dérogation ne contourne jamais sa validation';
  END IF;

  INSERT INTO public.roadmap_snapshot_validation_waivers (
    snapshot_id,
    missing_direction_id,
    granted_by_user_id,
    granted_at
  )
  VALUES (p_snapshot_id, p_missing_direction_id, v_actor, now())
  ON CONFLICT (snapshot_id, missing_direction_id)
  DO UPDATE SET
    granted_by_user_id = EXCLUDED.granted_by_user_id,
    granted_at = now();

  INSERT INTO public.audit_events (
    workspace_id,
    actor_user_id,
    action,
    payload
  )
  VALUES (
    v_rs.workspace_id,
    v_actor,
    'roadmap_transverse_waiver_granted',
    jsonb_build_object(
      'snapshot_id', p_snapshot_id,
      'missing_direction_id', p_missing_direction_id,
      'granted_by_user_id', v_actor,
      'granted_at', now()
    )
  );

  PERFORM set_config('app.ref7b10_internal_snapshot_update', 'on', true);
  v_state := public.roadmap_snapshot_validation_state_internal(p_snapshot_id);
  v_ready := (v_state ->> 'ready')::boolean;
  IF COALESCE(v_ready, false) AND v_rs.validation_completed_at IS NULL THEN
    UPDATE public.roadmap_snapshots
    SET validation_completed_at = now()
    WHERE id = p_snapshot_id;
  END IF;
  PERFORM set_config('app.ref7b10_internal_snapshot_update', 'off', true);

  RETURN public.roadmap_snapshot_validation_state_internal(p_snapshot_id);
END;
$$;

REVOKE ALL ON FUNCTION public.register_snapshot_validation(uuid) FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.grant_snapshot_validation_waiver(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.register_snapshot_validation(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.grant_snapshot_validation_waiver(uuid, uuid) TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 8. Création atomique d'une version figée (contenu construit côté serveur)
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.create_roadmap_snapshot_version(
  p_workspace_id uuid,
  p_direction_id uuid,
  p_projet_id uuid,
  p_label text
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_actor uuid := public.current_app_user_id();
  v_user public.users%ROWTYPE;
  v_is_super boolean;
  v_is_admin boolean;
  v_is_consultant boolean;
  v_is_pilote boolean;
  v_is_codir boolean;
  v_help_role boolean;
  v_direction_id uuid := NULL;
  v_snapshot public.roadmap_snapshots%ROWTYPE;
  v_state jsonb;
  v_ready boolean;
BEGIN
  IF v_actor IS NULL THEN
    RAISE EXCEPTION 'Authentification requise';
  END IF;

  IF p_workspace_id IS NULL THEN
    RAISE EXCEPTION 'Entreprise requise';
  END IF;

  IF NOT EXISTS (SELECT 1 FROM public.workspaces w WHERE w.id = p_workspace_id) THEN
    RAISE EXCEPTION 'Entreprise introuvable';
  END IF;

  SELECT * INTO v_user FROM public.users u WHERE u.id = v_actor;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Utilisateur introuvable';
  END IF;

  v_is_super := public.is_platform_superadmin();
  v_is_admin := public.is_workspace_org_admin(p_workspace_id);
  v_is_consultant := public.has_workspace_consultant_access(p_workspace_id);
  v_is_pilote := public.is_workspace_pilote(p_workspace_id);
  v_is_codir := public.is_workspace_codir(p_workspace_id);
  v_help_role := v_is_super OR v_is_admin OR v_is_consultant OR v_is_pilote;

  IF NOT (v_help_role OR v_is_codir) THEN
    RAISE EXCEPTION 'Vous n''êtes pas autorisé à créer une version figée pour cette entreprise';
  END IF;

  IF v_is_codir AND NOT v_help_role THEN
    IF v_user.direction_id IS NULL THEN
      RAISE EXCEPTION 'Direction du membre CODIR manquante';
    END IF;
    IF p_direction_id IS NULL OR p_direction_id IS DISTINCT FROM v_user.direction_id THEN
      RAISE EXCEPTION 'Un membre CODIR ne peut figer que sa propre roadmap';
    END IF;
    v_direction_id := v_user.direction_id;
  ELSE
    v_direction_id := NULL;
  END IF;

  IF p_projet_id IS NOT NULL AND NOT EXISTS (
    SELECT 1
    FROM public.projets p
    WHERE p.id = p_projet_id
      AND p.workspace_id = p_workspace_id
  ) THEN
    RAISE EXCEPTION 'Projet hors de l''entreprise';
  END IF;

  INSERT INTO public.roadmap_snapshots (
    workspace_id,
    projet_id,
    direction_id,
    label,
    status,
    frozen_at,
    created_by,
    created_by_email
  )
  VALUES (
    p_workspace_id,
    p_projet_id,
    v_direction_id,
    COALESCE(NULLIF(btrim(COALESCE(p_label, '')), ''), 'Version figée'),
    'draft',
    now(),
    v_actor,
    v_user.email
  )
  RETURNING * INTO v_snapshot;

  -- Chantiers des projets couverts (éligibles roadmap du périmètre).
  INSERT INTO public.roadmap_snapshot_items (snapshot_id, kind, source_id, payload)
  SELECT
    v_snapshot.id,
    'chantier',
    c.id,
    to_jsonb(c) || jsonb_build_object(
      'parties_prenantes',
      COALESCE((
        SELECT jsonb_agg(to_jsonb(r) ORDER BY r.ordre_affichage, r.created_at)
        FROM public.raci_chantiers r
        WHERE r.chantier_id = c.id
      ), '[]'::jsonb)
    )
  FROM public.chantiers c
  JOIN public.projets p ON p.id = c.projet_id
  WHERE p.workspace_id = p_workspace_id
    AND p.type = 'BUILD'
    AND p.selected_for_transfo = true
    AND p.dg_validated_transfo = true
    AND (v_direction_id IS NULL OR p.direction_id = v_direction_id)
  ORDER BY p.nom, c.ordre, c.created_at;

  -- Jalons de ces chantiers.
  INSERT INTO public.roadmap_snapshot_items (snapshot_id, kind, source_id, payload)
  SELECT
    v_snapshot.id,
    'jalon',
    j.id,
    to_jsonb(j)
  FROM public.jalons j
  JOIN public.chantiers c ON c.id = j.chantier_id
  JOIN public.projets p ON p.id = c.projet_id
  WHERE p.workspace_id = p_workspace_id
    AND p.type = 'BUILD'
    AND p.selected_for_transfo = true
    AND p.dg_validated_transfo = true
    AND (v_direction_id IS NULL OR p.direction_id = v_direction_id)
  ORDER BY
    p.nom,
    c.ordre,
    c.created_at,
    CASE j.axe
      WHEN 'PROCESSUS' THEN 1
      WHEN 'ORGANISATION' THEN 2
      WHEN 'OUTILS' THEN 3
      WHEN 'KPI' THEN 4
      ELSE 9
    END,
    j.ordre_sequentiel,
    j.created_at;

  -- Le geste du CODIR qui crée la version vaut validation de sa direction.
  IF v_is_codir AND NOT v_help_role AND v_direction_id IS NOT NULL THEN
    INSERT INTO public.roadmap_snapshot_validations (
      snapshot_id,
      validator_user_id,
      validator_direction_id,
      validated_at
    )
    VALUES (v_snapshot.id, v_actor, v_direction_id, now())
    ON CONFLICT (snapshot_id, validator_user_id) DO NOTHING;
  END IF;

  v_state := public.roadmap_snapshot_validation_state_internal(v_snapshot.id);
  v_ready := (v_state ->> 'ready')::boolean;

  IF COALESCE(v_ready, false) THEN
    PERFORM set_config('app.ref7b10_internal_snapshot_update', 'on', true);
    UPDATE public.roadmap_snapshots
    SET validation_completed_at = now()
    WHERE id = v_snapshot.id;
    PERFORM set_config('app.ref7b10_internal_snapshot_update', 'off', true);
  END IF;

  RETURN jsonb_build_object(
    'snapshot', (
      SELECT to_jsonb(rs)
      FROM public.roadmap_snapshots rs
      WHERE rs.id = v_snapshot.id
    ),
    'validation', public.roadmap_snapshot_validation_state_internal(v_snapshot.id)
  );
END;
$$;

REVOKE ALL ON FUNCTION public.create_roadmap_snapshot_version(uuid, uuid, uuid, text)
  FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_roadmap_snapshot_version(uuid, uuid, uuid, text)
  TO authenticated, service_role;
