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

Recette écran de REF-7b.9 du 21 décembre 2026, constat du PO : l'écran d'arbitrage actuel est « une ligne pour arbitrer avec juste une boîte de dialogue, ce n'est pas le produit, normalement le CODIR voit les arbitrages sur la roadmap ». Le PO a choisi la variante UX aboutie proposée par Pi et a demandé de la traiter comme la story **REF-7d** avant de finir la recette de REF-7b.9 (choix « b » du 21 décembre 2026 ; ce choix n'est pas une approbation de story).

### Problème

Le CODIR ne peut pas arbitrer les retours de revue dans le contexte de la roadmap. Le seul écran existant est un provisoire technique dans `MaturityRoadmap` : liste brute de retours avec un lien « Arbitrer » qui ouvre des boîtes de dialogue système (`window.prompt`). Il ne montre ni le jalon, ni le chantier, ni la partie prenante commentés ; il propose même l'arbitrage sur les **réactions**, alors que la règle leur donne seulement « lu / non lu » (écart constaté en recette REF-7b.9) ; il reste affiché quand la revue est fermée.

### Valeur

Le CODIR arbitre au bon endroit, sur la roadmap, dans le contexte de l'élément commenté, avec des cartes lisibles plutôt qu'une boîte de dialogue système. Les participants voient une décision tracée et comprise. L'écran s'appuie sur les composants et tokens déjà présents dans le SaaS. Il prépare les indicateurs de retours sur la grille (REF-7b.5ter) et le récapitulatif côté reviewer (REF-7b.7) sans les remplacer.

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

1. **Sur la grille roadmap** : un indicateur discret sur le chantier / jalon qui porte des retours (nombre à traiter ou non lus).
2. **Clic sur le chantier ou le jalon** : le drawer latéral existant (`mr-drawer`, comme le détail jalon actuel) s'ouvre avec une section **« Retours de la revue »** en bas, près de l'élément commenté.
3. **Cartes de retours** (mêmes codes visuels que côté reviewer) :
   - **Réaction** : texte + bouton « Marquer comme lu » / badge « Lu par le CODIR ». Aucun statut d'arbitrage.
   - **Demande de décision / proposition de chantier** : bloc Constat · Proposition · Bénéfice (ou titre + axe pour une proposition) + choix **OK / NOK / Sous condition** + motivation (obligatoire si NOK ou sous condition) + bouton « Enregistrer » ; badge de statut `.mr-review-status-badge` (Validé / Refusé / Sous condition).
4. **Bandeau « Revue collective »** : synthèse compacte (retours à arbitrer, réactions non lues).
5. **Revue fermée** : plus aucune action d'arbitrage ; les retours restent consultables en lecture seule.
6. **Suppression** du panneau liste brute et des `window.prompt`.
7. Thème : tokens existants, light + dark, focus visibles, SVG inline ; drawer déjà responsive (plein écran sous 768 px).

### Hypothèses

- L'écran réutilise les droits d'arbitrage déjà en base et à l'écran (RLS / `can_arbitrate_snapshot`, `arbitrateFeedback`), sans nouveau droit ni nouvelle règle de visibilité.
- Le pattern retenu est le **drawer latéral contextuel** (comme le détail jalon) plutôt qu'un panneau flottant `react-rnd` (objet de REF-7b.6 côté reviewer).
- Les retours sont rattachés à l'élément d'origine par `target_type` / `target_id` (chantier, jalon, partie prenante) déjà stockés.
- La notification cumulative reviewer (quand toutes les demandes de décision et propositions sont arbitrées) existe déjà depuis REF-7b.9 et n'est pas à refaire.
- La fermeture de campagne (`Fermer la revue`) existe déjà depuis REF-7b.9.

### Points à valider (questions ouvertes, aucune réponse)

1. **Périmètre avec les lots voisins** : quelles parts de REF-7d, de REF-7b.5ter (indicateurs sur la grille) et de REF-7b.7 (récap côté reviewer) ? La pastille sur la grille entre-t-elle dans REF-7d ou attend-on REF-7b.5ter ?
2. **Support d'affichage** : les retours portent sur une version figée (snapshot de revue). Faut-il les afficher sur la version figée sélectionnée, sur la roadmap en cours d'édition, ou les deux ? Comment traiter un élément modifié ou supprimé depuis le figement ?
3. **Réponse optionnelle du CODIR aux réactions** : règle § 25 (« lu + réponse optionnelle »). Est-elle dans ce lot ? Quel champ utiliser (`parent_id` existe pour les réponses à 2 niveaux, aucun texte de réponse n'est aujourd'hui saisi à l'écran) ?
4. **Arbitrage hors revue ouverte** : l'arbitrage est-il possible seulement quand le snapshot est `in_review`, ou aussi après fermeture (lecture seule / actions masquées) ? Confirmer lecture seule quand la revue est fermée.
5. **Rôles et visibilité** : confirmer que l'écran suit les droits existants (CODIR owner + `pilote` / `admin` / consultant en soutien technique + superadmin le cas échéant ; contributeur non). Qui voit les retours sur une roadmap transverse (chaque CODIR owner arbitre les retours de ses reviewers, § 25) ?
6. **Écart REF-7b.9** : la recette de REF-7b.9 est en pause avec un écart ouvert (réactions proposées à l'arbitrage, bloc affiché revue fermée). Est-il absorbé par REF-7d, ou corrigé à part avant de finir la recette ?
7. **« Clôture cycle feedback »** (libellé backlog REF-7d) : est-ce la fermeture de campagne déjà livrée par REF-7b.9, ou un nouvel état / une nouvelle action à définir ?

### Incréments (proposés)

1. **Accès contextuel** : indicateur sur les chantiers / jalons commentés et ouverture du drawer sur l'élément concerné.
2. **Section « Retours de la revue »** : cartes selon le kind (réaction / décision / proposition), lecture seule par défaut.
3. **Actions en ligne** : « Marquer comme lu / non lu » pour les réactions ; arbitrage OK / NOK / Sous condition + motivation pour décisions et propositions, avec verrou de version et trace d'audit.
4. **Synthèse et états** : compteurs dans le bandeau revue, lecture seule quand la revue est fermée.
5. **Retrait du provisoire** : suppression du panneau liste brute et des boîtes de dialogue système (`window.prompt`).
6. **Selon réponses** : réponse CODIR optionnelle aux réactions ; partage éventuel des réponses reporté si hors périmètre.

### Critères (vérifiables à l'écran, dans les données ou par test)

- Un chantier ou un jalon commenté est repérable sur la grille et ouvre le drawer avec ses retours correspondants.
- Une **réaction** n'affiche aucun statut d'arbitrage (`pending` / `ok` / `nok` / `sous_condition`) ni bouton OK/NOK ; elle affiche « lu / non lu » et permet au CODIR de marquer comme lu.
- Une **demande de décision** et une **proposition de chantier** affichent Constat / Proposition / Bénéfice et permettent un arbitrage OK / NOK / Sous condition ; la motivation est refusée si vide en NOK ou sous condition et acceptée vide en OK.
- L'arbitrage enregistré s'affiche avec le badge de statut attendu ; la trace `feedback_arbitrated` est écrite ; la notification cumulative part quand toutes les demandes de décision et propositions du participant sont arbitrées (acquise REF-7b.9, non régressée).
- Deux onglets modifiant le même retour : la seconde action est refusée avec un message clair, sans écrasement silencieux.
- Revue fermée : retours consultables en lecture seule ; aucune action d'arbitrage ni de « lu ».
- Aucune boîte de dialogue système (`window.prompt`, `window.alert`) pour arbitrer.
- Seuls les rôles autorisés à arbitrer voient et exécutent les actions ; un participant / contributeur ne peut ni voir les retours des autres ni arbitrer.
- Interface en thème clair et sombre avec tokens existants, focus visibles, drawer utilisable sur mobile.

### Question ouverte et blocages

- Aucun blocage technique constaté à ce stade.
- Les 7 points à valider ci-dessus sont des questions ouvertes dans le périmètre ; aucune n'est tranchée.
