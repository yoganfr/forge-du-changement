# Story REF-7d — Arbitrage des retours sur la roadmap

Dernière mise à jour : **21 décembre 2026**, 17 h 45 (Europe/Paris)

Contexte : entrée **EPIC 3 · REF-7d** de `docs/backlog.md` — « Arbitrage responsable roadmap : OK / NOK / Sous condition (propositions + demandes de décision) + Accusé réception (réactions) + clôture cycle feedback + notif cumulative reviewer ». Story ouverte pendant la recette écran de REF-7b.9 (21 décembre 2026) après constat du provisoire d'arbitrage dans `src/MaturityRoadmap.tsx`.

## Story — révision 1

| Ligne | État |
|---|---|
| Story | révision 1, **en préparation** (ni revue, ni approbation) |
| Revue critique | **à écrire** — non requise pour préparer la story, obligatoire avant approbation |
| Revue sensible | à statuer : présumée **non requise** si aucun droit, aucune isolation entre entreprises et aucun périmètre transverse ne changent (l'écran réutilise les droits RLS existants) ; à confirmer en revue critique |
| Autorisation de planifier | non donnée |
| Plan technique | non rédigé |
| Autorisation de coder | non donnée |

### Origine

Recette écran de REF-7b.9 du 21 décembre 2026, constat du PO : l'écran d'arbitrage actuel est « une ligne pour arbitrer avec juste une boîte de dialogue, ce n'est pas le produit, normalement le CODIR voit les arbitrages sur la roadmap ». Le PO a choisi la variante UX aboutie proposée par Pi et a demandé de la traiter comme la story **REF-7d** avant de finir la recette de REF-7b.9 (choix « b » du 21 décembre 2026 ; ce choix n'est pas une approbation de story). Ordre retenu le 21 décembre 2026 (réponse 6 ci-dessous) : corriger à part le défaut de l'écran provisoire, finir la recette REF-7b.9, puis REF-7d.

### Réponses consignées (ne sont pas des approbations)

Réponses obtenues les 21 et 23 décembre 2026 (carte de dialogue / réponse libre ; elles ne valent ni approbation ni autorisation) :

1. **Périmètre avec les lots voisins.** Réponse libre : « prends toutes ces fonctionnalités à la fois ! » → REF-7d comprend le drawer et l'arbitrage, la pastille sur la grille (chantiers et jalons commentés) et le récapitulatif côté reviewer (REF-7b.7). Point résiduel : le reste de REF-7b.5ter (accès à l'édition depuis la grille côté reviewer) n'est pas précisé par cette réponse.
2. **Support d'affichage.** Choix « Version figée envoyée en revue » : le CODIR voit et arbitre les retours sur la version figée de la revue, pas sur la roadmap en cours d'édition.
3. **Réponse écrite aux réactions.** Choix « Oui, réponse écrite, visible du seul participant concerné » : le CODIR peut répondre par écrit à une réaction ; la réponse n'est visible que du participant à qui elle s'adresse (isolation stricte).
4. **Arbitrage après fermeture.** Choix « Oui, le CODIR peut encore arbitrer après fermeture » : la fermeture de campagne empêche les participants de modifier ou ajouter des retours ; le CODIR peut encore traiter les retours déjà reçus.
5. **Rôles et visibilité.** Choix « Exactement les droits actuels » : CODIR propriétaire de la revue + pilote / admin / consultant / superadmin en soutien technique ; participant limité à ses propres retours et réponses ; aucun nouveau droit.
6. **Défaut de l'écran provisoire.** Choix « Corriger à part, finir la recette, puis 7d » : un petit correctif retire l'arbitrage proposé sur les réactions ; la recette REF-7b.9 reprend ensuite (étapes 4 à 7) ; REF-7d vient après.
7. **« Clôture du cycle de retours ».** Choix « C'est la fermeture de revue déjà existante » : le bouton « Fermer la revue » livré par REF-7b.9 ; aucun nouvel état ni nouvelle action.
8. **Précision UX d'arbitrage (demande du 21 décembre 2026 pendant la recette REF-7b.9).** Phrase : « là c'est pas au niveau comme manière d'arbitrer, cela doit offrir un sélecteur sur les 3. ok avec un boite de dialogue pour commentaire, "nok" avec la même boite de dialogue et sous-condition avec la même boîte de dialogue ». L'arbitrage doit offrir un sélecteur sur OK / NOK / Sous condition et une boîte de dialogue de commentaire commune (obligatoire pour NOK et Sous condition, facultative pour OK) ; pas de saisie libre du statut ni de boîte de dialogue système. Appliqué par un correctif provisoire (commit `3069831`) en attendant REF-7d.
9. **Entrée du workflow de revue CODIR et interface graphique (demande du 21 décembre 2026).** Phrase : « note aussi qu'il faut retravailler l'interface graphique et l'endroit où aller chercher le workflow de review pour le CODIR (pas dans l'onglet Roadmap mais dans l'onglet Feedback roadmap, qui actuellement revoit vers une page blanche) ». Le workflow de revue côté CODIR doit être accessible depuis l'onglet « Feedbacks Roadmap » (version membre CODIR) et non depuis l'onglet Roadmap ; cet onglet affiche aujourd'hui un module en préparation (page blanche). L'interface graphique est à retravailler.
10. **Suivi des retours en haut de page (remontée du 23 décembre 2026 pendant la recette REF-7b.9).** Phrase : « il faudrait mettre en début de la page ce qui est en bas pour éviter de trop scroller pour regarder où en sont les feedbacks ! » → le suivi des retours / arbitrages doit être accessible en haut de page (ou via l'onglet dédié Feedbacks Roadmap), pas tout en bas de la page Roadmap.
11. **Affichage des erreurs (remontée du 23 décembre 2026).** Phrase : « "Impossible de créer le snapshot roadmap", ce serait bien de le mettre en rouge comme une forme de notification (avec un clignotement simple) » → les erreurs métier / techniques doivent s'afficher en rouge sous forme de notification, avec un clignotement simple.

### Problème

Le CODIR ne peut pas arbitrer les retours de revue dans le contexte de la roadmap. Le seul écran existant est un provisoire technique dans `MaturityRoadmap` : liste brute de retours avec un lien « Arbitrer » qui ouvre des boîtes de dialogue système (`window.prompt`). Il ne montre ni le jalon, ni le chantier, ni la partie prenante commentés ; il propose même l'arbitrage sur les **réactions**, alors que la règle leur donne seulement « lu / non lu » (écart constaté en recette REF-7b.9) ; il reste affiché quand la revue est fermée.

### Valeur

Le CODIR arbitre au bon endroit, sur la roadmap, dans le contexte de l'élément commenté, avec des cartes lisibles plutôt qu'une boîte de dialogue système. Les participants voient une décision tracée et comprise. L'écran s'appuie sur les composants et tokens déjà présents dans le SaaS. REF-7d intègre aussi la pastille sur la grille signalant les chantiers et jalons commentés (part indicateurs de REF-7b.5ter) et le récapitulatif côté reviewer (REF-7b.7), et permet une réponse écrite du CODIR aux réactions (visible du seul participant concerné).

### Faits sourcés

- **Règles métier** : `docs/regles-metier-perimetre-droits-revue.md` § 24 (trois kinds de retours, réaction sans statut d'arbitrage et « lu », décisions/propositions immuables après soumission, cibles commentables `chantier`, `jalon`, `raci_chantier`), § 25 (arbitrage `pending` / `ok` / `nok` / `sous_condition`, motivation obligatoire si `nok` ou `sous_condition`, optionnelle si `ok` ; réactions : pas d'arbitrage, « lu » + réponse optionnelle ; qui arbitre ; trace `feedback_arbitrated` ; notification cumulative).
- **Spécification cycle de revue** : `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` § 3.2 (actions CODIR par feedback), § 3.3 (notification cumulative), § 4 (réouverture), § 5 (isolation stricte et 2 niveaux de réponse ; options de partage et de hiérarchie profonde reportées, table `roadmap_snapshot_review_config` non implémentée).
- **Backlog** : `docs/backlog.md` EPIC 3 · REF-7d (périmètre cible), REF-7b.5ter (indicateurs feedbacks sur la grille roadmap), REF-7b.6 (panneau flottant déplaçable côté reviewer, `react-rnd`), REF-7b.7 (récap arbitrages côté reviewer), REF-7b.9 (écarts base ↔ règles livrés le 21 décembre 2026).
- **Code lu le 21 décembre 2026** :
  - `src/MaturityRoadmap.tsx` : bloc provisoire « Arbitrage CODIR (feedbacks en revue) », `handleArbitrateFeedback` avec `window.prompt('Décision CODIR : ok | nok | sous_condition', 'ok')` puis `window.prompt('Motivation CODIR (obligatoire)', '')` ; liste les retours de `listSnapshotFeedbacks` sans filtrer les réactions ; reste rendu quand la revue est fermée ; `JalonDrawer` (`mr-drawer-overlay` / `mr-drawer`) existant pour le détail d'un jalon.
  - `src/pages/ReviewerSnapshotPage.tsx` : cartes `.reviewer-fb-list`, badge « Lu par le CODIR » (`.reviewer-fb-ack`, œil SVG), `.reviewer-fb-arbitrage` + `.mr-review-status-badge--ok/nok/sous_condition`, panneau latéral collant `.reviewer-layout__sidebar`.
  - `src/lib/api/roadmapReviews.ts` : `arbitrateFeedback` (verrou de version `expectedVersion`), `listSnapshotFeedbacks`, types de retours.
  - `src/lib/api/roadmapReviews.ts` + migrations `20261221062700_ref_7b9_review_cycle_rules.sql` : notification cumulative reviewer déjà livrée (Edge Function `review-notifications`), audit `feedback_arbitrated`, `snapshot_review_closed`.
- **Base Supabase inspectée le 21 décembre 2026 (MCP)** : table `roadmap_review_feedbacks` avec `kind` (`reaction`, `decision`, `proposition_chantier`), `target_type` / `target_id` (`projet`, `chantier`, `jalon`, `raci_chantier`, `proposition`), `comment`, `constat`, `proposition`, `benefice`, `projet_pere_id`, `axe`, `titre_chantier`, `codir_status`, `codir_motivation`, `codir_user_id`, `codir_at`, `parent_id` (réponses), `reaction_acknowledged_at`, `version` ; contrainte `codir_status` : `NULL` obligatoire pour `reaction`, `pending` / `ok` / `nok` / `sous_condition` pour `decision` et `proposition_chantier` ; triggers de garde-fou et d'audit déjà en place.
- **Constats de recette REF-7b.9 (21 décembre 2026)** : sur la revue V10, le bloc provisoire affiche les deux réactions avec « statut: pending » et un bouton « Arbitrer », alors que la contrainte SQL interdit tout statut sur une réaction ; le clic échouerait. La fermeture de campagne (statut basculé en brouillon + trace `snapshot_review_closed`) est validée.
- **Remarques d'affichage relevées en recette** (hors REF-7d, à traiter séparément) : marge gauche absente sur les pages Review Roadmap et Feedbacks Roadmap ; bannière de réouverture sans espacement avant le titre « Roadmap figée (lecture seule) » ; panneau latéral droit de la revue non collant au défilement.

### Variante UX proposée (point de départ, à revoir en critique)

Réutilise les patterns existants du SaaS, sans nouvelle bibliothèque :

1. **Sur la grille roadmap** : un indicateur discret (pastille) sur le chantier / jalon qui porte des retours (nombre à traiter ou non lus). — inclus dans REF-7d par la réponse 1.
2. **Clic sur le chantier ou le jalon** : le drawer latéral existant (`mr-drawer`, comme le détail jalon actuel) s'ouvre avec une section **« Retours de la revue »** en bas, près de l'élément commenté.
3. **Cartes de retours** (mêmes codes visuels que côté reviewer) :
   - **Réaction** : texte + bouton « Marquer comme lu » / badge « Lu par le CODIR », et réponse écrite facultative du CODIR visible du seul participant concerné (réponse 3). Aucun statut d'arbitrage.
   - **Demande de décision / proposition de chantier** : bloc Constat · Proposition · Bénéfice (ou titre + axe pour une proposition) + choix **OK / NOK / Sous condition** + motivation (obligatoire si NOK ou sous condition) + bouton « Enregistrer » ; badge de statut `.mr-review-status-badge` (Validé / Refusé / Sous condition).
4. **Bandeau « Revue collective »** : synthèse compacte (retours à arbitrer, réactions non lues).
5. **Revue fermée** : les participants ne peuvent plus modifier ni ajouter de retours ; le CODIR peut encore arbitrer les retours déjà reçus sur la version figée (réponse 4).
6. **Côté participant** : récapitulatif global des retours et de leur arbitrage (badges, notification cumulative existante) — inclus dans REF-7d par la réponse 1 (REF-7b.7).
7. **Suppression** du panneau liste brute et des `window.prompt`.
8. Thème : tokens existants, light + dark, focus visibles, SVG inline ; drawer déjà responsive (plein écran sous 768 px).

### Hypothèses (restantes)

- Le pattern retenu est le **drawer latéral contextuel** (comme le détail jalon) plutôt qu'un panneau flottant `react-rnd` (objet de REF-7b.6 côté reviewer).
- Les retours sont rattachés à l'élément d'origine par `target_type` / `target_id` (chantier, jalon, partie prenante) déjà stockés.
- La notification cumulative reviewer (quand toutes les demandes de décision et propositions sont arbitrées) existe déjà depuis REF-7b.9 et n'est pas à refaire.
- Les droits actuels (réponse 5) restent la base : l'écran réutilise les contrôles existants (RLS / `can_arbitrate_snapshot`, `arbitrateFeedback`) sans nouvelle policy.
- La fermeture de campagne (`Fermer la revue`) existe déjà depuis REF-7b.9 et reste l'action de clôture du cycle (réponse 7).

### Questions tranchées et question restante

Les 7 questions initiales sont tranchées par les réponses consignées ci-dessus. Il reste un point à préciser :

- **Reste de REF-7b.5ter** : l'accès à l'édition depuis la grille côté reviewer fait-il partie de REF-7d, ou reste-t-il dans REF-7b.5ter ?

### Incréments (proposés)

1. **Accès contextuel et pastille** : pastille sur les chantiers / jalons commentés et ouverture du drawer sur l'élément concerné (réponse 1).
2. **Section « Retours de la revue »** : cartes selon le kind (réaction / décision / proposition), sur la version figée de la revue (réponse 2).
3. **Actions sur les réactions** : « Marquer comme lu / non lu » et réponse écrite facultative du CODIR, visible du seul participant concerné (réponse 3).
4. **Arbitrage des décisions et propositions** : OK / NOK / Sous condition + motivation, avec verrou de version et trace d'audit.
5. **Synthèse et états** : compteurs dans le bandeau revue ; après fermeture de campagne, participants bloqués et CODIR encore autorisé à arbitrer les retours reçus (réponse 4).
6. **Récapitulatif côté reviewer** : tableau global et badges d'arbitrage (REF-7b.7, réponse 1).
7. **Retrait du provisoire** : suppression du panneau liste brute et des boîtes de dialogue système (`window.prompt`).
8. **Entrée CODIR et interface graphique** : déplacer le workflow de revue / arbitrage du CODIR dans l'onglet « Feedbacks Roadmap » (version membre CODIR, page blanche aujourd'hui) au lieu de l'onglet Roadmap, et retravailler l'interface graphique.

### Critères (vérifiables à l'écran, dans les données ou par test)

- Un chantier ou un jalon commenté est signalé par une pastille sur la grille (version figée de la revue) et ouvre le drawer avec ses retours correspondants.
- Une **réaction** n'affiche aucun statut d'arbitrage (`pending` / `ok` / `nok` / `sous_condition`) ni bouton OK/NOK ; elle affiche « lu / non lu » et permet au CODIR de marquer comme lu.
- Une réaction peut recevoir une réponse écrite du CODIR ; ce participant la voit, un autre participant ne la voit pas.
- Une **demande de décision** et une **proposition de chantier** affichent Constat / Proposition / Bénéfice et permettent un arbitrage OK / NOK / Sous condition ; la motivation est refusée si vide en NOK ou sous condition et acceptée vide en OK.
- L'arbitrage enregistré s'affiche avec le badge de statut attendu ; la trace `feedback_arbitrated` est écrite ; la notification cumulative part quand toutes les demandes de décision et propositions du participant sont arbitrées (acquise REF-7b.9, non régressée).
- Deux onglets modifiant le même retour : la seconde action est refusée avec un message clair, sans écrasement silencieux.
- Après fermeture de campagne : les participants ne peuvent plus modifier ni ajouter de retours ; le CODIR peut encore arbitrer les retours déjà reçus sur la version figée.
- Le participant dispose d'un récapitulatif global de ses retours et de leur arbitrage.
- L'arbitrage se fait par un sélecteur OK / NOK / Sous condition et un commentaire dans une boîte de dialogue de l'application (aucune boîte de dialogue système `window.prompt` / `window.alert`, aucune saisie libre du statut).
- Seuls les rôles autorisés à arbitrer voient et exécutent les actions ; un participant / contributeur ne peut ni voir les retours des autres ni arbitrer.
- Interface en thème clair et sombre avec tokens existants, focus visibles, drawer utilisable sur mobile.

### Questions ouvertes et blocages

- Aucun blocage technique constaté à ce stade.
- Une seule question ouverte dans le périmètre : le reste de REF-7b.5ter (accès à l'édition depuis la grille côté reviewer) — inclus dans REF-7d ou laissé à REF-7b.5ter ?
