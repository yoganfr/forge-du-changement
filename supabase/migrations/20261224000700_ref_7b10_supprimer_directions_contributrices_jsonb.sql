-- REF-7b.10 — Migration 2 (à appliquer APRÈS déploiement du code) :
-- suppression de l'ancienne colonne jsonb `projets.directions_contributrices`
-- (noms). La source de vérité est désormais la table de liaison
-- `projet_directions_contributrices` (identifiants).
--
-- Pré-requis : le code déployé ne lit plus la colonne jsonb.
--
-- Retour arrière (écrit avant application) :
--   -- ALTER TABLE public.projets
--   --   ADD COLUMN IF NOT EXISTS directions_contributrices jsonb NOT NULL DEFAULT '[]'::jsonb;
--   -- UPDATE public.projets p
--   -- SET directions_contributrices = COALESCE((
--   --   SELECT jsonb_agg(d.nom ORDER BY d.nom)
--   --   FROM public.projet_directions_contributrices pdc
--   --   JOIN public.directions d ON d.id = pdc.direction_id
--   --   WHERE pdc.projet_id = p.id
--   -- ), '[]'::jsonb);
--   (la table de liaison et les données restent intactes)

ALTER TABLE public.projets
  DROP COLUMN IF EXISTS directions_contributrices;
