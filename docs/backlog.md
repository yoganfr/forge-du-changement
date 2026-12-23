# Backlog — La Forge du Changement
Dernière mise à jour : **21 décembre 2026**, 04 h 36 (Europe/Paris)

Les **dates et heures** de mise à jour dans ce fichier sont exprimées en **heure de France** (fuseau **Europe/Paris**), sauf mention contraire.

## Convention de notation

| Préfixe | Signification |
|--------|----------------|
| **`REF-n`** | Identifiant de **tâche dans ce document** : numéro de la colonne *REF* du tableau de l’EPIC concerné (ex. `REF-36` = export Vue Synthèse dans **EPIC 13**). Toujours lire une REF **avec son EPIC** ; seul cas ambigu documenté ici : **`REF-41`** existe à la fois en **EPIC 2** (validation décideur) et en **EPIC 10** (super-admin) — utiliser « EPIC 2 · REF-41 » ou « EPIC 10 · REF-41 ». |
| **`GH-n`** | Numéro d’[**issue GitHub**](https://github.com/yoganfr/forge-du-changement/issues) sur `yoganfr/forge-du-changement`. Les titres d’issues reprennent en tête le préfixe **`[REF-…]`** (plage ou numéro unique) pour lecture immédiate alignée sur ce document. |
| **`EPIC k`** | Bloc thématique du backlog (priorisation et périmètre). |

Les valeurs **`REF-*`** et **`GH-*`** sont indépendantes (ex. `GH-11` = plan de charge côté GitHub, alors que **`REF-11`** en **EPIC 4** = actions PAE).

Préparer un sujet avant le code suit la décision du 1 novembre 2026, en tête de [docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md](AI-AGENT-FEATURE-PLANNING-WORKFLOW.md). Le guide d’usage est [docs/GUIDE-UTILISATEUR-IA-CURSOR.md](GUIDE-UTILISATEUR-IA-CURSOR.md). Les mêmes demandes se lancent dans le chat par `/` : les fichiers sont dans `.cursor/commands`. Ce n’est pas une REF. Un statut de cette page n’approuve pas une story et n’autorise ni le plan ni le code.

## Traçabilité GitHub ([yoganfr/forge-du-changement](https://github.com/yoganfr/forge-du-changement))

### Jeu historique (GH-1–GH-15)

Comparaison du **20 avril 2026** : les issues dont le périmètre est ✅ dans le backlog ont été **fermées** sur GitHub avec un commentaire de référence à ce fichier.

| GH | État (après sync) | Tâche backlog (REF) / commentaire |
|----|-------------------|-----------------------------------|
| [GH-1](https://github.com/yoganfr/forge-du-changement/issues/1) | Fermée | EPIC 2 · REF-1 — dashboard consolidé ✅ |
| [GH-2](https://github.com/yoganfr/forge-du-changement/issues/2) | Fermée | EPIC 2 · REF-2 — top 5 BUILD ✅ |
| [GH-3](https://github.com/yoganfr/forge-du-changement/issues/3) | Ouverte | EPIC 2 · REF-3 — Gantt macro consolidé ⬜ |
| [GH-4](https://github.com/yoganfr/forge-du-changement/issues/4) | Fermée | EPIC 3 · REF-4 — 4 axes ✅ |
| [GH-5](https://github.com/yoganfr/forge-du-changement/issues/5) | Fermée | EPIC 3 · REF-5 — jalons ✅ |
| [GH-6](https://github.com/yoganfr/forge-du-changement/issues/6) | Fermée | EPIC 3 · REF-6 — macro RACI ✅ |
| [GH-7](https://github.com/yoganfr/forge-du-changement/issues/7) | Ouverte | EPIC 3 · REF-7 — réactions / réponses ⬜ |
| [GH-8](https://github.com/yoganfr/forge-du-changement/issues/8) | Fermée | EPIC 3 · REF-8 — vue matrice ✅ |
| [GH-9](https://github.com/yoganfr/forge-du-changement/issues/9) | Fermée | EPIC 3 · REF-9 — dépendances (données conservées, UI masquée) ✅ |
| [GH-10](https://github.com/yoganfr/forge-du-changement/issues/10) | Ouverte | EPIC 4 · REF-10 — PAE structure ⬜ |
| [GH-11](https://github.com/yoganfr/forge-du-changement/issues/11) | Ouverte | EPIC 5 · REF-14 — plan de charge (grille) ⬜ |
| [GH-12](https://github.com/yoganfr/forge-du-changement/issues/12) | Fermée | EPIC 10 · REF-33 — auth réelle ✅ |
| [GH-13](https://github.com/yoganfr/forge-du-changement/issues/13) | Fermée | EPIC 10 · REF-35 — Vercel ✅ |
| [GH-14](https://github.com/yoganfr/forge-du-changement/issues/14) | Ouverte | EPIC 13 · REF-36 — export PDF / impression navigateur 🚧 |
| [GH-15](https://github.com/yoganfr/forge-du-changement/issues/15) | Ouverte | EPIC 6 · REF-17 — module SENS (diagnostic) ⬜ |

### Extensions (GH-16+ — avril 2026)

Issues créées pour ancrer les lots **hors jeu GH-1–GH-15**. **GH-16** et **GH-17** sont des *jalons de livraison* refermées tout de suite ; le reste est **ouvert** tant que le backlog indique ⬜ ou 🚧.

| GH | État | Tâche backlog (REF) / commentaire |
|----|------|-----------------------------------|
| [GH-16](https://github.com/yoganfr/forge-du-changement/issues/16) | Fermée | EPIC 10 · REF-38–46 — permissions / audit / scaling ✅ (jalon GitHub) |
| [GH-17](https://github.com/yoganfr/forge-du-changement/issues/17) | Fermée | EPIC 11 · REF-47–49 — invitations v1 ✅ (jalon GitHub) |
| [GH-18](https://github.com/yoganfr/forge-du-changement/issues/18) | Ouverte | EPIC 11 · REF-50 — MFA super-admin ⬜ |
| [GH-19](https://github.com/yoganfr/forge-du-changement/issues/19) | Ouverte | EPIC 11 · REF-51 — journal import lot CSV en UI ⬜ |
| [GH-20](https://github.com/yoganfr/forge-du-changement/issues/20) | Ouverte | EPIC 12 · REF-52–58 — design premium ⬜ |
| [GH-21](https://github.com/yoganfr/forge-du-changement/issues/21) | Ouverte | EPIC 4 · REF-11–13 — PAE suite (complète [GH-10](https://github.com/yoganfr/forge-du-changement/issues/10) · REF-10) ⬜ |
| [GH-22](https://github.com/yoganfr/forge-du-changement/issues/22) | Ouverte | EPIC 5 · REF-15–16 — plan de charge suite (complète [GH-11](https://github.com/yoganfr/forge-du-changement/issues/11) · REF-14) ⬜ |
| [GH-23](https://github.com/yoganfr/forge-du-changement/issues/23) | Ouverte | EPIC 6 · REF-18–21 — module SENS suite (complète [GH-15](https://github.com/yoganfr/forge-du-changement/issues/15) · REF-17) ⬜ |
| [GH-24](https://github.com/yoganfr/forge-du-changement/issues/24) | Ouverte | EPIC 7 · REF-22–23 ⬜ |
| [GH-25](https://github.com/yoganfr/forge-du-changement/issues/25) | Ouverte | EPIC 8 · REF-24–29 ⬜ |
| [GH-26](https://github.com/yoganfr/forge-du-changement/issues/26) | Ouverte | EPIC 9 · REF-30–32 ⬜ |
| [GH-27](https://github.com/yoganfr/forge-du-changement/issues/27) | Ouverte | EPIC 13 · REF-37 — export PDF PAE Manager ⬜ |
| GH-28 | Fermée | EPIC 14 · fusion PR homepage Next.js ✅ (merge le 21 avril 2026) |
| (à créer) | Ouverte | EPIC 15 · REF-76–86 — migration dashboard /src → /web (proposée) ⬜ |

## Légende
- 🔴 Priorité haute
- 🟠 Priorité moyenne  
- 🟡 Priorité basse
- ✅ Terminé
- 🚧 En cours
- ⬜ À faire

---

## EPIC 18 — Fiabiliser les permissions 🔴 PRIORITÉ MAXIMALE

Plan : [docs/plan-fiabiliser-permissions.md](plan-fiabiliser-permissions.md). Session : [docs/history/2026-10-21-fiabiliser-permissions.md](history/2026-10-21-fiabiliser-permissions.md).

Constat du 21 octobre 2026 : le dossier `assets` n’est plus public, mais toute personne connectée peut encore lire, ajouter, modifier et supprimer n’importe quel fichier. 2 logos d’entreprise sont à déplacer. 3 fichiers orphelins deviennent invisibles, sans être effacés. L’historique est déjà protégé en lecture et en ajout. On retire seulement les droits SQL de modification et d’effacement.

Les trois temps sont livrés le 1 novembre 2026. Le plan est terminé.

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 102 | Contrôles automatiques : tests, et lint seulement s’il est déjà vert. Aucun écran, aucun SQL. Preuve : 42 tests verts ; lint racine laissé dehors (4 erreurs déjà présentes) ; `npm test` ajouté à la CI | 🔴 | ✅ |
| 103 | Photos et logos livrées le 1 novembre 2026. Recette passée. Commit `7dea920` sur `main`. Chaque entreprise ne voit que ses logos. Les fichiers non cités restent, invisibles | 🔴 | ✅ |
| 104 | Historique : une personne connectée ne peut plus modifier ni effacer une trace. La lecture et l’ajout sont inchangés. Livré le 1 novembre 2026 | 🔴 | ✅ |

Ce lot passe devant le fil revue (**REF-7b.4** et la suite) tant qu’il n’est pas terminé. Il n’annule pas ce fil.

---

## EPIC 1 — Stabilisation & Fondations ✅ DONE
Implémenté le 17/04/2026. Gantt 24 mois, scoring, onboarding, logos Storage, connexion Supabase.

---

## EPIC 10 — Infrastructure & Sécurité ✅ DONE

| REF | Titre | Statut |
|---|-------|--------|
| 33 | Auth Supabase — Connexion email/password + Google OAuth + Magic Link | ✅ |
| 34 | RLS Supabase sécurisé par workspace | ✅ |
| 35 | Déploiement Vercel avec variables d'env et routing SPA | ✅ |
| 38 | **NEW** Refonte architecture permissions (consultants/owner/collaborator) | ✅ |
| 39 | **NEW** Table `workspace_consultants` + fonctions helper | ✅ |
| 40 | **NEW** Table `audit_events` pour traçabilité | ✅ |
| 41 | **NEW** Super admin plateforme en base (`is_platform_superadmin`) | ✅ |
| 42 | **NEW** Rôle `admin` workspace (administrateur espace entreprise) | ✅ |
| 43 | **NEW** Rate limiting client OTP (anti double-clic) | ✅ |
| 44 | **NEW** Cache/deduplication côté API (scaling) | ✅ |
| 45 | **NEW** Documentation permissions en langage métier | ✅ |
| 46 | **NEW** Scripts SQL de vérification RLS | ✅ |
| 47 | RLS **DELETE** — retrait membre : policies sur `users`, `invitations`, `workspace_consultants` (migration `supabase/migrations/20260510153751_member_removal_rls_delete_policies.sql`) ; aligné `can_manage_workspace` + superadmin ; pas d’auto-suppression sur `users` | ✅ |
| 47a | **Veille (🟡)** Supabase JWT Signing Keys : quand les secrets réservés « legacy » ne seront plus injectés, migrer `discours-analyze` + `remove-member-auth-cleanup` (`SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` → `SUPABASE_PUBLISHABLE_KEYS` / `SUPABASE_SECRET_KEYS`) ; au besoin `web/lib/supabase.ts` (admin server-only). Pas d’urgence tant que la plateforme alimente encore les noms actuels | ⬜ |

---

## EPIC 11 — Invitations ✅ DONE (partiel)

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 47 | Invitation unitaire avec email + rôle | — | ✅ |
| 48 | Invitation par lot CSV (parsing + import) | — | ✅ |
| 49 | Renvoi d'email de connexion pour invitation en attente | — | ✅ |
| 50 | MFA sur comptes super-admin | 🟠 | ✅ |
| 51 | Journal "qui a lancé le lot" visible UI | 🟡 | ✅ |
| 51b | Extension CSV d'invitation : colonnes optionnelles `direction` (résolue en direction_id) + `trigram` (sinon dérivé via convention workspace) — couvre les fondations utilisateur nécessaires à REF-7b | 🟠 | ✅ |
| 52 | Retrait membre depuis **CompanySheet** (invitations, ligne membre, rattachement consultant si besoin) — aligné **EPIC 10 · REF-47** | — | ✅ |

---

## EPIC 2 — Vue décideur consolidée 🟠 PARTIEL (priorité restante : macro transverse)

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 1 | Dashboard consolidé toutes directions | 🔴 | ✅ |
| 2 | Classement inter-directions top 5 BUILD | 🔴 | ✅ |
| 3 | Gantt macro consolidé (lecture transverse multi-directions) | 🟠 | ⬜ |
| 41 | Vue décideur + validation avec revue obligatoire + historique | 🔴 | ✅ |

---

## EPIC 3 — Maturity Roadmap (Rôles & Rythmes) 🚧 EN COURS

> **Règle métier (périmètre BUILD / CODIR)** : chaque membre du CODIR possède **sa** roadmap et les chantiers qui y sont rattachés. Un projet qui traverse plusieurs directions est porté sur la roadmap de **chaque** direction, chacun pour sa part. Il lit la roadmap du voisin et ne réécrit pas sa part. Source qui prime : `docs/doxa-metier-la-forge-du-changement.md` §4.3, décision du 1 novembre 2026, 16 h 19. Les règles métier §1 bis, la synthèse §6 et la matrice disent encore l’ancienne formule.

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 4 | Structure 4 axes par projet BUILD (Processus/Orga/Outils/KPI) | 🔴 | ✅ |
| 5 | Création et gestion des jalons | 🔴 | ✅ |
| 6 | Macro RACI par jalon | 🔴 | ✅ |
| 7a | Snapshot roadmap figée (V1) + label + created_by + created_by_email + back-fill | 🟠 | ✅ |
| 7b | Invitation et périmètre reviewers (cycle de revue V1 complet) — **voir spec détaillée ci-dessous** | 🟠 | 🚧 |
| 7b.0 | Fondations utilisateur (users.direction_id + users.trigram + workspaces.trigram_convention + héritage direction à l'invitation + extension CSV REF-51 + propagation invitation → ProfileSheet + édition manuelle trigramme + UI convention CompanySheet) | 🔴 | ✅ |
| 7b.1 | Macro **PCI** chantier intégrée à la roadmap principale (`usePciMatrix` + colonnes « Parties prenantes » dans `RoadmapTimelineGrid` + édition cellule / entête / création / suppression / motivation) — brique cœur désormais livrée dans la grille principale ; `RaciChantiersMatrix` subsiste comme vue autonome secondaire si besoin | 🔴 | ✅ |
| 7b.1a | Réalignement documentaire de l’architecture PCI (backlog/docs : `RoadmapTimelineGrid` = vue principale, `RaciChantiersMatrix` = vue autonome secondaire) | 🟡 | ✅ |
| 7b.1bis | Affichage côte à côte « Macro PCI chantier hérité » + « PCI fine jalon » dans le panneau latéral jalon (lot complémentaire de 7b.1) | 🟠 | ⬜ |
| 7b.1c | Harmonisation sémantique PCI / RACI entre chantier et jalon (labels, aide, docs, backlog) | 🟠 | ⬜ |
| 7b.1d | Polish UX final du module PCI (remplacement `alert`/`confirm`, feedbacks homogènes, confirmations destructives cohérentes) | 🟡 | ⬜ |
| 7b.1e | Durcissement technique / performance PCI (bulk updates batch, robustesse gros volumes, recette accessibilité clavier) | 🟡 | ⬜ |
| 7b.2 | Schéma revue (`roadmap_snapshot_reviewers`, `roadmap_review_feedbacks`, `roadmap_snapshots.review_deadline`, RLS + audit triggers) — **spec** [`docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md`](docs/#%20Règles%20métier%20—%20REF-7b.2%20Cycle%20de%20revue%20feedback.md) + **plan** [`docs/plan-ref-7b.2-schema-revue.md`](plan-ref-7b.2-schema-revue.md) + **DDL** [`docs/supabase-roadmap-review-cycle.sql`](supabase-roadmap-review-cycle.sql) — Complété 11/06/2026 : colonne `reaction_acknowledged_at`, policies INSERT/SELECT/UPDATE/DELETE renforcées, 3 triggers audit (`reviewer_submitted`, `snapshot_review_reopened`, `feedback_arbitrated`) | 🔴 | ✅ |
| 7b.3 | Fenêtre « Ouvrir la revue » et e-mail de connexion. Livré le 19/10/2026 : contributeurs actifs, autres directions seulement si la version figée est transverse, date limite, lien copié. L’e-mail est celui de connexion déjà utilisé : il ouvre la revue, sans y écrire le nom de la version ni la date limite (décision du 19/10, l’e-mail sur mesure a été jugé trop lourd). Trace `snapshot_review_opened`. Recette : message d’envoi, trace, e-mail reçu, arrivée sur la revue. Reste hors lot : rejouer avec un membre du CODIR dont la fiche a une direction | 🔴 | ✅ |
| 7b.4 | Routing conditionnel reviewer. Masquage recetté le 3 novembre 2026 sur World Company, commit `31c9e05` : Corinne, contributeur invité, a la barre resserrée sur `/review/…` (marque inactive, retour par « Retour dashboard », pas de hamburger en fenêtre étroite) ; Camille Codir et Paul Pilote gardent la barre. Le statut ✅ constate cette recette. Il n’approuve pas de story | 🟠 | ✅ |
| 7b.5 | ReviewerPage V1. Parties prenantes copiées au figement, clic pour commenter, tiroir plein écran sous 768 px, enregistrement jusqu’à la soumission, encart avec crayon et commentaire vierge. Recette du 3 novembre 2026 sur World Company, V10 novembre 2026, Corinne Contributrice. Après soumission, une réaction garde son crayon. Une demande de décision immuable n’a pas été rejouée. Commit `7a91113`. Le statut ✅ constate cette recette. Il n’approuve pas de story | 🔴 | ✅ |
| 7b.5bis | Polish ReviewerPage : alignement frontend sur policies RLS (édition granulaire feedbacks, indicateurs visuels CODIR, suppression draft, bandeau réouverture, empty state pédagogique, sidebar sticky, labels axes) — **plan Cursor** `ref-7b.5_polish_frontend_b28a3469.plan.md`. Recetté le 15/06/2026 | 🟠 | ✅ |
| 7b.5ter | Indicateurs feedbacks sur la grille roadmap (jalons et chantiers déjà commentés + accès à l’édition depuis la grille). Retour de recette du 15/06/2026, d’abord noté par erreur sous le numéro 7b.6. **Pastille intégrée à REF-7d** (réponse PO du 21 déc. 2026 : « prends toutes ces fonctionnalités à la fois ! ») ; le reste (accès à l’édition depuis la grille côté reviewer) reste à préciser | 🟠 | ⬜ |
| 7b.6 | Panneau flottant déplaçable (migration drawer latéral → `react-rnd` floating panel, multi-ouverture, persistence position). Sens d’origine conservé le 18/10/2026 | 🟠 | ⬜ |
| 7b.7 | Écran récap arbitrages (tableau global + badges inline + email/in-app cumulatif quand 0 feedback pending restant pour le reviewer). **Intégré à REF-7d** (réponse PO du 21 déc. 2026 : « prends toutes ces fonctionnalités à la fois ! ») | 🟠 | ⬜ |
| 7b.8 | Notifications in-app (cloche/liste) pour les événements de revue (revue soumise, contributions arbitrées) — **reporté hors lot des écarts, non cœur pour le moment** (décision PO du 21 déc. 2026) | 🟡 | ⬜ |
| 7c | Propositions reviewers (ajout/suppression/évolution chantiers-jalons) + justification structurée Constat/Proposition/Bénéfice — **intégré à REF-7b.5**. Constat 18/10/2026 : création `proposition_chantier` livrée dans `ReviewerSnapshotPage`. Suppression et évolution de jalons non couvertes par ce constat | 🔴 | 🚧 |
| 7d | Arbitrage responsable roadmap : OK / NOK / Sous condition (propositions + demandes de décision) + Accusé réception (réactions) + clôture cycle feedback + notif cumulative reviewer — **Dossier** : [`docs/plan-ref-7d-arbitrage-roadmap.md`](plan-ref-7d-arbitrage-roadmap.md) — story révision 1 en préparation — **11 réponses de cadrage consignées les 21 et 23 décembre 2026** (pas une approbation) : périmètre = drawer + arbitrage + pastille sur la grille + récapitulatif côté reviewer (REF-7b.7) ; affichage et arbitrage sur la version figée de la revue ; réponse écrite du CODIR aux réactions, visible du seul participant concerné ; arbitrage encore possible après fermeture de campagne ; droits actuels inchangés ; « clôture du cycle de retours » = fermeture de revue déjà existante ; ordre : correctif à part de l'écart 7b.9, recette 7b.9, puis 7d ; précision UX : sélecteur OK / NOK / Sous condition + boîte de commentaire commune (interim livré par `3069831`) ; interface graphique à retravailler, workflow CODIR à déplacer dans l'onglet « Feedbacks Roadmap » (page blanche aujourd'hui) et suivi des retours en haut de page ; erreurs à afficher en rouge sous forme de notification avec clignotement simple. Reste une question : le reste de REF-7b.5ter (accès à l'édition côté reviewer). Ni revue, ni approbation, ni plan. Ouverte pendant la recette écran de REF-7b.9 (choix PO du 21 décembre 2026 : la variante UX d'arbitrage sur la roadmap passe en story REF-7d avant de finir la recette 7b.9) | 🔴 | ⬜ |
| 7e | Workflow de relance automatique (email avant/après deadline reviewer, rappels dégradés) | 🟡 | ⬜ |
| 7f | Vue consolidée cross-direction (CODIR peut consulter roadmaps V1/V2 des autres directions, voire devenir reviewer cross-direction) | 🟡 | ⬜ |
| 7b.9 | **Écarts base ↔ règles du cycle de revue** (constat 21 décembre 2026, Supabase + code) — **8 points arbitrés par le PO le 21 déc. 2026** (décisions dans `docs/regles-metier-perimetre-droits-revue.md` § 27) : 1) `pilote`/`admin`/`consultant` conservent le droit d'arbitrer en soutien (aucun changement) ; 2) reviewer = démarrer/soumettre seulement ; gestion normale par le CODIR owner (créateur du snapshot, rôle `codir`), intervention de dépannage possible du consultant du dossier, de l'admin ou du superadmin (précision PO 21 déc. 2026) ; 3) réaction éditable tant que revue ouverte, reset du « lu » ; 4) reviewer supprime ses brouillons avant soumission ; 5) réglages de partage et hiérarchie profonde reportés (isolation stricte, 2 niveaux) ; 6) notifications email via Resend (domaine `laforgeduchangement.com`, in-app reporté en 7b.8) + dédup + verrou de version **sur les contributions seules** ; 7) trace de fermeture de campagne (`in_review → draft` conservé) + réouverture `submitted → draft` (statut participant `closed` non utilisé) ; 8) retirer `noted`. **Dossier** : [`docs/plan-ref-7b.9-ecarts-revue-base-regles.md`](plan-ref-7b.9-ecarts-revue-base-regles.md) — **6 points de cadrage confirmés le 21 déc. 2026** ; **story révision 2 approuvée** (« J'approuve la story REF-7b.9, révision de story 2. » ; ajout du dépannage consultant/admin/superadmin, gestion normale CODIR) ; **revues critique et sensible réécrites pour la révision 2, aucun blocage** ; **plan révision 2 prêt** ; **planification autorisée** (« J'autorise la planification de REF-7b.9, révision de story 2. »). **Code livré** (commit `b2e008f`, migrations appliquées, Edge Function `review-notifications` déployée) ; vérifié `tsc`, `npm test` (53), `npm run build`, tests SQL RLS/triggers. Emails testés avec succès vers `snowie94@live.fr` (expéditeur `noreply@laforgeduchangement.com`, fonction v8 production, données de test nettoyées). Réception des 2 emails confirmée par le PO (choix « a »). **Recette écran terminée le 23 décembre 2026** (étapes 1 à 7, [`docs/history/2026-12-23-ref-7b.9-recette-ecran.md`](history/2026-12-23-ref-7b.9-recette-ecran.md)) : réaction éditable avec « lu » remis à zéro ; rouvrir/retirer ; pilote sans actions ; fermer la revue + trace `snapshot_review_closed` ; suppression d'un brouillon de décision + décision figée ; arbitrage via modale OK / NOK / Sous condition + commentaire ; conflit de version ; emails réels reçus (admin et participant) ; création de version figée par un CODIR en échec attendu (écart de droits confirmé : policy INSERT `roadmap_snapshots` = superadmin/admin/consultant seulement, story de droits à ouvrir). Correctifs livrés pendant la recette : `7571f98` (réactions hors arbitrage), `712c106` (bouton Arbitrer sur décisions `pending`), `3069831` (modale d'arbitrage). Statut ✅ = constate la recette, n'approuve pas de story. | 🔴 | ✅ |
| 7b.10 | **Création d'une version figée par le CODIR, validation transversale et directions contributrices par identifiants** (écart de droits constaté le 23 décembre 2026, recette REF-7b.9 étape 7 : message « Impossible de créer le snapshot roadmap », policy INSERT `roadmap_snapshots` = superadmin / admin / consultant seulement ; ni `codir` ni `pilote` ; l'INSERT `roadmap_snapshot_items` a la même restriction). **Dossier** : [`docs/plan-ref-7b.10-creation-version-figee-codir.md`](plan-ref-7b.10-creation-version-figee-codir.md) — story révision 1 en préparation. **7 réponses consignées le 23 décembre 2026** (pas des approbations) : rôles autorisés à créer = **CODIR + pilote** en plus des rôles actuels (superadmin, admin, consultant) ; le CODIR fige **sa propre roadmap** et apporte sa **validation sur une roadmap transversale**, la validation transversale exigeant celle de **tous les CODIR contributeurs** (règle métier non encore écrite dans la référence) ; la validation transversale est **incluse dans REF-7b.10** ; elle porte sur **l'élaboration de la roadmap pour la figer AVANT de la soumettre aux N-1 du CODIR** ; valideurs = **CODIR des directions contributrices** ; toute modification après validation **remet les validations à zéro** ; « Projets transverses » n'est pas une direction spéciale mais la mention qu'un projet concerne au moins deux directions (`directions_contributrices` non vide). Règle transverse consignée dans la référence unique §2 (« Validation CODIR d'une roadmap transversale avant figement », décision du 23 décembre 2026). **Story révision 2 en préparation** (5 questions de vigilance du 23 déc. 2026) : directions contributrices **migrées vers des identifiants** (table de liaison, reprise des données, création des directions manquantes — base de test sans vraies données client) ; direction co-porteuse **sans CODIR actif = blocage**, sauf **dérogation tracée** admin de l'espace / consultant du dossier / superadmin ; **pilote aligné sur la règle** (voit et fige toutes les roadmaps de son entreprise, vue consolidée) ; **toutes les directions co-porteuses** et leurs CODIR actifs valident, direction porteuse comprise. **Story révision 3 en préparation** (corrections de la revue du plan et précisions du 23 déc. 2026) : **roadmap transversale = un seul et même objet co-détenu par la direction porteuse et ses directions contributrices** (mêmes chantiers et jalons, **éditée par les CODIR co-owners**) ; **valider une version = la figer** (roadmap d'une direction : son CODIR valide/fige puis la revue s'ouvre ; roadmap transversale : la version n'est figée qu'après validation de tous les CODIR actifs co-owners, ensuite la revue s'ouvre) ; validations rattachées à la version (`snapshot_id`), plus d'empreinte d'élaboration ; **le pilote créateur gère sa campagne à chaque étape** ; création de version par **fonction serveur atomique** (aucun INSERT direct client) ; déploiement en deux migrations ; suppression d'une direction co-pilote refusée ; `DgProjectAccordion` et mode démo. Approbation et autorisation de planifier de la révision 2 **suspendues** ; **revues critique et sensible écrites pour la révision 3 : aucun blocage** ; **story révision 3 approuvée** (« J'approuve la story REF-7b.10, révision de story 3. ») ; autorisation de planifier la révision 3 citée (« J'autorise la planification de REF-7b.10, révision de story 3. ») ; **plan révision 3 rédigé** ; **code autorisé** (« J'autorise le code de REF-7b.10, révision de story 3, révision de plan 3. ») ; **code livré le 24 décembre 2026** (migrations 1 + figement + ajustements appliquées ; déploiement Vercel production READY ; migration 2 appliquée après déploiement ; `tsc`, 56 tests, build OK) ; **recette écran terminée le 24 décembre 2026** : CODIR crée sa version (V11, 25 éléments serveur, en attente 1/2), co-owner Direction IT valide (2/2, figée), revue ouverte/fermée/rouverte, édition co-owner vérifiée (jalon `Test édition co-owner`, snapshot V11 immuable), contributeur sans action, dérogation tracée admin sur V12 (Direction IT sans CODIR actif, 1 trace `roadmap_transverse_waiver_granted`), pilote vue consolidée + V13 `direction_id = null` en attente 0/2 puis validée 2/2, campagne pilote créateur ouverte/fermée/rouverte sans gestion des campagnes CODIR ; **refonte UX en popins livrée pendant la recette** (`a84cf31`, `efe8413`, `f6a76c0`, `e9ef328` : bouton contextuel en tête, popin en 2 modes, bandeau d'état, sélecteur transverse compact, historique allégé). Détails : [`docs/history/2026-12-24-ref-7b.10-recette-ecran.md`](history/2026-12-24-ref-7b.10-recette-ecran.md). Statut ✅ = constate la recette, n'approuve pas de story. | 🔴 | ✅ |
| 8 | Vue matrice complète (grille temps × 4 axes, chantiers typés par axe) | 🟠 | ✅ |
| 9 | Dépendances inter-jalons (séquence ligne + `jalon_dependance_id` conservée, **UI masquée**) | 🟡 | ✅ |

**Livraison par vagues (détail jalon / roadmap, avril 2026)**  
- **V1** : backdrop drawer/modales (mousedown+mouseup), RACI typographie + grilles 2 col (pilote radio, autres cases), échéance = maille timeline.  
- **V2** : pas de saisie dépendance en UI ; création **Direction** inline (modal chantier + drawer RACI) avec détection de doublon.  
- **V3** : jalon KPI **miroir** sync indicateur/cible/échéance parent, verrou nom+date sur miroir, suppression miroir → vide KPI parent. Script : `docs/supabase-jalons-kpi-source.sql`.

**21 avril 2026 — UX grille timeline + PCI (jalon livré)**  
- Scroll horizontal **interne** à la carte grille (P0). Fonds d’axe Processus / Organisation **opaques** au scroll (P1). Scrollbar plus lisible, **dégradé droit** discret si contenu à droite, texte d’aide (échéances + parties prenantes), **flèches** latérales en **3 repères** (haut / centre / bas) calés sur la **hauteur visible** (viewport), pas sur la hauteur totale du tableau.  
- **Refactor PCI** : `pciMatrixTypes.ts`, `usePciMatrix.tsx`, `RaciChantiersPopover.tsx` ; allègement `RaciChantiersMatrix.tsx` et `MaturityRoadmap.tsx`.  
- Bilan détaillé : [`docs/backlog_update_roadmap_grille_pci_21avril2026.md`](backlog_update_roadmap_grille_pci_21avril2026.md).

**22 avril 2026 — réalignement backlog / architecture PCI**  
- Le backlog est réaligné sur l’architecture réellement livrée : la **vue principale** du PCI chantier est désormais la grille `RoadmapTimelineGrid` (colonnes « Parties prenantes » dans la roadmap), alimentée par `usePciMatrix`, et non plus seulement la vue autonome `RaciChantiersMatrix`.  
- `RaciChantiersMatrix.tsx` est reclassé comme **vue autonome secondaire / détachée si besoin**.  
- De nouveaux sous-lots sont explicités : **7b.1c** (harmonisation PCI/RACI), **7b.1d** (polish UX final), **7b.1e** (durcissement technique/perf).

**Drag & drop — grille matrice (compléments avril 2026)**  
- **Vague 1** : déplacement d’une **ligne chantier** entre axes (Processus / Organisation / Outils ; pas KPI), refetch ciblé — **sans rechargement complet de page**.  
- **Vague 2** : déplacement des **pilules jalons** sur la **même ligne** (même `chantier_id` + même `axe`) pour ajuster l’échéance (`mois_cible` / `annee_cible`) ; **une pilule par cellule** temps (sinon toast + drop refusé) ; **renumérotation automatique** des `ordre_sequentiel` sur l’axe si l’ordre chronologique change ; mode **lecture seule** sans drag. API : `recalculateOrdreSequentielForChantierAxe` dans `src/lib/api/roadmap.ts`.

**6 mai 2026 — colonne « Axe » : titre KPI long (deux bandes verticales)**  
- **Données** : `AXE_META.KPI.axisColumnSplit` dans [`src/lib/axeMeta.ts`](../src/lib/axeMeta.ts) — deux segments de libellé (`4. Mesure des Effets` puis `& indicateurs de suivi`) sans changer le `title` complet pour menus / cohérence produit.  
- **UI** : composant `AxisColumnTitle` dans [`src/RoadmapTimelineGrid.tsx`](../src/RoadmapTimelineGrid.tsx) ; styles [`src/MaturityRoadmap.css`](../src/MaturityRoadmap.css) (classes `mr-tgrid__axis-cell-title--split` / `-line`).  
- **Ordre de lecture** : flex `flex-direction: row-reverse` + `direction: ltr` sur le conteneur des deux bandes pour que la lecture verticale corresponde au bon ordre (remplace une approche `direction: rtl` peu fiable selon les moteurs).  
- **Tentative de centrage vertical** du bloc titre dans la cellule (rowspan) : **non retenue** — rendu jugé incorrect ; **annulée** par revert (`revert(roadmap): annuler centrage vertical titres d’axe`). Ne pas réintroduire sans nouveau design validé.  
- Détail : [`docs/history/2026-05-06-roadmap-colonne-axe-kpi.md`](history/2026-05-06-roadmap-colonne-axe-kpi.md).

---

## EPIC 3 — Spec détaillée REF-7b (ReviewerPage & cycle de revue) 🚧 NOUVEAU

Session de cadrage produit du **21 avril 2026** entre Yogan et l'agent Cursor. Spec consolidée ici pour guider l'implémentation des lots 7b.0 → 7b.7.

### Persona reviewer

- **N-1 d'un membre CODIR** (managers / contributeurs opérationnels de la direction du CODIR).
- Rôle technique plateforme : `contributeur` classique (pas de nouveau rôle spécifique). La revue est l'une des activités possibles du contributeur (au même titre que les plans d'action / plans de charge).
- Invité via le flux magic link **standard** (REF-47 unitaire ou REF-48 CSV), avec onboarding classique.
- Différence d'expérience : UI **resserrée à la page de revue** tant qu'un snapshot `in_review` lui est assigné ; le reste de la plateforme est masqué.

### Cycle d'usage cible

1. Le CODIR Finance construit sa roadmap, la fige en V1 (REF-7a ✅).
2. Réunion CODIR → N-1 : présentation de la V1 en direct, annonce de la démarche de revue.
3. Le CODIR clique **« Ouvrir la revue »** sur le snapshot → sélectionne les reviewers (ses N-1), fixe une deadline. Les reviewers manquants reçoivent un magic link ; les membres existants reçoivent une notif + email.
4. Les reviewers accèdent à la page dédiée, explorent, commentent, soumettent des propositions.
5. Chacun clique **« Soumettre ma review »** avant la deadline (modal de confirmation). Une seule soumission par reviewer.
6. Le CODIR reçoit les feedbacks, les arbitre dans son écran dédié (REF-7d).
7. Une fois **tous** les feedbacks d'un reviewer arbitrés → email + notif in-app cumulative au reviewer (« vos contributions ont été arbitrées »).
8. Seconde réunion CODIR → N-1 : présentation de la V2 qui intègre les retours → passe d'intelligence collective.

### Architecture de la page (3 parties sur une seule page scrollable)

**Header minimaliste** · `[Logo] REVUE ROADMAP · Direction Finance   |   avatar ▾` (pas de nom de workspace)

**Bandeau deadline** (toujours visible en haut)
- Label du snapshot (ex: `V1 avril 2026`).
- Deadline humanisée (`vendredi 2 mai 2026 à 18h00 (Europe/Paris)`).
- Pastille couleur fondée sur **temps restant / durée totale** :
  - `≥ 50 %` → 🟢 VERT
  - `30 % – 50 %` → 🟠 ORANGE
  - `< 30 %` → 🔴 ROUGE
  - `dépassé` → ⚫ bandeau "En retard" mais page reste commentable.
- Bouton **« Soumettre ma review »** (désactivé si déjà soumis → remplacé par un bandeau `Revue soumise le XX/YY à HHhmm`).

**Partie 1 · Accordéon projets transformants**
- Ordre **par score transformation décroissant** mais **score non affiché** (règle : le score est un outil amont d'arbitrage, pas une info à montrer aux N-1).
- En-tête repliée = `Thématique · Nom · Période consolidée` (ex: `Systèmes & outillage · Refonte CG · Jan 26 → Juin 27`).
- Bouton global **« Tout déplier / Tout replier »**.
- Carte dépliée = `Thématique / Problématique / Description / Planning consolidé (début = mois du premier jalon du projet dans le snapshot, fin = mois du dernier) / zone commentaire`.
- Zone commentaire avec **toggle Réaction / Demande de décision** (voir "Modèle unifié feedbacks" ci-dessous).
- Indicateur commentaire : icône 💬 avec compteur + fond légèrement coloré sur l'en-tête repliée.

**Partie 2 · Roadmap visuelle (lecture seule + commentable)**
- Rendu identique à `MaturityRoadmap` CODIR, mais **scroll horizontal** avec colonnes de gauche (Axe + Titre chantier) figées (sticky).
- Zoom / labels timeline **adaptatifs** (mensuel / trimestriel / semestriel selon densité affichée).
- Toute interaction d'édition désactivée (pas de drag, pas d'ajout, pas de suppression, pas d'édition inline).
- Clic sur en-tête chantier OU jalon → **panneau flottant déplaçable** (lib `react-rnd` en REF-7b.6 ; drawer latéral droit en REF-7b.5 comme V1 acceptable).
- Panneau affiche : contexte de l'élément + zone commentaire (Réaction/Demande de décision) + fil de discussion si réponses CODIR.
- Badge 💬 compteur + bordure colorée sur les éléments qui ont au moins un commentaire du reviewer connecté.
- **RACI** : accordéon latéral droit à l'issue de chaque chantier, matrice cochable (chantier × entités/personnes) — pose les fondations de **REF-7b.1** (nouvelle feature côté CODIR) puis version read-only commentable côté reviewer.

**Partie 3 · Proposer un nouveau chantier**
- Formulaire à champs fixes :
  - `Projet transformant père` (select parmi les projets du snapshot).
  - `Axe de rattachement` (select parmi les 4 axes fixes : `PROCESSUS`, `ORGANISATION`, `OUTILS`, `KPI` — déjà en enum `Axe` côté code).
  - `Titre du chantier` (texte court).
  - `Constat` (textarea, obligatoire — ce qui est observé).
  - `Proposition` (textarea, obligatoire — ce qui est suggéré).
  - `Bénéfice anticipé` (textarea, obligatoire — pourquoi ça vaut le coup).
  - **Pas** de période souhaitée : si le reviewer veut décaler une échéance, il commente sur le chantier/jalon en Partie 2.
- Bouton **« Soumettre au CODIR »**.
- Tableau récap **des propositions déjà soumises par ce reviewer** : `Projet · Axe · Titre · Soumis le · Statut · Motivation CODIR (si arbitrée)`.
- Édition / suppression d'une proposition possible **jusqu'à l'arbitrage CODIR**, figée ensuite.

### Modèle unifié feedbacks (transverse aux 3 parties)

Chaque feedback est d'un `kind` parmi : `reaction`, `decision`, `proposition_chantier`.

| Kind | Contenu | Où on le saisit | Action CODIR |
|---|---|---|---|
| `reaction` | `comment` texte libre | Partie 1 (projet), Partie 2 (chantier/jalon) | **Accusé réception** + commentaire optionnel |
| `decision` | 3 champs obligatoires : `constat`, `proposition`, `benefice` | Partie 1 ou Partie 2 via toggle "Demande de décision" | **OK / NOK / Sous condition** + motivation obligatoire |
| `proposition_chantier` | Idem `decision` + `projet_pere_id`, `axe`, `titre_chantier` | Partie 3 | **OK / NOK / Sous condition** + motivation obligatoire |

Toggle dans chaque champ commentaire : **`Réaction` (défaut) / `Demande de décision`**. Les propositions Partie 3 sont implicitement des demandes de décision (pas de toggle visible).

### Workflow "Soumettre ma review"

1. Avant 1ʳᵉ soumission : statut reviewer = `draft`, tous les feedbacks enregistrés en autosave **invisibles du CODIR**.
2. Clic sur « Soumettre ma review » → modal de confirmation avec récap (nb réactions / nb demandes de décision / nb propositions) + rappel de l'implication (notification CODIR).
3. Après confirmation :
   - Statut reviewer → `submitted`, `submitted_at` daté.
   - Email + notif in-app au CODIR owner avec synthèse des feedbacks.
   - Bandeau `Revue soumise le XX/YY à HHhmm` en haut de page.
4. Édition post-soumission :
   - **Réactions** : éditables tant que le CODIR n'a pas accusé réception, figées ensuite.
   - **Demandes de décision + propositions** : figées dès soumission.
5. **Une seule soumission possible** — pas de re-soumission d'une nouvelle vague.
6. Ré-ouverture par le CODIR : en 1 clic (action considérée légitime) → statut reviewer revient à `draft` + audit `review_reopened`.

### Visibilité & notifications

- **Entre reviewers** : toujours privé (scénario 3). Chaque reviewer ne voit que ses propres commentaires et les réponses du CODIR. La synthèse partagée se fait en **présentiel** lors de la 2ᵉ réunion CODIR.
- **Réponses CODIR** : visibles uniquement par l'auteur du commentaire/proposition.
- **Auteurs affichés** : par **trigramme** (ex: `MDU` pour Marie DUpont). Convention configurable par workspace pour reprendre celle de l'entreprise cliente → **REF-7b.0**.
- **Notifications** :
  - Reviewer invité → email magic link (REF-7b.3).
  - CODIR owner au clic "Soumettre ma review" du reviewer → email + notif in-app.
  - Reviewer, **une seule fois**, quand le CODIR a traité **tous** ses feedbacks sur cette revue (0 feedback `pending` restant) → email + notif in-app `vos contributions ont été arbitrées`.

### Modèle de données cible (REF-7b.2)

```sql
-- Table reviewers (une ligne par reviewer invité sur un snapshot)
create table public.roadmap_snapshot_reviewers (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid not null references public.roadmap_snapshots(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'draft', 'submitted', 'closed')),
  invited_at timestamptz not null default now(),
  submitted_at timestamptz null,
  closed_at timestamptz null,
  invited_by uuid null references public.users(id) on delete set null,
  invited_by_email text null,
  unique (snapshot_id, user_id)
);

-- Colonne deadline sur le snapshot
alter table public.roadmap_snapshots add column if not exists review_deadline timestamptz null;

-- Table feedbacks unifiée
create table public.roadmap_review_feedbacks (
  id uuid primary key default gen_random_uuid(),
  snapshot_id uuid not null references public.roadmap_snapshots(id) on delete cascade,
  reviewer_user_id uuid not null references public.users(id) on delete cascade,
  kind text not null check (kind in ('reaction', 'decision', 'proposition_chantier')),
  target_type text not null check (target_type in ('projet', 'chantier', 'jalon', 'proposition')),
  target_id uuid null,
  comment text null,
  constat text null,
  proposition text null,
  benefice text null,
  projet_pere_id uuid null,
  axe text null check (axe in ('PROCESSUS','ORGANISATION','OUTILS','KPI')),
  titre_chantier text null,
  codir_status text null check (codir_status in ('pending','noted','ok','nok','sous_condition')),
  codir_motivation text null,
  codir_user_id uuid null references public.users(id) on delete set null,
  codir_at timestamptz null,
  parent_id uuid null references public.roadmap_review_feedbacks(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Table PCI chantiers (REF-7b.1) — modèle stakeholder-centric + simplification PCI
create table public.raci_chantiers (
  id uuid primary key default gen_random_uuid(),
  chantier_id uuid not null references public.chantiers(id) on delete cascade,
  entite_type text not null check (entite_type in ('direction','autre')),
  entite_nom text not null,
  direction_id uuid null references public.directions(id) on delete set null,
  personne_nom text null,
  user_id uuid null references public.users(id) on delete set null,
  is_pilote boolean not null default false,
  is_contributeur boolean not null default false,
  is_informe boolean not null default false,
  motivation text null,
  ordre_affichage int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid null references public.users(id) on delete set null,
  constraint raci_chantier_at_least_one_role
    check (is_pilote or is_contributeur or is_informe)
);
```

**Note modèle PCI (choix produit 21 avril 2026)** : le RACI classique (R/A/C/I) est simplifié en **PCI** (Pilote / Contributeur / Informé) : le Pilote combine Responsible + Accountable. Plus lisible pour les reviewers N-1 qui découvrent les chantiers. Modèle **stakeholder-centric** (1 ligne = 1 partie prenante avec 3 booléens) pour mapper directement 1 ligne = 1 colonne dans la matrice UI. Multi-rôles autorisés. La **motivation** texte libre documente pourquoi la partie prenante est impliquée (tooltip dans la matrice, utile pour les arbitrages CODIR).

### Fondations utilisateur (REF-7b.0)

Indispensable avant tout le reste :

```sql
alter table public.users add column if not exists direction_id uuid null references public.directions(id) on delete set null;
alter table public.users add column if not exists trigram text null;
alter table public.workspaces add column if not exists trigram_convention text not null default 'prenom_nom_3';
```

- `users.direction_id` : rattachement opérationnel du contributeur à une direction. Hérite **automatiquement** de la direction du CODIR qui l'invite (règle métier). Si l'inviteur est Super Admin ou Consultant, la direction doit être précisée (drawer invite : sélecteur ; CSV batch : colonne `direction`).
- `users.trigram` : stocké en dur (3 chars). Dérivé à l'invitation selon `workspaces.trigram_convention` si non fourni, éditable ensuite.
- `workspaces.trigram_convention` : valeurs `prenom_nom_3`, `nom_prenom_3`, `custom`.

### Hors scope REF-7b.0 → REF-7b.7

- **REF-7c** est **intégré** à REF-7b.5.
- **REF-7d** reste un item distinct.
- **REF-7e** : workflow email avant/après deadline.
- **REF-51b** : nécessaire à REF-7b.0.

### Ordre d'exécution recommandé

```
REF-7b.0 (users.direction_id + trigrammes + héritage invite + CSV)
    ↓
REF-7b.1 (macro PCI chantier intégrée à la roadmap principale)
    ↓
REF-7b.1bis (macro PCI chantier ↔ granularité jalon)
    ↓
REF-7b.1c (harmonisation PCI / RACI)
    ↓
REF-7b.2 (schéma revue : tables reviewers + feedbacks + deadline)
    ↓
REF-7b.3 (modal "Ouvrir la revue" côté CODIR)
    ↓
REF-7b.4 (routing conditionnel reviewer)
    ↓
REF-7b.5 (ReviewerPage V1 avec drawer latéral droit, pas encore flottant)
    ↓
REF-7b.5bis (polish ReviewerPage — recetté le 15/06/2026)
    ↓
REF-7b.5ter (indicateurs feedbacks sur la grille — retour de recette, numéro distinct de 7b.6)
    ↓
REF-7d (écran arbitrage CODIR)  ← peut démarrer en parallèle après 7b.2
    ↓
REF-7b.6 (migration vers panneau flottant déplaçable react-rnd — sens d’origine)
REF-7b.7 (récap arbitrages côté reviewer + notif cumulative)
REF-7b.1d / REF-7b.1e (polish final + durcissement technique) — en parallèle opportuniste
REF-7e (relances automatiques) — itération ultérieure
```

Chaque lot est livré en commit atomique, avec recette utilisateur dédiée avant de passer au suivant.

---

## EPIC 12 — Design Premium (audit agence) 🟠 NOUVEAU

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 52 | Monochromatiser l'échelle des scores (caramel clair→intense) | 🟠 | ⬜ |
| 53 | Unifier l'identité clair/sombre (bordeaux constant) | 🟠 | ⬜ |
| 54 | Ajouter grain et ombres longues (effet artisanat) | 🟡 | ⬜ |
| 55 | Augmenter les white spaces et paddings | 🟡 | ⬜ |
| 56 | Micro-identité visuelle par module (bord gauche coloré) | 🟡 | ⬜ |
| 57 | Retravailler tableaux style "premium" (dividers fantômes) | 🟡 | ⬜ |
| 58 | Harmoniser header (pas de bleu/rouge vif hors palette) | 🟠 | ⬜ |

---

## EPIC 4 — Plan d'Action d'Équipe (PAE)

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 10 | Structure PAE par manager | 🟠 | ⬜ |
| 11 | Actions concrètes / Ressources / Abandons | 🟠 | ⬜ |
| 12 | Validation N+1 | 🟠 | ⬜ |
| 13 | Lien PAE ↔ Jalon | 🟠 | ⬜ |

---

## EPIC 5 — Plan de Charge

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 14 | Grille mensuelle RUN/BUILD/TRANSFO | 🟠 | ⬜ |
| 15 | Alerte surcharge | 🟠 | ⬜ |
| 16 | Vue synthèse par direction | 🟡 | ⬜ |

---

## EPIC 6 — Module SENS

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 17 | Diagnostic des 5 syndromes | 🟡 | ⬜ |
| 18 | Matrice d'implication | 🟡 | ⬜ |
| 19 | Kit NUI Manager | 🟡 | ⬜ |
| 20 | Modèle de l'aventure | 🟡 | ⬜ |
| 21 | Plan de communication | 🟡 | ⬜ |

---

## EPIC 7 — Séminaires & Ateliers (futur — hors sélecteur Projets transformants)

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 22 | Banque de séquences d'animation | 🟡 | ⬜ |
| 23 | Architecte de formats sur mesure | 🟡 | ⬜ |

---

## EPIC 8 — Gestion Managériale & Animation Terrain

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 24 | Assistant situationnel (Spirale/Courbe du changement) | 🟡 | ⬜ |
| 25 | Frise chronologique faits marquants + PASED | 🟡 | ⬜ |
| 26 | Réseau Change Agents | 🟡 | ⬜ |
| 27 | Guide de suivi managérial | 🟡 | ⬜ |
| 28 | Traitement des objections + Livret besoins | 🟡 | ⬜ |
| 29 | Croix de l'implication | 🟡 | ⬜ |

---

## EPIC 9 — Pilotage Projet

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 30 | Cartographie maturité au changement (niveaux 1→5) | 🟡 | ⬜ |
| 31 | Analyse d'impact OMOC | 🟡 | ⬜ |
| 32 | Quadrillage du terrain (cercles concentriques) | 🟡 | ⬜ |

---

## EPIC 13 — Exports

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 36 | Export PDF — Vue Synthèse Direction | 🟠 | 🚧 |
| 37 | Export PDF — PAE Manager | 🟡 | ⬜ |

*Note (EPIC 13 · REF-36)* : v1 **impression navigateur** sur la Vue décideur (`window.print` + styles `dg-print`). Export PDF dédié encore à traiter si besoin CODIR. Suivi GitHub : **GH-14**.

---

## EPIC 14 — Landing Pages SEO (Next.js) 🟠 PARTIEL

Objectif : créer des landing pages publiques SEO pour les workspaces avec ISR, cache CDN Vercel et coût infra minimal ; étendre le site Next.js avec une **homepage commerciale** et une **preuve visuelle** (trajectoire / roadmap).

Les tâches **59–72** (fondations Next.js + landing workspace SEO) sont **terminées**. Les tâches **73–75** portent sur la **conversion** et le **polish visuel** de la homepage publique.

| REF | Titre | Priorité | Statut | GH |
|---|-------|----------|--------|----|
| 59 | Setup Next.js App Router (`web/`) séparé de Vite | 🔴 | ✅ | — |
| 60 | Configuration base (colonnes `is_public`, `archived`, `current_step`, `updated_at`) | 🔴 | ✅ | — |
| 61 | Page workspace dynamique `/workspace/[id]` avec ISR (`revalidate=3600`) | 🔴 | ✅ | — |
| 62 | Metadata SEO complète (title, description, OG, Twitter, canonical) | 🔴 | ✅ | — |
| 63 | JSON-LD structured data (Organization schema) | 🟠 | ✅ | — |
| 64 | Sitemap dynamique (`is_public=true`, `archived=false`) | 🔴 | ✅ | — |
| 65 | Robots.txt avec URL sitemap dynamique | 🔴 | ✅ | — |
| 66 | Clients Supabase anon + admin server-only | 🔴 | ✅ | — |
| 67 | React cache pour mutualiser les fetchs par requête | 🟠 | ✅ | — |
| 68 | Variable d’environnement `NEXT_PUBLIC_SITE_URL` (fallback localhost) | 🟠 | ✅ | — |
| 69 | Standardisation Supabase `SUPABASE_SERVICE_ROLE_KEY` | 🟠 | ✅ | — |
| 70 | Tests 404 (workspace inexistant + privé) | 🔴 | ✅ | — |
| 71 | Tests sitemap dynamique (avec/sans workspaces publics) | 🔴 | ✅ | — |
| 72 | Documentation déploiement (`web/README.md`) | 🟡 | ✅ | — |
| 73 | Composant trajectoire publique (`LandingRoadmapTrajectoire` — route SVG + jalons + étapes) | 🟠 | ✅ | — |
| 74 | ~~Images hero responsive (desktop/tablet/mobile)~~ — annulée (pivot produit RDV-only, 21 avril 2026) | 🟡 | ❌ | Revert commit — hero revenu au bloc éditorial texte |
| 75 | ~~CTA vers dashboard (deep link si auth, modal sinon)~~ — annulée (pivot produit RDV-only, 21 avril 2026) | 🟠 | ❌ | Revert commit — CTA unique = mailto RDV ; `LandingSmartCta.tsx` supprimé |

*Note (EPIC 14 · REF-73)* : le nom de composant retenu en code est `LandingRoadmapTrajectoire`.

---

## EPIC 15 — Migration dashboard `/src` (Vite) → `/web` (Next.js) 🟠 PROPOSÉE

Objectif : unifier progressivement l'application sur **Next.js 16 App Router** pour réduire la surface de maintenance (1 stack, 1 design system, 1 projet Vercel cible), **sans freeze fonctionnel** et sans régression visible pour l'utilisateur.

Principe : chaque vague migre un périmètre isolé, **conserve la parité comportementale** et doit être validée en production avant la vague suivante.

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 76 | **Vague 0 · Fondations partagées** | 🔴 | ⬜ |
| 77 | **Vague 1 · Auth SSR Supabase** | 🔴 | ⬜ |
| 78 | **Vague 2 · Routage et layout applicatif** | 🟠 | ⬜ |
| 79 | **Vague 3 · Écrans simples** | 🟠 | ⬜ |
| 80 | **Vague 4 · Vue décideur** | 🟠 | ⬜ |
| 81 | **Vague 5 · Selector projets** | 🟠 | ⬜ |
| 82 | **Vague 6 · Maturity Roadmap (cœur métier)** | 🔴 | ⬜ |
| 83 | **Vague 7 · API layer** | 🟠 | ⬜ |
| 84 | **Vague 8 · Modales et flows secondaires** | 🟡 | ⬜ |
| 85 | **Vague 9 · Bascule routage prod** | 🔴 | ⬜ |
| 86 | **Vague 10 · Décommissionnement `/src`** | 🟠 | ⬜ |

---

## EPIC 16 — Discours de transformation (Vue décideur) 🚧 EN COURS

Module performatif porté par le **dirigeant CODIR** pour cadrer la narration de la transformation à destination du CODIR et du collectif. Inspiré du document `docs/Référence Discours de transformation.md` (§2.3 — modèle performatif 8 blocs). Accessible depuis le nouveau menu **« Vue décideur »** de la navbar (à côté de « Mon parcours de transformation »), aux côtés du **Cockpit Projet transfo** (ancienne Vue décideur consolidée).

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 87 | Navbar : menu « Vue décideur » + routing `discours_transfo` / `dg` (cockpit consolidé renommé) | 🔴 | ✅ |
| 88 | Éditeur V1 : 8 blocs performatifs (constituer / nommer la bascule / naming / principes / vision / trajectoire / engagement / ouverture), champs `text` / `longtext` / `list` / **`cards`**, textareas auto-resize, autosave, badge d'état de complétion | 🔴 | ✅ |
| 88a | Bloc 2 « Nommer la bascule » : 3 cartouches colonnes (fait observé / impact CODIR / risque si on ne réagit pas) | 🟠 | ✅ |
| 88b | Bloc 4 « Nouveaux principes du jeu » : cartouches Principe 1..3 obligatoires + bouton d'ajout optionnel Principe 4/5 | 🟠 | ✅ |
| 88c | Introduction manifeste en tête du module (cadrage performatif du discours) | 🟡 | ✅ |
| 88d | **Lot 2 (règles locales)** : `scoring.ts` + `jargon.ts`, panneau **Diagnostic** (5 dimensions /20, total /100, niveau 1–3, forces / vigilances / recommandations), comptage jargon §3.2.A, alertes phrases longues §3.2.B, persistance `score_snapshot` via `updateVersionScore` | 🟠 | ✅ |
| 89 | Désignation **dirigeant CODIR** porteur du Discours : `workspaces.dirigeant_user_id`, section dédiée dans `CompanySheet` (sélecteur membres CODIR actifs, chip récap, retrait, trace audit `workspace_dirigeant_set`) | 🔴 | ✅ |
| 90 | ACL module Discours : édition réservée à superadmin / consultant / admin / **dirigeant CODIR** du workspace ; pilote = lecture seule ; autres rôles = module invisible | 🔴 | ✅ |
| 90a | ACL « Vue décideur » globale : superadmin + consultant owner + admin + pilote (read-only cockpit) ; CODIR non-dirigeant et contributeur = menu invisible | 🔴 | ✅ |
| 91 | Backend proxy IA : Edge Function Deno Supabase (auth JWT + accès workspace + consultant via `workspace_consultants`) — OpenRouter **`openai/gpt-oss-120b`**, `response_format: json_object`, Zod, secret `OPENROUTER_API_KEY` | 🔴 | ✅ |
| 92 | Scoring **IA** (enrichit l’analyse règles) + diagnostic LLM, aligné `DiscoursScoreSnapshot` (`source: 'ai'`) — bouton « Analyser avec l’IA et enregistrer », feedback ciblé par bloc, synthèse courte et détection de feedback périmé | 🔴 | ✅ |
| 94 | Diagnostic jargon (compte + alertes) sans surlignage inline pendant l’édition | 🟡 | ✅ |
| 95 | Comparaison de versions (V1 / V2 côte à côte, diff par bloc) + gestion V1/V2 (enregistrer, figer V2, supprimer) + impression PDF sans UI. **Constat du 21 décembre 2026 (code)** : gestion V1/V2 et impression PDF livrées ; **comparaison V1/V2 côte à côte (diff par bloc) non livrée** (seul un commentaire API la mentionne ; aucun écran comparatif) | 🟡 | 🚧 |

**Granularité produit** : 1 Discours vivant par workspace (pas de multi-discours). Versions stockées pour traçabilité et comparaison V1→V2 (REF-95).

**Choix LLM** : OpenRouter.ai retenu pour simplicité d'intégration et coût minimal. Pas de lock-in clé provider (compte `yoganhedef` déjà opérationnel).

---

## EPIC 17 — Gouvernance parcours & déverrouillage progressif ✅ DONE

Objectif : permettre à un administrateur de **piloter l'avancement du parcours de transformation** d'un workspace (CODIR et Contributeur indépendamment), déverrouillant dynamiquement les modules correspondants sans redéploiement. Finit le hardcoding `status: 'active' | 'soon'` des modules de navigation.

| REF | Titre | Priorité | Statut |
|---|-------|----------|--------|
| 96 | Migration Supabase : remplacer `workspaces.current_step` (deprecated) par `current_step_codir smallint (0..6)` + `current_step_contributeur smallint (0..3)` ; RLS UPDATE via `can_manage_workspace` (superadmin + consultant owner + admin client) | 🔴 | ✅ |
| 97 | Types `Workspace` mis à jour + API `updateWorkspaceCurrentStep(id, { codir?, contributeur? })` avec dedup fetch | 🔴 | ✅ |
| 98 | `buildJourneyModules(defs, currentStep)` : statut `active` si `idx + 1 ≤ currentStep`, `soon` sinon (y compris si `currentStep` null ou 0 → tout verrouillé) | 🔴 | ✅ |
| 99 | Pilule **« Étape en cours »** par parcours : affichage dans la nav **indépendamment** de la page active (module courant visible même sur la home) ; deux pilules indépendantes pour les rôles qui voient les deux sections (consultants / superadmins) | 🟠 | ✅ |
| 100 | Section **« Phase du parcours de transformation »** dans Paramètres : 2 selects (CODIR 0..6 + Contributeur 0..3) avec autosave, placée en tête de page avant « Missions & entreprises clientes » ; mode lecture seule avec message explicatif pour rôles non autorisés | 🔴 | ✅ |
| 101 | `WorkspaceHome` : étapes passées (`done`) restent cliquables (description + bouton actif) pour permettre le retour sur un module déjà parcouru ; seules les étapes `upcoming` sont verrouillées | 🟠 | ✅ |

**Comportement produit retenu** : `current_step = 0 / null` signifie **« parcours non démarré, tous modules verrouillés »** (et non « phase 1 toujours ouverte par défaut »). L'admin doit explicitement ouvrir la phase 1 pour déverrouiller le premier module.

---

## Stack technique

- **Frontend** : React + TypeScript (Vite) + Next.js App Router (`web/`) pour landing SEO
- **Backend** : Supabase (PostgreSQL + Storage + RLS + Auth)
- **Déploiement** : Vercel (2 projets : dashboard Vite + landing Next.js)
- **Repo** : yoganfr/forge-du-changement
- **URL prod** : https://forge-du-changement.vercel.app

## Tables Supabase (métier)

- `workspaces` — espaces entreprise
- `users` — profils (avec `is_platform_superadmin`, `role: admin/consultant/codir/pilote/contributeur`) ; **DELETE** autorisé pour retrait membre selon RLS **EPIC 10 · REF-47** (pas d’auto-suppression)
- `invitations` — invitations en attente ; **DELETE** pour nettoyage / retrait (même REF)
- `workspace_consultants` — rattachement consultant ↔ workspace (owner/collaborator) ; **DELETE** pour retirer le rattachement (owner dossier ou admin client, + superadmin)
- `audit_events` — traçabilité actions sensibles
- `directions` — directions/périmètres
- `projets` — projets RUN/BUILD avec scoring (`dg_validated_transfo`, etc.)
- `chantiers` — lignes thématiques sous projet BUILD ; colonne `axe`
- `jalons` — jalons roadmap
- `raci_jalons` — macro RACI par jalon (pilote / impliqué / informé par direction)
- `raci_chantiers` — macro PCI par chantier (stakeholder-centric : entité/personne + rôles P/C/I + motivation)
- `raci_projets` — relations RACI projet
- `plan_de_charge` — charges mensuelles

## Composants principaux

- `App.tsx` — dashboard, navigation, garde d'auth, entrées Projets transformants / Vue décideur / roadmap
- `OnboardingFlow.tsx` — création espace entreprise + invitations
- `ProjectSelector.tsx` — outil saisie/scoring projets (Supabase)
- `CompanySheet.tsx` — fiche entreprise + invitations unitaires/CSV + **retrait membre** (**EPIC 11 · REF-52**, RLS **EPIC 10 · REF-47**)
- `ProfileSheet.tsx` — drawer profil utilisateur
- `MemberOnboarding.tsx` — espace membre
- `pages/DashboardDG.tsx` — synthèse décideur
- `pages/Login.tsx` — écran connexion premium
- `pages/AuthCallback.tsx` — retour OAuth/Magic Link
- `MaturityRoadmap.tsx` — orchestration roadmap (projets, snapshots, tiroirs, intégration PCI)
- `RoadmapTimelineGrid.tsx` — grille 4 axes × échéances **+ colonnes Parties prenantes PCI** ; titre colonne « Axe » avec découpage optionnel (`AxisColumnTitle`)
- `axeMeta.ts` — métadonnées des axes (`AXE_META`, option **`axisColumnSplit`** pour libellé KPI sur deux bandes verticales)
- `RaciChantiersMatrix.tsx` — vue autonome secondaire / détachée de la matrice PCI si besoin
- `usePciMatrix.tsx` — hook cœur du module PCI (chargement, canonicalisation, édition, popover)
- `RaciChantiersPopover.tsx` — popover PCI (cellule / création / édition entête)
- `DgProjectAccordion.tsx` — détail projet dans la Vue décideur
- `ChantierLineModal.tsx` / `JalonQuickAddModal.tsx` — édition chantiers et jalons
- `src/lib/api.ts` — façade CRUD + réexport roadmap
- `src/lib/api/roadmap.ts` — chantiers, jalons, RACI jalons
- `src/lib/api/raci-chantiers.ts` — CRUD PCI chantier
- `src/lib/auth.ts` — Auth helpers + rate limit client
- `src/lib/supabase.ts` — client Supabase
- `src/lib/types.ts` — types TypeScript

**Landing Next.js (`web/`) — homepage publique et SEO**

- `web/app/page.tsx` — homepage commerciale (sections éditoriales, CTA mailto, bloc trajectoire)
- `web/components/LandingNav.tsx` — navigation
- `web/components/LandingRoadmapTrajectoire.tsx` — trajectoire route + jalons + cartes d’étapes
- `web/components/ThemeToggle.tsx` — bascule clair / sombre
- `web/public/fonts/` — Satoshi + Clash Display (`fonts.css`)
- `web/app/acces-membres/page.tsx` / `web/app/bientot-disponible/page.tsx` — pages de transition vers le parcours membre

## Navigation canonique (source de vérité)

Ce bloc est la référence produit pour la navbar applicative `/src` (workspace authentifié).

- **Entrées historiques supprimées** en navigation principale : ancien libellé « La Fabrique » (module actuel **Projets transformants**), `Mon Espace`.
- **Macro-menu unique** : `Mon parcours de transformation`.
- **Rôles CODIR** (`codir`) : section `Parcours membre CODIR` avec les modules (ordre canonique) :
  1. `Projets transformants`
  2. `Roadmap`
  3. `Feedbacks Roadmap`
  4. `Plans d'action (PAE) & Plans de charge (version membre CODIR)`
  5. `Kick-off`
  6. `Suivi PAE (vue membre CODIR)`
- **Rôles contributeur** (`contributeur`) : section `Parcours membre contributeur` avec les modules (ordre canonique) :
  1. `Review Roadmap`
  2. `Plans d'action (PAE) & Plans de charge (version contributeur)`
  3. `Suivi PAE (vue contributeur)`
- **Asymétrie volontaire** : si un module n'est pas défini côté contributeur, il n'est pas affiché (pas de trou visuel, pas de placeholder forcé).
- **Rôles avancés** (`consultant`, `admin`, `pilote`, `superadmin`) : affichent les deux sections dans le macro-menu.
- **Review vs Feedbacks** : deux pages/modules distincts (pas de fusion sémantique).
- **UX états non livrés** : item visible avec badge `Bientôt` et action désactivée.

---

## Trajectoire suggérée

La trajectoire de référence est désormais la section **Priorisation produit — Maintenant / Après / Plus tard** ci-dessous.

- **Maintenant** : **EPIC 18 · REF-102 → REF-104** est livré. **REF-7b.3** est livré (19/10/2026). **REF-7b.4** et **REF-7b.5** sont recettés le 3 novembre 2026. La suite du fil revue est **REF-7b.5ter**. **REF-7b.6** reste le panneau flottant. En parallèle : gap décideur transverse (EPIC 2 · REF-3) et lots Discours **REF-93 → REF-95**. **REF-7b.1bis** (PCI jalon) reste ouvert, hors du fil revue.
- **Après** : poser les fondations de l'EPIC 15 (REF-76 + REF-77), arbitrer l'export PDF autonome (EPIC 13), puis lancer l’harmonisation **PCI / RACI** et le polish final du module PCI (REF-7b.1c → 7b.1e).
- **Plus tard** : poursuivre la migration EPIC 15 par vagues (REF-78 → REF-86) en parallèle des modules d'extension (EPIC 4, 5, 6, 7, 8, 9) et l'extension design premium complète ; **veille infra** **EPIC 10 · REF-47a** (migration clés Supabase réservées Edge / Next server).

---

## Priorisation produit — Maintenant / Après / Plus tard

### Maintenant

**EPIC 18 terminé** le 1 novembre 2026. **REF-7b.4** est recetté le 3 novembre 2026, commit `31c9e05`. **REF-7b.5** est recetté le 3 novembre 2026, commit `7a91113`. La priorité métier du fil revue passe à **REF-7b.5ter**. La fiabilisation suivante est un plan à part, en tranches courtes : [docs/plan-suite-apres-owasp.md](plan-suite-apres-owasp.md). Elle ne mélange pas les fichiers de la revue.

1. EPIC 18 · **REF-102** ✅ — contrôles automatiques livrés le 1 novembre 2026. Tests dans la CI. Lint racine laissé dehors.
2. EPIC 18 · **REF-103** ✅ — photos et logos livrés le 1 novembre 2026. Recette passée. Commit `7dea920` sur `main`.
3. EPIC 18 · **REF-104** ✅ — historique protégé le 1 novembre 2026. Une personne connectée ne peut plus modifier ni effacer une trace.

**TERMINÉ** : EPIC 3 · **REF-7b.5bis** — Polish ReviewerPage (alignement frontend sur policies RLS, indicateurs CODIR, édition granulaire, empty state pédagogique, sidebar sticky, labels axes). Implémenté et recetté le 15/06/2026.

4. EPIC 3 · **REF-7b.4** ✅ — masquage recetté le 3 novembre 2026, commit `31c9e05`. Contributeur invité : barre resserrée. CODIR et pilote : barre complète. **REF-7b.3** est ✅.
5. EPIC 3 · **REF-7b.5** ✅ — recetté le 3 novembre 2026, commit `7a91113`. Parties prenantes figées, commentaire, tiroir, enregistrement. Une demande de décision immuable n’a pas été rejouée.
6. EPIC 3 · **REF-7b.5ter** ⬜ — indicateurs de feedbacks sur la grille (retour de recette du 15/06, ancien libellé erroné « 7b.6 »).
7. EPIC 3 · **REF-7b.1bis** — relier la macro PCI chantier à la granularité jalon.
8. EPIC 16 · **REF-94 / REF-95** — diagnostic jargon et comparaison V1/V2 du module Discours.
9. EPIC 2 · **REF-3** — Gantt macro consolidé.

**REF-7b.6** reste le panneau flottant `react-rnd`, après 7b.5ter.

**REF-7b.9 ✅** (recettée le 23 décembre 2026). **Prochain sujet de droits** : REF-7b.10 — création d'une version figée par un membre CODIR — dossier [`docs/plan-ref-7b.10-creation-version-figee-codir.md`](plan-ref-7b.10-creation-version-figee-codir.md), story révision 1 en préparation (2 questions ouvertes ; ni revue, ni approbation, ni plan).

### Après

1. EPIC 3 · **REF-7b.1c / REF-7b.1d / REF-7b.1e** — harmonisation PCI/RACI, polish UX final et durcissement technique du module PCI.
2. EPIC 15 · **REF-76 / REF-77** — fondations partagées + Auth SSR Supabase dans `/web`.
3. EPIC 13 · **REF-36** — arbitrage explicite : finaliser export PDF autonome uniquement si besoin client avéré au-delà de l'impression navigateur.
4. EPIC 4 · **REF-10–13** — relancer le PAE une fois le tunnel décideur mieux stabilisé.

### Plus tard

1. EPIC 15 · **REF-78 à REF-86** — suite migration `/src` → `/web` par vagues.
2. EPIC 5 / 6 / 7 / 8 / 9 — modules complémentaires.
3. EPIC 12 (complet) — extension du design premium au-delà des quick wins ciblés.
4. EPIC 10 · **REF-47a** — veille migration clés Supabase (`PUBLISHABLE_KEYS` / `SECRET_KEYS` vs anon/service_role legacy) pour Edge Functions + optionnellement Next server.
5. **UX-ONBOARD** — Harmonisation empty states pédagogiques sur toutes les pages produit : remplacer les textes muted/italic (`.dg__empty`, `.rcm-empty`, etc.) par le nouveau pattern `empty-state-pedagogique` (illustration + titre + hint). Objectif : guider l'utilisateur vers son premier usage de chaque module. Introduit avec REF-7b.5bis, à propager progressivement.

---

## Journal d'avancement (historique opérationnel)

### 24 décembre 2026 — Code + recette écran REF-7b.10

Dernière mise à jour : **24 décembre 2026**, 00 h 47 (Europe/Paris)

#### Fait
- **REF-7b.10 ✅ — lot historisé** (commits `c31e85c`, `b44ff61`, `52eb8a8`, `a84cf31`, `efe8413`, `f6a76c0`, `e9ef328`, `e59b59a`) ; historique de session : [`docs/history/2026-12-24-ref-7b.10-session.md`](history/2026-12-24-ref-7b.10-session.md).
- **REF-7b.10 ✅** : code livré, déployé (Vercel READY), migrations appliquées (dont migration 2 après déploiement), **recette écran terminée le 24 décembre 2026** sur World Company (production Vercel) : CODIR crée sa version, co-owner Direction IT valide, figement 2/2, revue ouverte/fermée/rouverte, édition transverse partagée, immuabilité, contributeur sans action, dérogation tracée admin, pilote consolidé + validation 2/2, campagne pilote créateur. Voir [`docs/history/2026-12-24-ref-7b.10-recette-ecran.md`](history/2026-12-24-ref-7b.10-recette-ecran.md).
- **Refonte UX pendant la recette** (demande PO : parcours caché dans des sous-menus, plus de fluidité avec popins) : bouton d'action contextuel visible en haut, bandeau d'état, popin unique en 2 modes (version / nouvelle version), sélecteur transverse compact, accordéon « Historique des versions & revue » allégé, mobile plein écran. Commits `a84cf31`, `efe8413`, `f6a76c0`, `e9ef328`.
- Vérifications SQL complémentaires : roadmap sans projet transverse figée immédiatement (`ready: true`, `validation_completed_at` renseigné, `directions: []`) ; renommage de direction sans rupture des 2 liens.

#### Non fait
- Points de recette REF-7b.9 non rejoués (inchangés) : retrait d'un participant non soumis et arbitrage par un pilote créateur.
- Limites hors périmètre inchangées : erreurs rouges clignotantes, workflow CODIR dans Feedbacks Roadmap, refonte graphique globale, notifications.

#### Reprise
1. REF-7d : réponse à la question ouverte (reste de REF-7b.5ter), revue critique, approbation, plan.

### 23 décembre 2026 — Recette écran REF-7b.9

Dernière mise à jour : **24 décembre 2026**, 00 h 12 (Europe/Paris)

#### Fait
- **REF-7b.10 — déploiement et migration 2** : déploiement Vercel production READY pour le dashboard et le web (commit `b44ff61`) ; migration 2 `ref_7b10_supprimer_directions_contributrices_jsonb` **appliquée** (`projets.directions_contributrices` supprimée, 2 liens conservés).
- **REF-7b.10 — code livré le 24 décembre 2026** (story révision 3, plan révision 3) : migrations `ref_7b10_directions_contributrices_ids`, `ref_7b10_figement_codir_validation_transverse`, `ref_7b10_ajustements_garde_fous` **appliquées** (reprise « Direction IT » créée, 2 liens ; création atomique, validation = figement, dérogation tracée, garde-fou d'ouverture de revue) ; migration 2 `20261224000700_ref_7b10_supprimer_directions_contributrices_jsonb.sql` **appliquée après déploiement du code** (`projets.directions_contributrices` supprimée, 2 liens conservés). Code : API projets/identités, `ProjectSelector`, `DgProjectAccordion`, `DashboardDG`, `roadmapSnapshots`, `roadmapReviews`, nouveau `roadmapValidations`, `MaturityRoadmap`, helper + test `snapshotValidation`. `tsc` OK, **56 tests** OK, build OK ; SQL/RLS vérifiés via MCP. Voir [docs/history/2026-12-24-ref-7b.10-code.md](history/2026-12-24-ref-7b.10-code.md).
- **REF-7b.10 — code autorisé pour la révision 3** (24 décembre 2026) : « J'autorise le code de REF-7b.10, révision de story 3, révision de plan 3. » Plan révision 3 autorisé pour le code (story révision 3, plan révision 3).
- **EPIC 3 · REF-7b.9** passe à ✅ : recette écran des 7 étapes terminée sur World Company, V10 novembre 2026, Corinne Contributrice. Voir [docs/history/2026-12-23-ref-7b.9-recette-ecran.md](history/2026-12-23-ref-7b.9-recette-ecran.md).
- Correctifs livrés pendant la recette : `7571f98` (réactions hors arbitrage), `712c106` (bouton « Arbitrer » sur décisions `pending`), `3069831` (modale d'arbitrage : sélecteur OK / NOK / Sous condition + commentaire).
- Story **REF-7d** préparée : `docs/plan-ref-7d-arbitrage-roadmap.md` (11 réponses consignées, 1 question ouverte ; ni revue, ni approbation, ni plan).
- Story **REF-7b.10** ouverte le 23 décembre 2026 : `docs/plan-ref-7b.10-creation-version-figee-codir.md` (faits sourcés base + code ; revue critique à écrire, revue sensible requise ; ni approbation, ni plan, ni code).
- Réponses consignées pour REF-7b.10 (23 décembre 2026, pas des approbations) : rôles autorisés à créer une version figée = CODIR + pilote en plus des rôles actuels ; le CODIR fige sa propre roadmap et apporte sa validation sur une roadmap transversale (règle métier : validation par tous les CODIR contributeurs) ; validation transversale incluse dans REF-7b.10 et portant sur l'élaboration pour figer avant la soumission aux N-1 ; valideurs = CODIR des directions contributrices ; toute modification après validation remet les validations à zéro ; « Projets transverses » = mention qu'un projet concerne au moins deux directions.
- Règle transverse consignée dans la référence unique §2 (« Validation CODIR d'une roadmap transversale avant figement », décision du 23 décembre 2026).
- **Revue critique REF-7b.10 écrite pour la révision 1 : aucun blocage** (elle n'est pas l'approbation).
- **Revue sensible REF-7b.10 écrite pour la révision 1 : aucun blocage** (droits, isolation entre entreprises, transverse), réalisée par Pi sur demande explicite du PO (exception de forme, comme REF-7b.9).
- **Story REF-7b.10 révision 1 approuvée** (« J'approuve la story REF-7b.10, révision de story 1. »), autorisation de planifier citée (« on peut plan ») ; **plan révision 1 rédigé** dans `docs/plan-ref-7b.10-creation-version-figee-codir.md` (non autorisé pour le code).
- **REF-7b.10 — story révision 2 approuvée** (« J'approuve la story REF-7b.10, révision de story 2. ») ; autorisation de planifier citée (« J'autorise la planification de REF-7b.10, révision de story 2. ») ; **plan révision 2 rédigé** dans `docs/plan-ref-7b.10-creation-version-figee-codir.md` (non autorisé pour le code).
- **REF-7b.10 — story révision 3 approuvée** (« J'approuve la story REF-7b.10, révision de story 3. ») ; autorisation de planifier citée (« J'autorise la planification de REF-7b.10, révision de story 3. ») ; **plan révision 3 rédigé** dans `docs/plan-ref-7b.10-creation-version-figee-codir.md` (non autorisé pour le code).
- **REF-7b.10 — révision 3 en préparation** (corrections de la revue du plan et précisions du 23 décembre 2026) : roadmap transversale = **un seul objet co-détenu** par la direction porteuse et ses directions contributrices (**les CODIR co-owners la voient et l'éditent**) ; **valider une version = la figer** (roadmap d'une direction : CODIR valide/fige puis revue ; roadmap transversale : version figée seulement après validation de tous les CODIR co-owners, puis revue) ; validations par version (`snapshot_id`) ; pilote créateur responsable de sa campagne ; création de version par fonction serveur atomique (aucun INSERT direct client) ; deux migrations ; suppression d'une direction co-pilote refusée ; `DgProjectAccordion` et mode démo. **Revues critique et sensible écrites pour la révision 3 : aucun blocage** ; **plan révision 3 rédigé** (non autorisé pour le code) ; approbation et autorisation de planifier de la révision 2 **suspendues** ; plans 1 et 2 historiques.
- **REF-7b.10 — révision 2 en préparation** après 5 questions de vigilance du PO (23 décembre 2026, pas des approbations) : directions contributrices **migrées vers des identifiants** (table de liaison, reprise des données, création des directions manquantes) ; direction co-porteuse **sans CODIR actif = blocage** avec **dérogation tracée** (admin de l'espace, consultant du dossier, superadmin) ; **pilote aligné sur la règle** (voit et fige toutes les roadmaps de son entreprise) ; **toutes les directions co-porteuses** (porteuse comprise) et leurs CODIR actifs valident. Approbation et autorisation de planifier de la révision 1 **suspendues** ; revues à actualiser ; plan révision 1 suspendu / historique. Référence unique §2 actualisée.

#### Non fait
- REF-7b.10 : recette écran.
- 7 remarques d'affichage / UX relevées pendant la recette, à traiter après (marges, espacements, panneau non collant, suivi des retours en haut de page, erreur rouge avec clignotement simple, interface graphique + workflow CODIR dans l'onglet Feedbacks Roadmap).
- `closed_at` reste renseigné après réouverture de revue (à vérifier).
- Aucune story approuvée pour REF-7d ; pour REF-7b.10, aucune approbation valable pour la révision 2, aucun plan révision 2 ni code autorisé.

#### Reprise
1. REF-7b.10 : recette écran.
2. REF-7d : réponse à la question ouverte (reste de REF-7b.5ter), revue critique, approbation, plan.

### 3 novembre 2026 — Revue des parties prenantes

Dernière mise à jour : **3 novembre 2026**, 02 h 32 (Europe/Paris)

#### Fait
- **EPIC 3 · REF-7b.5** passe à ✅. Recette sur World Company, version V10 novembre 2026, Corinne Contributrice.
- Les parties prenantes sont copiées au figement. Le clic sur la lettre ouvre le commentaire. Sous 768 px, le panneau couvre l’écran.
- L’encart montre la réaction déjà saisie, avec un crayon. Un second commentaire tient dans le formulaire vide.
- Après soumission, le formulaire nouveau disparaît. Le crayon d’une réaction reste. Commit `7a91113` sur `main`.

#### Non fait
- Une demande de décision devenue immuable après soumission n’a pas été rejouée.
- Le même encart sur un chantier ou un jalon reste hors plan.

#### Reprise
1. **REF-7b.5ter** — indicateurs de feedbacks sur la grille.

### 3 novembre 2026 — Recette du masquage de revue

Dernière mise à jour : **3 novembre 2026**, 01 h 14 (Europe/Paris)

#### Fait
- **EPIC 3 · REF-7b.4** passe à ✅. Recette sur World Company, revue V1 mai 2026.
- Corinne, contributeur invité : accueil à barre complète ; revue resserrée ; marque inactive ; « Retour dashboard » ; fenêtre étroite sans hamburger.
- Camille Codir et Paul Pilote : barre complète sur la même revue.
- Commit `31c9e05` sur `main`.

#### Non fait
- Déconnexion de Corinne sur la revue en fenêtre étroite, non regardée.
- Comptes consultant et admin non rejoués sur cette revue.
- Aucune story approuvée. Aucune autorisation de plan ou de code.

#### Reprise
1. **REF-7b.5ter** — indicateurs de feedbacks sur la grille.

### 1 novembre 2026 — Commandes des mots-clés

Dernière mise à jour : **1 novembre 2026**, 16 h 27 (Europe/Paris)

#### Fait
- Dix-huit commandes dans `.cursor/commands`, une par mot-clé du guide. On les lance avec `/` dans le chat. Commit `54f09b8`.

#### Non fait
- Aucune story approuvée, aucun plan ni code autorisé.
- La recette de **REF-7b.4**.

### 1 novembre 2026 — Stories, mots-clés et arbitrages

Dernière mise à jour : **1 novembre 2026**, 16 h 25 (Europe/Paris)

#### Fait
- La doxa précise qui possède une roadmap, comment un projet traverse plusieurs directions, qui voit l'écran resserré pendant une revue, et que l'administrateur peut ouvrir une revue sans arbitrer. Commit `0315d3e`.
- Le passage avant le code et les mots-clés sont écrits. Le guide est `docs/GUIDE-UTILISATEUR-IA-CURSOR.md`. Commit `c516777`.
- Le document de suite de sécurité ne relance plus les lots fermés. Commit `f219a67`.

#### Non fait
- Aucune story approuvée, aucun plan ni code autorisé par ce lot.
- La recette de **REF-7b.4**. Les trois pages détaillées (règles métier §1 bis, synthèse §6, matrice) disent encore l'ancienne formule.

### 1 novembre 2026 — Fiche entreprise à la volée, puis relecture

Dernière mise à jour : **1 novembre 2026**, 15 h 17 (Europe/Paris)

#### Fait
- La fiche entreprise n’a plus le couple Modifier / Enregistrer. Le nom, le secteur et la taille partent après une pause. Le logo et la convention partent tout de suite.
- Les champs sont du texte, avec un crayon. La convention s’ouvre en trois choix lisibles.
- Relecture des avertisseurs Supabase : aucun nom nouveau. Restent les 22 fonctions de droit, voulues pour les personnes connectées, et le refus des mots de passe compromis, bloqué par l’offre gratuite.

#### Non fait
- Le passage du script du site public en bloquant.
- La recette de **REF-7b.4**.

### 1 novembre 2026 — Tranche C du plan après l'audit

Dernière mise à jour : **1 novembre 2026**, 14 h 43 (Europe/Paris)

#### Fait
- La porte qualité affiche les alertes de dépendances sans bloquer la publication.
- Le dossier photos refuse au-delà de 10 Mo, et n'accepte que les images déjà acceptées par l'écran.
- Le script du site public reste en observation : le cadre de la page ajoute d'autres scripts que celui du thème.

#### Non fait
- Le passage du script du site public en bloquant. Il attend un essai sur une prévisualisation.
- La recette de **REF-7b.4**.

### 1 novembre 2026 — Tranche B, réglages Supabase

Dernière mise à jour : **1 novembre 2026**, 14 h 39 (Europe/Paris)

#### Fait
- Le plafond d'envoi des e-mails de connexion est actif : 30 par heure. Aucun e-mail n'a été envoyé pour le vérifier.

#### Non fait
- Le refus des mots de passe déjà compromis. L'organisation est sur l'offre gratuite, et ce réglage n'existe que sur l'offre payante.
- La tranche C. La recette de **REF-7b.4**.

### 1 novembre 2026 — Tranche A du plan après l'audit

Dernière mise à jour : **1 novembre 2026**, 14 h 23 (Europe/Paris)

#### Fait
- Page de règles : [docs/regles-securite-codage.md](regles-securite-codage.md).
- Le tableau de bord envoie les protections de page. Le thème clair et sombre a été essayé.
- Une personne non connectée ne peut plus appeler les fonctions sensibles. Les personnes connectées le peuvent encore.
- Les deux fonctions n'acceptent plus tous les sites. L'analyse du discours est publiée.

#### Non fait
- Les tranches B et C. La recette de **REF-7b.4**.

### 1 novembre 2026 — REF-104, historique protégé

Dernière mise à jour : **1 novembre 2026**, 13 h 58 (Europe/Paris)

#### Fait
- Une personne connectée peut toujours ajouter une trace et lire l’historique.
- Elle ne peut plus modifier ni effacer une trace. La maintenance le peut encore.
- La trace d’essai a été annulée. Rien n’a été laissé dans l’historique.

#### Non fait
- Le masquage de la revue reste un autre lot, non commité.

### 1 novembre 2026 — REF-103 temps 2b, dossier photos refermé

Dernière mise à jour : **1 novembre 2026**, 13 h 55 (Europe/Paris)

#### Fait
- World Company et La Forge du Changement ont leur logo dans leur propre dossier. Essai avec logo y était déjà.
- Recette passée : les trois logos s’affichent. Le compte admin de World Company voit ce logo, et pas les autres entreprises.
- Trois fichiers non cités restent sur le disque et ne sont plus lisibles.
- Le SQL de retour arrière des règles est dans la migration, écrit avant l’application.
- Commit `7dea920` poussé sur `main`. Le masquage de la revue n’y est pas.

#### Non fait
- REF-104. Le masquage de la revue reste un autre lot, non commité.

### 1 novembre 2026 — REF-103 temps 2a, dossiers par fiche

Dernière mise à jour : **1 novembre 2026**, 13 h 09 (Europe/Paris)

#### Fait
- Logos dans `workspaces/{id}/logos/`, photos dans `users/{id}/avatars/`.
- L’entreprise est créée avant le logo. Un second clic ne rappelle pas la création.
- Remplacer ou retirer une image efface le fichier du dossier au moment de l’enregistrement. Gravatar et Google ne sont pas effacés.
- Espace d’essai **Essai REF-103** créé sans logo pendant la preuve.

#### Non fait
- Envoi réel d’un fichier dans le navigateur de contrôle. Temps 2b. REF-104.

### 1 novembre 2026 — Plan des temps 2 et 3 tranché

Dernière mise à jour : **1 novembre 2026**, 12 h 58 (Europe/Paris)

#### Fait
- Décisions produit inscrites dans `docs/plan-fiabiliser-permissions.md`.
- Temps 2a : dossiers par entreprise et par personne, entreprise créée avant le logo, second clic sans deuxième entreprise, remplacement et retrait qui effacent le fichier. Commit après la preuve navigateur.
- Temps 2b : recompte le jour même, copie puis vérification puis effacement de l’ancien, règles de lecture pour les personnes de l’entreprise. Exécution par l’agent seulement après un oui explicite.
- REF-104 : les personnes de l’application ne peuvent pas réécrire une trace. La maintenance le peut encore.

#### Non fait
- Le code du temps 2a. La base. REF-104.

### 1 novembre 2026 — REF-102, contrôles automatiques (arrêt)

Dernière mise à jour : **1 novembre 2026**, 12 h 41 (Europe/Paris)

#### Fait
- `eslint.config.js` ignore `web/**`. Le lint racine ne juge plus l’application Next.
- `.github/workflows/quality-gates.yml` lance `npm test` après `npm ci` à la racine.
- Preuve rejouée : 42 tests verts. Lint de `web` : 0 erreur, 3 avertissements. Lint racine : 4 erreurs déjà présentes, laissées telles quelles. Le lint n’entre pas dans la CI.
- Ce commit ne contient pas le masquage de revue ni `recovery-codes vercel.txt`.

#### Non fait
- Temps 2 et 3. Aucune règle de la base modifiée. Aucun écran modifié.

#### Reprise
1. **REF-103** seulement après accord : application, preuve des images, arrêt, puis base.
2. **REF-104** seulement après validation du temps 2.

### 21 octobre 2026 — Plan de fiabilisation des permissions (priorité maximale)

Dernière mise à jour : **21 octobre 2026**, 03 h 14 (Europe/Paris)

#### Fait
- Plan enregistré : `docs/plan-fiabiliser-permissions.md`.
- Session : `docs/history/2026-10-21-fiabiliser-permissions.md`.
- **EPIC 18 · REF-102, REF-103, REF-104** ouverts en priorité 🔴, en tête de « Maintenant », devant **REF-7b.4**.
- Constat lu en base : 5 fichiers dans `assets`, 2 logos à déplacer, 3 orphelins à masquer, historique déjà protégé en lecture et en ajout.

#### Non fait
- Temps 1, 2 et 3. Aucune règle de la base modifiée. Aucun écran modifié pour ce lot.

#### Reprise
1. **REF-102**, puis arrêt.
2. **REF-103** seulement après validation du temps 1.
3. **REF-104** seulement après validation du temps 2.

### 19 octobre 2026 — Navigation masquée pendant la revue contributeur (pause)

Dernière mise à jour : **19 octobre 2026**, 19 h 37 (Europe/Paris)

#### Fait
- Masquage codé dans `src/App.tsx` et `src/App.css`, branche `main`, **non commité**.
- Sur `/review/:snapshotId`, un **contributeur** ne doit plus voir le parcours, le menu décideur ni le hamburger. La marque n’est plus un lien. Thème, profil et déconnexion restent. Sortie par « Retour dashboard ».
- Un membre CODIR, un admin, un consultant ou un super-admin (y compris `?reviewer=`) garde la navigation.
- Contrôle TypeScript de `App.tsx` : rien à signaler. Le dashboard local répond sur `http://localhost:5173/`.

#### Non fait
- Recette visuelle. La session ouverte le 19/10 au soir était **Recette Consultant** sur l’accueil : la barre complète est le comportement attendu, elle ne prouve pas le masquage.
- Commit et push. Ne pas inclure `recovery-codes vercel.txt`.

#### Reprise du 20 octobre
1. `npm run dev` si le serveur est arrêté, puis compte **contributeur**.
2. Ouvrir une revue réelle `/review/…`. Vérifier l’absence du parcours, de « Vue décideur » et du hamburger (largeur bureau et sous 1100 px).
3. La marque ne ramène pas à l’accueil. **Retour dashboard** réaffiche la navigation.
4. Rejouer avec un compte consultant ou CODIR : la navigation reste.
5. Si la recette passe, commit atomique puis push. Sinon, corriger avant de passer **REF-7b.4** en ✅.

### 19 octobre 2026 — E-mail de connexion à l’ouverture de la revue

#### Fait
- **REF-7b.3** passe à ✅. À l’ouverture, chaque personne cochée reçoit l’e-mail de connexion déjà utilisé. Le lien ouvre sa revue. Le nom de la version et la date limite restent sur la page, pas dans l’e-mail : l’e-mail sur mesure a été jugé trop lourd.
- Si un envoi échoue, la revue reste ouverte et le lien copié reste disponible. Le message dit qui a reçu l’e-mail.
- Trace `snapshot_review_opened` : version, personnes, date limite.
- Recette : message d’envoi et de trace confirmé ; e-mail reçu ; le lien ouvre la revue sur le même ordinateur. Commit `4049ac8`.

#### À suivre
- **REF-7b.4** : code local du 19/10 au soir, recette et commit reportés au 20/10.
- Rejouer l’ouverture avec un membre du CODIR dont la fiche a une direction.

### 19 octobre 2026 — Fenêtre « Ouvrir la revue »

#### Fait
- **REF-7b.3** : la saisie d’emails est remplacée par une fenêtre. Elle propose les contributeurs actifs de la direction du membre du CODIR, et ceux des autres directions seulement si la version figée contient un projet transverse.
- Avertissement pour vérifier que la version soumise est bien figée, puis date limite déjà en place. Le lien est copié. Aucun email n’est envoyé.
- Recette sur World Company : ouverture réelle de **V1 mai 2026** (5 personnes, échéance 10/11/2026 23 h 59) ; bouton inactif sans coche ; retour à la liste si la date est annulée. Compte sans direction : la première liste le dit, Corinne apparaît dans « Sans direction » sur un brouillon transverse.

#### À suivre
- Magic link et audit `snapshot_review_opened`.
- Rejouer l’ouverture avec un membre du CODIR dont la fiche a une direction.
- Choisir ensuite entre **7b.5ter** et la finition **7b.4**.

### 18 octobre 2026 — Redressement documentaire du cycle de revue

#### Fait
- Alignement du tableau EPIC 3 sur la recette du 15 juin : **REF-7b.5bis** passe à ✅.
- Le retour de recette « indicateurs sur la grille » reçoit le numéro **REF-7b.5ter**. **REF-7b.6** conserve son sens d’origine (panneau flottant `react-rnd`).
- Constat code, sans nouveau développement : **REF-7b.3**, **REF-7b.4** et **REF-7c** passent de ⬜ à 🚧 ; **REF-7b.5** reste 🚧 avec le cœur V1 déjà livré.
- Section **Maintenant**, trajectoire et ordre d’exécution réalignés. Le prochain lot produit n’est pas choisi dans ce redressement.

#### À suivre
- Choisir un seul lot parmi **7b.5ter**, la finition **7b.3** (modal + magic link) ou la finition **7b.4** (masquage de la nav).

### 6 mai 2026 — Grille roadmap : colonne « Axe », titre KPI sur deux bandes verticales

#### Fait
- Libellé long de l’axe **KPI** découpé via `axisColumnSplit` (`axeMeta.ts`) ; rendu `AxisColumnTitle` + CSS split dans la timeline (`RoadmapTimelineGrid`, `MaturityRoadmap.css`).
- Ordre de lecture vertical corrigé avec `flex-direction: row-reverse` + `direction: ltr` sur le conteneur des deux bandes.
- Tentative de centrage vertical du titre dans la cellule rowspan **annulée** (revert) — ne pas réintroduire sans nouvelle spec.

#### À suivre
- Suite **REF-7b** / grille selon priorisation « Maintenant » du backlog ; aucun item ouvert spécifique sur ce titre KPI.

### 26 avril 2026 — Nettoyage instrumentation debug Discours IA

#### Fait
- Nettoyage des traces locales `7271/ingest` et des marqueurs “agent log” dans `supabase/functions/discours-analyze`, sans modifier le contrat de sortie `DiscoursScoreSnapshot` (EPIC 16 · REF-91).
- Suppression des logs console de bruit dans la fonction Edge pour réduire le risque d'effet secondaire en restitution (modèle OpenRouter / écart dimensions).

### 25 avril 2026 — Discours IA : feedback par bloc + revue qualité enrichie

#### Fait
- **EPIC 16 · REF-92** : enrichissement du diagnostic IA du module Discours avec **feedback ciblé par bloc performatif**, `synthese` courte, `bloc_feedback` structuré et `blocs_fingerprint` pour détecter un retour devenu périmé après édition.
- Le snapshot local/règles est réaligné sur ce format enrichi pour garder une **Revue qualité** homogène entre analyse locale et analyse IA.
- L’écran `DiscoursTransformation` a été revu pour mieux exposer la qualité du discours : carte score, état du feedback IA, détails par bloc et signaux plus actionnables pour la réécriture.

#### À suivre
- **EPIC 16 · REF-94 / REF-95** : diagnostic jargon et comparaison de versions pour passer d’un diagnostic à une vraie boucle d’amélioration.

### 25 avril 2026 — plan Discours synchronisé + Lot 2 règles (scoring + jargon + panneau)

#### Fait
- Mise à jour du plan Cursor **Module Discours de transformation V1** (fichier `.cursor/plans/module_discours_de_transformation_v1_*.plan.md`) : Lot 1 et Lot 2 marqués **terminés** (sauf surlignage inline jargon = **lot2b**), Lots 3–4 **en attente** ; alignement des décisions d’édition (pilote lecture seule, EPIC 17 hors périmètre strict).
- **EPIC 16 · REF-88d** : `src/lib/discours/scoring.ts`, `jargon.ts`, panneau **Diagnostic** dans `DiscoursTransformation.tsx`, styles `App.css`, persistance `updateVersionScore` pour le snapshot règles.

#### À suivre
- **REF-91** Edge `discours-analyze` (OpenRouter) ; **92** couche IA sur le même `DiscoursScoreSnapshot` ; **94** surlignage inline.

### 23-24 avril 2026 — Vue décideur, Discours de transformation, gouvernance parcours

#### Fait
- **EPIC 16 · REF-87** : nouveau menu **« Vue décideur »** dans la navbar (à côté de « Mon parcours de transformation »), regroupant **Discours de transformation** et **Cockpit Projet transfo** (ex-Vue décideur consolidée renommée). L'ancien bouton « Vue décideur » a été retiré du menu Parcours.
- **EPIC 16 · REF-88 / 88a / 88b / 88c** : éditeur V1 du **Discours de transformation** livré — 8 blocs performatifs (§2.3 document de référence), champs `text` / `longtext` / `list` / **`cards`** (nouvelle kind pour structures répétables), composant `AutoTextarea` pour auto-resize, autosave, badge de complétion par bloc. Harmonisation visuelle complète avec la fenêtre « Sélection de projets transformants » (mêmes cartes, champs, focus). Bloc 2 en 3 colonnes (fait observé / impact CODIR / risque), Bloc 4 en cartouches avec ajout optionnel P4/P5. Largeur single-column réduite à ~50 % et `Enter` actif pour les sauts de ligne. Texte d'introduction manifeste ajouté en tête.
- **EPIC 16 · REF-89** : **désignation du dirigeant CODIR** porteur du Discours — colonne `workspaces.dirigeant_user_id`, section dédiée dans `CompanySheet` (sélecteur parmi membres CODIR actifs, chip récap, retrait, trace audit `workspace_dirigeant_set`).
- **EPIC 16 · REF-90 / 90a** : ACL complète — édition Discours réservée à superadmin / consultant / admin / dirigeant CODIR ; pilote = lecture seule ; reste du CODIR + contributeurs = menu « Vue décideur » entièrement invisible. ACL fiche entreprise restreinte à superadmin / consultant owner / admin / pilote (CODIR et contributeurs n'y accèdent plus).
- **EPIC 17 · REF-96 → REF-101** : gouvernance parcours livrée. Migration Supabase `workspaces_split_current_step_by_role` (colonnes `current_step_codir smallint 0..6` + `current_step_contributeur smallint 0..3`, RLS `can_manage_workspace`, pré-init `current_step_contributeur = 1`). API `updateWorkspaceCurrentStep` + types. Section « Phase du parcours de transformation » en tête de `SettingsPage` avec 2 selects (autosave, mode lecture seule pour rôles non autorisés). `WorkspaceHome` corrigé : étapes passées (`done`) restent cliquables (description + bouton actifs), seules les `upcoming` sont verrouillées. Pin bleu pour `done` et `upcoming`, rouge pour `current`.
- **Navigation mobile** : harmonisation drawer hamburger — suppression du cartouche « Mon parcours de transformation » (aplati en labels discrets de type `Parcours de [Nom]`), suppression du bouton vestigial « Accueil — choix des modules », séparateur fin (25 % largeur) entre « Parcours » et « Compte et espace ».
- **Pilule « Étape en cours »** : affichée en nav desktop **et** mobile sur le module courant de chaque parcours, indépendamment de la page active (visible aussi sur la home). Double pilule (CODIR + Contributeur) pour les rôles qui voient les deux sections.
- **Polish** : badge entreprise en lecture seule avec `cursor: default !important` pour éviter la main inadaptée ; fix overlap pilule mobile sur cartes WorkspaceHome (positionnement static + padding adapté) ; spacing vertical inter-cartes dans Paramètres.
- **Test users** : création d'un jeu complet de comptes de recette (superadmin / consultant / admin / pilote / CODIR dirigeant / CODIR non-dirigeant / contributeur) avec fix SQL pour champs `auth.users` NULL-sensibles (`confirmation_token` et co. → chaîne vide) afin de débloquer l'erreur GoTrue « Database error querying schema » en local.

#### Correctifs déploiement notables
- **Build Vercel TS** (commit `b0d1903`) : `JourneyModuleDef.id` typé `string` au lieu de `JourneyModuleId` (union de literals) — caché par `tsc --noEmit` local mais cassé par le `tsc -b` strict de Vercel. Fix en alignant le type.
- **React runtime #310** (commit `9993281`) : `useMemo` placés après des early returns conditionnels (`authLoading`, `!authUser`) dans `App.tsx` → hooks count variable → écran blanc. Fix en retirant ces `useMemo` (calculs triviaux, <= 6 items) et en ajoutant le chaînage optionnel complet `workspaceData?.workspace?.current_step_codir`.
- **Visibilité section Paramètres** (commit `9c1c64f`) : section Phase du parcours invisible car placée après la très grande carte « Missions & entreprises clientes ». Fix en la déplaçant en tête de `SettingsPage` avec spacing inter-cartes et texte de lead actualisé.

#### À suivre
- **EPIC 16 · REF-91** : Edge Function Deno Supabase encapsulant OpenRouter `openai/gpt-oss-120b` (auth JWT + RLS workspace + Zod) — prochain lot naturel pour brancher l'IA sur les 8 blocs.
- **Recette par rôle** : passer les 7 rôles test en revue sur le parcours complet (Vue décideur / Discours / Paramètres / parcours membre) pour valider la matrice ACL en production.

### Session avril 2026 — synthèse des travaux réalisés

#### Fait
- Titres des issues GitHub **GH-1–GH-27** : préfixe **`[REF-…]`** harmonisé avec les tableaux de ce fichier.
- Convention **REF-** (tâche dans ce document) vs **GH-** (issue GitHub), colonnes de tableaux renommées en *REF*, traçabilité et plan d’implémentation alignés.
- Création des issues GitHub **GH-16–GH-27** et tableau d’extension en tête de `docs/backlog.md`.
- Synchronisation issues **GH-1–GH-15** avec ce backlog.
- Maturity Roadmap : amélioration UX drawer/popins, simplification dépendances, création de direction inline avec anti-doublon, KPI miroir synchronisé, drag & drop chantier/jalon, polish visuel de la grille.
- Documentation métier/technique mise à jour.
- Vue décideur / sélection projets : harmonisation itérative des frises et mini-frises.
- Vue décideur : garde d'accès rôle, validation/retrait avec revue obligatoire, historique des décisions via `audit_events`.
- Landing Next.js : homepage publique, composant `LandingRoadmapTrajectoire`, pivot produit RDV-only et correctifs thème / dev local.
- **REF-7a** livré : schéma `roadmap_snapshots`, API, bouton “Figer la V1”, puis correctifs de gouvernance (`created_by`, `created_by_email`, label par défaut).
- **REF-7b** cadré : cycle reviewers détaillé, éclatement en sous-lots 7b.0 → 7b.7.
- **REF-7b.0** livré : fondations utilisateur (`direction_id`, `trigram`, convention workspace, extension CSV, héritage invitation → profil) + polish UX du drawer entreprise.
- **REF-7b.1** livré au-delà de la V1 initialement documentée : la macro **PCI** chantier n’est plus seulement une matrice autonome sous la timeline ; elle est désormais **intégrée à la grille principale** via `RoadmapTimelineGrid` + `usePciMatrix`, avec colonnes Parties prenantes, édition cellule, édition entête, création/suppression de colonne, motivation, read-only, sticky columns et scroll horizontal assisté. `RaciChantiersMatrix.tsx` reste une vue autonome secondaire si besoin.
- **Backlog réaligné** (22 avril 2026) : REF-7b.1 passe en ✅, ajout des sous-lots **7b.1c** (harmonisation PCI/RACI), **7b.1d** (polish UX final) et **7b.1e** (durcissement technique/perf), plus clarification explicite du rôle de `RaciChantiersMatrix`.
- **REF-7b.0 étape 5/5 recette** reportée : onboarding magic link end-to-end bloqué par le rate limit SMTP built-in Supabase ; utilitaire `scripts/generate-magic-link.mjs` préparé pour reprise.

#### En cours
- Validation visuelle fine des frises sur tous les contextes d'affichage.

#### À faire
- Navigation historique navigateur : brancher la navigation interne sur l'URL/historique.
- Export PDF DG final (si attendu hors impression navigateur).
- Phase G roadmap (future) : intégration managers contributeurs dans le champ Responsable.
