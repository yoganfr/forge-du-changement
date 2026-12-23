# Story REF-7b.10 — Création d'une version figée par le CODIR et validation transversale

Dernière mise à jour : **23 décembre 2026**, 23 h 30 (Europe/Paris)

Contexte : nouvelle entrée **EPIC 3 · REF-7b.10** de `docs/backlog.md`. Sujet de droits ouvert par la recette écran de REF-7b.9 (23 décembre 2026, étape 7) : un membre CODIR ne peut pas créer sa version figée de roadmap. Point déjà signalé comme « à arbitrer, hors périmètre des 8 écarts » les 21 et 23 décembre 2026.

## Story — révision 1

| Ligne | État |
|---|---|
| Story | révision 1, **en préparation** (revues critique et sensible écrites, ni approbation) |
| Revue critique | **écrite pour la révision 1** — aucun blocage ouvert. Elle n'est pas l'approbation. |
| Revue sensible | **écrite pour la révision 1** — aucun blocage ouvert. Exception de forme : réalisée par Pi sur demande explicite du PO (« Ici, par Pi », 23 décembre 2026). Elle n'est pas l'approbation. |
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

- **Blocage de planification restant** : story non approuvée (aucune phrase d'approbation) et aucune autorisation de planifier. Aucun blocage de revue ouvert.
- **Questions ouvertes** : aucune question métier ouverte. Restent deux points de mise en œuvre à régler au plan : le stockage des validations transversales (et leur remise à zéro) et la garantie côté base/API que le CODIR ne fige que sa direction.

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
