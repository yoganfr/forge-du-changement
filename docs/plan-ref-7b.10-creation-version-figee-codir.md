# Story REF-7b.10 — Création d'une version figée par le CODIR et validation transversale

Dernière mise à jour : **23 décembre 2026**, 23 h 33 (Europe/Paris)

Contexte : nouvelle entrée **EPIC 3 · REF-7b.10** de `docs/backlog.md`. Sujet de droits ouvert par la recette écran de REF-7b.9 (23 décembre 2026, étape 7) : un membre CODIR ne peut pas créer sa version figée de roadmap. Point déjà signalé comme « à arbitrer, hors périmètre des 8 écarts » les 21 et 23 décembre 2026.

## Story — révision 1

| Ligne | État |
|---|---|
| Story | révision 1, **approuvée**. Phrase du 23 décembre 2026 : « J'approuve la story REF-7b.10, révision de story 1. » |
| Revue critique | **écrite pour la révision 1** — aucun blocage ouvert. Elle n'est pas l'approbation. |
| Revue sensible | **écrite pour la révision 1** — aucun blocage ouvert. Exception de forme : réalisée par Pi sur demande explicite du PO (« Ici, par Pi », 23 décembre 2026). Elle n'est pas l'approbation. |
| Autorisation de planifier | **donnée** pour la story révision 1. Phrase du 23 décembre 2026 (même message que l'approbation, nommant REF-7b.10 et la révision de story 1) : « on peut plan ». |
| Plan technique | **rédigé — révision 1**, ci-dessous. Non autorisé pour le code. |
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
7. **Notion de projet transverse / roadmap transversale.** Précision libre : « en fait "projets transverses" dans le sélecteur n'est pas une direction spéciale mais la notification que le projet ne concerne pas une Direction seulement mais minimum deux (donc en transversalité) ». Conséquence : un projet est transverse dès qu'il a au moins une direction co-pilote (`directions_contributrices` non vide — même critère que `ProjectSelector` et `buildReviewAudience`) ; une roadmap est transversale dès qu'elle contient au moins un tel projet ; les valideurs sont les membres CODIR des directions contributrices de ces projets.

### Problème

L'écran de la roadmap propose le bouton « Figer la roadmap en cours » à tout utilisateur qui édite la roadmap, y compris au membre CODIR. Mais la base refuse l'enregistrement : la création de la version figée est réservée en pratique à superadmin, admin de l'espace et consultant du dossier. Le cas normal métier — le CODIR fige sa roadmap et ouvre sa revue — échoue donc sans intervention d'un admin ou d'un consultant.

### Valeur

Le CODIR propriétaire de sa roadmap peut la figer lui-même et ouvrir sa revue, comme la méthodologie le prévoit ; l'admin de l'espace, le consultant du dossier et le superadmin restent en soutien / dépannage. Le parcours normal du cycle de revue devient faisable de bout en bout par le CODIR.

### Faits sourcés

- **Règles métier** (`docs/regles-metier-perimetre-droits-revue.md` et `docs/doxa-metier-la-forge-du-changement.md`) :
  - doxa §4.2 : le **codir** possède sa roadmap et lance la revue vers ses N-1 ; doxa §8 : le CODIR ouvre la revue sur la roadmap figée après la réunion réelle de partage de la V1.
  - référence unique §2 : **Validation CODIR d'une roadmap transversale avant figement (décision du 23 décembre 2026)** ; §22 : qui peut ouvrir une revue = `codir` (sa roadmap), `pilote`, `admin`, `superadmin` (et consultant selon les droits du dossier) ; préalable métier : réunion réelle de partage de la V1.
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
  - `src/ProjectSelector.tsx` : « Projet transverse dès qu'au moins une direction co-pilote est sélectionnée (même périmètre DB) » (`directions_contributrices` non vide) ; « Projets transverses » est un filtre d'affichage, pas une direction spéciale. `src/lib/openReviewAudience.ts` : une version est dite transverse dès qu'un projet de la version figée a `directions_contributrices` non vide. `src/MaturityRoadmap.tsx` : le périmètre roadmap est restreint à `users.direction_id` pour `codir`, `contributeur` et `pilote` (`resolveMemberDirectionId`, `getRoadmapEligibleProjectsForRestrictedMember`).
  - L'erreur s'affiche aujourd'hui dans la ligne de retour de la barre des versions (`snapshotFeedback`), pas encore en rouge clignotant (remarque d'affichage relevée en recette, traitée séparément).
- **Base ↔ règles** : `docs/regles-metier-perimetre-droits-revue.md` §24 définit le CODIR owner par `created_by` + rôle `codir`, ce que la base porte déjà avec `is_snapshot_owner` ; seule l'entrée en matière (création du snapshot et de ses éléments) lui est fermée.

### Hypothèses (restantes)

- Un membre CODIR fige **sa propre roadmap** (celle de sa direction), pas celle d'un autre CODIR ; le **pilote** fige la roadmap qu'il voit à l'écran (aujourd'hui restreint à `users.direction_id` comme CODIR/contributeur).
- Un projet est **transverse** dès qu'il a au moins une direction co-pilote (`directions_contributrices` non vide) ; une **roadmap transversale** est une roadmap contenant au moins un projet transverse. Les valideurs sont tous les membres `codir` des directions contributrices (`users.direction_id` dans `directions_contributrices`).
- La validation collective conditionne le figement d'une roadmap transversale **pour tout rôle autorisé à figer** (CODIR, pilote, admin de l'espace, consultant du dossier, superadmin).
- Il n'existe pas de table « roadmap transversale » : la transversalité se lit sur les projets (`directions_contributrices`) ; le stockage des validations et leur remise à zéro sont à définir au plan.
- Les rôles actuellement autorisés à créer une version figée (superadmin, admin de l'espace, consultant du dossier) restent inchangés.
- Le CODIR créateur devient CODIR owner par la fonction `is_snapshot_owner` déjà en base, sans nouvelle fonction de droit.
- L'affichage des erreurs en rouge clignotant relève des remarques d'affichage hors sujet.

### Points à valider

Réponses 1 à 7 consignées : rôles = CODIR + pilote ; le CODIR fige sa propre roadmap ; validation transversale dans le périmètre, portant sur l'élaboration avant figement et avant soumission aux N-1 ; valideurs = CODIR des directions contributrices ; remise à zéro à toute modification ; transversalité lue sur `directions_contributrices`. Plus aucune question métier ouverte ; reste à régler au plan :

1. **Stockage des validations transversales et remise à zéro** : pas de table dédiée aujourd'hui ; définir au plan l'objet (par direction / CODIR / roadmap) et ce qui déclenche la remise à zéro.
2. **Mise en œuvre du « sa propre roadmap »** : la version figée ne porte pas de direction ; garantir côté base/API que le CODIR ne fige que sa direction (critère ajouté).

### Incréments (proposés)

1. **Ouvrir la création de version figée** au membre CODIR (sa propre roadmap) et au pilote — snapshot et ses éléments — en conservant les rôles actuels (superadmin, admin de l'espace, consultant du dossier).
2. **Le CODIR créateur reconnu comme CODIR owner** de sa campagne : réutiliser `is_snapshot_owner` / `can_manage_snapshot_review` déjà en base ; l'admin, le consultant et le superadmin restent en dépannage, les autres CODIR ne gèrent pas.
3. **Parcours écran du CODIR** : figer sa roadmap puis ouvrir sa revue, sans message d'échec.
4. **Validation CODIR transversale avant figement** (dans cette REF) : pour une roadmap contenant au moins un projet transverse, chaque CODIR des directions contributrices valide l'élaboration ; tant que tous n'ont pas validé, le figement est refusé pour tout rôle ; toute modification du contenu remet les validations à zéro ; une fois toutes les validations acquises, figement puis ouverture de la revue vers les N-1.

### Critères (vérifiables à l'écran, dans les données ou par test)

- Un membre `codir` connecté sur son espace clique « Figer la roadmap en cours » sur sa roadmap : la version figée et ses éléments sont enregistrés en base ; plus de message « Impossible de créer le snapshot roadmap ».
- Le CODIR créateur peut ensuite ouvrir sa revue, inviter des participants, puis fermer / rouvrir sa campagne (comportement déjà porté par `can_manage_snapshot_review`).
- Un autre membre `codir` du même espace, non créateur, ne gère pas la campagne (mêmes règles que celles livrées par REF-7b.9).
- Un `pilote` peut créer une version figée de roadmap.
- Un membre `codir` ne peut pas créer une version figée contenant des éléments hors de sa direction (refus côté base/API, pas seulement bouton masqué).
- Les rôles actuels (superadmin, admin de l'espace, consultant du dossier) créent toujours une version figée.
- Un membre `codir` d'un autre espace ne peut pas créer de version figée dans cet espace (isolation entre entreprises).
- Un `contributeur` ne peut pas créer de version figée (refus base).
- Validation transversale (dans cette REF) : sur une roadmap transversale, le figement est refusé à tout rôle autorisé (y compris pilote, admin, consultant, superadmin) tant que tous les CODIR des directions contributrices n'ont pas validé l'élaboration ; il devient possible quand tous ont validé ; un seul CODIR contributeur manquant laisse le figement impossible.
- Après une validation, toute modification de la roadmap transversale (ajout, modification ou retrait d'un chantier, d'un jalon ou d'un projet) remet les validations à zéro : le figement redevient impossible tant que tous les CODIR contributeurs n'ont pas revalidé.
- Sur une roadmap sans projet transverse, le figement reste possible sans validation collective.

### Questions ouvertes et blocages

- **Aucun blocage ouvert** : revues critique et sensible écrites, story révision 1 approuvée (phrase citée), plan révision 1 rédigé ci-dessous, autorisation de planifier citée. **Autorisation de coder non donnée.**
- **Questions ouvertes** : aucune question métier ouverte. Les deux points de mise en œuvre (stockage des validations et remise à zéro ; garantie base/API que le CODIR ne fige que sa direction) sont traités par le plan ci-dessous.

### Revue critique — révision 1

Résultat : **aucun blocage**. La story révision 1 peut être soumise à l'approbation, puis à la revue sensible (obligatoire : droit + transverse). Cette revue ne l'approuve pas.

Contrôle :
- Les 7 réponses du PO (dont la précision sur « Projets transverses ») sont tracées, sans accord implicite.
- Correction intégrée avant résultat — **définition transverse** : un projet est transverse dès qu'il a au moins une direction co-pilote (`directions_contributrices` non vide, même critère que `ProjectSelector` et `buildReviewAudience`) ; une roadmap est transversale dès qu'elle en contient un ; la règle est consignée dans la référence unique §2 (« Validation CODIR d'une roadmap transversale avant figement », décision du 23 décembre 2026).
- Correction intégrée avant résultat — **critères** : ajout du refus base/API de figer hors de sa direction (masquer un bouton n'est pas un contrôle d'accès) ; la validation collective s'applique au figement d'une roadmap transversale quel que soit le rôle qui fige ; remise à zéro à toute modification de contenu.
- Correction intégrée avant résultat — **périmètre pilote** : la story note qu'aujourd'hui l'écran restreint aussi le pilote à `users.direction_id` ; il fige la roadmap qu'il voit, pas toutes les roadmaps de l'espace.
- Points laissés à la revue sensible : nouvelles règles d'écriture en base (INSERT snapshot + items ; stockage des validations transversales et remise à zéro), isolation entre entreprises, portée du droit pour les rôles de dépannage.
- Limites hors périmètre : interface et affichage des erreurs en rouge clignotant, déplacement du workflow CODIR dans l'onglet « Feedbacks Roadmap », refonte graphique (remarques d'affichage de recette).

### Revue sensible — révision 1

Résultat : **aucun blocage** de droits, d'isolation entre entreprises ou de règle transverse. Cette revue ne vaut pas approbation. Exception de forme : la règle demande une conversation distincte ; le PO a demandé explicitement à Pi de la faire ici le 23 décembre 2026 (« Ici, par Pi »), Pi étant sa référence unique et sans second agent disponible.

Contrôle :

- **Création de version figée** : ouvrir l'INSERT `roadmap_snapshots` et `roadmap_snapshot_items` au `codir` et au `pilote` reste **borné au workspace de l'auteur** (`users.workspace_id` / `current_member_workspace_id()` ; rôle `codir`, ou rôle `pilote` du même workspace) ; aucune ouverture inter-entreprises. Les rôles de dépannage (superadmin, admin de l'espace, consultant du dossier) gardent leur portée workspace actuelle. `is_snapshot_owner` vérifie déjà créateur + rôle `codir` + même workspace : le CODIR créateur devient owner sans nouvelle fonction.
- **« Sa propre roadmap » (CODIR)** : la version figée ne porte pas de direction ; un contrôle **base/API** est requis (pas seulement le bouton masqué) pour refuser qu'un CODIR crée une version avec des éléments hors de sa direction (`users.direction_id` face aux projets des chantiers/jalons figés). Le `pilote` reste borné au workspace, conformément à son rôle (« voit et peut modifier toutes les roadmaps de l'entreprise ») ; l'écran le restreint aujourd'hui à sa direction (constat inchangé).
- **Validation transversale** : la liste des valideurs ne doit pas venir du client ; elle se déduit **côté serveur** des projets réels des éléments figés (`directions_contributrices` non vide) et des membres `codir` du même workspace dont `users.direction_id` figure dans ces directions. Un CODIR ne valide que pour sa propre direction, dans son workspace. Cas limite à traiter au plan : direction contributrice sans membre CODIR (aucun valideur à attendre pour cette direction). La validation n'ouvre aucun droit d'édition sur la roadmap du voisin (doxa §4.3).
- **Condition de figement** : le blocage « tant que tous les CODIR contributeurs n'ont pas validé » doit être porté par la **base** (policy ou trigger à l'INSERT du snapshot), pas seulement par l'écran, et s'appliquer à **tout rôle** autorisé à figer (CODIR, pilote, admin, consultant, superadmin) ; sinon un appel direct à l'API contournerait la validation. Les validations et leur remise à zéro (toute modification d'un chantier, jalon ou projet de la roadmap) doivent être stockées et invalidées côté base, jamais déduites du client.
- **Nouvelle donnée sensible** : le stockage des validations transversales (table ou colonnes) aura des policies RLS explicites (lister `pg_policy` avant, supprimer/recréer, retour arrière SQL dans la migration ; règles 2 à 4 de `docs/regles-securite-codage.md`), réutiliser les helpers existants, aucune clé de service côté client.
- **Isolation et lecture** : les validations ne sont lisibles que dans le workspace concerné (au minimum CODIR du workspace et rôles de dépannage ; le détail se règle avec les policies au plan). Aucune donnée d'une autre entreprise.
- **Contributeur** : aucun droit de création ni de validation (refus base).

---

## Plan technique — révision 1

Ce plan couvre la story révision 1. Il n'est pas autorisé pour le code. Il suit les décisions PO consignées le 23 décembre 2026 et les deux revues (aucun blocage ouvert).

### 1. Décisions PO (23 décembre 2026)

| # | Sujet | Décision | Action |
|---|-------|----------|--------|
| 1 | Rôles autorisés à créer une version figée | CODIR + pilote, en plus de superadmin, admin de l'espace, consultant du dossier | Migration policies INSERT snapshots + items + API/UI |
| 2 | « Sa propre roadmap » | Un CODIR fige sa direction ; le pilote la roadmap qu'il voit (workspace, écran restreint à sa direction aujourd'hui) | Colonne `roadmap_snapshots.direction_id` + policy + trigger |
| 3 | Validation transversale | Incluse dans REF-7b.10 : un projet est transverse dès qu'il a au moins une direction co-pilote (`directions_contributrices` non vide) ; une roadmap est transversale dès qu'elle contient un tel projet | Nouvelle table + fonctions + garde-fou |
| 4 | Moment | Validation de l'élaboration **avant figement**, donc avant la soumission aux N-1 (revue) | Garde-fou à l'INSERT des items + UI |
| 5 | Valideurs | Tous les CODIR des directions contributrices (direction porteuse + directions nommées dans `directions_contributrices`) | Fonction serveur de calcul des valideurs |
| 6 | Revalidation | Toute modification du contenu remet à zéro | Empreinte de contenu recalculée, comparée à l'enregistrement et au figement |

### 2. Périmètre et fichiers pressentis

- **Base** : nouvelle migration `supabase/migrations/` (nom horodaté au moment du code, ex. `..._ref_7b10_snapshot_codir_transverse.sql`), avec le SQL de retour arrière écrit dans le fichier à côté des changements (règle 4 de `docs/regles-securite-codage.md`). Policies listées avant remplacement (`pg_policy`), recréées sans doublon ; helpers et triggers `SECURITY DEFINER`, `search_path = ''`, exécution révoquée pour `PUBLIC`/`anon`, RPC autorisées aux personnes connectées seulement.
- **Fichiers code** : `src/lib/api/roadmapSnapshots.ts` (type + `direction_id`), nouveau `src/lib/api/roadmapValidations.ts` (état des validations et enregistrement), `src/MaturityRoadmap.tsx` (statut de validation, accès aux roadmaps transverses à valider, blocage du bouton Figer).
- **Vérifications** : `npx tsc --noEmit`, `npm test`, `npm run build`, tests SQL/RLS via MCP Supabase, recette écran.
- **Docs** : référence unique déjà mise à jour (§2, 23 décembre 2026) ; `docs/backlog.md` et `docs/pi.md` à mettre à jour après livraison.

### 3. Plan technique par volet

#### Volet 1 — Droit de création et « sa propre roadmap »

- **Colonne** : `roadmap_snapshots.direction_id uuid NULL REFERENCES public.directions(id) ON DELETE SET NULL` — direction de la roadmap figée. Les versions existantes (toutes créées par admin/consultant le 23 déc. 2026) restent `NULL` (aucune reprise de données nécessaire).
- **Helpers** (SECURITY DEFINER, `search_path = ''`) :
  - `is_workspace_codir(p_workspace_id uuid)` : `users.workspace_id = p_workspace_id AND role = 'codir' AND status = 'actif'` pour `current_app_user_id()` ;
  - `is_workspace_pilote(p_workspace_id uuid)` : même chose avec `role = 'pilote'`.
- **Policies INSERT `roadmap_snapshots`** (remplacent `roadmap_snapshots_insert`) : `is_platform_superadmin()` OU `is_workspace_org_admin(workspace_id)` OU `has_workspace_consultant_access(workspace_id)` OU `is_workspace_pilote(workspace_id)` OU (`is_workspace_codir(workspace_id)` ET `direction_id = (direction de l'utilisateur courant)`).
- **Policies INSERT `roadmap_snapshot_items`** (remplacent `roadmap_snapshot_items_insert`) : vrai si le snapshot existe dans le même workspace et l'auteur est superadmin / admin de l'espace / consultant du dossier / pilote du workspace / CODIR du workspace propriétaire (`created_by = current_app_user_id()` et `direction_id = sa direction`).
- **Trigger `BEFORE INSERT` sur `roadmap_snapshot_items`** (ligne) : identifier le projet réel de l'élément (`chantier` → `chantiers.projet_id` ; `jalon` → `jalons.projet_id` ou via `chantiers.projet_id`) ; refuser si source introuvable, projet hors du workspace du snapshot, ou snapshot créé par un CODIR avec `projet.direction_id ≠ snapshot.direction_id`. Ce contrôle couvre aussi les appels API directs.
- **Policy DELETE `roadmap_snapshots`** : suppression autorisée uniquement pour une version **vide en brouillon** (`status = 'draft'`, aucun item) par son créateur ou un rôle autorisé à créer, pour que le nettoyage déjà présent dans `createRoadmapSnapshot` (suppression du snapshot vide après échec des items) fonctionne. Aucune suppression d'une version garnie.
- **API/UI** : `createRoadmapSnapshot` reçoit `directionId` et l'insère ; `persistFreezeRoadmapSnapshot` passe `memberDirectionId` pour un CODIR et un pilote (direction affichée), `null` pour admin / consultant / superadmin (vue consolidée de l'espace). `RoadmapSnapshot` expose `direction_id`.

#### Volet 2 — Validation CODIR transversale avant figement

- **Définition serveur** : projet éligible à la roadmap = `type = 'BUILD' AND selected_for_transfo AND dg_validated_transfo` (même critère que `getRoadmapEligibleProjects`) ; projet transverse = éligible avec `jsonb_array_length(coalesce(directions_contributrices,'[]')) > 0`. Roadmap d'une direction = projets éligibles de la direction + leurs chantiers + leurs jalons.
- **Nouvelle table `public.roadmap_elaboration_validations`** : `id uuid pk`, `workspace_id uuid not null` (FK workspaces), `direction_id uuid not null` (FK directions — la roadmap validée), `validator_user_id uuid not null` (FK users), `validator_direction_id uuid not null` (FK directions — direction du valideur), `content_fingerprint text not null`, `validated_at timestamptz not null default now()`, `UNIQUE (direction_id, validator_user_id)`. RLS activée.
- **Fonctions serveur** :
  - `roadmap_direction_is_transverse(p_direction_id uuid)` : vrai si la direction a au moins un projet transverse éligible.
  - `roadmap_direction_fingerprint(p_workspace_id uuid, p_direction_id uuid)` : empreinte `md5` stable de l'état de la roadmap de la direction (projets éligibles + chantiers + jalons, lignes complètes `to_jsonb` triées par id). Toute modification change l'empreinte ; une validation enregistrée avec une autre empreinte ne compte plus (**remise à zéro sans suppression**).
  - `roadmap_direction_required_validators(p_direction_id uuid)` : renvoie les comptes `users.id` des **CODIR actifs** du workspace de la direction : ceux de la direction porteuse + ceux des directions du workspace dont le **nom** correspond (comparaison normalisée, sans casse ni espaces) à une entrée de `directions_contributrices` des projets transverses éligibles de la direction. Note : `directions_contributrices` contient des **noms** de directions (ex. « Direction IT » constaté en base), pas des identifiants ; une entrée sans direction correspondante dans l'espace n'attend aucun valideur (cas limite consigné en revue sensible).
  - `roadmap_validation_state(p_direction_id uuid)` : renvoie en `jsonb` la transversalité, l'empreinte courante et la liste des valideurs attendus avec `validated` (vrai seulement si une ligne existe avec l'empreinte courante), `validated_at`, nom/email. Lecture autorisée aux rôles du workspace (CODIR, pilote, admin), au consultant du dossier et au superadmin ; refus sinon.
  - `register_roadmap_validation(p_direction_id uuid)` : vérifie que l'appelant est un CODIR actif du workspace et figure dans les valideurs attendus de la direction ; calcule l'empreinte courante côté serveur ; insère ou met à jour sa ligne (`ON CONFLICT (direction_id, validator_user_id)`) ; renvoie l'état. Aucune écriture directe sur la table (aucune policy INSERT/UPDATE/DELETE pour `authenticated`).
- **Garde-fou de figement** : trigger `AFTER INSERT` **de niveau instruction** sur `roadmap_snapshot_items` (table de transition `NEW TABLE`) : pour chaque direction représentée par un projet des éléments insérés, si `roadmap_direction_is_transverse(direction)` est vrai, exiger pour **tous** les valideurs attendus une ligne de validation dont l'empreinte égale l'empreinte courante. Sinon lever une exception au message clair (« Figement impossible : la validation de l'élaboration de la roadmap transversale n'est pas complète »). Ce garde-fou s'applique **à tout rôle** qui fige (CODIR, pilote, admin, consultant, superadmin) et ne peut pas être contourné par un appel API direct. La suppression de la version vide (volet 1) assure le nettoyage en cas d'échec.
- **Policies RLS** : SELECT sur `roadmap_elaboration_validations` limitée au workspace de la roadmap et aux rôles CODIR, pilote, admin de l'espace, consultant du dossier, superadmin ; contributeur exclu ; aucune policy d'écriture directe.
- **Rollback** : bloc SQL de retour arrière dans la migration (drop trigger/fonctions/table/colonne, restauration des policies INSERT précédentes).

#### Volet 3 — Écrans et API

- **`src/lib/api/roadmapValidations.ts`** : `getRoadmapValidationState(directionId)` (RPC `roadmap_validation_state`), `validateRoadmapElaboration(directionId)` (RPC `register_roadmap_validation`), types associés.
- **Écran roadmap — statut et figement** (`src/MaturityRoadmap.tsx`) :
  - dans « Gestion des versions & revue », si la roadmap affichée est transversale, afficher l'état de validation : valideurs attendus, validés / en attente, avec message clair ;
  - le bouton « Figer la roadmap en cours » est désactivé tant que tous les CODIR contributeurs n'ont pas validé (la base refuse de toute façon) ; pour admin / consultant / superadmin (vue consolidée), afficher l'état par direction concernée et bloquer tant qu'une direction transversale n'est pas complète ;
  - l'état est rechargé après toute validation et avant de figer pour refléter la remise à zéro après modification.
- **Écran roadmap — valider une roadmap transverse** : pour un membre CODIR dont la direction est listée dans `directions_contributrices` d'un projet transverse d'une autre direction, ajouter dans le panneau « Gestion des versions & revue » une section « Roadmaps transverses à valider » listant les directions concernées ; ouvrir la roadmap de la direction porteuse en lecture seule (mêmes composants, `readOnly`, données de la direction via `getRoadmapEligibleProjectsForDirection` + chantiers + jalons ; lecture autorisée par les policies workspace existantes) avec un bandeau et le bouton « Valider l'élaboration ». La validation n'ouvre aucun droit d'édition sur la roadmap du voisin.
- **Erreurs** : le message d'échec de figement reste affiché dans le retour de la barre des versions (l'affichage en rouge clignotant relève des remarques d'affichage, hors REF-7b.10).

### 4. Ordre de mise en œuvre proposé

1. **Lot 1 — Droits de création et « sa propre roadmap »** (volet 1) : migration + API `direction_id` + tests SQL/RLS. Vérifie que le CODIR fige sa roadmap non transverse, que le pilote fige, que les rôles actuels continuent, que le hors-direction et le hors-workspace sont refusés, que le contributeur est refusé.
2. **Lot 2 — Validation transversale** (volet 2) : migration (table, fonctions, RPC, trigger de figement, RLS) + tests SQL/RLS. Vérifie valideurs attendus, empreinte, remise à zéro, refus de figement incomplet pour tout rôle, contournement API refusé.
3. **Lot 3 — Écrans** (volet 3) : API + MaturityRoadmap (statut, blocage du bouton, vue lecture seule pour valider) + `tsc` / tests / build + recette écran.
4. **Lot 4 — Documentation et recette** : mise à jour `docs/backlog.md`, `docs/pi.md`, historique de session selon template ; recette écran des critères de la story.

Chaque lot respecte les 8 règles de `docs/regles-securite-codage.md` ; pas de correctif « au passage » hors périmètre.

### 5. Tests et vérifications attendus

- **SQL / RLS (MCP Supabase)** :
  - `codir` du workspace crée un snapshot avec `direction_id` = sa direction + ses items : accepté ; hors de sa direction : refusé ; autre workspace : refusé ;
  - `pilote` du workspace : accepté ; autre workspace : refusé ; `contributeur` : refusé ;
  - admin de l'espace / consultant du dossier / superadmin : comportement actuel conservé ;
  - roadmap transversale : figement refusé tant que tous les CODIR valideurs attendus n'ont pas une validation à l'empreinte courante ; accepté quand tous ont validé ; refusé de nouveau après modification d'un chantier / jalon / projet (empreinte changée) ; refusé pour admin / pilote / consultant / superadmin aussi tant que ce n'est pas complet ;
  - un CODIR non valideur (direction non contributrice) ne peut pas valider (RPC refusée) ; un contributeur ne peut pas valider ; lecture des validations limitée au workspace et aux rôles autorisés ;
  - suppression d'une version vide en brouillon par son créateur : acceptée ; version garnie : refusée.
- **Vitest / build** : tests ciblés sur les helpers ajoutés (fonction pure côté client pour les directions à valider, libellés d'état) ; `npx tsc --noEmit`, `npm test`, `npm run build`.
- **Recette écran** : `recette-codir@yopmail.com` fige sa roadmap (« Ma direction », World Company) sans erreur ; statut de validation transversale affiché ; validation par un CODIR contributeur (ou par le CODIR porteur selon la donnée de test) ; bouton Figer bloqué puis débloqué ; modification d'un jalon → validations remises à zéro ; pilote peut figer ; contributeur ne voit aucune action.
- **Non-régression** : ouverture de revue, gestion des participants et arbitrage (REF-7b.9) inchangés ; les snapshots existants restent lisibles.

### 6. Points de vigilance et limites

- `directions_contributrices` stocke des **noms** de directions : la correspondance valideur ↔ direction se fait sur le nom normalisé ; conséquence : renommer une direction contributrice peut faire perdre la correspondance (limite connue, pas de migration des noms en identifiants dans ce lot).
- Une direction contributrice sans membre CODIR actif (ou un nom sans direction correspondante) n'a aucun valideur à attendre : le figement n'est pas bloqué par elle.
- La validation transversale vise l'élaboration de la roadmap de la direction porteuse ; elle ne donne aucun droit d'édition sur la roadmap d'un voisin.
- Hors périmètre : affichage des erreurs en rouge clignotant, déplacement du workflow CODIR dans « Feedbacks Roadmap », refonte graphique, notifications.

### 7. Références

- Décisions PO du 23 décembre 2026 : ce fichier (réponses 1 à 7) et `docs/regles-metier-perimetre-droits-revue.md` §2 (Validation CODIR d'une roadmap transversale avant figement).
- Règles métier : référence unique §2, §18, §22, §24, §26 ; doxa §4.2, §4.3, §8.
- Sécurité : `docs/regles-securite-codage.md` ; `docs/plan-suite-apres-owasp.md`.
- Existant : `docs/supabase-roadmap-snapshots.sql`, migration `supabase/migrations/20261221062700_ref_7b9_review_cycle_rules.sql`.
- Workflow : `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md`.
