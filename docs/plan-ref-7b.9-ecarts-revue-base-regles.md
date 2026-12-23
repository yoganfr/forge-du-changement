# Story & plan REF-7b.9 — Écarts base ↔ règles du cycle de revue

Dernière mise à jour : **21 décembre 2026**, 06 h 49 (Europe/Paris)

Contexte : entrée **EPIC 3 REF-7b.9** (ex-« à attribuer ») de `docs/backlog.md` — 8 écarts constatés le 21 décembre 2026 entre la base/code et les règles du cycle de revue. Les 8 décisions PO sont consignées dans `docs/regles-metier-perimetre-droits-revue.md` § 27 (et rappelées ci-dessous).

## Story — révision 2

| Ligne | État |
|---|---|
| Story | révision 2, **approuvée**. Phrase du 21 décembre 2026 : « J'approuve la story REF-7b.9, révision de story 2. » |
| Revue critique | **écrite pour la révision 2** — aucun blocage ouvert. Elle n'est pas l'approbation. |
| Revue sensible | **requise** (droits, RLS, transitions) — **écrite pour la révision 2**, réalisée par Pi sur demande explicite du PO du 21 décembre 2026. Aucun blocage ouvert. Elle n'est pas l'approbation. |
| Autorisation de planifier | **donnée** pour la story révision 2. Phrase du 21 décembre 2026 : « J'autorise la planification de REF-7b.9, révision de story 2. » |
| Plan technique | révision 2, ci-dessous. |
| Autorisation de coder | **donnée** pour la story révision 2 et le plan révision 2. Message du 21 décembre 2026 : « go » (en réponse à la demande « J'autorise le code de REF-7b.9, révision de story 2, révision de plan 2. »). |
| Recette écran | **partielle au 21 décembre 2026** — étapes 1 à 3 validées : réaction éditée avec « lu » remis à zéro ; rouvrir un participant soumis / retirer un participant non soumis ; pilote sans actions ; fermer la revue + trace `snapshot_review_closed`. **Correctifs livrés** : `7571f98` (bloc provisoire : décisions et propositions seulement, garde-fou réactions), `712c106` (bouton « Arbitrer » visible sur les décisions `pending`), `3069831` (modale d'arbitrage : sélecteur OK / NOK / Sous condition + commentaire commun, obligatoire pour NOK et Sous condition, facultatif pour OK ; plus de `window.prompt`) ; **étapes 4 à 7 à reprendre** (réponse PO n° 6 du 21 décembre 2026 à la story **REF-7d** : corriger à part, finir la recette, puis 7d ; dossier `docs/plan-ref-7d-arbitrage-roadmap.md`). **Écart constaté** : le bloc provisoire « Arbitrage CODIR » de `src/MaturityRoadmap.tsx` liste les réactions avec statut `pending` et bouton « Arbitrer », contraire à la règle (réactions : « lu » seulement) et refusé par la contrainte SQL. Checklist : `docs/history/2026-12-21-ref-7b.9-ecarts-revue.md` § 7. |
| Mise en œuvre | **code livré** (commit `b2e008f`) ; migrations `20261221062700_ref_7b9_review_cycle_rules.sql` et `20261221063000_ref_7b9_trigger_service_context.sql` appliquées ; Edge Function `review-notifications` déployée (v1). Vérifié : `tsc`, `npm test` (53), `npm run build`, tests SQL RLS/triggers (rôles, réaction + reset « lu », version, suppression, fermeture/audit). Recette emails : **OK** — clé `RESEND_API_KEY` ajoutée côté secrets Supabase, adresse expéditrice `La Forge du Changement <noreply@laforgeduchangement.com>` ; les deux envois testés vers `snowie94@live.fr` ont répondu `200 sent` (fonction v8 active sans surcharge de test, données de test nettoyées, traces remises à zéro). Réception confirmée par le PO le 21 décembre 2026 (choix « a » : les 2 emails reçus). Reste : recette écran. |

### Reprise recette écran — état au 21 décembre 2026 (fin de session)

- **Validé en recette** : étapes 1 à 5 — réaction éditée avec « lu » remis à zéro (version 3) ; rouvrir un participant soumis / retirer un participant non soumis ; pilote sans actions ; fermer la revue → brouillon + trace `snapshot_review_closed` ; suppression d'un brouillon de décision avant soumission + décision figée après soumission ; le bloc admin ne liste plus les réactions ; **étape 5** : modale d'arbitrage validée (sélecteur OK / NOK / Sous condition + commentaire, plus de `window.prompt`), décision « c'est la merde » passée `ok` avec commentaire facultatif vide, décision « Le soleil brille » passée `nok` avec commentaire obligatoire « test NOK réponse », conflit de version testé sur deux onglets, badges + commentaire visibles côté Corinne.
- **Étape 6 (en cours)** : notifications emails réelles — traces en base OK (`submission_notified_at` 21 déc. 2026 17:09:21 ; `reviewer_notified_contributions_arbitrated_at` 23 déc. 2026 22:06:03) ; reste à vérifier la réception des 2 emails sur `recette-admin@yopmail.com` (« revue soumise ») et `recette-contributeur@yopmail.com` (« contributions arbitrées », email unique).
- **Étape 7 validée le 23 décembre 2026 (rejouée)** : le compte `recette-codir@yopmail.com` n'avait aucune direction (écran vide « Aucun projet BUILD retenu… ») ; rattaché via Supabase MCP à « Ma direction » (donnée de test), le test a pu être rejoué : affichage du message « Impossible de créer le snapshot roadmap » et aucune version créée — la policy INSERT `roadmap_snapshots` n'autorise que superadmin / admin / consultant. **Écart de droits confirmé** : le cas normal métier (création par le CODIR) n'est pas encore permis ; à arbitrer (story séparée ou révision) avant de modifier la policy.
- **Recette écran des étapes 1 à 7 terminée le 23 décembre 2026** : REF-7b.9 prête pour le passage ✅ dans `docs/backlog.md` et l'historisation.
- **État base au 23 décembre 2026** : V10 `in_review` ; Corinne `submitted` (21 déc. 17:09:18) ; 2 réactions sans statut ; décision `91752009-90ae-43a2-92a9-b046a371d839` `ok` (version 3, commentaire vide) ; décision `e3ac3391-481c-44e1-9aae-66b5b7857faf` `nok` (version 4, motivation « test NOK réponse ») ; 2 traces `feedback_arbitrated` (23 déc. 22:04:41 et 22:06:02).
- **Correctifs livrés pendant la recette** : `7571f98` (réactions hors arbitrage), `712c106` (bouton « Arbitrer » sur les décisions `pending`), `3069831` (modale d'arbitrage : sélecteur 3 choix + commentaire), docs `33f2c7b`, `e67652e`, `a7c0cf8`.
- **Comptes de test** : 6 comptes `@yopmail.com` (`recette-admin`, `recette-contributeur`, `recette-pilote`, `recette-consultant`, `recette-codir`, `recette-codir-dirigeant`) ; mots de passe réinitialisés via Supabase MCP le 21 décembre 2026 (valeur non consignée dans les docs).
- **Dev local** : `npm run dev` → http://localhost:5173 (Vite tournait en fin de session).
- **Remarques d'affichage remontées par le PO (à traiter après, hors REF-7b.9)** :
  1. Hub Review Roadmap : marge à gauche manquante.
  2. Page Feedbacks Roadmap (module en préparation) : marge à gauche manquante.
  3. Page revue : bannière de réouverture collée au titre « Roadmap figée (lecture seule) » ; panneau « Votre commentaire » collé au bord droit.
  4. Panneau latéral droit de la revue : devrait suivre le défilement de la page.
  5. Interface graphique à retravailler ; le workflow de revue côté CODIR doit se trouver dans l'onglet « Feedbacks Roadmap » (version membre CODIR), pas dans l'onglet Roadmap — cet onglet mène aujourd'hui à une page blanche (module en préparation).
  6. Mettre en haut de page ce qui est aujourd'hui en bas de la page Roadmap (suivi des retours / arbitrage) pour éviter de trop faire défiler pour voir où en sont les retours.
  7. Les erreurs comme « Impossible de créer le snapshot roadmap » doivent s'afficher en rouge sous forme de notification (avec un clignotement simple).
- **Point à vérifier plus tard** : `roadmap_snapshots.closed_at` conserve l'horodatage de fermeture précédent (16:41:51) après réouverture de la revue.
- **Suite** : finir la recette 7b.9 (étapes 5 à 7) → passage ✅ dans `docs/backlog.md` → historiser ; puis REF-7d (story en préparation, réponses consignées, revue critique à faire).

### Problème

La base Supabase et le code de l'écran de revue ne respectent pas encore les règles du cycle de revue arrêtées le 21 décembre 2026 : un participant peut modifier lui-même son statut, une réaction devient non modifiable après lecture, il ne peut pas supprimer ses brouillons, la fermeture de campagne n'est pas tracée, le statut `noted` est encore accepté, les notifications n'ont ni dédoublonnage ni verrou anti-écrasement.

### Valeur

Le comité garde la maîtrise du cycle de revue, le participant peut corriger une réaction tant que la revue est ouverte et retirer ses brouillons, les décisions sont tracées, et deux personnes ne peuvent pas écraser silencieusement la même contribution — tout en permettant à plusieurs participants de contribuer en même temps sur la même partie de la roadmap.

### Faits sourcés

- Backlog, EPIC 3 · entrée « à attribuer » : 8 écarts constatés le 21 décembre 2026 ; décisions PO dans `docs/regles-metier-perimetre-droits-revue.md` § 27.
- Règles du cycle : `docs/regles-metier-perimetre-droits-revue.md` § 24-25 et `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md`.
- Code lu le 21 décembre 2026 : `src/lib/api/roadmapReviews.ts`, `src/pages/ReviewerSnapshotPage.tsx` (`canEditFeedback`, `canDeleteFeedback`), `src/MaturityRoadmap.tsx` (fermeture de campagne, arbitrage).
- Base inspectée le 21 décembre 2026 : policies RLS actuelles sur `roadmap_snapshot_reviewers` et `roadmap_review_feedbacks`, contrainte `codir_status` incluant `noted`, absence de `snapshot_review_closed` dans les triggers d'audit, aucune donnée `noted` existante (2 réactions `pending`).
- Emails d'invitation actuels : `supabase.auth.signInWithOtp` (liens de connexion via Supabase Auth) ; fournisseur Resend avec domaine `laforgeduchangement.com` (déclaré par le PO le 21 décembre 2026).

### Hypothèses

- Les écarts 1 et 5 ne demandent aucun développement : le droit technique d'arbitrer des `pilote` / `admin` / `consultant` est conservé ; les réglages de partage et la hiérarchie profonde restent reportés.
- L'adresse d'expédition exacte des nouveaux emails sera sur le domaine vérifié `laforgeduchangement.com` ; le secret `RESEND_API_KEY` sera ajouté aux secrets Supabase de l'Edge Function au moment du code.
- Le statut participant `closed` reste dans le modèle pour compatibilité mais n'est jamais posé par le cycle actuel.
- Les lots touchant les droits et RLS ne seront pas codés avant les revues requises et les accords explicites.

### Réponses consignées (ne sont pas des approbations)

1. **Fournisseur email.** Phrase du 21 décembre 2026 : « c'est bien resend avec mon nom de domaine créé pour l'occasion @laforgeduchangement.com ».
2. **CODIR owner et dépannage.** Choix « a » à la question du 21 décembre 2026 : la personne qui a lancé la revue (créateur du snapshot, rôle CODIR), plus le superadmin. **Précision du 21 décembre 2026** : « c'est un environnement de test, normal. garde juste à l'esprit que le use case normal est la création par CODIR et si besoin en dépannage, une intervention consultant, admin ou superadmin ». Donc : gestion normale par le CODIR owner ; intervention de dépannage possible pour le consultant du dossier, l'admin de l'espace et le superadmin ; les autres rôles (`pilote`, autres `codir`) ne gèrent pas.
3. **Fin de campagne.** Choix « c » : comportement actuel conservé (`in_review → draft`), le statut participant `closed` n'est pas utilisé ; seule la trace de fermeture est ajoutée.
4. **Verrou.** Phrase du 21 décembre 2026 : « pour moi on doit pouvoir en simultané contribuer au même jalon, ça ne doit pas être un problème » ; choix « a » : verrou sur chaque contribution uniquement, pas sur les actions de campagne. Plusieurs participants peuvent contribuer simultanément sur la même partie (lignes distinctes).
5. **Notification « contributions arbitrées ».** Choix « a » : email seulement quand toutes les demandes de décision et propositions du participant sont arbitrées ; un participant n'ayant fait que des réactions ne reçoit pas cet email ; pas d'email « réactions lues ».
6. **Notification dans l'application.** Phrase du 21 décembre 2026 : « b à mettre au backlog mais pour plus tard, c'est pas core pour le moment » — emails seuls dans ce lot ; in-app au backlog `7b.8`.

### Incréments

1. **Droits, transitions, réactions, suppression, journal, statut** (écarts 2, 3, 4, 7, 8) : resserrer la policy des participants, permettre au CODIR owner de rouvrir/retirer, rendre la réaction modifiable tant que la revue est ouverte avec remise à zéro du « lu », autoriser la suppression de ses brouillons, tracer la fermeture de campagne, retirer `noted`.
2. **Notifications email et dédoublonnage** (écart 6 A/B/C) : colonnes de déduplication, deux emails via Resend (revue soumise au comité ; contributions arbitrées au participant), envoi unique par événement.
3. **Verrou anti-écrasement** (écart 6 D) : version sur chaque contribution, refus clair d'une modification concurrente ; contributions simultanées sur la même partie restent possibles.

### Critères

- Un participant ne peut que démarrer ou soumettre sa propre revue ; il ne peut pas se remettre en brouillon ni se fermer. Vérifiable en base et à l'écran.
- Le CODIR owner (créateur du snapshot avec rôle CODIR) gère normalement sa revue ; le consultant du dossier, l'admin de l'espace et le superadmin peuvent intervenir en dépannage ; les autres rôles (`pilote`, autres `codir`) ne le peuvent pas. Ils peuvent ouvrir/fermer la campagne, rouvrir un participant soumis et retirer un participant non soumis. Vérifiable en base.
- Une réaction reste modifiable tant que la revue est ouverte, même après lecture ; la modifier remet le « lu » à zéro. Vérifiable à l'écran et dans les données.
- Un participant supprime ses propres retours en brouillon ; après soumission, la suppression est refusée. Vérifiable à l'écran et en base.
- La fermeture de campagne (`in_review → draft`) écrit une trace `snapshot_review_closed` ; la réouverture d'un participant soumis écrit sa trace. Vérifiable dans le journal.
- La valeur `noted` est refusée par la base et n'est plus proposée à l'écran ; seuls `pending`, `ok`, `nok`, `sous_condition` restent. Vérifiable en base et à l'écran.
- Un seul email par événement malgré un double clic ou une relance ; le participant ne recevant que des réactions ne reçoit pas l'email « contributions arbitrées ». Vérifiable dans les données et par test d'envoi.
- Deux modifications simultanées de la même contribution : la seconde est refusée avec un message clair, sans écrasement. Deux participants différents peuvent contribuer en même temps sur le même jalon/chantier. Vérifiable par test.

### Questions ouvertes et blocages

- **Aucun blocage ouvert** après les revues critique et sensible de la révision 2.
- Adresse d'expédition exacte et ajout du secret `RESEND_API_KEY` : hypothèses d'exploitation à confirmer au moment du code, pas de changement de comportement.

### Revue critique — révision 2

Résultat : **aucun blocage**. La story révision 2 peut être soumise à approbation. Cette revue ne l'approuve pas.

Contrôle : la révision 2 précise le droit de dépannage (consultant du dossier, admin de l'espace, superadmin) à côté du gestionnaire normal (CODIR owner, créateur de la version avec rôle CODIR) ; les critères et le plan sont mis à jour en conséquence ; le `pilote` reste exclu. Les acquis de la révision 1 restent valables.

### Revue critique — révision 1 (historique)

Résultat : **aucun blocage** pour la révision 1. Ne couvre pas la révision 2.

Contrôle :
- Les 8 écarts et les 6 réponses du PO sont tracés, sans accord implicite.
- Les critères sont vérifiables à l'écran, en base ou par test.
- Corrections intégrées avant résultat : les retours déjà soumis restent figés après réouverture (`submitted_at` conservé comme borne) ; `openSnapshotReview` ne doit plus réinitialiser un participant existant ; la déduplication de l'email « revue soumise » dispose de sa propre trace (`submission_notified_at`) ; le nettoyage des 2 réactions existantes (`codir_status = NULL`) est prévu.
- Limites hors périmètre : in-app reporté `7b.8` ; partage/hiérarchie profonde reportés ; pas d'action écran de clôture individuelle.

### Revue sensible — révision 2

Résultat : **aucun blocage** de droits, d'isolation entre entreprises ou de règle transverse après la précision du droit de dépannage. Cette revue ne vaut pas approbation.

Contrôle de la révision 2 : le helper `can_manage_snapshot_review(snapshot_id)` autorise le gestionnaire normal (`is_snapshot_owner` = créateur de la version avec rôle CODIR) **et** les intervenants de dépannage (`has_workspace_consultant_access(workspace_id)`, `is_workspace_org_admin(workspace_id)`, superadmin). Le `pilote` et les autres membres `codir` restent exclus. Ce droit de dépannage reste scopé au workspace du snapshot ; aucune ouverture inter-entreprises. Les autres garde-fous de la révision 1 sont inchangés.

### Revue sensible — révision 1 (historique)

Résultat : **aucun blocage** pour la révision 1. Ne couvre pas la révision 2.

Exception de forme : la règle demande une conversation distincte ; le PO a désigné Pi comme référence unique le 21 décembre 2026 et demandé explicitement cette revue (« je n'utilise plus cursor, tu es ma référence, fais le »). Cette revue est réalisée par Pi dans cette conversation, sans second agent disponible.

Points contrôlés et garde-fous intégrés :
- **Propriété des revues** : helper `is_snapshot_owner` = créateur du snapshot (`created_by`) avec rôle `codir` + superadmin ; policies INSERT/UPDATE/DELETE des participants et changements de statut de campagne (`in_review → draft`, `draft → in_review`) resserrés sur ces acteurs. Les `pilote` / `admin` / `consultant` perdent la gestion des reviewers et l'ouverture/fermeture de campagne ; ils gardent l'arbitrage en soutien (écart 1). Les autres membres `codir` ne gèrent pas les revues qu'ils n'ont pas lancées.
- **Participants** : trigger de transition limitant le reviewer à `draft → submitted` (et `pending → draft` en compatibilité) ; `submitReviewerReview` conditionné à `status = 'draft'` ; `openSnapshotReview` insert-only pour ne pas réécrire un participant soumis ; champs protégés non modifiables par le reviewer.
- **Feedbacks** : le reviewer ne peut modifier que les champs de contenu ; les champs CODIR (`codir_status`, `codir_motivation`, `codir_user_id`, `codir_at`) et le « lu » (`reaction_acknowledged_at`) sont protégés par garde-fou serveur, en plus des policies ; réaction modifiable uniquement quand le snapshot est `in_review` ; reset serveur du « lu » à l'édition ; suppression limitée aux brouillons non déjà soumis.
- **Réouverture** : les retours créés avant `submitted_at` restent figés et non supprimables ; seuls les nouveaux retours sont éditables/supprimables ; `submission_notified_at` remis à NULL ; trace d'audit conservée.
- **Statut `noted`** : contrainte resserrée ; les 2 réactions existantes avec `codir_status = 'pending'` sont nettoyées à `NULL` avant d'imposer `codir_status IS NULL` pour une réaction.
- **Notifications** : Edge Function avec vérification JWT serveur, contrôle d'accès workspace/snapshot, revérification de l'état en base, destinataires jamais fournis par le client, échappement HTML, réclamation atomique des timestamps avant envoi avec libération en cas d'échec Resend ; service role uniquement côté serveur ; CORS restreint.
- **Audit et helpers** : `SECURITY DEFINER` avec `search_path` verrouillé, pas d'exécution `PUBLIC`/`anon` ; `snapshot_review_closed` tracé sur `in_review → draft` avec `closed_at` ; `snapshot_review_reopened` couvre `submitted`/`closed → draft`.
- **Données** : aucune donnée `noted` ; 2 réactions seulement à nettoyer ; colonnes ajoutées avec valeurs par défaut sûres (`version = 1`, timestamps NULL).
- **Isolation entre entreprises** : aucune fuite entre workspaces introduite ; toutes les nouvelles colonnes et fonctions restent scopées au snapshot/workspace.

---

## Plan technique — révision 2

Ce plan couvre la story révision 2. Il n'est pas autorisé. Il commence par le rappel des décisions PO, puis le détail par écart. **La révision 2 du plan ajoute le droit de dépannage (consultant du dossier, admin de l'espace, superadmin) à côté du gestionnaire normal (CODIR owner) ; le reste du plan est inchangé.**

### 1. Décisions PO du 21 décembre 2026

| # | Écart | Décision | Action |
|---|-------|----------|--------|
| 1 | RLS feedbacks autorise `pilote` / `admin` / `consultant` à arbitrer | Ces trois rôles **conservent** le droit technique d'arbitrer en soutien ; la méthode normale laisse l'arbitrage au CODIR | **Aucun changement** |
| 2 | Un reviewer peut modifier sa propre ligne, dont `status` | Le reviewer peut seulement **démarrer** et **soumettre** sa revue ; le **CODIR owner** gère la campagne (fermer, rouvrir, retirer), avec intervention de dépannage possible du **consultant du dossier, de l'admin ou du superadmin** | Migration RLS + trigger + UI/API |
| 3 | Réaction non modifiable après « lu » | Réaction **modifiable tant que la revue est ouverte**, même après lecture ; la modifier remet le « lu » à zéro | Migration RLS + trigger reset + UI/API |
| 4 | Suppression réservée superadmin/consultant | Le reviewer peut **supprimer ses propres retours en brouillon** (avant soumission) ; après soumission non | Migration RLS DELETE + UI/API |
| 5 | Config partage / hiérarchie profonde absente | **Reporté** : isolation stricte et 2 niveaux conservés ; convention trigramme déjà dans la fiche entreprise | **Aucun développement** |
| 6 | Pas de timestamps de dédup notifications, pas de verrou de version | Implémenter **les deux notifications** (revue soumise au comité, contributions arbitrées au reviewer) avec dédoublonnage, **et le verrou anti-écrasement** | Migration + Edge Function + API/UI |
| 7 | Audit fermeture absent ; réouverture limitée `submitted → draft` | Ajouter la trace `snapshot_review_closed` à la fermeture de campagne ; réouverture `submitted → draft` conservée ; le statut `closed` d'un participant n'est pas utilisé (choix PO du 21 déc. 2026) | Migration trigger + RLS + UI/API |
| 8 | Statut `noted` accepté en base | **Retirer `noted`** ; garder `pending` / `ok` / `nok` / `sous_condition` ; réactions = lu / non lu seulement | Migration contrainte + type/UI |

---

### 2. Périmètre et fichiers pressentis

- **Base / sécurité** : nouvelle migration SQL dans `supabase/migrations/` (à appliquer via MCP Supabase après revue sensible) — helper `is_snapshot_owner(uuid)` en `SECURITY DEFINER` avec `search_path` verrouillé, policies RLS (reviewers, snapshots, feedbacks), triggers de transition/audit/version, contrainte `codir_status` et garde-fous de champs, colonnes de déduplication et `version`. Les triggers et helpers suivent le modèle existant (`docs/regles-securite-codage.md`, migration `20261018180000_harden_tenant_isolation_grants.sql`) et n'ont pas d'exécution `PUBLIC`/`anon`.
- **Fichiers code précis** : `src/lib/api/roadmapReviews.ts`, `src/pages/ReviewerSnapshotPage.tsx`, `src/MaturityRoadmap.tsx` ; `openSnapshotReview` à rendre insert-only (ne doit pas réinitialiser un participant déjà soumis), `submitReviewerReview` à conditionner à `status = 'draft'`.
- **API / écrans** :
  - `src/lib/api/roadmapReviews.ts` (types, transitions, mise à jour avec verrou de version, suppression brouillon, notifications).
  - `src/pages/ReviewerSnapshotPage.tsx` (`canEditFeedback`, `canDeleteFeedback`, édition réaction, soumission).
  - `src/MaturityRoadmap.tsx` (arbitrage : retrait de `noted`, suppression des prompts manuels au profit de l'écran si présent, actions CODIR de fermeture/réouverture, appel notifications).
  - `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` déjà annoté des décisions.
- **Notifications** : nouvelle Edge Function `supabase/functions/review-notifications/index.ts` (ou nom voisin) + **Resend** (fournisseur déjà en place, domaine `laforgeduchangement.com` vérifié) via l'API HTTP Resend et le secret `RESEND_API_KEY` placé dans les secrets Supabase de l'Edge Function. Jamais de service role côté client.
- **Documentation** : `docs/regles-metier-perimetre-droits-revue.md` § 27 et `docs/backlog.md` à mettre à jour après livraison.

---

### 3. Plan technique par écart

#### Écart 2 — Transitions `roadmap_snapshot_reviewers`

**Règle retenue** : le reviewer peut seulement démarrer et soumettre sa propre revue ; le CODIR owner gère la campagne (fermer, rouvrir, retirer), avec intervention de dépannage du consultant du dossier, de l'admin ou du superadmin.

- **Base** :
  - Créer le helper `public.is_snapshot_owner(snapshot_id uuid)` : vrai si l'appelant est le créateur du snapshot (`roadmap_snapshots.created_by`) avec le rôle `codir` dans le workspace du snapshot. Créer aussi `public.can_manage_snapshot_review(snapshot_id uuid)` : `is_snapshot_owner` **ou** `is_platform_superadmin()` **ou** `has_workspace_consultant_access(workspace_id)` (consultant owner ou collaborateur du dossier) **ou** `is_workspace_org_admin(workspace_id)`. Le réutiliser dans toutes les policies de gestion de revue (reviewers et statut de campagne).
  - Remplacer/compléter la policy UPDATE `roadmap_snapshot_reviewers` par des transitions autorisées vérifiées par un trigger `BEFORE UPDATE` (fonction `enforce_reviewer_transition`) :
    - Reviewer (`user_id = current_app_user_id()`) : uniquement `draft → submitted` (avec `submitted_at`), et éventuellement `pending → draft` si ce chemin est utilisé ; refuser toute autre transition ou modification de champs protégés (`snapshot_id`, `user_id`, `invited_at`, `invited_by`, `invited_by_email`, `closed_at`).
    - CODIR owner du snapshot — **défini comme l'auteur du snapshot (`roadmap_snapshots.created_by`) ayant le rôle `codir` (tranché le 21 déc. 2026)** : `submitted → draft` (réouverture), et retrait possible seulement si `status ≠ submitted` (policy DELETE). **Le statut `closed` d'un participant n'est pas utilisé dans le cycle actuel** (choix PO du 21 déc. 2026) ; la matrice l'accepte seulement en compatibilité sans action écran.
    - Superadmin : accès total conservé (tracé).
    - **Gestion normale** : CODIR owner uniquement. **Dépannage** : consultant du dossier, admin de l'espace, superadmin (précision PO du 21 déc. 2026). `pilote` et autres membres `codir` : ne gèrent pas. Le consultant garde par ailleurs ses droits techniques d'arbitrage en soutien (écart 1).
  - Aligner les policies INSERT / UPDATE / DELETE `roadmap_snapshot_reviewers` sur `can_manage_snapshot_review(snapshot_id)`. DELETE seulement si `status ∉ ('submitted', 'closed')`.
  - Restreindre les changements de statut de campagne (`roadmap_snapshots` : `draft → in_review` et `in_review → draft`) à `can_manage_snapshot_review(snapshot_id)` via la policy UPDATE ; `pilote` et autres `codir` ne peuvent plus ouvrir/fermer une campagne.
  - `openSnapshotReview` : ne plus faire d'`upsert` qui réécrit `status` à `draft` pour un participant existant ; insérer seulement les nouveaux participants (ou mettre à jour uniquement deadline/invitation) pour ne jamais réinitialiser un participant déjà soumis.
- **API / UI** : `submitReviewerReview` passe `draft → submitted` avec condition `.eq('status', 'draft')` et vérifie qu'une ligne a été modifiée ; ajouter les actions CODIR owner « rouvrir / retirer » si absentes de l'écran actuel ; retirer tout contrôle de statut côté reviewer ; pas de bouton « clôturer la revue d'un participant » (choix PO).
- **Vérification** : un reviewer ne peut pas se remettre `draft` après soumission ni se fermer ; le CODIR owner (ou le consultant du dossier / admin / superadmin en dépannage) peut rouvrir un participant soumis et retirer un participant non soumis ; `pilote` et autres `codir` ne le peuvent pas ; rouvrir la campagne ne réinitialise pas les participants déjà soumis.

#### Écart 3 — Réaction modifiable après lecture

- **Base** :
  - Policy UPDATE `roadmap_review_feedbacks` : branche reviewer réaction → autorisée **tant que la revue est ouverte** (`roadmap_snapshots.status = 'in_review'`), sans condition sur `reaction_acknowledged_at`.
  - Trigger `BEFORE UPDATE` sur `roadmap_review_feedbacks` : si `kind = 'reaction'` et que `comment` change, forcer `NEW.reaction_acknowledged_at = NULL` (remise à zéro du « lu »).
  - Garde-fous de champs : un reviewer ne peut modifier que le contenu éditable (`comment`, `constat`, `proposition`, `benefice`, `titre_chantier`, `projet_pere_id`, `axe`), pas `reaction_acknowledged_at` ni les champs CODIR (`codir_status`, `codir_motivation`, `codir_user_id`, `codir_at`) ; ces derniers restent réservés aux rôles autorisés à arbitrer (écart 1). À vérifier par trigger pour couvrir aussi les appels API directs.
- **API / UI** : `canEditFeedback` ne dépend plus de `reaction_acknowledged_at` ; une réaction reste éditable tant que la revue est ouverte (snapshot `in_review`). Après édition, le « lu » disparaît côté écran.
- **Vérification** : réaction lue → modifiée par son auteur → `reaction_acknowledged_at` redevient null et le CODIR la revoit comme non lue ; réaction non modifiable quand la revue est fermée.

#### Écart 4 — Suppression de ses propres brouillons

- **Base** : ajouter à la policy DELETE `roadmap_review_feedbacks` la condition reviewer : `reviewer_user_id = current_app_user_id()` **et** ligne `roadmap_snapshot_reviewers` du reviewer au statut `draft` **et** (`submitted_at IS NULL` ou `created_at > submitted_at` pour ne pas supprimer les retours déjà soumis après une réouverture). Conserver superadmin et consultant.
- **Note réouverture** : les décisions/propositions déjà soumises restent figées après réouverture ; on garde `submitted_at` comme borne et seuls les retours créés après cette date sont éditables/supprimables en `draft` (voir écart 7).
- **API / UI** : `deleteReviewFeedback` inchangé fonctionnellement ; bouton de suppression visible seulement en brouillon (déjà `canDeleteFeedback`).
- **Vérification** : un reviewer supprime ses retours en brouillon ; après soumission la suppression est refusée ; un autre utilisateur ne peut pas supprimer.

#### Écart 6 — Notifications, dédoublonnage et verrou de version

**A. Colonnes et dédoublonnage**

- Ajouter :
  - `roadmap_snapshot_reviewers.invitation_sent_at timestamptz NULL` — date d'envoi de l'email d'invitation ; évite un renvoi automatique en double (le renvoi manuel reste possible et met à jour la date). Mise à jour par le CODIR owner/+ superadmin uniquement.
  - `roadmap_snapshot_reviewers.submission_notified_at timestamptz NULL` — date d'envoi de l'email « revue soumise » au CODIR owner ; nécessaire pour rendre l'envoi idempotent même en cas de double appel. Remise à zéro lors d'une réouverture `submitted → draft`.
  - `roadmap_snapshot_reviewers.reviewer_notified_contributions_arbitrated_at timestamptz NULL` — date de la notification cumulative « vos contributions ont été examinées » ; garantit un seul envoi par reviewer/snapshot.
  - `roadmap_review_feedbacks.version integer NOT NULL DEFAULT 1` — verrou optimiste.

**B. Deux notifications email (une seule fois chacune)**

1. **Revue soumise → responsable de la revue** : au passage `draft → submitted`, envoyer au créateur de la version (cas normal : CODIR owner ; versions de test : créateur admin/consultant) un email avec synthèse (nombre de réactions, décisions, propositions) et lien vers la page d'arbitrage. Dédupliquer par `submission_notified_at` (réclamation atomique avant envoi, remise à zéro si l'envoi échoue).
2. **Contributions arbitrées → reviewer** : quand tous les retours structurés (`decision` / `proposition_chantier`) d'un reviewer sur ce snapshot ne sont plus `pending` (tous `ok` / `nok` / `sous_condition`), envoyer **un seul** email au reviewer avec le nom de la revue et l'auteur du dernier arbitrage. Écrire `reviewer_notified_contributions_arbitrated_at` après succès. **Tranché le 21 déc. 2026** : un participant qui n'a fait que des réactions ne reçoit pas cet email ; aucun email spécifique « réactions lues » n'est envoyé.

**C. Canal d'envoi**

- Créer une Edge Function `review-notifications` (Deno, CORS restreint aux origines du projet). **Sécurité** : vérifier le JWT côté serveur (`auth.getUser`) et identifier l'appelant ; n'accepter que les événements autorisés (`reviewer_submitted`, `feedback_arbitrated`) ; revérifier l'état en base (transition/statut réel, reviewer et snapshot) avant tout envoi ; ne jamais faire confiance aux destinataires fournis par le client ; utiliser le service role uniquement côté serveur. Elle lit les destinataires et envoie l'email via **Resend** (`https://api.resend.com/emails`, secret projet `RESEND_API_KEY`), avec une adresse d'expédition sur le domaine `laforgeduchangement.com` (adresse exacte à confirmer). Échapper les noms/libellés injectés dans le HTML. Réclamer le timestamp de façon atomique avant l'envoi, puis le libérer en cas d'échec Resend.
- Ne jamais exposer `SUPABASE_SERVICE_ROLE_KEY` côté client ; l'Edge Function utilise le service role côté serveur uniquement.
- **Ce lot : emails uniquement.** La notification interne dans l'application (cloche/liste) est notée au backlog (`7b.8`) pour plus tard, hors lot actuel (décision PO du 21 déc. 2026 — pas cœur pour le moment).
- Mettre à jour `invitation_sent_at` lors de l'envoi effectif de l'email de revue (flux `completeOpenReview` / `sendReviewAccessEmail`).

**D. Verrou anti-écrasement**

- **Périmètre tranché le 21 déc. 2026 : les contributions uniquement** (lignes `roadmap_review_feedbacks`), pas les statuts de participants ni la fermeture de campagne. **Plusieurs participants peuvent contribuer simultanément sur le même jalon ou chantier** : chaque contribution est une ligne distincte et le verrou ne s'applique qu'à une même contribution modifiée en même temps.
- `roadmap_review_feedbacks.version` incrémenté à chaque mise à jour (trigger `BEFORE UPDATE` ou condition SQL).
- `updateReviewFeedback` et `arbitrateFeedback` envoient la `version` connue ; si la mise à jour ne touche aucune ligne (version dépassée), renvoyer un message clair « ce retour a été modifié par quelqu'un d'autre, rechargez la page ».
- Pas de verrou sur les transitions reviewer/snapshot (hors périmètre tranché).

**Vérification** : un premier envoi crée le timestamp ; un second appel ne renvoie pas d'email ; tous les retours arbitrés → un seul email au reviewer ; deux modifications concurrentes → la seconde est refusée avec message, pas d'écrasement silencieux.

#### Écart 7 — Journal : fermeture et réouverture

- **Base** :
  - Trigger sur `roadmap_snapshots` : au passage de `in_review → draft` (comportement actuel conservé, choix PO du 21 déc. 2026), renseigner `closed_at` et insérer `audit_events` avec `action = 'snapshot_review_closed'` (payload `snapshot_id`, date, acteur). La policy UPDATE `roadmap_snapshots` est restreinte à `can_manage_snapshot_review(snapshot_id)` pour ce changement de statut (écart 2).
  - Mettre à jour le trigger `audit_reviewer_reopened` : déclencher sur `OLD.status IN ('submitted','closed') AND NEW.status = 'draft'` et tracer l'acteur (le chemin `closed → draft` reste accepté en compatibilité ; le statut `closed` n'est pas produit par le cycle actuel).
  - La matrice de transitions (écart 2) autorise le CODIR owner à rouvrir un participant `submitted` (ou `closed` en compatibilité) vers `draft`. **Conserver `submitted_at` comme borne de gel** : les décisions/propositions créées avant la réouverture restent figées ; seules les nouvelles créées après sont éditables. Remettre `submission_notified_at` à NULL pour permettre la notification au prochain envoi. Les triggers d'audit gardent le modèle `SECURITY DEFINER`, `search_path` verrouillé, pas d'exécution `PUBLIC`/`anon`.
- **API / UI** : exposer l'action « rouvrir » pour un participant soumis si elle n'existe pas encore ; le bouton « Fermer la revue » garde son comportement actuel (`in_review → draft`) et déclenche la trace ; l'écran et l'API s'appuient sur `submitted_at` pour refuser l'édition/suppression des retours gelés après réouverture.

#### Écart 8 — Suppression du statut `noted`

- **Base** : remplacer la contrainte `roadmap_review_feedbacks_codir_status_check` par la liste `pending` / `ok` / `nok` / `sous_condition`, et imposer qu'une `reaction` ait `codir_status IS NULL` (aucun statut d'arbitrage). **Nettoyage préalable** : les 2 réactions existantes ont aujourd'hui `codir_status = 'pending'` — les passer à `NULL` avant d'ajouter la contrainte (vérifié le 21 déc. 2026 : aucune autre donnée, aucun `noted`).
- **Code / UI** : retirer `noted` de `CodirDecisionStatus`, du prompt d'arbitrage et des libellés ; les réactions restent sans statut d'arbitrage (« lu » uniquement, `reaction_acknowledged_at`).
- **Vérification** : l'écran ne propose plus « noté » ; une valeur `noted` est refusée par la base.

---

### 4. Ordre de mise en œuvre proposé

1. **Lot 1 — Droits, transitions, réactions, suppression, audit, statut** (points 2, 3, 4, 7, 8) : une ou plusieurs migrations SQL + ajustements API/UI + vérifications. Revue sensible obligatoire avant tout code.
2. **Lot 2 — Notifications et dédoublonnage** (point 6 A/B/C) : migration colonnes + Edge Function + branchement UI/API + test d'envoi.
3. **Lot 3 — Verrou de version** (point 6 D) : colonne `version`, trigger, gestion du conflit côté API/UI.

Chaque lot doit être vérifié à l'écran, par test, API ou données (règle du projet). Ne pas corriger « au passage » les autres écarts non tranchés.

---

### 5. Tests et vérifications attendus

- Tests ciblés Vitest pour les helpers modifiés (libellés/statuts, `canEditFeedback`, gestion conflit de version).
- Scénarios base/RLS (via SQL/API) pour chaque transition et suppression.
- Scénarios écran : reviewer soumet, ne peut plus gérer son statut ; CODIR owner ferme/rouvre/retire ; réaction lue puis modifiée redevient non lue ; brouillon supprimé ; statut `noted` impossible.
- Notification : 1 seul email par événement malgré double clic/relance ; aucun email si déjà notifié.
- Concurrence : deux modifications simultanées d'un feedback → seconde refusée proprement ; deux participants peuvent créer en même temps sur le même jalon/chantier.
- Droits : un reviewer ne peut pas modifier `codir_status`, `codir_motivation`, `codir_user_id`, `codir_at` ni `reaction_acknowledged_at` par appel API direct ; seuls les rôles d'arbitrage modifient les champs CODIR.
- Réouverture : les retours soumis avant réouverture restent figés et non supprimables ; les nouveaux retours sont éditables ; rouvrir la campagne ne réinitialise pas les participants déjà soumis.
- Notifications : vérifier qu'un appel non autorisé à l'Edge Function (sans JWT, mauvais workspace/snapshot, état non conforme) n'envoie rien.

---

### 6. Points de cadrage — confirmés le 21 décembre 2026

1. **Fournisseur d'email** : **tranché** — Resend, domaine `laforgeduchangement.com` vérifié (configuré aujourd'hui côté Supabase Auth pour les liens de connexion). Reste à confirmer : l'adresse d'expédition exacte (ex. `contact@laforgeduchangement.com`), et l'ajout de `RESEND_API_KEY` dans les secrets Supabase accessibles à l'Edge Function (les réglages SMTP/Auth ne sont pas lisibles via le MCP).
2. **CODIR owner** : **tranché** — auteur du snapshot (`created_by`) ayant le rôle `codir` ; **dépannage** : consultant du dossier, admin de l'espace, superadmin (précision PO du 21 déc. 2026). Les `pilote` et autres membres `codir` ne gèrent pas les reviewers.
3. **Sémantique de fermeture d'une revue** : **tranché** — comportement actuel conservé (`in_review → draft`), trace `snapshot_review_closed` ajoutée ; le statut `closed` d'un participant n'est pas utilisé.
4. **Périmètre du verrou de version** : **tranché** — contributions seules ; la contribution simultanée de plusieurs participants sur un même jalon/chantier reste libre (lignes distinctes).
5. **Notification cumulative** : **tranché** — déclenchement uniquement sur `decision` / `proposition_chantier` ; un reviewer n'ayant que des réactions ne reçoit pas cette notification ; pas d'email « réactions lues ».
6. **In-app** : **tranché** — emails uniquement dans ce lot ; la notification interne (cloche/liste) est ajoutée au backlog `7b.8` pour plus tard (non cœur pour le moment).

---

### 7. Références

- Décisions PO : `docs/regles-metier-perimetre-droits-revue.md` § 24, § 25, § 27.
- Spec cycle de revue : `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` § 1, § 6, § 7, § 8, § 11.
- Backlog : `docs/backlog.md` entrée EPIC 3 « à attribuer ».
- Workflow : `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md` ; règles sécurité : `docs/regles-securite-codage.md`.
