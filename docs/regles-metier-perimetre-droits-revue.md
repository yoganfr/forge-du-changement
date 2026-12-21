# Règles métier — Périmètre, droits et revue (référence alignée)

**Document de référence unique** pour :

- le périmètre des roadmaps (CODIR, projets transverses) ;
- les rôles, invitations et retraits ;
- la Vue décideur et le dirigeant désigné ;
- le cycle de revue roadmap (qui ouvre, qui arbitre, écran resserré).

Il applique la **décision du 1er novembre 2026 (16 h 19)** et **prime** sur les passages encore à l'ancienne formule de :

- `docs/# Règles métier — Maturity Roadmap.md` §1 bis ;
- `docs/maturity-roadmap-synthese-evolutions-produit.md` §6 ;
- `docs/proposition-regles-matrice-permissions.md`.

Les règles de détail du cycle de revue (lifecycle reviewer, feedbacks, arbitrage, isolation, notifications, audit) restent dans `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` ; ce document-ci en fixe la lecture alignée avec la doxa.

Dernière mise à jour : **21 décembre 2026**, 05 h 35 (Europe/Paris)

---

## 1. Espace, isolation, rôles

Un **workspace** = une entreprise cliente : dossier fermé, isolation par RLS. On n'y accède que si on en est membre, consultant rattaché au dossier, ou équipe plateforme (superadmin) pour support/maintenance.

| Rôle / statut | Dans le récit | Ce qui le caractérise |
|---------------|---------------|-----------------------|
| **superadmin** (`users.is_platform_superadmin`) | Gardien du produit | Accès exceptionnel à tous les espaces pour support/urgence, **tracé**. N'est pas l'« admin » d'un espace client. |
| **admin** (`users.role = 'admin'`, workspace_id) | Administrateur de l'espace entreprise | Super-utilisateur **de son seul workspace** : invitations, flux d'invitations, paramètres/fiche entreprise, pilotage des accès. Voit et peut modifier toutes les roadmaps comme le chef de projet ; peut ouvrir une revue. **N'arbitre pas** les retours de revue. |
| **consultant** (rattachement `workspace_consultants`) | Accompagne le client | **Responsable du dossier** (*owner*) ou **collaborateur**. Voit uniquement les entreprises auxquelles il est rattaché. Droits d'arbitrage de revue : oui, conservés en soutien du client / d'un membre CODIR ; usage inhabituel dans la méthodologie normale (cf. §9). |
| **codir** | Membre du comité | **Possède sa roadmap** et ses chantiers ; lit les roadmaps des autres CODIR du même espace ; ouvre la revue vers ses N-1 ; **arbitre** les retours de sa revue. Sur un projet transverse, contribue pour sa part sur sa roadmap. |
| **pilote** | Chef de projet | Voit et peut modifier toutes les roadmaps de l'entreprise ; peut ouvrir une revue ; **n'arbitre pas** les retours. Consulte une revue avec le **menu complet**. |
| **contributeur** | Personne invitée à commenter une revue | En général le N-1 du CODIR, invité **comme contributeur** au moment de l'ouverture de la revue (après la réunion réelle de partage de la V1). Pendant cette revue, son écran est resserré (§7). |
| **dirigeant** | Membre **CODIR désigné** sur l'espace | **Pas un rôle de `users`** : désignation `workspaces.dirigeant_user_id` (trace audit `workspace_dirigeant_set`). Tant qu'il est désigné, il ouvre la **Vue décideur** en plus de son rôle CODIR. |

**Invitations** : tout consultant du dossier (owner ou collaborateur), l'**admin** de l'espace et les **CODIR** peuvent inviter. `pilote` et `contributeur` : non en l'état.

**Aucune décision sur un droit ou un écran sans relire la matrice de recette (§3) et cette page.**

---

## 2. Périmètre des roadmaps et projets transverses

Règle structurante (doxa §4.3, décision du 1er novembre 2026, 16 h 19) :

1. **Chaque membre CODIR possède sa roadmap** et les **chantiers** qui y sont rattachés. Ce n'est pas la grille du voisin.
2. Il **lit** la roadmap d'un autre CODIR du même espace (lecture, sans réécriture).
3. Un **projet qui traverse plusieurs directions** est porté **sur la roadmap de chaque direction concernée**. Chaque comité **contribue pour sa part, sur sa propre roadmap**. Il ne réécrit pas la part du voisin.
4. Dans l'outil aujourd'hui, un projet peut être **marqué transverse**. La fenêtre « Ouvrir la revue » propose alors les personnes des autres directions.
5. Le **Gantt qui lirait toutes les directions ensemble** reste à faire (**EPIC 2 · REF-3**).

Remplace les formulations antérieures (« BUILD disjoints sauf roadmap transversale explicite » ; « le voisin ne modifie que les lignes du projet sur la roadmap de l'autre » ; co-owners réservés aux roadmaps transverses en tant que seul cas de recoupement).

---

## 3. Vue décideur

- **Lecture, validation décideur, retrait, historique** autorisés pour : `superadmin`, `consultant`, `admin`, `pilote`, **et le dirigeant CODIR désigné** du workspace.
- Refusés : `codir` non-désigné, `contributeur`.
- La **validation décideur** est un **jalon de gouvernance** : date de revue et commentaire obligatoires ; le retrait impose un motif ; l'historique est consultable depuis `audit_events`.
- Terminologie UX : **Vue décideur** (ex-Vue DG), **validation décideur** (ex-validation DG).

### Matrice de recette

| Rôle | Voir Vue décideur | Valider décideur | Retirer validation | Voir historique |
|---|---|---|---|---|
| superadmin | Oui | Oui | Oui | Oui |
| consultant | Oui | Oui | Oui | Oui |
| admin | Oui | Oui | Oui | Oui |
| pilote | Oui | Oui | Oui | Oui |
| dirigeant CODIR désigné | Oui | Oui | Oui | Oui |
| codir non-désigné | Non | Non | Non | Non |
| contributeur | Non | Non | Non | Non |

---

## 4. Invitations

- **Qui peut inviter** : tout **consultant** rattaché au dossier (owner **ou collaborateur**), l'**admin** de l'espace entreprise, les membres **CODIR** (équipes de leur espace). `pilote` et `contributeur` : non.
- **Formes** : invitation une par une (email + rôle) ou **par lot CSV** (colonnes email, rôle optionnel ; rôle par défaut choisi dans l'interface).
- **Rôles invités** : rôles métier côté client (`codir`, `pilote`, `contributeur`) ; côté plateforme `consultant` via `workspace_consultants`.
- **Renvoi** du lien de connexion possible pour une invitation en attente.
- **Fiche entreprise** (logo, nom, secteur, taille, paramètres) : **consultant responsable** (owner), **admin** de l'espace, **superadmin**. Pas le consultant collaborateur seul. Pas CODIR.
- **Premier jour d'un client autonome** : le créateur de l'espace ou la personne désignée devient **admin** de l'espace ; prévoir un second admin ou une procédure support en cas de départ.
- **Trace** : les lots d'invitation relèvent du journal dédié **EPIC 11 · REF-51** (quand complété côté UI) ; les actions sensibles passent par `audit_events`.

---

## 5. Retraits d'accès

- **Qui peut retirer un membre côté client** (compte membre, invitation en attente, rattachement consultant) :
  - **superadmin** : toujours (support/urgence, tracé) ;
  - **consultant owner** ou **admin** de l'espace : oui (même périmètre que « piloter les accès », fonction **`can_manage_workspace`**) ;
  - **consultant collaborateur** : non ;
  - **CODIR / pilote / contributeur** : non.
- **Garde-fou** : pas d'auto-retrait via ce flux.
- **Côté base** : politiques RLS **DELETE** sur `users`, `invitations`, `workspace_consultants` — migration `supabase/migrations/20260510153751_member_removal_rls_delete_policies.sql`.

---

## 6. Cycle de revue — constitution et ouverture

- **Préalable métier** : une **réunion réelle** partage la **V1**. Ensuite seulement le CODIR ouvre la revue sur la roadmap figée.
- **Qui invite les reviewers** : le **CODIR propriétaire** invite ses N-1 **comme contributeurs** (rôle `contributeur`) à l'ouverture de la revue.
- **Qui peut ouvrir une revue** : `codir` (sa roadmap), `pilote`, `admin`, `superadmin` (et consultant selon les droits du dossier). `pilote` et `admin` ouvrent **sans arbitrer** les retours (§9).
- **Projet transverse** : la fenêtre « Ouvrir la revue » propose aussi les personnes des **autres directions** quand la version figée contient un tel projet.
- **Contenu de l'ouverture** : sélection des reviewers, date limite (deadline), envoi de l'e-mail de connexion vers la revue (sans nom de version ni de date limite dans l'e-mail, décision du 19/10/2026), trace `snapshot_review_opened`.
- **Tableau de pilotage de la revue** (visibilité) : CODIR concerné, consultants rattachés au dossier, superadmin, **admin** de l'espace, **pilote** quand il existe. L'écran ne se resserre que pour les personnes invitées à commenter **cette** revue (§7). Chaîne d'états par reviewer (sans horodatage individuel) : e-mail envoyé → compte créé → revue commencée → revue soumise.

---

## 7. Écran pendant la revue

- Seules les personnes **invitées à commenter cette revue** voient l'**écran resserré** (barre de navigation réduite, retour dashboard, pas de hamburger en fenêtre étroite).
- Le **pilote garde le menu complet** quand il consulte une revue.
- `consultant`, `admin`, `superadmin` et le CODIR propriétaire gardent leur navigation complète.
- Le resserrement n'est **pas** un contrôle d'accès : les données restent protégées par RLS.

---

## 8. Reviewer, feedbacks, immuabilité

Règles reprises de `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` :

- **Lifecycle reviewer** : `pending` → `draft` → `submitted` → `closed` ; réouverture possible par le CODIR owner (`submitted`/`closed` → `draft`), avec audit `snapshot_review_reopened`.
- **Trois kinds de feedbacks** :
  - `reaction` : texte libre ; le CODIR coche « lu » (`reaction_acknowledged_at`) ; reste éditable par le reviewer tant que le snapshot est ouvert (même après lecture/ACK CODIR).
  - `decision` : constat + proposition + bénéfice, trois champs obligatoires ; **immuable après soumission**.
  - `proposition_chantier` : idem + projet père (parmi les projets de la V1), axe, titre du chantier ; **immuable après soumission**.
- **Targets commentables** : `chantier`, `jalon`, `raci_chantier`.
- **Après « Soumettre ma revue »** : aucun nouveau feedback ; décisions/propositions immuables ; réactions encore éditables tant que le snapshot est ouvert.
- **Réouverture** : les décisions/propositions arbitrées ou en attente restent figées ; le reviewer peut créer de **nouvelles** propositions.
- **Retrait d'un reviewer** : seulement tant que `status ≠ submitted` (pending ou draft).
- **Isolation par défaut** : chaque reviewer ne voit que ses propres feedbacks et les réponses du CODIR à ses feedbacks. Options **workspace** (désactivées par défaut) : « partage des propositions entre reviewers » (`proposition_chantier` uniquement) et « réponses CODIR visibles à tous les reviewers ». Le CODIR voit tous les feedbacks du snapshot.
- **Notifications** : dédupliquées par timestamps (`invitation_sent_at`, `reviewer_notified_contributions_arbitrated_at`). Audit minimaliste : `snapshot_review_opened`, `reviewer_submitted`, `feedback_arbitrated`, `snapshot_review_closed`, `snapshot_review_reopened`.

---

## 9. Arbitrage des retours

- **Arbitrage (décisions/propositions)** : `ok` / `nok` / `sous_condition`. Motivation obligatoire si `nok` ou `sous_condition` ; optionnelle si `ok`.
- **Réactions** : pas d'arbitrage ; « lu » + réponse optionnelle.
- **Qui arbitre** :
  - le **CODIR propriétaire** de la roadmap (et, sur une roadmap transverse, chaque CODIR owner arbitre les feedbacks de ses reviewers) ;
  - `pilote` et `admin` **n'arbitrent pas** (décision du 1er novembre 2026) ;
  - `contributeur` (reviewer) : non.
  - le **consultant** du dossier (owner ou collaborateur) **conserve le droit d'arbitrer**, en soutien du client ou d'un membre CODIR. La méthodologie normale laisse l'arbitrage au CODIR : ce droit est une possibilité de soutien, pas un usage courant. Les droits RLS/écran actuels sont conservés (arbitrage PO du 21 décembre 2026).
- **Trace** : `feedback_arbitrated` (statut, motivation, `codir_user_id`), notification cumulative au reviewer quand tous ses feedbacks sont arbitrés.

---

## 10. RLS et garde-fous techniques

- Toute table ou colonne sensible a une **policy RLS explicite** ; lister les policies existantes (`pg_policy`) puis supprimer avant de recréer.
- **Jamais** `SUPABASE_SERVICE_ROLE_KEY` côté client. Dans `/web`, le client admin (bypass RLS) ne sert que les **pages publiques** (`is_public = true`).
- Réutiliser les fonctions helper : `is_platform_superadmin()`, `current_app_user_id()`, `has_workspace_consultant_access()`, `current_member_workspace_id()`, `can_manage_workspace()`.
- Avant toute migration RLS : `/sécurité` voir `docs/regles-securite-codage.md` (les 8 règles).

---

## 10 bis. Écarts constatés base ↔ règles (21 décembre 2026)

Constat Supabase + code du 21 décembre 2026, source : entrée **EPIC 3 « à attribuer »** de `docs/backlog.md`. **À arbitrer avant de poursuivre le fil revue** ; sujet touchant les droits → **revue sensible requise** avant plan. Ne pas corriger « au passage ».

1. RLS `roadmap_review_feedbacks` UPDATE autorise `pilote` et `admin` (et `consultant`) à modifier `codir_status` / `codir_motivation` : contraire à la décision du 1er nov. 2026 pour `pilote` et `admin` (`consultant` : droit conservé en soutien, tranché le 21 déc. 2026, cf. §9).
2. Policy UPDATE `roadmap_snapshot_reviewers` laisse le reviewer modifier sa propre ligne, dont `status` → transitions réservées au CODIR owner selon la spec.
3. Réaction éditable seulement tant que `reaction_acknowledged_at IS NULL` (base + `canEditFeedback`) → la spec §1.2 la dit éditable même après lecture CODIR.
4. `DELETE` feedbacks réservé superadmin / consultant → la spec §6.1 / §10.5 autorise le reviewer à supprimer ses brouillons.
5. Table `roadmap_snapshot_review_config` absente : partage des propositions, réponses CODIR, hiérarchie profonde, convention trigramme non implémentés.
6. Pas de timestamps de déduplication des notifications (`invitation_sent_at`, `reviewer_notified_contributions_arbitrated_at`), pas de champ `version` (verrou optimiste).
7. Audit : `snapshot_review_closed` absent ; `audit_reviewer_reopened` limité à `submitted → draft`.
8. Contrainte `codir_status` accepte aussi `noted`.

---

## 11. Sources

- `docs/doxa-metier-la-forge-du-changement.md` §4.2 (rôles), §4.3 (périmètre BUILD/CODIR, décision 1er nov. 2026 16 h 19), §5, §6.5, §8, §8.1.
- `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` §1–13 (cycle, feedbacks, isolation, permissions/RLS, arbitrage, notifications, audit).
- `docs/proposition-regles-matrice-permissions.md` (invitations, retraits, canaux commerciaux, Vue décideur).
- `docs/README_ref7b-reviewerpage.md` (état REF-7b, décisions cristallisées).
- `docs/backlog.md` EPIC 3, EPIC 10 · REF-47, EPIC 11 · REF-51, EPIC 16 · REF-89, prio « Maintenant » (pilotage de revue, chaîne d'états).
- `docs/history/2026-11-03-recette-masquage-revue.md` (écran resserré REF-7b.4).
