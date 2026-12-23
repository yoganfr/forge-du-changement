-- REF-7b.10 — Ajustements de garde-fous :
--   * message clair lorsqu'une direction encore co-pilote est supprimée
--     (ON DELETE RESTRICT déjà en place, refus rendu explicite) ;
--   * `is_service_or_sql_admin` ne court-circuite plus les contrôles de rôle
--     lorsqu'une session porte un JWT applicatif (`authenticated`).
--
-- Retour arrière :
--   -- DROP TRIGGER IF EXISTS trg_directions_delete_guard ON public.directions;
--   -- DROP FUNCTION IF EXISTS public.guard_direction_delete_co_pilote();
--   -- CREATE OR REPLACE FUNCTION public.is_service_or_sql_admin() ... (version précédente sans condition JWT)

CREATE OR REPLACE FUNCTION public.guard_direction_delete_co_pilote()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM public.projet_directions_contributrices pdc
    WHERE pdc.direction_id = OLD.id
  ) THEN
    RAISE EXCEPTION
      'Suppression refusée : cette direction est encore direction co-pilote d''un projet transverse. Retirez d''abord le lien du projet.';
  END IF;
  RETURN OLD;
END;
$$;

DROP TRIGGER IF EXISTS trg_directions_delete_guard ON public.directions;
CREATE TRIGGER trg_directions_delete_guard
  BEFORE DELETE ON public.directions
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_direction_delete_co_pilote();

REVOKE ALL ON FUNCTION public.guard_direction_delete_co_pilote() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.guard_direction_delete_co_pilote() TO authenticated, service_role;

CREATE OR REPLACE FUNCTION public.is_service_or_sql_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    COALESCE(auth.jwt() ->> 'role', '') IN ('service_role', 'supabase_admin')
    OR (
      session_user IN ('postgres', 'supabase_admin')
      AND COALESCE(auth.jwt() ->> 'role', '') = ''
    );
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
        AND u.status = 'actif'
    );
$$;

REVOKE ALL ON FUNCTION public.is_service_or_sql_admin() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION public.can_view_snapshot_validations(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_service_or_sql_admin() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_view_snapshot_validations(uuid) TO authenticated, service_role;
