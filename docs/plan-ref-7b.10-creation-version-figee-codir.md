# Story REF-7b.10 — Création d'une version figée par le CODIR et validation transversale

Dernière mise à jour : **23 décembre 2026**, 23 h 26 (Europe/Paris)

Contexte : nouvelle entrée **EPIC 3 · REF-7b.10** de `docs/backlog.md`. Sujet de droits ouvert par la recette écran de REF-7b.9 (23 décembre 2026, étape 7) : un membre CODIR ne peut pas créer sa version figée de roadmap. Point déjà signalé comme « à arbitrer, hors périmètre des 8 écarts » les 21 et 23 décembre 2026.

## Story — révision 1

| Ligne | État |
|---|---|
| Story | révision 1, **en préparation** (ni revue, ni approbation) |
| Revue critique | **à écrire** — non requise pour préparer la story, obligatoire avant approbation |
| Revue sensible | **requise** — le sujet change un droit (création de version figée par le CODIR) ; **pas de résultat disponible** → blocage pour planifier |
| Autorisation de planifier | non donnée |
| Plan technique | non rédigé |
| Autorisation de coder | non donnée |

### Origine

Recette écran de REF-7b.9 du 23 décembre 2026, étape 7. Le compte de test `recette-codir@yopmail.com` a été rattaché à « Ma direction » via MCP (il n'avait pas de direction → écran vide), puis le test a été rejoué : au clic de figement, message « Impossible de créer le snapshot roadmap », aucune version créée. Écart de droits confirmé, hors périmètre de REF-7b.9 : la policy INSERT `roadmap_snapshots` n'autorise que superadmin / admin / consultant. Le PO a retenu de traiter l'écart par une story de droits séparée (prochaine action retenue le 23 décembre 2026). Dossier ouvert par Pi le 23 décembre 2026 (choix « Ouvrir la story de droits CODIR »).

### Réponses consignées (ne sont pas des approbations)

Réponses obtenues le 23 décembre 2026 (elles ne valent ni approbation ni autorisation) :

1. **Rôles autorisés à créer une version figée.** Choix « CODIR + pilote » : en plus des rôles déjà autorisés (superadmin, admin de l'espace, consultant du dossier), le membre **CODIR** et le **pilote** peuvent créer une version figée de roadmap.
2. **Périmètre du droit CODIR et roadmap transverse.** Réponse libre : « sa propre roadmap et apporter sa validation sur une roadmap transversale. Pour valider une roadmap transversale, la validation CODIR doit avoir été apportée par tous les membres CODIR y contribuant (règle métier) ». Conséquence : un membre CODIR fige **sa propre roadmap** (pas celle d'un voisin) ; il apporte en plus sa **validation sur une roadmap transversale**, et la validation d'une roadmap transversale exige celle de **tous les membres CODIR qui y contribuent**. Cette règle n'est pas encore écrite dans `docs/regles-metier-perimetre-droits-revue.md` ni outillée ; le geste concret de validation reste à préciser.
3. **Portée de la validation transversale.** Choix « Inclus dans REF-7b.10 » : la validation CODIR des roadmaps transversales fait partie de cette story ; elle est traitée avec le droit de figement.
4. **Objet et moment de la validation transversale.** Réponse libre : « je parle de la validation sur l'élaboration de la roadmap pour la figer AVANT de la soumettre aux collaborateurs n-1 du CODIR ». La validation porte sur **l'élaboration de la roadmap transversale** et conditionne son **figement** : la roadmap transversale ne peut être figée qu'une fois que tous les CODIR qui y contribuent l'ont validée ; le figement précède la soumission aux N-1 (ouverture de la revue).
5. **CODIR contributeurs.** Choix « CODIR des directions contributrices » : sur une roadmap transversale, les membres CODIR rattachés aux directions contributrices des projets transverses (`directions_contributrices`) sont ceux qui doivent valider l'élaboration.
6. **Revalidation.** Choix « Oui, toute modification remet à zéro » : dès que le contenu de la roadmap transversale change après une validation (ajout, modification ou retrait d'un chantier, jalon ou projet), les validations déjà données sont remises à zéro et tous les CODIR contributeurs doivent revalider avant de figer.

### Problème

L'écran de la roadmap propose le bouton « Figer la roadmap en cours » à tout utilisateur qui édite la roadmap, y compris au membre CODIR. Mais la base refuse l'enregistrement : la création de la version figée est réservée en pratique à superadmin, admin de l'espace et consultant du dossier. Le cas normal métier — le CODIR fige sa roadmap et ouvre sa revue — échoue donc sans intervention d'un admin ou d'un consultant.

### Valeur

Le CODIR propriétaire de sa roadmap peut la figer lui-même et ouvrir sa revue, comme la méthodologie le prévoit ; l'admin de l'espace, le consultant du dossier et le superadmin restent en soutien / dépannage. Le parcours normal du cycle de revue devient faisable de bout en bout par le CODIR.

### Faits sourcés

- **Règles métier** (`docs/regles-metier-perimetre-droits-revue.md` et `docs/doxa-metier-la-forge-du-changement.md`) :
  - doxa §4.2 : le **codir** possède sa roadmap et lance la revue vers ses N-1 ; doxa §8 : le CODIR ouvre la revue sur la roadmap figée après la réunion réelle de partage de la V1.
  - référence unique §22 : qui peut ouvrir une revue = `codir` (sa roadmap), `pilote`, `admin`, `superadmin` (et consultant selon les droits du dossier) ; préalable métier : réunion réelle de partage de la V1.
  - référence unique §24 : **CODIR owner** = auteur du snapshot (`created_by`) ayant le rôle `codir` ; dépannage possible par le consultant du dossier, l'admin de l'espace et le superadmin.
  - référence unique §18 : la version majeure est un geste explicite de l'owner ; la version figée est immuable.
  - référence unique §26 : toute table sensible a une policy RLS explicite ; réutiliser les helpers existants (`is_platform_superadmin()`, `current_app_user_id()`, `has_workspace_consultant_access()`, `current_member_workspace_id()`, `is_workspace_org_admin()`, `is_snapshot_owner()`, `can_manage_snapshot_review()`).
  - `docs/regles-securite-codage.md` : règles 2 (qui peut exécuter), 3 (chemin de recherche fixé), 4 (retour arrière écrit avant).
- **Écart déjà noté** : `docs/history/2026-12-21-ref-7b.9-ecarts-revue.md` § « Points à arbitrer » n° 7 (création de snapshot par CODIR, hors périmètre des 8 écarts) et § 8 (à vérifier avant d'ouvrir un arbitrage de droits) ; `docs/history/2026-12-23-ref-7b.9-recette-ecran.md` (constat étape 7, prochaine action « ouvrir la story de droits »).
- **Base Supabase inspectée le 23 décembre 2026 (MCP)** :
  - `roadmap_snapshots` : colonnes `id`, `workspace_id`, `projet_id`, `label`, `status`, `frozen_at`, `closed_at`, `created_by`, `created_at`, `created_by_email`, `review_deadline`. Pas de colonne de direction.
  - Policies `roadmap_snapshots` :
    - SELECT (`roadmap_snapshots_select`) : `workspace_id = current_member_workspace_id() OR is_platform_superadmin()`.
    - INSERT (`roadmap_snapshots_insert`) : `is_platform_superadmin() OR is_workspace_org_admin(workspace_id) OR has_workspace_consultant_access(workspace_id)` → **ni `codir`, ni `pilote`**.
    - UPDATE (`roadmap_snapshots_update`) : `can_manage_snapshot_review(id)` (superadmin, `is_snapshot_owner(id)`, consultant du dossier, admin de l'espace).
    - Aucune policy DELETE sur `roadmap_snapshots`.
  - `roadmap_snapshot_items` : l'INSERT (`roadmap_snapshot_items_insert`) exige un snapshot dont le workspace satisfait `is_platform_superadmin() OR is_workspace_org_admin(rs.workspace_id) OR has_workspace_consultant_access(rs.workspace_id)` → **ni `codir`, ni `pilote`**. Ouvrir le seul INSERT du snapshot ne suffirait donc pas à créer une version figée complète.
  - `is_snapshot_owner(p_snapshot_id)` (migration `supabase/migrations/20261221062700_ref_7b9_review_cycle_rules.sql`) : vrai si `created_by = current_app_user_id()`, même workspace, rôle `codir`. `can_manage_snapshot_review(id)` l'inclut déjà (avec superadmin, consultant du dossier, admin de l'espace).
  - `roadmap_snapshot_reviewers` INSERT : `is_platform_superadmin() OR can_manage_snapshot_review(snapshot_id)` → le CODIR créateur aurait déjà la main sur sa campagne une fois le snapshot créé.
- **Code lu le 23 décembre 2026** :
  - `src/lib/api/roadmapSnapshots.ts` (`createRoadmapSnapshot`) : insère d'abord `roadmap_snapshots` (`status: 'draft'`, `frozen_at`, `created_by`, `created_by_email`), puis les `roadmap_snapshot_items` ; si le snapshot échoue, message `Impossible de créer le snapshot roadmap` ; si les items échouent, tente une suppression du snapshot vide (refusée elle aussi faute de policy DELETE) et remonte le message d'erreur des items.
  - `src/MaturityRoadmap.tsx` : bouton « Figer la roadmap en cours » visible pour tout utilisateur non `readOnly` ; `canManageSnapshotReview` = superadmin, admin, consultant, ou `codir` dont `created_by === currentAppUser.id` ; `src/App.tsx` ouvre `MaturityRoadmap` sans `readOnly` (le bouton est donc bien proposé au CODIR).
  - L'erreur s'affiche aujourd'hui dans la ligne de retour de la barre des versions (`snapshotFeedback`), pas encore en rouge clignotant (remarque d'affichage relevée en recette, traitée séparément).
- **Base ↔ règles** : `docs/regles-metier-perimetre-droits-revue.md` §24 définit le CODIR owner par `created_by` + rôle `codir`, ce que la base porte déjà avec `is_snapshot_owner` ; seule l'entrée en matière (création du snapshot et de ses éléments) lui est fermée.

### Hypothèses (restantes)

- Un membre CODIR fige **sa propre roadmap** (celle de sa direction), pas celle d'un autre CODIR ; le pilote peut figer une roadmap de son espace.
- Les rôles actuellement autorisés à créer une version figée (superadmin, admin de l'espace, consultant du dossier) restent inchangés.
- Le CODIR créateur devient CODIR owner par la fonction `is_snapshot_owner` déjà en base, sans nouvelle fonction de droit.
- La validation transversale porte sur **l'élaboration de la roadmap** et conditionne son **figement** : tous les CODIR contributeurs valident avant le figement, qui précède la soumission aux N-1 (ouverture de la revue). Une roadmap propre à un CODIR (non transverse) se fige sans cette validation collective.
- Les CODIR « y contribuant » sont les membres `codir` rattachés aux directions contributrices (`directions_contributrices` des projets transverses présents sur la roadmap).
- La roadmap transverse n'est pas un objet distinct en base aujourd'hui : un projet est marqué transverse et la version figée ne porte pas de direction ; la validation CODIR transversale demandée par la réponse 2 devra être représentée (objet, statut, condition « tous les CODIR contributeurs »).
- L'affichage des erreurs en rouge clignotant relève des remarques d'affichage hors sujet.

### Points à valider

Réponses 1 à 6 consignées : rôles = CODIR + pilote ; le CODIR fige sa propre roadmap ; la validation transversale est dans le périmètre ; elle porte sur l'élaboration et conditionne le figement avant la soumission aux N-1 ; les valideurs sont les CODIR des directions contributrices ; toute modification après validation remet les validations à zéro. Reste à régler au moment de la critique / du plan (pas une décision métier ouverte) :

1. **Mise en œuvre du « sa propre roadmap »** : la version figée ne porte pas de direction ; comment limiter le droit à la direction du CODIR (emprise technique à traiter dans la revue critique et le plan).

### Incréments (proposés)

1. **Ouvrir la création de version figée** au membre CODIR (sa propre roadmap) et au pilote — snapshot et ses éléments — en conservant les rôles actuels (superadmin, admin de l'espace, consultant du dossier).
2. **Le CODIR créateur reconnu comme CODIR owner** de sa campagne : réutiliser `is_snapshot_owner` / `can_manage_snapshot_review` déjà en base ; l'admin, le consultant et le superadmin restent en dépannage, les autres CODIR ne gèrent pas.
3. **Parcours écran du CODIR** : figer sa roadmap puis ouvrir sa revue, sans message d'échec.
4. **Validation CODIR transversale avant figement** (dans cette REF) : chaque CODIR contribuant valide l'élaboration de la roadmap transversale ; le figement n'est possible que lorsque tous ont validé ; le CODIR ouvre ensuite la revue vers ses N-1.

### Critères (vérifiables à l'écran, dans les données ou par test)

- Un membre `codir` connecté sur son espace clique « Figer la roadmap en cours » sur sa roadmap : la version figée et ses éléments sont enregistrés en base ; plus de message « Impossible de créer le snapshot roadmap ».
- Le CODIR créateur peut ensuite ouvrir sa revue, inviter des participants, puis fermer / rouvrir sa campagne (comportement déjà porté par `can_manage_snapshot_review`).
- Un autre membre `codir` du même espace, non créateur, ne gère pas la campagne (mêmes règles que celles livrées par REF-7b.9).
- Un `pilote` peut créer une version figée de roadmap.
- Les rôles actuels (superadmin, admin de l'espace, consultant du dossier) créent toujours une version figée.
- Un membre `codir` d'un autre espace ne peut pas créer de version figée dans cet espace (isolation entre entreprises).
- Un `contributeur` ne peut pas créer de version figée (refus base).
- Validation transversale (dans cette REF) : sur une roadmap transversale, le figement est refusé tant que tous les CODIR des directions contributrices n'ont pas validé l'élaboration ; il devient possible quand tous ont validé ; un seul CODIR contributeur manquant laisse le figement impossible.
- Après une validation, toute modification de la roadmap transversale remet les validations à zéro : le figement redevient impossible tant que tous les CODIR contributeurs n'ont pas revalidé.
- Sur une roadmap propre à un CODIR (non transverse), le figement reste possible sans validation collective.

### Questions ouvertes et blocages

- **Blocage de planification** : revue critique à écrire ; revue sensible requise (changement de droit) et pas de résultat disponible ; story non approuvée ; aucune autorisation de planifier.
- **Questions ouvertes** : aucune question métier ouverte ; reste la mise en œuvre du « sa propre roadmap » (la version figée ne porte pas de direction) à traiter en revue critique et au plan.
