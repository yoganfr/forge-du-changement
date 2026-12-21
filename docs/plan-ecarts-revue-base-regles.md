# Plan — Écarts base ↔ règles du cycle de revue

**Statut : proposition de plan (21 décembre 2026, mise à jour 06 h 14). Les 6 points de cadrage sont confirmés ; revue critique et revue sensible à faire avant tout code.**

Contexte : entrée **EPIC 3 « à attribuer »** de `docs/backlog.md` — 8 écarts constatés le 21 décembre 2026 entre la base/code et les règles du cycle de revue. Les 8 décisions PO sont consignées dans `docs/regles-metier-perimetre-droits-revue.md` § 27 (et rappelées ci-dessous).

> **Revue sensible requise avant plan/code** : le lot touche des droits, des transitions de statut et la sécurité RLS. Conformément à `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md`, une revue critique et une revue sensible sont nécessaires, puis l'approbation et l'autorisation de planifier/coder.

---

## 1. Décisions PO du 21 décembre 2026

| # | Écart | Décision | Action |
|---|-------|----------|--------|
| 1 | RLS feedbacks autorise `pilote` / `admin` / `consultant` à arbitrer | Ces trois rôles **conservent** le droit technique d'arbitrer en soutien ; la méthode normale laisse l'arbitrage au CODIR | **Aucun changement** |
| 2 | Un reviewer peut modifier sa propre ligne, dont `status` | Le reviewer peut seulement **démarrer** et **soumettre** sa revue ; le **CODIR owner** seul ferme la campagne, rouvre un participant soumis ou le retire | Migration RLS + trigger + UI/API |
| 3 | Réaction non modifiable après « lu » | Réaction **modifiable tant que la revue est ouverte**, même après lecture ; la modifier remet le « lu » à zéro | Migration RLS + trigger reset + UI/API |
| 4 | Suppression réservée superadmin/consultant | Le reviewer peut **supprimer ses propres retours en brouillon** (avant soumission) ; après soumission non | Migration RLS DELETE + UI/API |
| 5 | Config partage / hiérarchie profonde absente | **Reporté** : isolation stricte et 2 niveaux conservés ; convention trigramme déjà dans la fiche entreprise | **Aucun développement** |
| 6 | Pas de timestamps de dédup notifications, pas de verrou de version | Implémenter **les deux notifications** (revue soumise au comité, contributions arbitrées au reviewer) avec dédoublonnage, **et le verrou anti-écrasement** | Migration + Edge Function + API/UI |
| 7 | Audit fermeture absent ; réouverture limitée `submitted → draft` | Ajouter la trace `snapshot_review_closed` à la fermeture de campagne ; réouverture `submitted → draft` conservée ; le statut `closed` d'un participant n'est pas utilisé (choix PO du 21 déc. 2026) | Migration trigger + RLS + UI/API |
| 8 | Statut `noted` accepté en base | **Retirer `noted`** ; garder `pending` / `ok` / `nok` / `sous_condition` ; réactions = lu / non lu seulement | Migration contrainte + type/UI |

---

## 2. Périmètre et fichiers pressentis

- **Base / sécurité** : nouvelle migration SQL dans `supabase/migrations/` (à appliquer via MCP Supabase après revue sensible) — policies RLS, triggers d'audit, contrainte `codir_status`, colonnes de déduplication et `version`.
- **API / écrans** :
  - `src/lib/api/roadmapReviews.ts` (types, transitions, mise à jour avec verrou de version, suppression brouillon, notifications).
  - `src/pages/ReviewerSnapshotPage.tsx` (`canEditFeedback`, `canDeleteFeedback`, édition réaction, soumission).
  - `src/MaturityRoadmap.tsx` (arbitrage : retrait de `noted`, suppression des prompts manuels au profit de l'écran si présent, actions CODIR de fermeture/réouverture, appel notifications).
  - `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` déjà annoté des décisions.
- **Notifications** : nouvelle Edge Function `supabase/functions/review-notifications/index.ts` (ou nom voisin) + **Resend** (fournisseur déjà en place, domaine `laforgeduchangement.com` vérifié) via l'API HTTP Resend et le secret `RESEND_API_KEY` placé dans les secrets Supabase de l'Edge Function. Jamais de service role côté client.
- **Documentation** : `docs/regles-metier-perimetre-droits-revue.md` § 27 et `docs/backlog.md` à mettre à jour après livraison.

---

## 3. Plan technique par écart

### Écart 2 — Transitions `roadmap_snapshot_reviewers`

**Règle retenue** : le reviewer peut seulement démarrer et soumettre sa propre revue ; le CODIR owner ferme, rouvre ou retire.

- **Base** :
  - Remplacer/compléter la policy UPDATE `roadmap_snapshot_reviewers` par des transitions autorisées vérifiées par un trigger `BEFORE UPDATE` (fonction `enforce_reviewer_transition`) :
    - Reviewer (`user_id = current_app_user_id()`) : uniquement `draft → submitted` (avec `submitted_at`), et éventuellement `pending → draft` si ce chemin est utilisé ; refuser toute autre transition ou modification de champs protégés (`snapshot_id`, `user_id`, `invited_at`, `invited_by`, `invited_by_email`, `closed_at`).
    - CODIR owner du snapshot — **défini comme l'auteur du snapshot (`roadmap_snapshots.created_by`) ayant le rôle `codir` (tranché le 21 déc. 2026)** : `submitted → draft` (réouverture), et retrait possible seulement si `status ≠ submitted` (policy DELETE). **Le statut `closed` d'un participant n'est pas utilisé dans le cycle actuel** (choix PO du 21 déc. 2026) ; la matrice l'accepte seulement en compatibilité sans action écran.
    - Superadmin : accès total conservé (tracé).
    - `pilote` / `admin` / `consultant` : ne gèrent pas les reviewers (seul le CODIR owner le fait selon la spec § 6.2/§ 6.3) — confirmé le 21 déc. 2026 ; les autres membres `codir` du workspace ne gèrent pas non plus les revues qu'ils n'ont pas lancées. Le consultant garde par ailleurs ses droits techniques d'arbitrage en soutien (écart 1).
  - Vérifier la policy DELETE `roadmap_snapshot_reviewers` : retrait par CODIR owner si `status ∈ pending|draft` + superadmin ; aligner avec la décision « CODIR owner seul retire ». (La policy actuelle autorise aussi le consultant.)
- **API / UI** : `submitReviewerReview` continue de passer `draft → submitted` ; ajouter les actions CODIR owner « rouvrir / retirer » si absentes de l'écran actuel ; retirer tout contrôle de statut côté reviewer ; pas de bouton « clôturer la revue d'un participant » (choix PO).
- **Vérification** : un reviewer ne peut pas se remettre `draft` après soumission ni se fermer ; le CODIR owner peut fermer, rouvrir (soumis ou fermé) et retirer avant soumission ; un autre rôle ne peut pas modifier la ligne.

### Écart 3 — Réaction modifiable après lecture

- **Base** :
  - Policy UPDATE `roadmap_review_feedbacks` : branche reviewer réaction → autorisée **tant que la revue est ouverte** (snapshot non fermé / reviewer non `closed`), sans condition sur `reaction_acknowledged_at`.
  - Trigger `BEFORE UPDATE` sur `roadmap_review_feedbacks` : si `kind = 'reaction'` et que `comment` change, forcer `NEW.reaction_acknowledged_at = NULL` (remise à zéro du « lu »).
- **API / UI** : `canEditFeedback` ne dépend plus de `reaction_acknowledged_at` ; une réaction reste éditable tant que la revue est ouverte. Après édition, le « lu » disparaît côté écran.
- **Vérification** : réaction lue → modifiée par son auteur → `reaction_acknowledged_at` redevient null et le CODIR la revoit comme non lue ; réaction non modifiable quand la revue est fermée.

### Écart 4 — Suppression de ses propres brouillons

- **Base** : ajouter à la policy DELETE `roadmap_review_feedbacks` la condition reviewer : `reviewer_user_id = current_app_user_id()` **et** ligne `roadmap_snapshot_reviewers` du reviewer au statut `draft`. Conserver superadmin et consultant.
- **API / UI** : `deleteReviewFeedback` inchangé fonctionnellement ; bouton de suppression visible seulement en brouillon (déjà `canDeleteFeedback`).
- **Vérification** : un reviewer supprime ses retours en brouillon ; après soumission la suppression est refusée ; un autre utilisateur ne peut pas supprimer.

### Écart 6 — Notifications, dédoublonnage et verrou de version

**A. Colonnes et dédoublonnage**

- Ajouter :
  - `roadmap_snapshot_reviewers.invitation_sent_at timestamptz NULL` — date d'envoi de l'email d'invitation ; évite un renvoi automatique en double (le renvoi manuel reste possible et met à jour la date).
  - `roadmap_snapshot_reviewers.reviewer_notified_contributions_arbitrated_at timestamptz NULL` — date de la notification cumulative « vos contributions ont été examinées » ; garantit un seul envoi par reviewer/snapshot.
  - `roadmap_review_feedbacks.version integer NOT NULL DEFAULT 1` — verrou optimiste.

**B. Deux notifications email (une seule fois chacune)**

1. **Revue soumise → CODIR owner** : au passage `draft → submitted`, envoyer au CODIR owner un email avec synthèse (nombre de réactions, décisions, propositions) et lien vers la page d'arbitrage. Dédupliquer par une trace dédiée (ou par transition de statut unique + `submitted_at`).
2. **Contributions arbitrées → reviewer** : quand tous les retours structurés (`decision` / `proposition_chantier`) d'un reviewer sur ce snapshot ne sont plus `pending` (tous `ok` / `nok` / `sous_condition`), envoyer **un seul** email au reviewer avec le nom de la revue et l'auteur du dernier arbitrage. Écrire `reviewer_notified_contributions_arbitrated_at` après succès. **Tranché le 21 déc. 2026** : un participant qui n'a fait que des réactions ne reçoit pas cet email ; aucun email spécifique « réactions lues » n'est envoyé.

**C. Canal d'envoi**

- Créer une Edge Function `review-notifications` (Deno, CORS restreint aux origines du projet, vérification JWT + contrôle d'accès workspace/snapshot). Elle lit les destinataires et envoie l'email via **Resend** (`https://api.resend.com/emails`, secret projet `RESEND_API_KEY`), avec une adresse d'expédition sur le domaine `laforgeduchangement.com` (adresse exacte à confirmer). Elle renseigne les timestamps après envoi réussi (idempotence).
- Ne jamais exposer `SUPABASE_SERVICE_ROLE_KEY` côté client ; l'Edge Function utilise le service role côté serveur uniquement.
- **Ce lot : emails uniquement.** La notification interne dans l'application (cloche/liste) est notée au backlog (`7b.8`) pour plus tard, hors lot actuel (décision PO du 21 déc. 2026 — pas cœur pour le moment).
- Mettre à jour `invitation_sent_at` lors de l'envoi effectif de l'email de revue (flux `completeOpenReview` / `sendReviewAccessEmail`).

**D. Verrou anti-écrasement**

- **Périmètre tranché le 21 déc. 2026 : les contributions uniquement** (lignes `roadmap_review_feedbacks`), pas les statuts de participants ni la fermeture de campagne. **Plusieurs participants peuvent contribuer simultanément sur le même jalon ou chantier** : chaque contribution est une ligne distincte et le verrou ne s'applique qu'à une même contribution modifiée en même temps.
- `roadmap_review_feedbacks.version` incrémenté à chaque mise à jour (trigger `BEFORE UPDATE` ou condition SQL).
- `updateReviewFeedback` et `arbitrateFeedback` envoient la `version` connue ; si la mise à jour ne touche aucune ligne (version dépassée), renvoyer un message clair « ce retour a été modifié par quelqu'un d'autre, rechargez la page ».
- Pas de verrou sur les transitions reviewer/snapshot (hors périmètre tranché).

**Vérification** : un premier envoi crée le timestamp ; un second appel ne renvoie pas d'email ; tous les retours arbitrés → un seul email au reviewer ; deux modifications concurrentes → la seconde est refusée avec message, pas d'écrasement silencieux.

### Écart 7 — Journal : fermeture et réouverture

- **Base** :
  - Trigger sur `roadmap_snapshots` : au passage de `in_review → draft` (comportement actuel conservé, choix PO du 21 déc. 2026), renseigner `closed_at` et insérer `audit_events` avec `action = 'snapshot_review_closed'` (payload `snapshot_id`, date, acteur).
  - Mettre à jour le trigger `audit_reviewer_reopened` : déclencher sur `OLD.status IN ('submitted','closed') AND NEW.status = 'draft'` et tracer l'acteur (le chemin `closed → draft` reste accepté en compatibilité ; le statut `closed` n'est pas produit par le cycle actuel).
  - La matrice de transitions (écart 2) autorise le CODIR owner à rouvrir un participant `submitted` (ou `closed` en compatibilité) vers `draft`.
- **API / UI** : exposer l'action « rouvrir » pour un participant soumis si elle n'existe pas encore ; le bouton « Fermer la revue » garde son comportement actuel (`in_review → draft`) et déclenche la trace.

### Écart 8 — Suppression du statut `noted`

- **Base** : remplacer la contrainte `roadmap_review_feedbacks_codir_status_check` par la liste `pending` / `ok` / `nok` / `sous_condition`. Aucune donnée `noted` existante (vérifié : 2 réactions, `pending`).
- **Code / UI** : retirer `noted` de `CodirDecisionStatus`, du prompt d'arbitrage et des libellés ; les réactions restent sans statut d'arbitrage (« lu » uniquement, `reaction_acknowledged_at`).
- **Vérification** : l'écran ne propose plus « noté » ; une valeur `noted` est refusée par la base.

---

## 4. Ordre de mise en œuvre proposé

1. **Lot 1 — Droits, transitions, réactions, suppression, audit, statut** (points 2, 3, 4, 7, 8) : une ou plusieurs migrations SQL + ajustements API/UI + vérifications. Revue sensible obligatoire avant tout code.
2. **Lot 2 — Notifications et dédoublonnage** (point 6 A/B/C) : migration colonnes + Edge Function + branchement UI/API + test d'envoi.
3. **Lot 3 — Verrou de version** (point 6 D) : colonne `version`, trigger, gestion du conflit côté API/UI.

Chaque lot doit être vérifié à l'écran, par test, API ou données (règle du projet). Ne pas corriger « au passage » les autres écarts non tranchés.

---

## 5. Tests et vérifications attendus

- Tests ciblés Vitest pour les helpers modifiés (libellés/statuts, `canEditFeedback`, gestion conflit de version).
- Scénarios base/RLS (via SQL/API) pour chaque transition et suppression.
- Scénarios écran : reviewer soumet, ne peut plus gérer son statut ; CODIR owner ferme/rouvre/retire ; réaction lue puis modifiée redevient non lue ; brouillon supprimé ; statut `noted` impossible.
- Notification : 1 seul email par événement malgré double clic/relance ; aucun email si déjà notifié.
- Concurrence : deux modifications simultanées d'un feedback → seconde refusée proprement.

---

## 6. Points à confirmer avant plan/code (revue sensible)

1. **Fournisseur d'email** : **tranché** — Resend, domaine `laforgeduchangement.com` vérifié (configuré aujourd'hui côté Supabase Auth pour les liens de connexion). Reste à confirmer : l'adresse d'expédition exacte (ex. `contact@laforgeduchangement.com`), et l'ajout de `RESEND_API_KEY` dans les secrets Supabase accessibles à l'Edge Function (les réglages SMTP/Auth ne sont pas lisibles via le MCP).
2. **CODIR owner** : **tranché** — auteur du snapshot (`created_by`) ayant le rôle `codir`, + superadmin. Les `pilote` / `admin` / `consultant` et les autres membres `codir` ne gèrent pas les reviewers.
3. **Sémantique de fermeture d'une revue** : **tranché** — comportement actuel conservé (`in_review → draft`), trace `snapshot_review_closed` ajoutée ; le statut `closed` d'un participant n'est pas utilisé.
4. **Périmètre du verrou de version** : **tranché** — contributions seules ; la contribution simultanée de plusieurs participants sur un même jalon/chantier reste libre (lignes distinctes).
5. **Notification cumulative** : **tranché** — déclenchement uniquement sur `decision` / `proposition_chantier` ; un reviewer n'ayant que des réactions ne reçoit pas cette notification ; pas d'email « réactions lues ».
6. **In-app** : **tranché** — emails uniquement dans ce lot ; la notification interne (cloche/liste) est ajoutée au backlog `7b.8` pour plus tard (non cœur pour le moment).

---

## 7. Références

- Décisions PO : `docs/regles-metier-perimetre-droits-revue.md` § 24, § 25, § 27.
- Spec cycle de revue : `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` § 1, § 6, § 7, § 8, § 11.
- Backlog : `docs/backlog.md` entrée EPIC 3 « à attribuer ».
- Workflow : `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md` ; règles sécurité : `docs/regles-securite-codage.md`.
