# pi.md — Cartographie de la documentation (La Forge du Changement)

> Fichier de démarrage de session pour l'agent Pi.
> Il **ne remplace aucune source** : il dit quoi lire, quand, et où sont les pièges.
> En cas de doute ou de conflit entre docs : signaler et demander confirmation (voir §3).

Dernière mise à jour : **24 décembre 2026**, 00 h 02 (Europe/Paris)

---

## 1. Démarrage d'une session (ordre de lecture)

Toujours, avant toute action :

1. `docs/doxa-metier-la-forge-du-changement.md` — narrative métier, fait foi sur les décisions du 1er nov. 2026 (§4.3 périmètre BUILD/CODIR/transverse)
2. `docs/regles-metier-perimetre-droits-revue.md` — **référence métier unique** : méthodologie roadmap (structure, jalons, RACI), périmètre, droits, revue, évolutions produit
3. `docs/git-commit-conventions.md` — commits, trailer, push

Puis, selon la demande :

| Si la demande… | Lire aussi |
|----------------|------------|
| est un comportement nouveau, un droit ou un correctif | décision du 1er nov. 2026 en tête de `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md` + `docs/GUIDE-UTILISATEUR-IA-CURSOR.md` §3 (mots-clés) |
| touche le backlog / une REF / une priorité | `docs/backlog.md` (source unique des statuts) |
| touche refactor / restructuration | `docs/refactor_rules.md` |
| ajoute une fonction, un en-tête, un secret, un droit SQL | `docs/regles-securite-codage.md` (+ `docs/plan-suite-apres-owasp.md`) |
| touche rôles, permissions, invitations, retraits, Vue décideur, revue | `docs/regles-metier-perimetre-droits-revue.md` (référence unique) |
| touche UI / CSS / thème / design system | `docs/visual-coherence-theme-rules.md` (+ `src/themes.css` ET `web/app/themes.css`) |
| touche la revue roadmap (REF-7b.*) | `docs/README_ref7b-reviewerpage.md` → `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` ou `docs/architecture-ux-reviewerpage-ref7b5.md` |
| touche `/web` (Next.js 16) / migration EPIC 15 | `web/AGENTS.md` + `docs/backlog.md` (EPIC 15 : critères de bascule, risques) |
| touche la landing / SEO / copywriting | `docs/copywriting V3.md` + `docs/# Task — Landing page visual migration.md` |
| touche le module Discours | `docs/Référence Discours de transformation.md` + `docs/backlog.md` (EPIC 16) |

**Pi n'a pas les slash-commands Cursor** : les mots-clés de `docs/GUIDE-UTILISATEUR-IA-CURSOR.md` §3 sont acceptés en début de message (accents facultatifs). Un mot-clé au milieu d'une phrase ne compte pas. `approuve:`, `planifie:`, `code:` exigent REF + révisions dans le même message. `.cursor/commands/*.md` contient le texte exact de chaque prompt.

---

## 2. Cartographie des `.md` par famille

### A. Socle & règles agents

| Fichier | Rôle | Quand |
|---------|------|-------|
| `CLAUDE.md` | Point d'entrée projet : stack, lancement, docs, règles d'or, git, horodatage, checklist Supabase | Toujours |
| `docs/ai-agent-shared-context-rules.md` | Règles de contexte portables (miroir de `.cursor/rules/*.mdc`), version EN = fast-path | Toujours |
| `docs/AI-AGENT-FEATURE-PLANNING-WORKFLOW.md` | **Décision 1er nov. 2026 en tête = processus en vigueur** (story → revue critique → revue sensible → approbation → plan → code). Les 5 phases du bas = exemple historique | Tout sujet hors correctif qualifié |
| `docs/GUIDE-UTILISATEUR-IA-CURSOR.md` | Guide des mots-clés/prompts (section 3), lien avec backlog, pièges | Pour lancer une étape ou comprendre les accords |
| `.cursor/commands/*.md` (18 fichiers) | Texte exact des prompts `approuve`, `avis`, `cherche`, `code`, `consigne`, `correctif`, `differe`, `explore`, `historise`, `perimetre`, `planifie`, `qualifie`, `reponds`, `reprise`, `revue`, `sensible`, `story`, `verifie` | Référence des prompts |
| `docs/git-commit-conventions.md` | Format `type(scope): action`, types, scopes, trailer agent, push systématique | Tout commit |
| `docs/regles-securite-codage.md` | 8 règles courtes : secrets, droits d'exécution, `search_path`, retour arrière SQL, en-têtes, CORS, HTML saisi, lint rouge | Toute fonction/en-tête/secret/règle base |
| `docs/refactor_rules.md` | **V2** : refactor = problème concret écrit en une phrase (bug, lenteur mesurée, règle dupliquée) ; longueur = motif refusé ; variante V1 en bas obsolète | Tout refactor |
| `docs/visual-coherence-theme-rules.md` | Tokens CSS obligatoires, jamais de valeurs en dur, light+dark, patterns UI existants (pas de lib d'icônes, SVG inline) | Toute modif UI |
| `web/AGENTS.md` | Règles Next.js 16 : breaking changes, `params: Promise`, polices, thème `data-theme` sans setState/useEffect, Supabase `@supabase/ssr`, deux terminaux | Toute modif `/web` |
| `web/CLAUDE.md` | Réexporte `AGENTS.md` (`@AGENTS.md`) | — |
| `web/README.md` | Détail landing Next.js : scripts, env, architecture, déploiement | Travaux `/web` |
| `README.md` | Template Vite par défaut (sans valeur métier) | Ignorer |

### B. Métier roadmap, permissions, revue

| Fichier | Rôle | Notes |
|---------|------|-------|
| `docs/doxa-metier-la-forge-du-changement.md` | Narrative unique : promesse, continuum (Discours → BUILD → Roadmap → Revue → PAE), rôles, jalons, snapshots, cycle de revue, glossaire, cartographie des sources | **Lire en premier.** |
| `docs/regles-metier-perimetre-droits-revue.md` | **Référence métier unique (décision 1er nov. 2026 + fusion du 21 déc. 2026)** : méthodologie roadmap (axes, jalons, RACI, Responsable/Décideur/Pilote, exemples), périmètre BUILD/CODIR/transverse, rôles et permissions en langage clair, invitations, retraits, Vue décideur + dirigeant désigné, cycle de revue, arbitrage, RLS, évolutions produit (échéances, fenêtre glissante, versionnement, phases A→G, état technique), écarts constatés | **Toute question métier, droit, périmètre, revue ou évolution roadmap** |
| `docs/# Règles métier — Maturity Roadmap.md`, `docs/maturity-roadmap-synthese-evolutions-produit.md`, `docs/proposition-regles-matrice-permissions.md` | **Fusionnés le 21 déc. 2026** dans la référence unique ; fichiers transformés en renvois | Ne plus lire comme source |
| `docs/perimetre-codir-projets-transformants-et-transverse.md` | Récap mai 2026 : périmètre CODIR dans ProjectSelector, RLS `projets`, transverse, dettes | Contexte historique du transverse |
| `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` | Spec complète du cycle de revue : lifecycle reviewer `pending→draft→submitted→closed`, 3 kinds feedbacks, arbitrage `ok/nok/sous_condition`, réouverture, isolation reviewers, RLS, notifications | Tout sujet revue |
| `docs/README_ref7b-reviewerpage.md` | Point d'entrée REF-7b.2/7b.5 : état au 3 nov. 2026, tables, fichiers clés, décisions cristallisées, raccourcis | Démarrage sur REF-7b.* |
| `docs/architecture-ux-reviewerpage-ref7b5.md` | Architecture UX de la ReviewerPage (grille read-only, sidebar, Partie 3, responsive) | Frontend REF-7b.5+ |

### C. Pilotage produit, backlog, historique

| Fichier | Rôle | Notes |
|---------|------|-------|
| `docs/backlog.md` | **Index unique** des EPIC 1→18, REF, statuts, traçabilité GH, tables, composants, navigation canonique, priorisation Maintenant/Après/Plus tard, journal d'avancement | Source de vérité des statuts. Une ligne ne vaut ni story approuvée ni autorisation |
| `docs/history/README.md` | Index des sessions historiques | Point d'entrée mémoire |
| `docs/history/_template-session.md` | Template de session (8 sections) pour `historise:` | Créer un nouvel historique |
| `docs/history/2026-12-23-ref-7b.9-recette-ecran.md` | **Dernière session (23 déc. 2026)** : recette écran REF-7b.9 terminée (étapes 1 à 7), correctifs modale d'arbitrage, écart de droits CODIR, REF-7d préparée | Contexte le plus récent |
| `docs/history/2026-12-21-ref-7b.9-ecarts-revue.md` | Session du 21 déc. 2026 : REF-7b.9 code + emails livrés (recette écran faite le 23 déc.) | Contexte |
| `docs/history/2026-11-03-revue-parties-prenantes.md` | REF-7b.5 recettée, commit `7a91113` | Contexte nov. 2026 |
| `docs/history/2026-11-03-recette-masquage-revue.md` | REF-7b.4 recettée, commit `31c9e05` | Contexte |
| `docs/history/2026-11-01-*.md` (3) | Commandes mots-clés, stories/arbitrages, suite après audit (tranches A/B/C) | Contexte nov. 2026 |
| `docs/history/2026-10-21-fiabiliser-permissions.md` | Plan permissions REF-102→104 (dossier `assets`) | Contexte sécurité |
| `docs/history/2026-10-19-*.md`, `docs/history/2026-10-18-*.md` | Fenêtre « Ouvrir la revue », invitations/photos/vitrine/refactor | Contexte |
| `docs/history/2026-04-20-*`, `2026-04-21-*`, `2026-05-06-*` | Landing Next.js EPIC 14, checkpoint REF-7b, colonne Axe KPI | Contexte historique |
| `SESSION_RECAP_2026_05_06.md` | Récap de session REF-7b.2/7b.5 (6 mai 2026), commits, fichiers | Archive utile |
| `Claude/# Backlog — La Forge du Changement.md` | **Archive** de la vision initiale (17 avril 2026) | Ne pas utiliser, redirige vers `docs/backlog.md` |

### D. Plans, stories, revues

| Fichier | Rôle | Notes |
|---------|------|-------|
| `docs/plan-ref-XXXX.md` | **Convention en vigueur** : un seul fichier par sujet, lié depuis la ligne REF du backlog. Porte story (problème, valeur, faits, hypothèses, points à valider, incréments, critères), revues critique/sensible (ou « non requise »/« pas de résultat disponible »), accords cités, puis plan technique révisé | À créer via `story:` |
| `docs/plan-ref-7b.10-creation-version-figee-codir.md` | REF-7b.10 — Création d'une version figée par le CODIR, validation transversale et directions contributrices par identifiants : **story révision 3 en préparation** (corrections de la revue du plan et précisions : roadmap transversale = un seul objet co-détenu par la direction porteuse et ses directions contributrices (les CODIR co-owners la voient et l'éditent) ; valider une version = la figer ; validations par version `snapshot_id` ; pilote créateur responsable de sa campagne, figement par fonction serveur atomique, deux migrations, suppression direction co-pilote refusée, `DgProjectAccordion`/démo) ; revues critique et sensible écrites pour la révision 3 (aucun blocage) ; **plan révision 3 rédigé** (non autorisé pour le code) ; approbation et autorisation de planifier de la révision 2 **suspendues** ; ni approbation, ni plan autorisé, ni code pour la révision 3 | Droits de création d'une version figée par le CODIR + validation transversale + directions contributrices par identifiants |
| `docs/plan-ref-7b.9-ecarts-revue-base-regles.md` | REF-7b.9 — Story révision 2 approuvée + plan révision 2 des 8 écarts base ↔ règles du cycle de revue ; gestion normale CODIR + dépannage consultant/admin/superadmin ; revues critique/sensible réécrites sans blocage ; planification autorisée, code livré, emails testés (recette écran partielle : étapes 1-3 validées, 4-7 en pause) | Mise en œuvre des écarts cycle de revue |
| `docs/plan-ref-7d-arbitrage-roadmap.md` | REF-7d — Story révision 1 en préparation (faits, variante UX « arbitrage dans la roadmap », réponses de cadrage du 21 déc. 2026 consignées, 1 question ouverte ; ni revue, ni approbation, ni plan) | Arbitrage des retours sur la roadmap |
| `docs/plan-ref-7b.5-reviewerpage-frontend.md` | Story révision 4 + plans technique révision 1/2 + todos restants (exemple du format) | Modèle concret |
| `docs/plan-ref-7b.2-schema-revue.md` | Plan backend REF-7b.2 (historique, cases ouvertes non courantes) | Référence |
| `docs/plan-fiabiliser-permissions.md` | Plan EPIC 18 terminé (REF-102→104) | Archive |
| `docs/plan-suite-apres-owasp.md` | Plan post-audit : tranches A/B/C traitées, reste « plus tard avant 1er client payant » | Sécurité |
| `.cursor/plans/*.md` (3) | Plans legacy Cursor (7b.2, 7b.5, polish 7b.5) | **Hors processus en vigueur** — ne pas reprendre comme source |

### E. Sécurité & audit

| Fichier | Rôle |
|---------|------|
| `docs/OWASP audit.md` | Audit ASVS 5.0.0 : déjà aligné, à modifier, ce qui peut attendre, relecture du 1er nov. 2026 |
| `docs/sécurité à venir.md` | Ce qui manque pour un très bon niveau de défense ; ne relance pas les lots fermés |
| `docs/regles-securite-codage.md` | (famille A) les 8 règles applicables |
| `docs/plan-suite-apres-owasp.md` | (famille D) exécution concrète |

### F. Landing, copywriting, Discours, debug

| Fichier | Rôle | Notes |
|---------|------|-------|
| `docs/copywriting V3.md` | **Canonique** : Homepage V4 final, sections hero→CTA, funnel, mapping visuels | Seule source copy landing |
| `docs/copywriting.md` | Index de redirection vers V3 | Ignorer le contenu |
| `docs/# Task — Landing page visual migration.md` | Brief migration visuelle landing Next.js (contexte, goal, contraintes, roadmap transformation) | Travaux landing |
| `docs/# Roadmap section target.md` | Cible visuelle de la section roadmap publique (desktop/mobile, cartes, design) | Travaux landing |
| `docs/history/archives/roadmap-section-target.md` | Archive — doublon du précédent (contenu remplacé par un renvoi) | Ne pas lire ; utiliser la version avec `#` dans le nom |
| `docs/session-landing-page-workspace.md` | Point de pause 20 avril 2026 (questions bloquantes, assets, schéma) | Archive ; vérifier l'état réel dans le backlog |
| `docs/backlog_update_nextjs_landing_20avril2026.md` | Compte-rendu EPIC 14 (livré, décisions archi, sécurité) | Archive référence |
| `docs/backlog_update_roadmap_grille_pci_21avril2026.md` | Compte-rendu REF-7b.1 PCI + ergonomie grille timeline | Archive référence |
| `docs/PLAN — Architecture Production-Ready by Claude.md` | Snippets Next.js/Supabase « prêts à coller » (avril 2026) | **Historique** ; le code réel fait foi |
| `docs/Référence Discours de transformation.md` | Méthodologie du discours (V1 23/04/2026, 617 lignes) | Source du module Discours (EPIC 16, 8 blocs performatifs) |
| `docs/DEBUG_ONBOARDING_WIZARD.md` | Guide de debug spinner infini onboarding (`InviteeSetupWizard`), logs, RLS workspaces | Debug onboarding uniquement |
| `docs/history/archives/regles-metier-maturity-roadmap.md` | Archive — **ancienne** version des règles roadmap (sans §1 bis, contenu remplacé par un renvoi) | Ne pas lire ; utiliser `docs/regles-metier-perimetre-droits-revue.md` |

---

## 3. Conflits & pièges documentaires à connaître

1. **Décisions du 1er nov. 2026 (16 h 19) — la doxa prime.**
   - Chaque CODIR possède sa roadmap et ses chantiers ; il lit celle du voisin sans la réécrire.
   - Un projet transverse est porté **sur la roadmap de chaque direction**, chacun pour sa part (fin de « les BUILD sont disjoints sauf roadmap transverse » et « le voisin modifie les lignes du projet sur la roadmap de l'autre »).
   - Le **dirigeant** = membre CODIR désigné sur l'espace (`workspaces.dirigeant_user_id`) ; il ouvre la Vue décideur en plus de son rôle. L'écran de revue ne se resserre que pour les personnes invitées à commenter **cette** revue ; `pilote` garde le menu complet. `pilote` et `admin` peuvent ouvrir une revue mais **n'arbitrent pas** les retours.
   - **Fusion effectuée le 21 déc. 2026** : les trois pages détaillées (`docs/# Règles métier — Maturity Roadmap.md`, `docs/maturity-roadmap-synthese-evolutions-produit.md`, `docs/proposition-regles-matrice-permissions.md`) sont désormais de simples renvois vers **`docs/regles-metier-perimetre-droits-revue.md`**, référence unique qui intègre la décision du 1er nov. 2026. **Citer la doxa, ne pas recopier.**
   - **Tranché le 21 déc. 2026** : `pilote`, `admin` et le **consultant** conservent le droit technique d'arbitrer les retours de revue en soutien du client / d'un membre CODIR ; la méthodologie normale laisse l'arbitrage au CODIR. Droits RLS/écran actuels conservés pour ces trois rôles.
2. **Trailer de commit — divergence traitée le 21 déc. 2026.** Chaque agent garde son trailer historique ; Pi est ajouté partout : `Made-with: Pi`, `Made-with: Claude Code`, `Made-with: Cursor AI` (`docs/git-commit-conventions.md`, `docs/ai-agent-shared-context-rules.md`, `web/AGENTS.md`, `CLAUDE.md`, `.cursor/rules`).
3. **Doublons / archives** (archivage traité le 21 déc. 2026 : déplacés dans `docs/history/archives/` avec renvoi) : `docs/history/archives/regles-metier-maturity-roadmap.md`, `docs/history/archives/roadmap-section-target.md`, `Claude/# Backlog — La Forge du Changement.md` (archive), `docs/copywriting.md` (index), `.cursor/plans/*` (legacy), `docs/PLAN — Architecture Production-Ready by Claude.md` (snippets historiques). Les 3 documents métier fusionnés (`docs/# Règles métier — Maturity Roadmap.md`, `docs/maturity-roadmap-synthese-evolutions-produit.md`, `docs/proposition-regles-matrice-permissions.md`) sont devenus de simples renvois vers la référence unique.
4. **La longueur d'un fichier n'est jamais un motif de refactor** (`docs/refactor_rules.md` v2).
5. **Une ligne du backlog, un statut ou un plan historique n'est ni une approbation ni une autorisation.** Seules comptent les phrases citées avec REF + révisions de story/plan dans `docs/plan-ref-XXXX.md`.
6. **Un critère se vérifie** à l'écran, par un test, l'API ou les données. Un menu caché n'est pas un contrôle d'accès.
7. **`docs/README_ref7b-reviewerpage.md` et les plans gardent des états historiques** : la source de vérité des statuts est `docs/backlog.md` (section Priorisation maintenant / EPIC 3).
8. **Abandonné mais encore cité** : refus des mots de passe compromis (offre Supabase gratuite), images hero responsive et CTA dashboard landing (pivot RDV-only), dépendance explicite UI jalon (colonne conservée, UI retirée), `current_step` remplacé par `current_step_codir` / `current_step_contributeur` — **nettoyé le 21 déc. 2026** (type TS + colonne base supprimés ; `jalon_dependance_id` conservé).

---

## 4. Workflow en un coup d'œil (décision 1er nov. 2026)

Hors **correctif qualifié** (restaure un attendu déjà écrit, sans décision nouvelle ni changement de droit → plan court, pas de fichier story) :

`cherche:` → `qualifie:` / `explore:` → `story:` → `revue:` (critique) → `sensible:` + `consigne:` (si droits, isolation entreprises ou transverse) → `approuve:` → `planifie:` (plan dans le fichier, révision de plan 1) → `code:` → `verifie:` → `historise:`.

Garde-fous :
- L'agent ne s'accorde rien : il cite la phrase utilisateur, rattachée à la REF et aux révisions.
- Questions ouvertes et blocages restent dans le périmètre ; un blocage ne sort que par accord explicite (`differe:`).
- Toute révision de story exige revue critique actualisée (+ sensible si concernée) et retire approbation/autorisations.
- Reprise : suspendre seulement la validation invalidée, dire pourquoi, ne pas la rétablir.
- `historise:` = commit (une intention, format dépôt, trailer) + push, puis maj `docs/backlog.md`, historique selon template, index dans `docs/history/README.md`, commit + push. Ne rien approuver ni autoriser.

---

## 5. Repères techniques & commandes

| Dossier | App | Port | Vercel |
|---------|-----|------|--------|
| `/src` | React + Vite + TS (SPA dashboard authentifié) | 5173 | `forge-du-changement.vercel.app` |
| `/web` | Next.js 16 App Router + Tailwind v4 (landing publique + SEO) | 3000 | `forge-du-changement-kgyg-xi.vercel.app` |

- Backend : Supabase `kpgkxeilddeyfwiiqaha.supabase.co` (Postgres + RLS + Auth + Storage). Repo `yoganfr/forge-du-changement`, branche prod `main`.
- Local : `npm run dev` (racine) uniquement. `web` : `npm run dev` bloqué volontairement ; `npm run dev:manual` seulement si assumé. `/web` validé par `npm run build`.
- Env : `.env.local` racine (`VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`) ; `web/.env.local` (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`). Jamais de service role côté client.
- MCP disponibles : GitHub (`yoganfr`), Supabase (projet `kpgkxeilddeyfwiiqaha`), Vercel (team hobby, 2 projets liés au repo).
- Points d'entrée code : `src/App.tsx`, `src/MaturityRoadmap.tsx`, `src/RoadmapTimelineGrid.tsx`, `src/ProjectSelector.tsx`, `src/pages/DashboardDG.tsx`, `src/pages/Login.tsx`, `src/pages/ReviewerSnapshotPage.tsx`, `src/lib/api.ts` (+ `src/lib/api/*`), `src/themes.css` (= `web/app/themes.css` à synchroniser), `web/app/page.tsx`, `web/components/LandingNav.tsx`, `web/lib/supabase.ts`.
- Horodatage France (ne jamais inventer) : commande `node -e` de `CLAUDE.md` §8.
- Checklist Supabase avant migration RLS : cohérence docs, lister les policies existantes (`pg_policy`) et supprimer avant recréer, réutiliser les helpers (`is_platform_superadmin()`, `current_app_user_id()`, `has_workspace_consultant_access()`, `current_member_workspace_id()`, `can_manage_workspace`).
- Git : `type(scope): action courte métier` en français, ≤ 72 car., sans point ; types `feat/fix/refactor/style/perf/test/docs/chore` ; scopes `dg/roadmap/selector/gantt/auth/supabase/rls/ui/docs/rules/web` (+ `reviewer`) ; push systématique après commit ; si divergence avec `origin/main`, signaler avant de committer.

---

## 6. Où chercher quoi (index par question)

| Question | Aller à |
|----------|---------|
| Que fait le produit, pour qui, quels rôles ? | `docs/doxa-metier-la-forge-du-changement.md` |
| Comment écrire un jalon, RACI, Responsable vs Décideur vs Pilote ? | `docs/regles-metier-perimetre-droits-revue.md` (Partie II) |
| Qui voit la Vue décideur / qui invite / qui retire ? | `docs/regles-metier-perimetre-droits-revue.md` (Partie I) |
| Qui arbitre une revue, qui garde le menu complet ? | `docs/regles-metier-perimetre-droits-revue.md` § 23, § 25 |
| Comment fonctionne la revue (reviewer, feedback, arbitrage, réouverture) ? | `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` |
| Où en est REF-7b.5 / que reste-t-il ? | `docs/backlog.md` (Priorisation Maintenant) + `docs/plan-ref-7b.5-reviewerpage-frontend.md` |
| Quel est le prochain sujet prioritaire ? | `docs/backlog.md` § Priorisation Maintenant (fil revue : REF-7b.5ter puis 7b.6 ; puis EPIC 2 · REF-3 ; EPIC 15 · REF-76/77 en « Après ») |
| Quelle est la règle de commit / de push ? | `docs/git-commit-conventions.md` + §3.2 ci-dessus |
| Puis-je refactorer / découper ce fichier ? | `docs/refactor_rules.md` |
| Comment ajouter un droit / une policy RLS ? | `docs/regles-securite-codage.md` + `CLAUDE.md` §9 + matrice permissions |
| Quelle est la dette sécurité restante ? | `docs/OWASP audit.md` + `docs/sécurité à venir.md` + `docs/plan-suite-apres-owasp.md` |
| Quel est le texte de la landing / du hero / du CTA ? | `docs/copywriting V3.md` |
| Comment fonctionne le module Discours ? | `docs/Référence Discours de transformation.md` + `docs/backlog.md` EPIC 16 |
| Comment mener une session passée ? | `docs/history/README.md` puis le fichier daté |
| Quels mots-clés / prompts ? | `docs/GUIDE-UTILISATEUR-IA-CURSOR.md` §3 + `.cursor/commands/*.md` |
| Comment écrire l'historique de session ? | `docs/history/_template-session.md` + `docs/history/README.md` |
| Quelles règles pour écrire dans `/web` ? | `web/AGENTS.md` |

---

## 7. Conventions actées et état au 21 décembre 2026

**Conventions Pi** :

- **Mode de travail privilégié (demande utilisateur du 21 déc. 2026)** : questions-réponses en boîtes de dialogue — Pi pose **une seule question à la fois** (question numérotée + options claires), attend la réponse de l'utilisateur, puis passe à la suivante.
- **Langage (demande utilisateur du 21 déc. 2026)** : parler le plus possible en **transparence métier**, avec **le moins de jargon possible** — expliquer les conséquences concrètes, éviter les termes techniques non nécessaires.
- Commits : trailer `Made-with: Pi` ; **push systématique** après chaque commit (sauf demande contraire).
- `docs/pi.md` est commité et **maintenu** à chaque nouveau doc ou renommage.
- Fichier non suivi laissé de côté : `docs/history/2026-10-19-masquage-nav-revue.md` (ne pas y toucher sans accord).
- Référence unique `docs/regles-metier-perimetre-droits-revue.md` : les 3 anciens documents métier sont fusionnés dedans (fichiers = renvois).
- **Vérité = code + base Supabase (MCP) + `docs/backlog.md`** > `README_ref7b` / plans anciens.
- Mises à jour doc **faites le 21 déc. 2026** : `docs/README_ref7b-reviewerpage.md` (7b.5 ✅), `docs/plan-ref-7b.5-reviewerpage-frontend.md` (todos 1-3 faits), section « Écarts constatés » de la référence unique (§ 27).

**Constats du 21 déc. 2026 (base + code)** :

- **REF-7b.9** (ex-EPIC 3 « à attribuer ») ✅ « Écarts base ↔ règles du cycle de revue » : **8 points arbitrés par le PO le 21 déc. 2026** (décisions dans `docs/regles-metier-perimetre-droits-revue.md` § 27). Pi est la référence de l'utilisateur depuis le 21 décembre 2026 (« je n'utilise plus cursor, tu es ma référence ») ; Cursor n'est plus utilisé. Dossier : `docs/plan-ref-7b.9-ecarts-revue-base-regles.md` — **story révision 2 approuvée** (« J'approuve la story REF-7b.9, révision de story 2. ») et **planification autorisée** (« J'autorise la planification de REF-7b.9, révision de story 2. ») — gestion normale par CODIR owner ; dépannage consultant du dossier / admin / superadmin ; **revues critique et sensible réécrites pour la révision 2, aucun blocage**, plan révision 2 prêt. **6 points de cadrage confirmés le 21 décembre 2026** : emails via Resend (domaine `laforgeduchangement.com`, adresse d'expédition exacte et secret `RESEND_API_KEY` à ajouter au moment du code) ; in-app reporté au backlog `7b.8` (emails seuls dans ce lot) ; gestion normale par le CODIR owner = auteur du snapshot (`created_by`, rôle `codir`) ; dépannage possible consultant du dossier / admin / superadmin ; fermeture de campagne conservée (`in_review → draft`) + trace `snapshot_review_closed`, statut participant `closed` non utilisé ; verrou sur les contributions seules (plusieurs participants peuvent contribuer simultanément au même jalon/chantier, lignes distinctes) ; notification cumulative uniquement sur `decision` / `proposition_chantier` (réactions seules = pas d'email). **Code livré** (commit `b2e008f`) — migrations appliquées, Edge Function `review-notifications` déployée ; vérifications `tsc`/tests/build/SQL OK ; **emails testés OK** (`noreply@laforgeduchangement.com` → `snowie94@live.fr`, 2 envois 200, fonction v8 production, données de test nettoyées) ; réception des 2 emails confirmée par le PO (choix « a »). **Recette écran partielle le 21 décembre 2026** (checklist dans `docs/history/2026-12-21-ref-7b.9-ecarts-revue.md` § 7 ; détail de reprise dans `docs/plan-ref-7b.9-ecarts-revue-base-regles.md` section « Reprise recette écran ») : **étapes 1 à 5 validées** (réaction éditée → « lu » remis à zéro, version 3 ; rouvrir Corinne / retirer participant jetable ; pilote sans actions ; fermer la revue → brouillon + trace `snapshot_review_closed` ; suppression brouillon de décision + décision figée après soumission ; bloc admin sans réactions). **Correctifs livrés** : `7571f98` (réactions hors arbitrage), `712c106` (bouton « Arbitrer » sur décisions `pending`), `3069831` (modale d'arbitrage : sélecteur OK / NOK / Sous condition + commentaire commun, commentaire obligatoire en NOK / Sous condition, facultatif en OK, plus de `window.prompt`). **Étape 5 validée le 23 déc. 2026** : décision « c'est la merde » `ok` (commentaire vide, facultatif), décision « Le soleil brille » `nok` (« test NOK réponse »), 2 traces `feedback_arbitrated`. **Étape 6 en cours** : traces de notification OK (`submission_notified_at` 21 déc. 17:09:21 ; `reviewer_notified_contributions_arbitrated_at` 23 déc. 22:06:03), reste à vérifier la réception des 2 emails sur `recette-admin@yopmail.com` et `recette-contributeur@yopmail.com` ; **étape 7 validée le 23 déc. 2026** : compte `recette-codir` rattaché via MCP à « Ma direction » (il n'avait pas de direction → écran vide) ; test rejoué : message « Impossible de créer le snapshot roadmap », aucune version créée (policy INSERT `roadmap_snapshots` = superadmin/admin/consultant seulement) — écart de droits confirmé à arbitrer (cas normal = création par le CODIR). **Recette écran 1 à 7 terminée le 23 décembre 2026** → **REF-7b.9 passée ✅** dans `docs/backlog.md` (historique : `docs/history/2026-12-23-ref-7b.9-recette-ecran.md`). **Écart corrigé** : le bloc provisoire listait les réactions avec statut `pending` et bouton « Arbitrer ». **Point à vérifier** : policy INSERT `roadmap_snapshots` n'autorise pas `codir` à créer un snapshot ; `closed_at` reste renseigné après réouverture. Comptes recette `@yopmail.com` : mots de passe réinitialisés via MCP.
- **REF-7d** 📝 : story révision 1 **en préparation** dans `docs/plan-ref-7d-arbitrage-roadmap.md` (variante UX : pastille sur la grille → drawer contextuel `mr-drawer` avec section « Retours de la revue » → cartes réaction « lu » + réponse écrite / décision-proposition OK-NOK-sous condition + motivation inline ; plus de `window.prompt`). **11 réponses de cadrage consignées les 21 et 23 déc. 2026** (pas une approbation) : périmètre = drawer + arbitrage + pastille sur la grille + récapitulatif côté reviewer (REF-7b.7) ; affichage et arbitrage sur la version figée de la revue ; réponse écrite du CODIR aux réactions visible du seul participant concerné ; arbitrage encore possible après fermeture de campagne ; droits actuels inchangés ; « clôture du cycle de retours » = fermeture de revue déjà existante ; ordre = correctif à part de l'écart 7b.9, finir la recette 7b.9, puis 7d ; précision UX : sélecteur OK / NOK / Sous condition + boîte de commentaire commune (interim livré par `3069831`) ; interface graphique à retravailler, workflow CODIR à déplacer dans l'onglet « Feedbacks Roadmap » (page blanche) et suivi des retours en haut de page. Reste 1 question ouverte : le reste de REF-7b.5ter (accès à l'édition côté reviewer depuis la grille). Ni revue, ni approbation, ni plan. Un dev temporaire tourne sur `localhost:5173` pendant la recette.
- **Remarques d'affichage relevées en recette (21 déc. 2026, à traiter séparément, hors REF-7b.9/7d)** : (1) hub Review Roadmap sans marge à gauche ; (2) page Feedbacks Roadmap sans marge à gauche ; (3) bannière de réouverture sans espacement avant « Roadmap figée (lecture seule) » (panneau « Votre commentaire » collé au bord droit) ; (4) panneau latéral droit de la revue non collant au défilement de la page ; (5) interface graphique à retravailler et workflow de revue CODIR à déplacer dans l'onglet « Feedbacks Roadmap » (page blanche aujourd'hui : module en préparation) au lieu de l'onglet Roadmap ; (6) mettre en haut de page ce qui est en bas (suivi des retours / arbitrage) pour éviter de trop faire défiler ; (7) afficher les erreurs (ex. « Impossible de créer le snapshot roadmap ») en rouge sous forme de notification avec un clignotement simple.
- **Prochaine action retenue (23 déc. 2026)** : dossier **REF-7b.10** ouvert — `docs/plan-ref-7b.10-creation-version-figee-codir.md`, story **révision 3 en préparation** (corrections de la revue du plan et précisions : roadmap transversale = un seul objet co-détenu ; valider une version = la figer ; validations par version ; pilote créateur responsable de sa campagne à chaque étape ; création de version par fonction serveur atomique ; deux migrations ; suppression direction co-pilote refusée ; `DgProjectAccordion` et mode démo) ; revues critique et sensible écrites pour la révision 3 (aucun blocage) ; **plan révision 3 rédigé** (non autorisé pour le code) ; approbation et autorisation de planifier de la révision 2 **suspendues** ; ni approbation, ni plan autorisé, ni code pour la révision 3). Réponses consignées (pas des approbations) : rôles autorisés = CODIR + pilote en plus des rôles actuels ; le CODIR fige sa propre roadmap et apporte sa validation sur une roadmap transversale (validation par tous les CODIR contributeurs — règle métier pas encore écrite dans la référence), validation transversale incluse dans REF-7b.10 et portant sur l'élaboration de la roadmap pour la figer avant de la soumettre aux N-1 du CODIR ; valideurs = CODIR des directions contributrices ; toute modification après validation remet les validations à zéro ; « Projets transverses » n'est pas une direction spéciale mais la mention qu'un projet concerne au moins deux directions (`directions_contributrices` non vide). 5 questions de vigilance du 23 décembre 2026 (pas des approbations) : directions contributrices **migrées vers des identifiants** (table de liaison, reprise des données, création des directions manquantes — base de test) ; direction co-porteuse **sans CODIR actif = blocage** avec **dérogation tracée** (admin de l'espace, consultant du dossier, superadmin) ; **pilote aligné sur la règle** (voit et fige toutes les roadmaps de son entreprise) ; **toutes les directions co-porteuses** (porteuse comprise) et leurs CODIR actifs valident ; les CODIR co-owners voient et éditent la roadmap transverse partagée. Règle consignée dans la référence unique §2 (« Validation CODIR d'une roadmap transversale avant figement », décision du 23 décembre 2026, actualisée).
- **Écart de droits ouvert (23 déc. 2026)** : la création d'une version figée par un membre CODIR échoue (« Impossible de créer le snapshot roadmap ») : l'INSERT `roadmap_snapshots` (policy `roadmap_snapshots_insert`) et l'INSERT `roadmap_snapshot_items` (policy `roadmap_snapshot_items_insert`) n'autorisent que superadmin / admin de l'espace / consultant du dossier — ni `codir`, ni `pilote` (la règle §22 dit pourtant que le pilote peut ouvrir une revue). Le cas normal métier est que le CODIR crée sa version figée et ouvre sa revue → **REF-7b.10** ouverte (dossier ci-dessus), à arbitrer avant de modifier les policies. `is_snapshot_owner` (créateur + rôle `codir`) existe déjà en base. Compte de test `recette-codir@yopmail.com` rattaché à « Ma direction » via MCP.
- `roadmap_snapshot_review_config` **absente** de la base (partage / hiérarchie profonde reportés, `7b.9` écart 5) ; colonnes `invitation_sent_at`, `submission_notified_at`, `reviewer_notified_contributions_arbitrated_at` et `version` **ajoutées** par REF-7b.9.

**Questions ouvertes pour le PO (à reposer en début de session)** :

1. REF-7b.10 : révision 3 — approbation de la story révision 3, autorisation de planifier la révision 3, puis code (story révision 3, plan révision 3).
2. REF-7d : reste de REF-7b.5ter (accès à l'édition depuis la grille côté reviewer) — inclus dans REF-7d ou laissé à REF-7b.5ter ?
3. Placement de REF-7b.7, 7c, 7d dans Maintenant / Après.

---

## 8. Économie de contexte — règles que Pi s'applique seul

À relire en début de session. Ces règles sont **auto-appliquées** par l'agent Pi (elles ne demandent aucune action de l'utilisateur).

1. **Carte d'abord.** Lire `docs/pi.md`, puis **uniquement** les docs du §1 requis par la demande. Ne pas charger les 70 `.md`.
2. **Mesurer avant de lire.** Pour tout fichier > ~150 lignes : d'abord `wc -l` / `grep -n '^#'` (ou § « Où chercher quoi »), puis lire par plages (`read` avec offset/limit) ou `sed -n 'a,bp'`. Ne jamais relire un fichier déjà lu dans la session sauf plage précise.
3. **Chercher avant de lire.** `grep -n` ciblé (avec `-m`/`head`), puis lire seulement autour du résultat. Ne pas lire `docs/backlog.md` en entier : grep la REF/EPIC et lire la ligne + le bloc.
4. **Filtrer les sorties** : tronquer les résultats MCP/SQL dans `codemode` (`slice`, sélection de colonnes SQL, `limit`), `head -N` sur les commandes, pas de `git diff` complet (préférer `--stat` / plages), pas de collage de longs logs.
5. **Écrire plutôt que retenir.** Toute décision va dans le fichier du sujet (`docs/plan-ref-XXXX.md`, `docs/backlog.md`, `docs/history/…`, `docs/pi.md` §7). L'état doit survivre à la session sans être reconstitué dans le chat.
6. **Un sujet, un fichier.** Hors correctif qualifié : story/plan dans `docs/plan-ref-XXXX.md` ; ne pas créer de doublon de doc, ajouter une ligne à la famille du §2.
7. **Ne pas lire** : archives/doublons listés au §3 (`docs/history/archives/*`, `Claude/# Backlog`, `docs/PLAN — Architecture Production-Ready`, `.cursor/plans/*`, `docs/copywriting.md`), ni les historiques anciens sans besoin (le README d'index suffit).
8. **Limites de l'agent** : Pi ne déclenche ni `/new` ni `/compact` (gestes utilisateur ou auto-compaction du harnais ; compaction manuelle avec consigne : `/compact garde les décisions REF-XXXX et les conventions Pi`). Il peut se contenter d'être économe.
9. **Reprise** : en début de session, dire ce qui tient (cf. `docs/pi.md` §7) et poser seulement les questions ouvertes utiles — sinon avancer sur la demande sans relire tout le contexte.

---

*Pour ajouter un document à cette carte : ajouter une ligne dans la famille concernée, avec son rôle et son moment de lecture. Ne pas dupliquer le contenu des sources.*
