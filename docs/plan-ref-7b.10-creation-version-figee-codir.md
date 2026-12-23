# Story REF-7b.10 — Création d'une version figée par le CODIR, validation transversale et directions contributrices par identifiants

Dernière mise à jour : **23 décembre 2026**, 23 h 51 (Europe/Paris)

Contexte : nouvelle entrée **EPIC 3 · REF-7b.10** de `docs/backlog.md`. Sujet de droits ouvert par la recette écran de REF-7b.9 (23 décembre 2026, étape 7) : un membre CODIR ne peut pas créer sa version figée de roadmap. Point déjà signalé comme « à arbitrer, hors périmètre des 8 écarts » les 21 et 23 décembre 2026.

## Story — révision 3

| Ligne | État |
|---|---|
| Story | révision 3, **en préparation** (corrections du 23 décembre 2026 : pilote responsable de sa campagne à chaque étape + corrections issues de la revue du plan). L'approbation de la révision 2 et son autorisation de planifier sont suspendues par ce changement de droit. |
| Revue critique | **écrite pour la révision 3** — aucun blocage ouvert. Les résultats des révisions 1 et 2 restent historiques. Elle n'est pas l'approbation. |
| Revue sensible | **écrite pour la révision 3** — aucun blocage ouvert. Exception de forme : réalisée par Pi (référence unique du PO, sans autre agent). Elle n'est pas l'approbation. |
| Autorisation de planifier | **suspendue** : donnée pour la révision 2, ne couvre pas la révision 3. |
| Plan technique | **rédigé — révision 3** (corrections intégrées à la demande du PO du 23 décembre 2026 : « ok pour intégrer les corrections »). **Non autorisé pour le code.** Plans révisions 1 et 2 historiques et suspendus. |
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
8. **Stockage des directions contributrices (question de vigilance 1).** Question du PO : « quel est le meilleur standard en la matière à l'heure actuelle sur des saas équivalent du marché ? » — Réponse : identifiants stables + table de liaison, jamais le nom comme clé. Choix du PO : **migrer vers les identifiants dans REF-7b.10** — table de liaison par identifiants (`projet_directions_contributrices`), reprise des données existantes, sélecteur de projets et audience de revue adaptés.
9. **Noms orphelins (question de vigilance 2).** Choix « 1 » : **créer la direction manquante** pour chaque nom de direction contributrice sans direction correspondante (ex. « Direction IT » chez World Company), puis rattacher l'entrée à son identifiant. Précision du PO : « toute la base n'est qu'une base de test, ce ne sont pas de vraies données client ».
10. **Direction co-pilote sans CODIR actif (question de vigilance 3).** Choix : **bloquer avec dérogation tracée**. Le figement reste refusé tant qu'une direction contributrice n'a pas au moins un **CODIR actif** ; l'admin de l'espace, le consultant du dossier ou le superadmin peut accorder une dérogation exceptionnelle, tracée (qui, quand, quelle direction).
11. **Périmètre du pilote (question de vigilance 4).** Choix « Aligner le pilote sur la règle » : le pilote voit et peut modifier **toutes les roadmaps de son entreprise** (comme la règle le dit) et peut donc figer toutes les roadmaps de son espace ; son écran n'est plus restreint à sa direction. Changement de comportement et de périmètre → story révision 2.
12. **CODIR porteur (question de vigilance 5).** Réponse libre : « par définition, si c'est une roadmap transversale, toutes les directions et leurs représentants humains CODIR sont co-porteuses de cette roadmap transverse ». Conséquence : la validation transversale exige l'accord des CODIR actifs de **toutes les directions co-porteuses** — direction porteuse comprise — et une direction co-porteuse sans CODIR actif déclenche le blocage avec dérogation tracée.
13. **Pilote à chaque étape (revue du plan, 23 décembre 2026).** Phrase du PO : « le pilote doit avoir le droit d'intervenir à chaque étape, donc corrige ça ». Conséquence : le pilote qui crée une version figée est **responsable de sa campagne**, comme le CODIR owner — ouvrir la revue, inviter/retirer les participants tant que non soumis, fermer/rouvrir la campagne — et conserve ses droits d'arbitrage en soutien. Les règles REF-7b.9 restent inchangées pour les campagnes créées par un CODIR (un pilote non créateur ne les gère pas).

### Problème

L'écran de la roadmap propose le bouton « Figer la roadmap en cours » à tout utilisateur qui édite la roadmap, y compris au membre CODIR. Mais la base refuse l'enregistrement : la création de la version figée est réservée en pratique à superadmin, admin de l'espace et consultant du dossier. Le cas normal métier — le CODIR fige sa roadmap et ouvre sa revue — échoue donc sans intervention d'un admin ou d'un consultant. S'y ajoutent deux écarts constatés le 23 décembre 2026 : le pilote, qui doit voir toutes les roadmaps de l'entreprise, est restreint à sa direction à l'écran ; les directions contributrices d'un projet transverse sont stockées par **nom** et non par identifiant (risque de lien perdu au renommage, entrées orphelines sans direction correspondante).

### Valeur

Le CODIR propriétaire de sa roadmap peut la figer lui-même et ouvrir sa revue, comme la méthodologie le prévoit ; le pilote voit et fige toutes les roadmaps de son entreprise ; une roadmap transversale n'est figée qu'après validation de **toutes les directions co-porteuses** par leurs CODIR actifs (ou dérogation tracée), avec un lien aux directions fiables par identifiant. L'admin de l'espace, le consultant du dossier et le superadmin restent en soutien / dépannage. Le parcours normal du cycle de revue devient faisable de bout en bout par le CODIR.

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
  - `src/ProjectSelector.tsx` : « Projet transverse dès qu'au moins une direction co-pilote est sélectionnée (même périmètre DB) » (`directions_contributrices` non vide) ; « Projets transverses » est un filtre d'affichage, pas une direction spéciale. `src/lib/openReviewAudience.ts` : une version est dite transverse dès qu'un projet de la version figée a `directions_contributrices` non vide. `src/MaturityRoadmap.tsx` : le périmètre roadmap est restreint à `users.direction_id` pour `codir`, `contributeur` et `pilote` (`resolveMemberDirectionId`, `getRoadmapEligibleProjectsForRestrictedMember`) — écart avec la règle du pilote (« voit et peut modifier toutes les roadmaps de l'entreprise »).
  - `projets.directions_contributrices` est un jsonb de **noms** de directions (constaté en base : deux projets de « Ma direction » listent « Direction IT », alors qu'aucune direction de ce nom n'existe dans cet espace) ; la direction `Projets transverses` (`is_transverse = true`) existe à part dans le sélecteur. `src/ProjectSelector.tsx` enregistre et relit ces noms (sélection de directions co-pilotes par nom).
  - Base de test vérifiée le 23 décembre 2026 (MCP) : une seule valeur distincte dans `directions_contributrices` pour toute la base — « Direction IT » (workspace World Company), sans direction correspondante hors transverse ; la reprise crée donc une seule direction « Direction IT » et rattache les 2 projets. Les directions `is_transverse = true` ne servent pas de correspondance.
- **Sécurité** : toute nouvelle table ou colonne sensible (table de liaison des directions contributrices, validations, dérogations, `roadmap_snapshots.direction_id`) devra avoir ses policies RLS explicites et son retour arrière SQL dans la migration (`docs/regles-securite-codage.md`).
  - L'erreur s'affiche aujourd'hui dans la ligne de retour de la barre des versions (`snapshotFeedback`), pas encore en rouge clignotant (remarque d'affichage relevée en recette, traitée séparément).
- **Base ↔ règles** : `docs/regles-metier-perimetre-droits-revue.md` §24 définit le CODIR owner par `created_by` + rôle `codir`, ce que la base porte déjà avec `is_snapshot_owner` ; seule l'entrée en matière (création du snapshot et de ses éléments) lui est fermée.

### Hypothèses (restantes)

- Un membre CODIR fige **sa propre roadmap** (celle de sa direction), pas celle d'un autre CODIR ; le **pilote** voit et peut modifier **toutes les roadmaps de son entreprise** (aligné sur la règle) et fige la vue consolidée de son espace.
- Les directions contributrices d'un projet transverse sont stockées par **identifiants** (table de liaison) ; la transversalité d'un projet se lit sur la présence d'au moins une direction co-pilote. Le jsonb `projets.directions_contributrices` de noms n'est plus la source de vérité : plus aucune lecture par nom.
- Une **roadmap transversale** est une roadmap contenant au moins un projet transverse. Ses directions co-porteuses = direction porteuse + directions co-pilotes. Les valideurs sont **tous les membres `codir` actifs** de ces directions.
- La validation collective conditionne le figement d'une roadmap transversale **pour tout rôle autorisé à figer** (CODIR, pilote, admin de l'espace, consultant du dossier, superadmin).
- Une direction co-porteuse **sans CODIR actif bloque le figement** ; une dérogation exceptionnelle peut être accordée par l'admin de l'espace, le consultant du dossier ou le superadmin, avec trace (qui, quand, direction). **Portée à confirmer en revue sensible / au plan** : la dérogation est rattachée à la direction concernée et au **contenu courant** (même empreinte que les validations) ; toute modification de la roadmap la remet en jeu ; si un CODIR actif est ensuite rattaché à la direction, sa validation redevient attendue.
- Les rôles actuellement autorisés à créer une version figée (superadmin, admin de l'espace, consultant du dossier) restent inchangés.
- Le CODIR créateur devient CODIR owner par la fonction `is_snapshot_owner` déjà en base, sans nouvelle fonction de droit.
- Les noms orphelins de directions contributrices créent la direction manquante dans l'entreprise (base de test sans vraies données client).
- **Pilote responsable de sa campagne** : le pilote créateur d'une version figée gère sa campagne comme le CODIR owner (`is_snapshot_owner` étendu aux rôles `codir` et `pilote` créateurs du même workspace) : ouvrir la revue, inviter/retirer les participants tant que non soumis, fermer/rouvrir. Il ne gère pas les campagnes créées par un CODIR (règle REF-7b.9 conservée) ; l'admin de l'espace, le consultant du dossier et le superadmin restent en dépannage.
- **Intégrité du figement** : le contenu figé est construit ou contrôlé **côté serveur** par rapport aux tables réelles (aucune confiance au contenu envoyé par l'écran) ; le figement passe par une **fonction serveur atomique** (autorisations, portée, éléments, empreinte et validation transversale dans une même transaction).
- **Déploiement en deux temps** pour les directions contributrices : création de la table et reprise, déploiement du code qui lit la table, puis suppression de l'ancienne colonne `projets.directions_contributrices`.
- **Suppression d'une direction encore co-pilote refusée** (`ON DELETE RESTRICT` + message) : pas de perte silencieuse de transversalité ; la suppression d'un projet retire ses liens.
- **Modèle de portage transverse inchangé** : le projet transverse reste porté par sa direction porteuse, les directions co-pilotes validant en lecture seule. L'écart avec la doxa §4.3 (« porté sur la roadmap de chaque direction concernée ») est préexistant et **hors périmètre** de REF-7b.10.
- L'affichage des erreurs en rouge clignotant relève des remarques d'affichage hors sujet.

### Points à valider

Réponses 1 à 13 consignées : rôles = CODIR + pilote ; le CODIR fige sa propre roadmap ; le pilote voit et fige toutes les roadmaps de son entreprise et, créateur, gère sa campagne ; validation transversale portée par toutes les directions co-porteuses et leurs CODIR actifs, avant le figement et avant la soumission aux N-1 ; directions contributrices par identifiants (migration + création des directions manquantes) ; une direction co-porteuse sans CODIR actif bloque, sauf dérogation tracée ; remise à zéro à toute modification. Plus aucune question métier ouverte ; points de mise en œuvre traités par le **plan révision 3** ci-dessous :

1. **Table de liaison et reprise** en deux migrations (déploiement en deux temps) ; suppression d'une direction co-pilote refusée ; affichages (`DgProjectAccordion`, mode démo) adaptés.
2. **Figement par fonction serveur atomique** : items construits depuis les tables réelles, autorisations et validation transversale vérifiées dans la même transaction, aucun INSERT direct client.
3. **Pilote responsable de sa campagne** (`is_snapshot_owner` étendu créateur `codir` ou `pilote`).
4. **Validation transversale et dérogation tracée** : empreinte incluant les liens de directions, RPC, RLS, audit.
5. **Vue consolidée du pilote** : tous les projets éligibles de l'espace, figement sans direction propre.

### Incréments (proposés)

1. **Ouvrir la création de version figée** au membre CODIR (sa propre roadmap) et au pilote (toutes les roadmaps de son entreprise, vue consolidée) — en conservant les rôles actuels (superadmin, admin de l'espace, consultant du dossier) — par une **fonction serveur atomique** qui construit les éléments depuis les tables réelles et vérifie les validations transversales.
2. **Responsables de campagne** : le CODIR créateur (CODIR owner) **et le pilote créateur** gèrent leur campagne (`is_snapshot_owner` étendu aux créateurs `codir` ou `pilote`) : ouvrir la revue, inviter/retirer les participants non soumis, fermer/rouvrir, arbitrer ; l'admin, le consultant et le superadmin restent en dépannage, les autres CODIR ne gèrent pas.
3. **Parcours écran du CODIR** : figer sa roadmap puis ouvrir sa revue, sans message d'échec. **Écran pilote** : vue consolidée des roadmaps de son entreprise (tous les projets éligibles) et gestion de sa campagne.
4. **Directions contributrices par identifiants** : table de liaison, reprise en deux migrations (déploiement en deux temps), création des directions manquantes, suppression d'une direction co-pilote refusée, sélecteur de projets, `DgProjectAccordion`, mode démo et audience de revue adaptés.
5. **Validation transversale avant figement** : pour une roadmap contenant au moins un projet transverse, les CODIR actifs de toutes les directions co-porteuses (porteuse comprise) valident l'élaboration ; une direction sans CODIR actif bloque, sauf **dérogation tracée** (admin de l'espace, consultant du dossier, superadmin) ; toute modification du contenu remet les validations à zéro ; une fois complètes, figement puis ouverture de la revue vers les N-1.

### Critères (vérifiables à l'écran, dans les données ou par test)

- Un membre `codir` connecté sur son espace clique « Figer la roadmap en cours » sur sa roadmap : la version figée et ses éléments sont enregistrés en base ; plus de message « Impossible de créer le snapshot roadmap ».
- Le CODIR créateur peut ensuite ouvrir sa revue, inviter des participants, puis fermer / rouvrir sa campagne (comportement déjà porté par `can_manage_snapshot_review`).
- Un **pilote créateur** d'une version figée peut ouvrir sa revue, inviter/retirer des participants tant que non soumis, fermer/rouvrir sa campagne et arbitrer ; il ne gère pas une campagne créée par un CODIR (règle REF-7b.9), sauf dépannage admin/consultant/superadmin.
- Le **contenu figé correspond à l'état validé** de la roadmap : il est construit côté serveur depuis les tables réelles ; un appel direct pour insérer un snapshot ou des éléments est refusé (RLS) ; un contenu modifié entre la validation et le figement est refusé (empreinte) ; un échec ne laisse aucun snapshot ni élément.
- Un autre membre `codir` du même espace, non créateur, ne gère pas la campagne (mêmes règles que celles livrées par REF-7b.9).
- Un `pilote` voit toutes les roadmaps de son entreprise à l'écran et peut créer une version figée de n'importe laquelle de ces roadmaps ; il ne voit aucune roadmap d'une autre entreprise.
- Un membre `codir` ne peut pas créer une version figée contenant des éléments hors de sa direction (refus côté base/API, pas seulement bouton masqué).
- Les rôles actuels (superadmin, admin de l'espace, consultant du dossier) créent toujours une version figée.
- Un membre `codir` d'un autre espace ne peut pas créer de version figée dans cet espace (isolation entre entreprises).
- Un `contributeur` ne peut pas créer de version figée (refus base).
- Les directions contributrices d'un projet sont lues par identifiant (table de liaison) ; les projets existants avec un nom orphelin ont leur direction créée et sont liés ; renommer une direction ne casse pas le lien ; le sélecteur de projets et la fenêtre « Ouvrir la revue » fonctionnent avec ces identifiants.
- La suppression d'une direction encore référencée comme co-pilote est refusée (pas de perte silencieuse de transversalité) ; la suppression d'un projet retire ses liens ; l'affichage des directions contributrices (`DgProjectAccordion`) montre les noms ; le mode démo local du sélecteur fonctionne.
- Validation transversale (dans cette REF) : sur une roadmap transversale, le figement est refusé à tout rôle autorisé (y compris pilote, admin, consultant, superadmin) tant que tous les CODIR actifs des directions co-porteuses (porteuse comprise) n'ont pas validé l'élaboration ; il devient possible quand tous ont validé ; un seul CODIR co-porteur manquant laisse le figement impossible.
- Une direction co-porteuse sans CODIR actif bloque le figement ; l'admin de l'espace, le consultant du dossier ou le superadmin peut accorder une dérogation tracée (qui, quand, direction) qui débloque cette validation manquante ; un contributeur ou un CODIR ne peut pas accorder de dérogation ; la dérogation est tracée dans `audit_events`.
- Après une validation, toute modification de la roadmap transversale (ajout, modification ou retrait d'un chantier, d'un jalon ou d'un projet) remet les validations à zéro : le figement redevient impossible tant que tous les CODIR concernés n'ont pas revalidé.
- Sur une roadmap sans projet transverse, le figement reste possible sans validation collective.

### Questions ouvertes et blocages

- **Aucun blocage de revue** : revues critique et sensible écrites pour la révision 3. **Blocage pour planifier la révision 3** : story révision 3 non approuvée (l'approbation de la révision 2 est suspendue) et autorisation de planifier la révision 3 à redonner (celle de la révision 2 ne la couvre pas). **Plan révision 3 rédigé** (corrections intégrées à la demande du PO), non autorisé pour le code ; plans révisions 1 et 2 historiques et suspendus.
- **Questions ouvertes** : aucune question métier ouverte. Limite de doctrine documentée : le modèle de portage transverse (doxa §4.3) reste hors périmètre.

### Revue critique — révision 3

Résultat : **aucun blocage**. La story révision 3 peut être soumise à l'approbation de la révision 3. Cette revue ne l'approuve pas.

Contrôle :
- Les corrections de la revue du plan sont intégrées : **pilote responsable de sa campagne à chaque étape** (réponse 13), figement par **fonction serveur atomique** (contenu construit depuis les tables réelles, aucun INSERT direct client), `DgProjectAccordion` et mode démo ajoutés aux fichiers impactés, déploiement en **deux migrations** (table de liaison puis suppression de la colonne), suppression d'une direction co-pilote **refusée** (`ON DELETE RESTRICT`), index et règles UI rappelés, doctrine transverse hors périmètre documentée.
- Critères vérifiables ajoutés : contenu figé = état validé (refus d'un insert direct, refus d'un contenu modifié, atomicité) ; pilote créateur gère sa campagne sans gérer celles des CODIR ; suppression de direction co-pilote refusée ; `DgProjectAccordion` affiche les noms.
- Changement de droit isolé : l'approbation et l'autorisation de planifier de la révision 2 sont suspendues ; plan révision 3 rédigé ; plan révision 2 historique.
- Limite : le modèle de portage transverse (doxa §4.3) reste hors périmètre, documenté comme tel.
- Points laissés à la revue sensible : extension d'`is_snapshot_owner` au pilote créateur (nouveau droit de gestion de campagne), RPC de figement (surface d'attaque et portée), migration en deux temps, suppression d'une direction co-pilote.

### Revue critique — révision 2 (historique)

Résultat : **aucun blocage pour la révision 2**. Ne couvre pas la révision 3. La story révision 2 peut être soumise à la revue sensible (obligatoire : droit, isolation, transverse, nouvel accès pilote, dérogation tracée), puis à l'approbation. Cette revue ne l'approuve pas.

Contrôle :
- Les 12 réponses du PO sont tracées (1–7 pour la révision 1 ; 8–12 pour les questions de vigilance), sans accord implicite.
- **Changement de périmètre isolé** : la révision 2 ajoute (a) les directions contributrices par identifiants (table de liaison, reprise, directions manquantes), (b) le pilote voit et fige toutes les roadmaps de son entreprise (vue consolidée), (c) le blocage d'une direction co-porteuse sans CODIR actif avec dérogation tracée (admin de l'espace, consultant du dossier, superadmin), (d) le co-portage (direction porteuse comprise). L'approbation et l'autorisation de la révision 1 sont suspendues ; le plan révision 1 est historique.
- Correction intégrée avant résultat — **titre et vocabulaire** : le titre inclut les directions contributrices par identifiants ; la table de liaison remplace le jsonb `projets.directions_contributrices` (noms) comme source de vérité ; plus aucune lecture par nom.
- Correction intégrée avant résultat — **données de reprise vérifiées le 23 décembre 2026** : une seule valeur de directions contributrices dans la base de test — « Direction IT » (workspace World Company), sans direction correspondante (hors direction transverse) ; reprise = créer la direction « Direction IT » puis rattacher les 2 projets ; les directions `is_transverse = true` ne servent pas de correspondance.
- **Critères vérifiables** : création CODIR/pilote + refus hors direction / hors entreprise ; pilote voit toutes les roadmaps ; validation par tous les CODIR actifs des directions co-porteuses (porteuse comprise) ; blocage sans CODIR actif ; dérogation tracée ; remise à zéro à toute modification ; identifiants et renommage sans rupture ; non-régression REF-7b.9.
- Point laissé à la **revue sensible / au plan** : portée exacte de la dérogation (rattachée à la direction et au contenu courant, remise à zéro comme les validations ; effet si un CODIR actif est nommé ensuite) ; la revue sensible doit vérifier les nouvelles tables (liaison, validations, dérogations) et l'accès lecture du pilote à toutes les roadmaps de son espace.
- Limites hors périmètre : affichage des erreurs en rouge clignotant, workflow CODIR dans « Feedbacks Roadmap », refonte graphique.

### Revue sensible — révision 3

Résultat : **aucun blocage** de droits, d'isolation entre entreprises ou de règle transverse pour la révision 3. Cette revue ne vaut pas approbation. Exception de forme : réalisée par Pi (référence unique du PO, sans second agent disponible).

Contrôle :

- **Pilote responsable de sa campagne** : `is_snapshot_owner` reconnaît le créateur `codir` **ou** `pilote` du même workspace ; `can_manage_snapshot_review` reste borné au workspace du snapshot ; un pilote ne gère pas les campagnes créées par un CODIR (règle REF-7b.9 conservée) ; aucune ouverture inter-entreprises. Droit accordé par le PO (« le pilote doit avoir le droit d'intervenir à chaque étape »).
- **Figement par fonction serveur atomique** : seule voie d'écriture des versions et de leurs éléments (policies INSERT client retirées) ; la fonction vérifie l'appelant (superadmin, admin de l'espace, consultant du dossier, pilote du workspace, ou CODIR du workspace avec sa propre direction), le workspace, la portée des projets, construit les éléments depuis les tables réelles (aucune confiance au client), calcule l'empreinte et exige les validations ou dérogations dans la même transaction. `SECURITY DEFINER`, `search_path = ''`, pas d'exécution `PUBLIC`/`anon`, RPC ouverte aux personnes connectées ; aucune fuite inter-entreprises.
- **Directions contributrices par identifiants** : rapprochement dans le même workspace uniquement ; création d'une direction manquante dans le workspace du projet ; trigger refusant une direction d'une autre entreprise ou `is_transverse = true` ; `ON DELETE RESTRICT` sur direction co-pilote (empêche de faire perdre la transversalité par suppression) ; lecture RLS bornée au workspace / consultant / superadmin ; écriture selon les droits d'édition du projet.
- **Dérogation tracée** : inchangée (admin de l'espace, consultant du dossier, superadmin ; bornée à leur workspace ; uniquement direction co-porteuse sans CODIR actif ; rattachée au contenu courant ; trace `audit_events`).
- **Déploiement en deux migrations** : aucune fenêtre où l'application déployée lit une colonne supprimée ; retours arrière SQL écrits pour chacune.
- **Contributeur** : aucun droit de création, de validation, de dérogation ni de gestion de campagne.

### Revue sensible — révision 2 (historique)

Résultat : **aucun blocage pour la révision 2** de droits, d'isolation entre entreprises ou de règle transverse. Ne couvre pas la révision 3 (voir ci-dessus). Exception de forme : réalisée par Pi sur demande explicite du PO (« Ici, par Pi », 23 décembre 2026).

Contrôle :

- **Table de liaison des directions contributrices (identifiants)** : toute lecture reste bornée au workspace (membres du workspace, consultant du dossier, superadmin) ; l'écriture (ajout/retrait d'une direction co-pilote) reprend les contrôles existants des projets (`can_manage_workspace` ou self-service du membre sur sa direction) et doit interdire de lier une direction d'une **autre entreprise** (direction du même workspace que le projet, vérifié en base/trigger). La reprise des noms → identifiants ne rapproche que des directions du même workspace ; la création d'une direction manquante (ex. « Direction IT ») a lieu dans le workspace du projet, jamais ailleurs ; aucune donnée ne traverse les entreprises.
- **Pilote — toutes les roadmaps de son entreprise** : l'ouverture de l'écran du pilote à tous les projets éligibles de son espace ne dépasse pas la RLS existante (`workspace_id = current_member_workspace_id()` pour projets/chantiers/jalons) ; un pilote d'une autre entreprise ne voit rien. La policy INSERT `roadmap_snapshots` pour le pilote reste bornée à son workspace ; le trigger d'items vérifie que chaque projet figé appartient au workspace du snapshot. Aucune ouverture inter-entreprises.
- **Dérogation tracée** : réservée à l'admin de l'espace (`is_workspace_org_admin`), au consultant du dossier (`has_workspace_consultant_access`) et au superadmin, **bornée à leur workspace** pour les deux premiers ; jamais accordable par un CODIR, un pilote ou un contributeur. Elle ne couvre **que** les directions sans CODIR actif : elle ne doit pas permettre de contourner la validation d'un CODIR actif qui n'a pas validé. Elle est rattachée à la direction et au contenu courant (même empreinte que les validations, remise à zéro à toute modification) ; si un CODIR actif est rattaché ensuite à la direction, sa validation redevient attendue. Écriture par fonction serveur uniquement, trace `audit_events` (acteur, date, workspace, direction, contenu) non falsifiable par le client.
- **Validation transversale** : inchangée sur le fond (revue sensible révision 1) et désormais dérivée d'identifiants : les valideurs sont les CODIR actifs du même workspace des directions co-porteuses (porteuse + co-pilotes) ; la liste est calculée côté serveur, jamais fournie par le client ; la condition de figement est tenue par la base pour tout rôle (CODIR, pilote, admin, consultant, superadmin) ; aucune édition n'est ouverte sur la roadmap d'un autre CODIR.
- **Empreinte de contenu** : doit inclure les liens de directions contributrices du projet (table de liaison) en plus des projets éligibles, chantiers et jalons, pour qu'un ajout ou retrait de direction co-pilote change l'empreinte et remette validations et dérogations en jeu.
- **Nouvelles données sensibles** (table de liaison, validations, dérogations, `roadmap_snapshots.direction_id`) : policies RLS explicites, listes `pg_policy` avant/après, retour arrière SQL dans la migration, helpers existants, aucune clé de service côté client ; lecture des validations et dérogations limitée au workspace et aux rôles autorisés, contributeur exclu.
- **Contributeur** : aucun droit de création, de validation ni de dérogation.

### Revue critique — révision 1 (historique)

Résultat : **aucun blocage pour la révision 1**. Ne couvre pas la révision 2 (à actualiser : pilote toutes roadmaps, directions contributrices par identifiants, blocage sans CODIR actif + dérogation tracée, co-portage). La story révision 1 peut être soumise à l'approbation, puis à la revue sensible (obligatoire : droit + transverse). Cette revue ne l'approuve pas.

Contrôle :
- Les 7 réponses du PO (dont la précision sur « Projets transverses ») sont tracées, sans accord implicite.
- Correction intégrée avant résultat — **définition transverse** : un projet est transverse dès qu'il a au moins une direction co-pilote (`directions_contributrices` non vide, même critère que `ProjectSelector` et `buildReviewAudience`) ; une roadmap est transversale dès qu'elle en contient un ; la règle est consignée dans la référence unique §2 (« Validation CODIR d'une roadmap transversale avant figement », décision du 23 décembre 2026).
- Correction intégrée avant résultat — **critères** : ajout du refus base/API de figer hors de sa direction (masquer un bouton n'est pas un contrôle d'accès) ; la validation collective s'applique au figement d'une roadmap transversale quel que soit le rôle qui fige ; remise à zéro à toute modification de contenu.
- Correction intégrée avant résultat — **périmètre pilote** : la story note qu'aujourd'hui l'écran restreint aussi le pilote à `users.direction_id` ; il fige la roadmap qu'il voit, pas toutes les roadmaps de l'espace.
- Points laissés à la revue sensible : nouvelles règles d'écriture en base (INSERT snapshot + items ; stockage des validations transversales et remise à zéro), isolation entre entreprises, portée du droit pour les rôles de dépannage.
- Limites hors périmètre : interface et affichage des erreurs en rouge clignotant, déplacement du workflow CODIR dans l'onglet « Feedbacks Roadmap », refonte graphique (remarques d'affichage de recette).

### Revue sensible — révision 1 (historique)

Résultat : **aucun blocage pour la révision 1** de droits, d'isolation entre entreprises ou de règle transverse. Ne couvre pas la révision 2 (voir ci-dessus : nouvel accès pilote, table de liaison par identifiants, dérogation tracée, blocage sans CODIR actif). Cette revue ne vaut pas approbation. Exception de forme : la règle demande une conversation distincte ; le PO a demandé explicitement à Pi de la faire ici le 23 décembre 2026 (« Ici, par Pi »), Pi étant sa référence unique et sans second agent disponible.

Contrôle :

- **Création de version figée** : ouvrir l'INSERT `roadmap_snapshots` et `roadmap_snapshot_items` au `codir` et au `pilote` reste **borné au workspace de l'auteur** (`users.workspace_id` / `current_member_workspace_id()` ; rôle `codir`, ou rôle `pilote` du même workspace) ; aucune ouverture inter-entreprises. Les rôles de dépannage (superadmin, admin de l'espace, consultant du dossier) gardent leur portée workspace actuelle. `is_snapshot_owner` vérifie déjà créateur + rôle `codir` + même workspace : le CODIR créateur devient owner sans nouvelle fonction.
- **« Sa propre roadmap » (CODIR)** : la version figée ne porte pas de direction ; un contrôle **base/API** est requis (pas seulement le bouton masqué) pour refuser qu'un CODIR crée une version avec des éléments hors de sa direction (`users.direction_id` face aux projets des chantiers/jalons figés). Le `pilote` reste borné au workspace, conformément à son rôle (« voit et peut modifier toutes les roadmaps de l'entreprise ») ; l'écran le restreint aujourd'hui à sa direction (constat inchangé).
- **Validation transversale** : la liste des valideurs ne doit pas venir du client ; elle se déduit **côté serveur** des projets réels des éléments figés (`directions_contributrices` non vide) et des membres `codir` du même workspace dont `users.direction_id` figure dans ces directions. Un CODIR ne valide que pour sa propre direction, dans son workspace. Cas limite à traiter au plan : direction contributrice sans membre CODIR (aucun valideur à attendre pour cette direction). La validation n'ouvre aucun droit d'édition sur la roadmap du voisin (doxa §4.3).
- **Condition de figement** : le blocage « tant que tous les CODIR contributeurs n'ont pas validé » doit être porté par la **base** (policy ou trigger à l'INSERT du snapshot), pas seulement par l'écran, et s'appliquer à **tout rôle** autorisé à figer (CODIR, pilote, admin, consultant, superadmin) ; sinon un appel direct à l'API contournerait la validation. Les validations et leur remise à zéro (toute modification d'un chantier, jalon ou projet de la roadmap) doivent être stockées et invalidées côté base, jamais déduites du client.
- **Nouvelle donnée sensible** : le stockage des validations transversales (table ou colonnes) aura des policies RLS explicites (lister `pg_policy` avant, supprimer/recréer, retour arrière SQL dans la migration ; règles 2 à 4 de `docs/regles-securite-codage.md`), réutiliser les helpers existants, aucune clé de service côté client.
- **Isolation et lecture** : les validations ne sont lisibles que dans le workspace concerné (au minimum CODIR du workspace et rôles de dépannage ; le détail se règle avec les policies au plan). Aucune donnée d'une autre entreprise.
- **Contributeur** : aucun droit de création ni de validation (refus base).

---

---

## Plan technique — révision 3

Ce plan couvre la **story révision 3**. Il intègre les corrections demandées par le PO le 23 décembre 2026 (« le pilote doit avoir le droit d'intervenir à chaque étape » ; « ok pour intégrer les corrections »). Il **complète et précise** le plan révision 2 (historique ci-dessous) : les volets et lots non cités restent valables tels quels. **Non autorisé pour le code** ; l'approbation de la story révision 3 et l'autorisation de planifier la révision 3 restent à donner.

### A. Corrections intégrées (écarts relevés à la revue du plan)

| # | Écart | Correction retenue |
|---|-------|--------------------|
| A1 | Le pilote peut figer mais ne peut pas gérer sa campagne (REF-7b.9 réserve `can_manage_snapshot_review` au CODIR créateur + dépannage) | **Pilote responsable de sa campagne** : `is_snapshot_owner` reconnaît le créateur avec rôle `codir` **ou** `pilote` (même workspace) ; il ouvre/ferme la revue, gère les participants, arbitre (droit existant). Règles REF-7b.9 inchangées pour les campagnes créées par un CODIR ; écran `canManageSnapshotReview` aligné. |
| A2 | Le contenu figé (`roadmap_snapshot_items.payload`) vient du client : rien ne garantit qu'il correspond à l'état validé | **Figement par fonction serveur atomique** `create_roadmap_snapshot_version(...)` : autorisations, portée, éléments construits depuis les tables réelles, empreinte et validation transversale vérifiées dans la même transaction. **Aucun INSERT direct client** sur `roadmap_snapshots` / `roadmap_snapshot_items` (policies INSERT retirées). |
| A3 | Fichiers impactés oubliés | Ajout de **`src/DgProjectAccordion.tsx`** (affiche les noms de directions à partir des identifiants) et du **mode démo local** du sélecteur de projets. |
| A4 | Suppression d'une colonne lue par l'app en ligne dans la même migration | **Déploiement en deux migrations** : migration 1 crée la table + recopie + garde l'ancienne colonne ; déploiement du code ; migration 2 supprime `projets.directions_contributrices`. |
| A5 | Suppression d'une direction co-pilote en cascade = perte silencieuse de transversalité | `ON DELETE RESTRICT` sur `projet_directions_contributrices.direction_id` + message clair ; seules les suppressions de projet cascadent. |
| A6 | Points mineurs | Index pour l'empreinte (liens, `chantiers.projet_id`, `jalons.projet_id`, `jalons.chantier_id`) ; règles UI rappelées (tokens, clair/sombre, focus, mobile) ; doctrine transverse hors périmètre documentée. |

### B. Précisions par volet (compléments au plan révision 2)

#### Volet 1 — Directions contributrices par identifiants
- Table `projet_directions_contributrices` : `ON DELETE RESTRICT` pour `direction_id`, `ON DELETE CASCADE` pour `projet_id` et `workspace_id` ; trigger même workspace + `is_transverse = false` ; RLS SELECT workspace / consultant / superadmin, INSERT/DELETE selon les droits d'édition du projet (`can_manage_workspace` ou `can_member_self_serve_projet`).
- **Migration 1** (`..._ref_7b10_directions_contributrices_ids.sql`) : création de la table, reprise (noms → identifiants, création de « Direction IT » dans World Company, 2 liens), **la colonne jsonb est conservée** ; le code lit la table de liaison. Retour arrière : suppression de la table (colonne d'origine intacte).
- **Migration 2** (`..._ref_7b10_supprimer_directions_contributrices_jsonb.sql`), après déploiement du code : suppression de `projets.directions_contributrices`. Retour arrière : recréation de la colonne + recopie des noms depuis la table de liaison.
- **Code** : `src/lib/api/projets.ts` (lecture des identifiants depuis la table de liaison, `setProjetDirectionsContributrices`) ; `src/ProjectSelector.tsx` (choix par `{ id, nom }`, mode démo local adapté) ; **`src/DgProjectAccordion.tsx`** (afficher le nom de la direction au lieu de l'identifiant brut) ; `src/lib/openReviewAudience.ts` (inchangé sur le fond) ; `src/lib/types.ts`.
- Index : `projet_directions_contributrices (direction_id)`, `(workspace_id)` ; vérifier/créer les index `chantiers(projet_id)`, `jalons(projet_id)`, `jalons(chantier_id)` utiles à l'empreinte.

#### Volet 2 — Figement par fonction serveur et responsabilité du pilote
- **Fonction `create_roadmap_snapshot_version(p_workspace_id uuid, p_direction_id uuid, p_projet_id uuid, p_label text, p_status text)`** (SECURITY DEFINER, `search_path = ''`) :
  1. identifie l'appelant : superadmin, admin de l'espace, consultant du dossier, pilote du workspace, ou CODIR du workspace avec `p_direction_id = sa direction` ;
  2. pour un CODIR, impose `p_direction_id = sa direction` ; pour pilote/admin/consultant/superadmin, la vue est consolidée (`p_direction_id` NULL) ;
  3. détermine les projets couverts : projets éligibles de la direction (CODIR) ou de tout l'espace (autres rôles) ;
  4. **vérifie la validation transversale** pour chaque direction transversale couverte (mêmes règles que le volet 3 du plan révision 2 : tous les CODIR actifs des directions co-porteuses, ou dérogation valide pour une direction sans CODIR actif) — dans la même transaction ;
  5. insère `roadmap_snapshots` (`direction_id`, `projet_id`, `label`, `status`, `frozen_at`, `created_by`, `created_by_email`) et **construit les `roadmap_snapshot_items` côté serveur** depuis les tables réelles : chantiers des projets couverts (payload = ligne chantier + `parties_prenantes` équivalentes à `getRaciChantiersByChantierIds`), jalons de ces chantiers (payload = ligne jalon) ;
  6. renvoie la ligne du snapshot.
- **Policies** : retirer les policies INSERT client sur `roadmap_snapshots` et `roadmap_snapshot_items` (écriture uniquement par la fonction, qui contrôle tout) ; conserver SELECT/UPDATE/DELETE selon les règles existantes (REF-7b.9). Aucune policy DELETE de nettoyage nécessaire : la fonction est atomique (échec = rollback complet).
- **API** : `createRoadmapSnapshot` appelle la RPC et ne construit plus les items côté client ; `MaturityRoadmap.persistFreezeRoadmapSnapshot` n'envoie plus que les paramètres (plus de `getRaciChantiersByChantierIds` ni payload dans le figement).
- **Pilote responsable de sa campagne** : `is_snapshot_owner(p_snapshot_id)` accepte le créateur `codir` **ou** `pilote` du même workspace (migration : `CREATE OR REPLACE`) ; `can_manage_snapshot_review` inchangé (l'inclut) ; côté écran `canManageSnapshotReview` accepte aussi `pilote` créateur ; référence unique §24 mise à jour. Un pilote ne gère pas les campagnes créées par un CODIR (inchangé).
- **Trigger/policies items** du plan révision 2 remplacés par les contrôles dans la fonction (pas d'INSERT direct client) ; un trigger de défense en profondeur sur `roadmap_snapshot_items` peut rester pour les rôles techniques, sans être la seule barrière.
- Écran pilote : retrait de `pilote` de `restrictsRoadmapPerimeter` (vue consolidée), figement `direction_id = null`.

#### Volet 3 — Validation transversale et dérogation tracée
- Identique au plan révision 2 : table de liaison comme source, empreinte incluant les liens, tables `roadmap_elaboration_validations` et `roadmap_validation_waivers`, RPC `roadmap_validation_state` / `register_roadmap_validation` / `grant_roadmap_validation_waiver`, RLS, audit `roadmap_transverse_waiver_granted`. Le garde-fou de figement est porté par la fonction de figement (plus de trigger `AFTER INSERT` sur les items, l'INSERT direct client étant supprimé).

#### Volet 4 — Écrans et UI
- Inchangé sur le fond : bloc statut par direction transversale, bouton « Valider l'élaboration », bouton « Accorder une dérogation tracée » (admin de l'espace / consultant du dossier / superadmin uniquement, sur direction sans CODIR actif), bouton « Figer » bloqué tant que `all_validated` n'est pas vrai, section « Roadmaps transverses à valider » avec vue lecture seule.
- Précisions : boutons de gestion de campagne (ouvrir/fermer la revue, rouvrir/retirer un participant non soumis) visibles pour le pilote **créateur** et masqués pour un pilote non créateur ; respect de `docs/visual-coherence-theme-rules.md` (tokens, clair/sombre, focus visibles, SVG inline, mobile).

### C. Ordre de mise en œuvre (mis à jour)

1. **Lot 1 — Directions contributrices par identifiants** : migration 1 (table + reprise, colonne conservée) ; code `projets.ts`, `ProjectSelector.tsx`, `DgProjectAccordion.tsx`, `openReviewAudience`/tests, mode démo ; vérifications SQL/TS.
2. **Lot 2 — Droits, pilote toutes roadmaps et responsable de campagne** : colonne `direction_id`, `is_snapshot_owner` étendu au pilote, retrait des INSERT directs, RPC de figement ; API/écran `MaturityRoadmap` ; tests.
3. **Lot 3 — Validation transversale et dérogation tracée** : tables, fonctions/empreinte, RPC, garde-fou dans la fonction de figement, audit, RLS ; tests SQL/RLS.
4. **Lot 4 — Écrans** : statuts, validation, dérogation, vue lecture seule, vue consolidée pilote, gestion de campagne pilote créateur ; `tsc`, tests, build.
5. **Lot 5 — Migration 2** (suppression de l'ancienne colonne) après déploiement du code ; documentation, backlog, historique, recette écran.

### D. Tests et vérifications attendus (compléments)

- **Intégrité** : un appel direct à l'API (hors RPC) pour insérer un snapshot ou des items est refusé (RLS) ; la RPC produit des items identiques aux données réelles (chantiers, jalons, parties prenantes) ; un contenu modifié entre la validation et le figement est refusé (empreinte) ; un échec de validation ne laisse aucun snapshot ni item (transaction).
- **Pilote responsable** : un pilote crée une version figée, ouvre la revue, invite/retire un participant non soumis, ferme/rouvre la campagne, arbitre ; il ne gère pas une campagne créée par un CODIR ; un CODIR non créateur ne gère pas la campagne d'un pilote.
- **Directions contributrices** : suppression d'une direction encore co-pilote refusée (`ON DELETE RESTRICT`, message) ; suppression d'un projet retire ses liens ; reprise : « Direction IT » créée, 2 liens, renommage sans rupture ; `DgProjectAccordion` affiche les noms ; mode démo local fonctionnel ; migrations appliquées dans l'ordre.
- **Non-régression** : tous les critères des plans révisions 1 et 2 restent valables (création CODIR/pilote, refus hors direction/entreprise/contributeur, validation par co-porteurs, dérogation, remise à zéro, REF-7b.9).

### E. Limites et hors périmètre
- Le modèle de portage du projet transverse (projet sur la roadmap de la direction porteuse, co-pilotes validant en lecture seule) reste celui d'aujourd'hui ; l'écart avec la doxa §4.3 (« porté sur la roadmap de chaque direction concernée ») est préexistant et hors REF-7b.10.
- Dérogation : bornée aux directions sans CODIR actif, bornée à l'entreprise, rattachée au contenu courant ; motif non obligatoire (trace : acteur, date, workspace, direction, empreinte).
- Toujours hors périmètre : affichage des erreurs en rouge clignotant, déplacement du workflow CODIR dans « Feedbacks Roadmap », refonte graphique, notifications.

### F. Références
- Plan révision 2 (historique ci-dessous) ; décisions PO 1 à 13 ; référence unique §2 et §24 ; doxa §4.2, §4.3, §8 ; `docs/regles-securite-codage.md` ; `docs/visual-coherence-theme-rules.md` ; `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md`.

---

## Plan technique — révision 2 (historique, suspendu)

Ce plan couvrait la **story révision 2** ; il est suspendu et complété par le plan révision 3 ci-dessus. Il n'a jamais été autorisé pour le code.

### 1. Décisions PO (23 décembre 2026)

| # | Sujet | Décision | Action |
|---|-------|----------|--------|
| 1 | Rôles autorisés à créer une version figée | CODIR + pilote, en plus de superadmin, admin de l'espace, consultant du dossier | Policies INSERT snapshots + items + API/UI |
| 2 | « Sa propre roadmap » | Un CODIR fige sa direction ; le **pilote voit et fige toutes les roadmaps de son entreprise** (vue consolidée) | Colonne `roadmap_snapshots.direction_id` + policy + trigger + écran pilote |
| 3 | Directions contributrices | **Identifiants** (table de liaison), reprise des données, création des directions manquantes | Migration données + API `projets` + `ProjectSelector` |
| 4 | Validation transversale | Toutes les directions **co-porteuses** (porteuse + co-pilotes) et leurs CODIR actifs valident l'élaboration **avant figement** | Empreinte + table validations + RPC + trigger de figement |
| 5 | Revalidation | Toute modification du contenu remet à zéro | Empreinte recalculée (projets, liens de directions, chantiers, jalons) |
| 6 | Direction sans CODIR actif | **Blocage**, sauf **dérogation tracée** (admin de l'espace, consultant du dossier, superadmin) | Table dérogations + RPC + audit |

### 2. Périmètre et fichiers pressentis

- **Base** : deux migrations horodatées dans `supabase/migrations/` (noms à figer au moment du code) :
  1. `..._ref_7b10_directions_contributrices_ids.sql` — table de liaison, reprise des données, suppression de l'ancien champ, policies et retour arrière SQL ;
  2. `..._ref_7b10_figement_codir_validation_transverse.sql` — `roadmap_snapshots.direction_id`, helpers de rôles, policies INSERT/ DELETE, tables validations et dérogations, fonctions/empreinte, RPC, triggers, policies RLS et retour arrière SQL.
  Policies listées avant remplacement (`pg_policy`), recréées sans doublon ; helpers et triggers `SECURITY DEFINER`, `search_path = ''`, exécution révoquée pour `PUBLIC`/`anon`, RPC autorisées aux personnes connectées seulement (`docs/regles-securite-codage.md`).
- **Fichiers code** : `src/lib/api/projets.ts`, `src/ProjectSelector.tsx`, `src/lib/types.ts`, `src/lib/api/roadmapSnapshots.ts`, nouveau `src/lib/api/roadmapValidations.ts`, `src/MaturityRoadmap.tsx` et tests associés.
- **Vérifications** : `npx tsc --noEmit`, `npm test`, `npm run build`, tests SQL/RLS via MCP Supabase, recette écran.
- **Docs** : référence unique §2 déjà actualisée (23 décembre 2026) ; `docs/backlog.md`, `docs/pi.md` et historique de session à mettre à jour après livraison.

### 3. Plan technique par volet

#### Volet 1 — Directions contributrices par identifiants

- **Table de liaison `public.projet_directions_contributrices`** : `projet_id uuid not null references projets(id) on delete cascade`, `direction_id uuid not null references directions(id) on delete cascade`, `workspace_id uuid not null references workspaces(id) on delete cascade`, `created_at timestamptz not null default now()`, clé primaire `(projet_id, direction_id)`, index sur `direction_id` et `workspace_id`. Trigger `BEFORE INSERT/UPDATE` : le projet, la direction et la ligne partagent le même `workspace_id`, et la direction n'est pas `is_transverse = true` (les « Projets transverses » ne sont pas des co-pilotes).
- **RLS** : SELECT pour les membres du workspace, le consultant du dossier et le superadmin (comme `can_access_workspace`) ; INSERT et DELETE réservés aux personnes qui peuvent modifier le projet (`can_manage_workspace(p.workspace_id)` ou `can_member_self_serve_projet(p.workspace_id, p.direction_id)`, mêmes règles que `projets_update`) ; pas d'UPDATE.
- **Reprise des données** (dans la même migration) : pour chaque couple (projet, nom) de l'ancien jsonb `projets.directions_contributrices`, rapprocher une direction du **même workspace**, `is_transverse = false`, nom normalisé égal (casse/espaces) ; si aucune direction ne correspond, **créer la direction manquante** dans ce workspace avec le nom nettoyé, puis insérer le lien. Données constatées le 23 déc. 2026 : une seule valeur dans la base de test — « Direction IT » (World Company) → création d'une direction « Direction IT » et 2 liens. Puis **supprimer la colonne** `projets.directions_contributrices` ; le retour arrière recrée la colonne et la re-remplit avec les noms des directions liées, puis supprime la table.
- **API `src/lib/api/projets.ts`** : `getDirectionProjets`, `getProjetsForWorkspace`, `getProjet` chargent les liens et exposent `directions_contributrices: string[]` = **identifiants** des directions co-pilotes (une requête batch sur la table de liaison, pas de lecture par nom) ; `createProjet` / `updateProjet` n'écrivent plus l'ancien champ ; ajout de `setProjetDirectionsContributrices(projetId, directionIds)` (supprime puis insère les liens, RLS appliquée).
- **`src/ProjectSelector.tsx`** : les choix de directions co-pilotes passent des noms aux directions `{ id, nom }` (`is_transverse = false`) ; `Project.contributorDirections` porte des identifiants ; l'affichage garde les noms ; à l'enregistrement, créer/mettre à jour le projet puis synchroniser les liens. Le filtre propre au sélecteur de projets (vue membre) n'est pas modifié.
- **`src/lib/openReviewAudience.ts`** : sens inchangé (présence d'au moins une direction contributrice) ; les valeurs sont désormais des identifiants. Fixtures/tests à ajuster si utile.
- **Rollback** : bloc SQL dans la migration (recréation du jsonb depuis les noms, suppression de la table).

#### Volet 2 — Droit de création, « sa propre roadmap » et pilote toutes roadmaps

- **Colonne** : `roadmap_snapshots.direction_id uuid NULL REFERENCES public.directions(id) ON DELETE SET NULL` — direction de la roadmap figée (les versions existantes créées par admin/consultant restent `NULL`).
- **Helpers** (SECURITY DEFINER, `search_path = ''`) : `is_workspace_codir(p_workspace_id uuid)` et `is_workspace_pilote(p_workspace_id uuid)` — utilisateur `current_app_user_id()` du workspace, rôle demandé, `status = 'actif'`.
- **Policies INSERT `roadmap_snapshots`** : rôles actuels (superadmin, admin de l'espace, consultant du dossier) OU `is_workspace_pilote(workspace_id)` OU (`is_workspace_codir(workspace_id)` ET `direction_id = (direction de l'utilisateur courant)`).
- **Policies INSERT `roadmap_snapshot_items`** : snapshot du même workspace, et auteur superadmin / admin de l'espace / consultant du dossier / pilote du workspace / CODIR créateur du snapshot (direction comprise).
- **Trigger `BEFORE INSERT` sur `roadmap_snapshot_items`** : résoudre le projet réel (`chantier` → `chantiers.projet_id` ; `jalon` → `jalons.projet_id` ou via `chantiers.projet_id`) ; refuser si source introuvable, projet hors du workspace du snapshot, ou snapshot créé par un CODIR avec `projet.direction_id ≠ snapshot.direction_id`. Couvre les appels API directs.
- **Policy DELETE `roadmap_snapshots`** : version vide en brouillon (`status = 'draft'`, aucun item) supprimable par son créateur ou un rôle autorisé à créer, pour que le nettoyage déjà présent dans `createRoadmapSnapshot` fonctionne ; aucune suppression d'une version garnie.
- **API** : `createRoadmapSnapshot` reçoit `directionId` et l'insère ; `RoadmapSnapshot` expose `direction_id`. `persistFreezeRoadmapSnapshot` passe `memberDirectionId` pour un **CODIR**, `null` pour le pilote et les rôles de dépannage (vue consolidée).
- **Écran pilote** : retirer `pilote` de `restrictsRoadmapPerimeter` dans `MaturityRoadmap` → chargement de tous les projets éligibles de son espace (`getRoadmapEligibleProjects`), grille et légende sur tous les projets de l'entreprise, figement consolidé (`direction_id = null`). RLS existante déjà bornée au workspace : aucune ouverture inter-entreprises.

#### Volet 3 — Validation transversale avant figement

- **Définitions serveur** (sur la table de liaison, plus aucun nom) : projet éligible = `type = 'BUILD' AND selected_for_transfo AND dg_validated_transfo` ; projet transverse = éligible avec au moins un lien dans `projet_directions_contributrices` ; direction **transversale** = possède au moins un projet transverse éligible ; **directions co-porteuses** d'une roadmap transversale = la direction porteuse + les directions de ses projets transverses éligibles via la table de liaison ; **valideurs** = tous les CODIR actifs du même workspace de ces directions.
- **Empreinte** `roadmap_direction_fingerprint(p_workspace_id, p_direction_id)` : `md5` stable de l'état de la roadmap de la direction — projets éligibles de la direction (`to_jsonb`), **liens `projet_directions_contributrices` de ces projets**, chantiers et jalons, triés par id. Toute modification (dont ajout/retrait d'une direction co-pilote) change l'empreinte : une validation ou une dérogation enregistrée avec une autre empreinte ne compte plus (**remise à zéro sans suppression**).
- **Table `roadmap_elaboration_validations`** : `id`, `workspace_id`, `direction_id` (roadmap D), `validator_user_id`, `validator_direction_id`, `content_fingerprint`, `validated_at`, `UNIQUE (direction_id, validator_user_id)`. RLS activée, SELECT limité au workspace et aux rôles CODIR, pilote, admin de l'espace, consultant du dossier, superadmin ; contributeur exclu ; aucune écriture directe.
- **Table `roadmap_validation_waivers`** (dérogations) : `id`, `workspace_id`, `direction_id` (roadmap D), `missing_direction_id` (direction co-porteuse sans CODIR actif), `content_fingerprint`, `granted_by_user_id`, `granted_at`, `UNIQUE (direction_id, missing_direction_id)`. Même RLS SELECT ; aucune écriture directe.
- **RPC (personnes connectées seulement)** :
  - `roadmap_validation_state(p_direction_id uuid)` → `jsonb` : transversalité, empreinte courante, par direction co-porteuse : CODIR actifs avec `validated` (validation à l'empreinte courante), présence ou non de CODIR actif, dérogation valide à l'empreinte courante, et `all_validated`. Lisible par les rôles autorisés du workspace.
  - `register_roadmap_validation(p_direction_id uuid)` : appelant CODIR **actif** du workspace, direction co-porteuse de D ; calcule l'empreinte côté serveur ; insère ou met à jour sa validation (`ON CONFLICT (direction_id, validator_user_id)`). Refusé pour un non-valideur, un contributeur, un autre espace.
- **Garde-fou de figement** : trigger `AFTER INSERT` **de niveau instruction** sur `roadmap_snapshot_items` (table de transition `NEW TABLE`) : pour chaque direction D représentée par un projet des éléments insérés et dont la roadmap est transversale, vérifier pour **chaque direction co-porteuse** E : si E a au moins un CODIR actif, **tous** ces CODIR ont une validation à l'empreinte courante de D ; sinon (aucun CODIR actif dans E), une **dérogation** (D, E) à l'empreinte courante existe. Sinon lever une exception au message clair (« Figement impossible : validation transversale incomplète »). S'applique à **tout rôle** qui fige (CODIR, pilote, admin, consultant, superadmin) ; non contournable par API directe ; la suppression de la version vide (volet 2) assure le nettoyage.
- **Rollback** : bloc SQL dans la migration (drop triggers/fonctions/tables/colonne, restauration des policies INSERT précédentes).

#### Volet 4 — Dérogation tracée

- **RPC `grant_roadmap_validation_waiver(p_direction_id uuid, p_missing_direction_id uuid)`** : réservée à l'admin de l'espace (`is_workspace_org_admin`), au consultant du dossier (`has_workspace_consultant_access`) ou au superadmin, bornée à leur workspace pour les deux premiers. Refusée si la roadmap de D n'est pas transversale, si `p_missing_direction_id` n'est pas une direction co-porteuse de D, ou si cette direction a **au moins un CODIR actif** (la dérogation ne contourne jamais un CODIR actif qui n'a pas validé). Calcule l'empreinte courante côté serveur, insère ou met à jour la dérogation, et écrit une trace `audit_events` (`action = 'roadmap_transverse_waiver_granted'`, acteur, date, workspace, direction D, direction manquante, empreinte) non falsifiable par le client.
- Si un CODIR actif est ensuite rattaché à la direction E, la dérogation cesse de compter (seule sa validation est attendue) ; toute modification du contenu remet la dérogation en jeu comme les validations (empreinte).

#### Volet 5 — Écrans et API

- **`src/lib/api/roadmapValidations.ts`** : `getRoadmapValidationState(directionId)` (RPC `roadmap_validation_state`), `validateRoadmapElaboration(directionId)` (RPC `register_roadmap_validation`), `grantValidationWaiver(directionId, missingDirectionId)` (RPC dérogation), types associés.
- **Écran roadmap — statut et figement** (`src/MaturityRoadmap.tsx`) :
  - bloc « Validation de l'élaboration transversale » par direction transversale concernée : directions co-porteuses, CODIR valideurs (validé / en attente), dérogations éventuelles ;
  - bouton « Valider l'élaboration » pour un CODIR valideur (sur sa propre roadmap ou sur une roadmap transverse ouverte en lecture seule, cf. ci-dessous) ;
  - bouton « Accorder une dérogation tracée » visible seulement pour admin de l'espace / consultant du dossier / superadmin, uniquement sur une direction co-porteuse sans CODIR actif ;
  - bouton « Figer la roadmap en cours » désactivé tant que `all_validated` n'est pas vrai (la base refuse de toute façon) ; pour la vue consolidée (pilote, admin, consultant, superadmin), statut par direction transversale concernée et blocage tant qu'une d'elles n'est pas complète ;
  - état rechargé après toute validation/dérogation et avant de figer (remise à zéro après modification).
- **Écran roadmap — valider une roadmap transverse** : pour un CODIR dont la direction est co-porteuse d'une roadmap transverse d'une **autre** direction, section « Roadmaps transverses à valider » dans le panneau « Gestion des versions & revue » : liste des directions concernées (lue depuis la table de liaison) ; ouverture de la roadmap de la direction porteuse en lecture seule (mêmes composants, `readOnly`, données de la direction via `getRoadmapEligibleProjectsForDirection` + chantiers + jalons, RLS workspace existante) avec bandeau et bouton « Valider l'élaboration ». La validation n'ouvre aucun droit d'édition sur la roadmap du voisin.
- **Erreurs** : le message d'échec de figement reste affiché dans le retour de la barre des versions (l'affichage en rouge clignotant relève des remarques d'affichage, hors REF-7b.10).

### 4. Ordre de mise en œuvre proposé

1. **Lot 1 — Directions contributrices par identifiants** (volet 1) : migration + API `projets` + `ProjectSelector` + tests. Vérifie la reprise (« Direction IT » créée, 2 projets liés), le renommage d'une direction sans rupture, le sélecteur et l'audience de revue.
2. **Lot 2 — Droits de création, direction de la version et pilote toutes roadmaps** (volet 2) : migration + API/UI + tests. Vérifie CODIR (sa direction), pilote (toute roadmap de son espace, vue consolidée), rôles actuels, refus hors direction / hors entreprise / contributeur.
3. **Lot 3 — Validation transversale et dérogation tracée** (volets 3 et 4) : migration (tables, fonctions, RPC, trigger de figement, RLS, audit) + tests SQL/RLS. Vérifie co-portage, empreinte (y compris liens de directions), remise à zéro, blocage sans CODIR actif, dérogation réservée aux directions sans CODIR actif, contournement API refusé.
4. **Lot 4 — Écrans** (volet 5) : API + `MaturityRoadmap` (statuts, boutons, vue lecture seule, dérogation) + `tsc` / tests / build + recette écran.
5. **Lot 5 — Documentation et recette** : mise à jour `docs/backlog.md`, `docs/pi.md`, historique de session ; recette écran des critères de la story.

Chaque lot respecte les 8 règles de `docs/regles-securite-codage.md` ; pas de correctif « au passage » hors périmètre.

### 5. Tests et vérifications attendus

- **SQL / RLS (MCP Supabase)** :
  - reprise : direction « Direction IT » créée dans World Company, 2 liens ; renommer la direction ne casse pas le lien ; impossible de lier une direction d'une autre entreprise ; direction transverse refusée comme co-pilote ;
  - création : `codir` (direction_id = sa direction) accepté, hors direction refusé, autre workspace refusé ; `pilote` accepté sur toute roadmap de son workspace, autre workspace refusé ; `contributeur` refusé ; admin/consultant/superadmin conservés ; suppression d'une version vide en brouillon acceptée, version garnie refusée ;
  - validation transversale : valideurs = CODIR actifs de toutes les directions co-porteuses (porteuse comprise) ; figement refusé à tout rôle tant que ce n'est pas complet ; accepté quand tous ont validé ; refusé de nouveau après modification d'un projet, d'un chantier, d'un jalon ou d'un lien de direction ;
  - dérogation : refusée pour un CODIR / pilote / contributeur ; acceptée pour admin de l'espace / consultant du dossier / superadmin de ce workspace ; refusée si la direction a un CODIR actif ; trace `audit_events` présente ; remise en jeu après modification ; si un CODIR actif est rattaché ensuite, sa validation redevient attendue ;
  - un CODIR non valideur ne peut pas valider (RPC refusée) ; lecture des validations/dérogations limitée au workspace et aux rôles autorisés.
- **Vitest / build** : tests ciblés sur les helpers modifiés (mapping directions contributrices par identifiants dans `ProjectSelector`, `openReviewAudience`, état de validation côté client) ; `npx tsc --noEmit`, `npm test`, `npm run build`.
- **Recette écran** : `recette-codir@yopmail.com` fige « Ma direction » (World Company) ; pilote voit toutes les roadmaps de l'entreprise et fige ; roadmap transverse : statut affiché, validation par chaque CODIR co-porteur, blocage puis déblocage ; direction co-porteuse sans CODIR actif : blocage puis dérogation tracée par admin/consultant/superadmin ; modification d'un jalon → validations remises à zéro ; contributeur sans action.
- **Non-régression** : ouverture de revue, audience, gestion des participants et arbitrage (REF-7b.9) inchangés ; snapshots existants lisibles ; le filtre du sélecteur de projets inchangé.

### 6. Points de vigilance et limites

- La reprise des directions contributrices crée les directions manquantes dans le workspace du projet (base de test sans vraies données client) ; les directions `is_transverse = true` ne servent pas de correspondance et ne sont pas co-pilotes.
- Une direction co-porteuse sans CODIR actif bloque le figement ; la dérogation est bornée à ce cas et suit le contenu (empreinte) — jamais un contournement d'un CODIR actif.
- La dérogation est accordée par l'admin de l'espace, le consultant du dossier ou le superadmin de l'entreprise concernée ; trace dans `audit_events`.
- Le pilote voit toutes les roadmaps de son entreprise ; le sélecteur de projets garde son propre filtre (hors périmètre).
- La validation transversale ne donne aucun droit d'édition sur la roadmap d'un voisin.
- Hors périmètre : affichage des erreurs en rouge clignotant, déplacement du workflow CODIR dans « Feedbacks Roadmap », refonte graphique, notifications.

### 7. Références

- Décisions PO du 23 décembre 2026 : ce fichier (réponses 1 à 12) et `docs/regles-metier-perimetre-droits-revue.md` §2 (Validation CODIR d'une roadmap transversale avant figement).
- Règles métier : référence unique §2, §18, §22, §24, §26 ; doxa §4.2, §4.3, §8.
- Sécurité : `docs/regles-securite-codage.md` ; `docs/plan-suite-apres-owasp.md`.
- Existant : `docs/supabase-roadmap-snapshots.sql`, migration `supabase/migrations/20261221062700_ref_7b9_review_cycle_rules.sql`, `src/lib/api/projets.ts`, `src/ProjectSelector.tsx`, `src/lib/openReviewAudience.ts`.
- Workflow : `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md`.

---

## Plan technique — révision 1 (historique, suspendu)

Plan rédigé pour la **story révision 1** ; il ne couvre pas la story révision 2 (pilote toutes roadmaps, directions contributrices par identifiants, blocage sans CODIR actif + dérogation tracée, co-portage). Il est **suspendu** ; un plan révision 2 sera rédigé après les revues et l'approbation de la story révision 2. Il n'a jamais été autorisé pour le code.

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
