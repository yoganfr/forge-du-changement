-- REF-7b.10 — Volet 1 : directions contributrices d'un projet par identifiants.
--
-- Objet :
--   * créer la table de liaison `projet_directions_contributrices` (identifiants
--     stables, jamais le nom comme clé) avec RLS explicite ;
--   * reprendre les noms actuellement stockés dans `projets.directions_contributrices`
--     vers cette table, en créant la direction manquante dans le workspace du
--     projet lorsqu'aucune direction ne correspond ;
--   * refuser la suppression d'une direction encore co-pilote (ON DELETE RESTRICT),
--     supprimer les liens en cascade avec le projet ;
--   * conserver l'ancienne colonne jsonb pour un déploiement en deux temps
--     (la migration 2 la supprimera après déploiement du code).
--
-- Retour arrière (écrit avant application) :
--   -- DROP POLICY IF EXISTS projet_directions_contributrices_select ON public.projet_directions_contributrices;
--   -- DROP POLICY IF EXISTS projet_directions_contributrices_insert ON public.projet_directions_contributrices;
--   -- DROP POLICY IF EXISTS projet_directions_contributrices_delete ON public.projet_directions_contributrices;
--   -- DROP TRIGGER IF EXISTS trg_projet_directions_contributrices_guard ON public.projet_directions_contributrices;
--   -- DROP FUNCTION IF EXISTS public.guard_projet_direction_contributrice();
--   -- DROP TABLE IF EXISTS public.projet_directions_contributrices;
--   (la colonne `projets.directions_contributrices` n'est pas touchée par cette migration)

-- ---------------------------------------------------------------------------
-- 1. Table de liaison
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.projet_directions_contributrices (
  projet_id uuid NOT NULL REFERENCES public.projets(id) ON DELETE CASCADE,
  direction_id uuid NOT NULL REFERENCES public.directions(id) ON DELETE RESTRICT,
  workspace_id uuid NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (projet_id, direction_id)
);

CREATE INDEX IF NOT EXISTS idx_projet_directions_contributrices_direction
  ON public.projet_directions_contributrices (direction_id);
CREATE INDEX IF NOT EXISTS idx_projet_directions_contributrices_workspace
  ON public.projet_directions_contributrices (workspace_id);
CREATE INDEX IF NOT EXISTS idx_chantiers_projet_id ON public.chantiers (projet_id);
CREATE INDEX IF NOT EXISTS idx_jalons_projet_id ON public.jalons (projet_id);
CREATE INDEX IF NOT EXISTS idx_jalons_chantier_id ON public.jalons (chantier_id);

-- ---------------------------------------------------------------------------
-- 2. Trigger de cohérence : même workspace, direction non transverse
-- ---------------------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.guard_projet_direction_contributrice()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_projet_ws uuid;
  v_direction_ws uuid;
  v_transverse boolean;
BEGIN
  SELECT p.workspace_id INTO v_projet_ws
  FROM public.projets p
  WHERE p.id = NEW.projet_id;

  IF v_projet_ws IS NULL THEN
    RAISE EXCEPTION 'Projet introuvable pour la direction contributrice';
  END IF;

  SELECT d.workspace_id, COALESCE(d.is_transverse, false)
    INTO v_direction_ws, v_transverse
  FROM public.directions d
  WHERE d.id = NEW.direction_id;

  IF v_direction_ws IS NULL THEN
    RAISE EXCEPTION 'Direction contributrice introuvable';
  END IF;

  IF v_projet_ws IS DISTINCT FROM v_direction_ws THEN
    RAISE EXCEPTION 'Direction contributrice hors de l''entreprise du projet';
  END IF;

  IF v_transverse THEN
    RAISE EXCEPTION 'La direction « Projets transverses » ne peut pas être direction co-pilote';
  END IF;

  NEW.workspace_id := v_projet_ws;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_projet_directions_contributrices_guard
  ON public.projet_directions_contributrices;
CREATE TRIGGER trg_projet_directions_contributrices_guard
  BEFORE INSERT OR UPDATE ON public.projet_directions_contributrices
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_projet_direction_contributrice();

-- ---------------------------------------------------------------------------
-- 3. RLS explicite
-- ---------------------------------------------------------------------------

ALTER TABLE public.projet_directions_contributrices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS projet_directions_contributrices_select
  ON public.projet_directions_contributrices;
CREATE POLICY projet_directions_contributrices_select
  ON public.projet_directions_contributrices
  FOR SELECT
  USING (public.can_access_workspace(workspace_id));

DROP POLICY IF EXISTS projet_directions_contributrices_insert
  ON public.projet_directions_contributrices;
CREATE POLICY projet_directions_contributrices_insert
  ON public.projet_directions_contributrices
  FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1
      FROM public.projets p
      WHERE p.id = projet_id
        AND p.workspace_id = workspace_id
        AND (
          public.can_manage_workspace(p.workspace_id)
          OR public.can_member_self_serve_projet(p.workspace_id, p.direction_id)
        )
    )
  );

DROP POLICY IF EXISTS projet_directions_contributrices_delete
  ON public.projet_directions_contributrices;
CREATE POLICY projet_directions_contributrices_delete
  ON public.projet_directions_contributrices
  FOR DELETE
  USING (
    EXISTS (
      SELECT 1
      FROM public.projets p
      WHERE p.id = projet_id
        AND p.workspace_id = workspace_id
        AND (
          public.can_manage_workspace(p.workspace_id)
          OR public.can_member_self_serve_projet(p.workspace_id, p.direction_id)
        )
    )
  );

REVOKE ALL ON TABLE public.projet_directions_contributrices FROM PUBLIC, anon;
GRANT SELECT, INSERT, DELETE ON TABLE public.projet_directions_contributrices TO authenticated;
GRANT ALL ON TABLE public.projet_directions_contributrices TO service_role;

REVOKE ALL ON FUNCTION public.guard_projet_direction_contributrice() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.guard_projet_direction_contributrice() TO authenticated, service_role;

-- ---------------------------------------------------------------------------
-- 4. Reprise des noms vers les identifiants
-- ---------------------------------------------------------------------------

DO $$
DECLARE
  v_projet record;
  v_name text;
  v_clean text;
  v_direction_id uuid;
BEGIN
  FOR v_projet IN
    SELECT p.id, p.workspace_id, p.directions_contributrices
    FROM public.projets p
    WHERE p.directions_contributrices IS NOT NULL
      AND jsonb_typeof(p.directions_contributrices) = 'array'
      AND jsonb_array_length(p.directions_contributrices) > 0
  LOOP
    FOR v_name IN
      SELECT jsonb_array_elements_text(v_projet.directions_contributrices)
    LOOP
      v_clean := btrim(COALESCE(v_name, ''));
      CONTINUE WHEN v_clean = '';

      SELECT d.id INTO v_direction_id
      FROM public.directions d
      WHERE d.workspace_id = v_projet.workspace_id
        AND COALESCE(d.is_transverse, false) = false
        AND lower(btrim(d.nom)) = lower(v_clean)
      ORDER BY d.created_at
      LIMIT 1;

      IF v_direction_id IS NULL THEN
        INSERT INTO public.directions (workspace_id, nom, type, mission, vision, color, is_transverse)
        VALUES (v_projet.workspace_id, v_clean, NULL, NULL, NULL, '#8E3B46', false)
        RETURNING id INTO v_direction_id;
      END IF;

      INSERT INTO public.projet_directions_contributrices (projet_id, direction_id, workspace_id)
      VALUES (v_projet.id, v_direction_id, v_projet.workspace_id)
      ON CONFLICT (projet_id, direction_id) DO NOTHING;
    END LOOP;
  END LOOP;
END;
$$;
