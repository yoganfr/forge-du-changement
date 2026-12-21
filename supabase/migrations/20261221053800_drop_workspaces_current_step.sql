-- Nettoyage : l'ancien champ `workspaces.current_step` n'est plus utilisé
-- (remplacé par `current_step_codir` / `current_step_contributeur`).
-- Vérifié le 21 décembre 2026 : aucune fonction, vue ni policy RLS ne le référence ;
-- les 5 workspaces existants ont la valeur par défaut (1).

ALTER TABLE public.workspaces DROP COLUMN IF EXISTS current_step;
