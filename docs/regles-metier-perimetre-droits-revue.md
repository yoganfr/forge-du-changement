# Règles métier — Référence unique (roadmap, périmètre, droits, revue, évolutions)

**Document de référence unique pour :**

- le périmètre des roadmaps (CODIR, projets transverses) ;
- les rôles, invitations et retraits ;
- la Vue décideur et le dirigeant désigné ;
- le cycle de revue roadmap (qui ouvre, qui arbitre, écran resserré) ;
- la méthodologie Maturity Roadmap (structure, axes, jalons, RACI, pilotage) ;
- les évolutions produit (échéances, versionnement, partage, transverse) ;
- les règles de permissions expliquées en langage clair.

Il applique la **décision du 1er novembre 2026 (16 h 19)** et **fusionne** les trois documents qui portent encore l'ancienne formule, désormais transformés en renvois vers ce fichier :

- `docs/# Règles métier — Maturity Roadmap.md` ;
- `docs/maturity-roadmap-synthese-evolutions-produit.md` ;
- `docs/proposition-regles-matrice-permissions.md`.

Les règles de détail du cycle de revue (lifecycle reviewer, feedbacks, arbitrage, isolation, notifications, audit) restent dans `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` ; ce document-ci en fixe la lecture alignée avec la doxa. Les statuts et priorités restent dans `docs/backlog.md`.

Dernière mise à jour : **24 décembre 2026**, 00 h 02 (Europe/Paris)

---

# Partie I — Espace, rôles, périmètre et droits

## 1. Espace, isolation, rôles

Un **workspace** = une entreprise cliente : dossier fermé, isolation par RLS. On n'y accède que si on en est membre, consultant rattaché au dossier, ou équipe plateforme (superadmin) pour support/maintenance.

| Rôle / statut | Dans le récit | Ce qui le caractérise |
|---------------|---------------|-----------------------|
| **superadmin** (`users.is_platform_superadmin`) | Gardien du produit | Accès exceptionnel à tous les espaces pour support/urgence, **tracé**. N'est pas l'« admin » d'un espace client. |
| **admin** (`users.role = 'admin'`, workspace_id) | Administrateur de l'espace entreprise | Super-utilisateur **de son seul workspace** : invitations, flux d'invitations, paramètres/fiche entreprise, pilotage des accès. Voit et peut modifier toutes les roadmaps comme le chef de projet ; peut ouvrir une revue. Conserve le droit technique d'arbitrer les retours en soutien du client / d'un CODIR ; usage inhabituel dans la méthodologie normale (cf. § 25). |
| **consultant** (rattachement `workspace_consultants`) | Accompagne le client | **Responsable du dossier** (*owner*) ou **collaborateur**. Voit uniquement les entreprises auxquelles il est rattaché. Droits d'arbitrage de revue : oui, conservés en soutien du client / d'un membre CODIR ; usage inhabituel dans la méthodologie normale (cf. § 25). |
| **codir** | Membre du comité | **Possède sa roadmap** et ses chantiers ; lit les roadmaps des autres CODIR du même espace ; ouvre la revue vers ses N-1 ; **arbitre** les retours de sa revue. Sur un projet transverse, contribue pour sa part sur sa roadmap. |
| **pilote** | Chef de projet | Voit et peut modifier toutes les roadmaps de l'entreprise ; peut ouvrir une revue ; conserve le droit technique d'arbitrer les retours en soutien du client / d'un CODIR, usage inhabituel dans la méthodologie normale (cf. § 25). Consulte une revue avec le **menu complet**. |
| **contributeur** | Personne invitée à commenter une revue | En général le N-1 du CODIR, invité **comme contributeur** au moment de l'ouverture de la revue (après la réunion réelle de partage de la V1). Pendant cette revue, son écran est resserré (§ 23). |
| **dirigeant** | Membre **CODIR désigné** sur l'espace | **Pas un rôle de `users`** : désignation `workspaces.dirigeant_user_id` (trace audit `workspace_dirigeant_set`). Tant qu'il est désigné, il ouvre la **Vue décideur** en plus de son rôle CODIR. |

**Invitations** : tout consultant du dossier (owner ou collaborateur), l'**admin** de l'espace et les **CODIR** peuvent inviter. `pilote` et `contributeur` : non en l'état.

**Aucune décision sur un droit ou un écran sans relire la matrice de recette (§ 3) et cette page.**

### 1.1 Modèle commercial (canaux) et lecture en langage simple

Ce sont des **canaux commerciaux** ; les règles de droits s'appliquent **dans tous les cas**, seul le **premier responsable** du dossier change un peu au départ.

1. **Utiliser l'outil et le vendre à ses clients** — on crée ou pilote les espaces ; en général on est **consultant responsable** (*owner*) sur les dossiers portés.
2. **Vendre la démarche et des modules à d'autres consultants** (licence + formation) — chaque consultant gère **ses** dossiers clients ; **consultant responsable** vs **collaborateur** restent la règle.
3. **Le client utilise la plateforme en autonomie** (abonnement, sans conseil permanent) — l'entreprise a besoin d'un **référent interne** pour les comptes et les droits : le rôle **administrateur de l'espace entreprise** (`admin`). Une prestation de soutien ponctuelle reste possible sans être dans la chaîne opérationnelle au quotidien.

**Idée centrale** : chaque entreprise cliente a son espace de travail, comme un **dossier fermé**. On n'y accède que si on y est autorisé : membre, consultant rattaché, ou équipe plateforme (superadmin) pour support/maintenance. Personne ne tombe par hasard sur les données d'une autre entreprise.

**Consultants** : le **responsable du dossier** (*owner*) est en général le créateur de l'espace ou le référent désigné ; il pilote l'accès des autres consultants sur ce client. Le **collaborateur** est ajouté pour aider sur ce client-là seulement ; il ne voit pas automatiquement les autres clients.

**Premier jour d'un client autonome** : le créateur de l'espace ou la personne désignée devient **administrateur de l'espace** ; prévoir un **second administrateur** ou une procédure support en cas de départ.

### 1.2 Correspondance avec les mots métier

| Vous dites | Dans l'outil / la base, souvent |
|------------|----------------------------------|
| Membre CODIR | rôle **codir** |
| Chef de projet | rôle **pilote** |
| Contributeur | rôle **contributeur** |
| Consultant sur le client | rattachement **consultant** au workspace (responsable ou collaborateur) |
| Administrateur de l'espace entreprise (client) | rôle **admin** sur un `users` dont le `workspace_id` est celui de **cette** entreprise |

### 1.3 Trois niveaux de « pouvoir » (pour s'y retrouver)

| Niveau | En une phrase | Qui typiquement |
|--------|----------------|-----------------|
| **Gérer la fiche entreprise** | Logo, nom, secteur, taille — structure du dossier « client ». | Consultant **responsable** ou **administrateur de l'espace entreprise** (`admin`) (+ superadmin plateforme si besoin). **Pas** le seul collaborateur consultant. |
| **Inviter des membres** | Une par une ou par lot CSV, renvoyer le mail de connexion. | **Tout consultant** sur le dossier (responsable ou collaborateur), **l'administrateur de l'espace entreprise**, et les **membres CODIR**. |
| **Travailler dans l'espace** | Projets transformants, activités terrain, contenus du quotidien. | CODIR, chefs de projet, contributeurs (selon les modules). |

### 1.4 La vie d'un accès, du début à la fin

1. **Création de l'espace** pour une nouvelle entreprise → souvent un **consultant responsable** ; en **client autonome**, peut être une personne désignée qui devient **administrateur de l'espace**.
2. **Autres consultants** ajoutés sur le dossier → ils peuvent **aussi inviter** des membres client.
3. **Administrateur de l'espace** ou **membres CODIR** invitent les **équipes** sur la base d'accords internes au client.
4. **Liste validée** → possible d'utiliser l'**import CSV** pour inviter en une fois.
5. **Retrait d'une personne** → elle ne doit plus accéder au dossier ; action depuis la **fiche entreprise** pour les profils autorisés (§ 5).

---

## 2. Périmètre des roadmaps et projets transverses

Règle structurante (doxa § 4.3, décision du 1er novembre 2026, 16 h 19) :

1. **Chaque membre CODIR possède sa roadmap** et les **chantiers** qui y sont rattachés. Ce n'est pas la grille du voisin.
2. Il **lit** la roadmap d'un autre CODIR du même espace (lecture, sans réécriture).
3. Un **projet qui traverse plusieurs directions** est porté **sur la roadmap de chaque direction concernée**. Chaque comité **contribue pour sa part, sur sa propre roadmap**. Il ne réécrit pas la part du voisin.
4. Dans l'outil aujourd'hui, un projet peut être **marqué transverse**. La fenêtre « Ouvrir la revue » propose alors les personnes des autres directions.
5. Le **Gantt qui lirait toutes les directions ensemble** reste à faire (**EPIC 2 · REF-3**).

**Édition** : le **CODIR** titulaire porte sa roadmap ; le **consultant** peut intervenir **en renfort** du dossier si besoin. Les co-owners réservés aux seules roadmaps transverses en tant que seul cas de recoupement relèvent de l'ancienne formule et ne s'appliquent plus : la règle est celle des points 1 à 3 ci-dessus.

### Validation et figement d'une roadmap transversale (décision du 23 décembre 2026)

- Un **projet transverse** concerne au moins deux directions : il a au moins une **direction co-pilote** (référencée par identifiant dans la table de liaison des directions contributrices, jamais par son nom). « Projets transverses » dans le sélecteur est une mention de transversalité, pas une direction spéciale.
- Une **roadmap transversale** est **un seul et même objet** : la roadmap d'une direction qui contient au moins un projet transverse. Toutes les **directions contributrices** de ces projets en sont **co-owners** ; leurs CODIR **voient et éditent** la roadmap transverse partagée (mêmes chantiers et jalons, mêmes actions que leur propre roadmap ; aucun accès pour un CODIR non co-owner ni hors entreprise).
- **Valider une version = la figer** (un seul geste). Roadmap propre à une direction : son CODIR valide la version, elle est figée, puis la revue s'ouvre aux N-1. Roadmap transversale : la version n'est figée qu'après validation de **tous les membres CODIR actifs des directions co-owners** (porteuse comprise) ; ensuite la revue s'ouvre. La validation porte sur la **version** (contenu immuable) ; toute nouvelle élaboration forme une nouvelle version qui repasse par toutes les validations.
- **Tant que tous les CODIR co-owners n'ont pas validé la version, elle n'est pas figée** et ne peut pas être envoyée en revue, quel que soit le rôle qui l'a créée. Un rôle de dépannage (pilote, admin de l'espace, consultant du dossier, superadmin) qui crée une version transversale ne la fige pas seul.
- Une direction co-owner **sans CODIR actif bloque le figement de la version** ; l'admin de l'espace, le consultant du dossier ou le superadmin peut accorder une **dérogation exceptionnelle tracée** (qui, quand, direction, version), qui ne contourne jamais un CODIR actif.
- Un membre **CODIR** fige **sa propre roadmap** ; le **pilote** voit et peut modifier toutes les roadmaps de son entreprise et peut les figer (vue consolidée) ; les rôles déjà autorisés (superadmin, admin de l'espace, consultant du dossier) conservent ce droit. Décision consignée dans la story **REF-7b.10** (`docs/plan-ref-7b.10-creation-version-figee-codir.md`) : révision 3 approuvée, plan révision 3 autorisé, **code livré le 24 décembre 2026** (migrations 1 + figement + ajustements appliquées ; migration 2 prête, non appliquée avant déploiement du code ; recette écran à faire).

---

## 3. Vue décideur

- **Lecture, validation décideur, retrait, historique** autorisés pour : `superadmin`, `consultant`, `admin`, `pilote`, **et le dirigeant CODIR désigné** du workspace.
- Refusés : `codir` non-désigné, `contributeur`.
- Terminologie UX : **Vue décideur** (ex-Vue DG), **validation décideur** (ex-validation DG).
- La **validation décideur** est un **jalon de gouvernance** : elle matérialise une revue de gouvernance (échange avec le N-1, arbitrage explicite, traçabilité). Elle impose une **date de revue** et un **commentaire de décision** obligatoires ; le retrait impose un **motif de retrait** ; l'historique est consultable depuis `audit_events` (date/heure, action, acteur, commentaire ou motif).
- Méthode produit : pas un clic instantané.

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
- **Formes** : invitation une par une (email + rôle) ou **par lot CSV** :
  - colonnes **email** et, si besoin, **rôle** (virgule ou point-virgule) ;
  - si le rôle est absent sur une ligne, un **rôle par défaut** choisi dans l'interface s'applique ;
  - aligne l'outil sur une liste validée en réunion (export Excel → CSV, etc.).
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

# Partie II — Méthodologie Maturity Roadmap

## 6. Philosophie et structure

La Maturity Roadmap est le **cœur** de l'outil. Elle transforme une intention stratégique (projet BUILD retenu par le CODIR) en réalisations concrètes, datées, sous la responsabilité de directions identifiées.

**Principe directeur** : *« Le processus est plus important que le résultat. »*

Ce n'est pas un outil de reporting. C'est un outil de **dialogue structuré** entre un DG, ses Directeurs et les équipes. La rédaction collective des jalons, les arbitrages sur le RACI, les réactions et réponses sur les points de controverse sont la vraie valeur — plus que la liste finale des jalons elle-même.

**Durée d'une transformation réelle** : 6 mois à 2 ans. L'outil devient la **mémoire vivante** de la transformation.

### Hiérarchie complète de la structure

```
PROJET BUILD (retenu pour la transformation)
  └── CHANTIER (regroupement thématique du projet)
      └── 4 AXES — chaque axe raconte le cheminement du chantier
          ├── AXE 1. PROCESSUS / MÉTIER
          │   └── séquence de jalons (1.1 → 1.2 → 1.3)
          ├── AXE 2. ORGANISATION
          │   └── séquence de jalons
          ├── AXE 3. LEVIERS D'EXÉCUTION
          │   └── séquence de jalons
          └── AXE 4. MESURE DES EFFETS & INDICATEURS DE SUIVI
              └── séquence de jalons
```

**Cascade future** (modules à construire ensuite) :

```
JALON (Maturity Roadmap — présent module)
  └── PAE — Plan d'Action d'Équipe (module futur)
      ├── Actions concrètes (Qui / Début / Fin)
      ├── Ressources nécessaires
      └── Plan de charge (faisabilité RUN/BUILD/TRANSFO)
```

Un jalon définit **ce qu'on veut atteindre et quand**. Le PAE définira **comment y arriver concrètement** au niveau terrain.

---

## 7. Les 4 axes de transformation

Chaque chantier se décline sur 4 dimensions complémentaires. Un chantier ne peut pas être une vraie transformation s'il ignore l'un des axes.

### Axe 1 — Processus / Métier
Centré sur les évolutions de fonctionnement, les standards, les interfaces, l'innovation et la conformité.
**Couleur** : bordeaux `#8E3B46` (caramel-candy-600)

### Axe 2 — Organisation
Coordination, gouvernance, structuration des équipes, compétences, culture et accompagnement du changement.
**Couleur** : bleu acier `#4C86A8` (steel-blue-400)

### Axe 3 — Leviers d'exécution
Regroupe les moyens concrets, méthodologiques, digitaux, visuels et financiers nécessaires à la mise en œuvre.
**Couleur** : vert canard `#477890`

### Axe 4 — Mesure des effets & indicateurs de suivi
Permet d'observer, à chaque jalon, les effets réels et tangibles du changement produit.
**Couleur** : ambre `#B45309` (orecchiette-600)

---

## 8. Définition rigoureuse du jalon

Un **jalon** est une **réalisation attendue à date**. Pas une action, pas une intention : une photographie d'un état cible atteint.

### Les 4 règles de rédaction

1. **Formulé au passé**
   - ✅ « L'ensemble de l'équipe a été formée »
   - ❌ « Former l'équipe »

   Le jalon renvoie à l'aboutissement des actions qui ont été mises en œuvre en amont. Il marque la fin d'une étape.

2. **À la bonne maille**
   Un jalon n'est pas une action, c'est une résultante d'une succession d'actions. Ne pas descendre trop bas en granularité.

3. **Spécifique**
   Éléments concrets facilement appréhendables. Éviter une formulation trop conceptuelle ou théorique.

4. **Concis**
   Pour favoriser la mémorisation en une phrase.

### Les 6 facettes à considérer

Pour construire une roadmap complète, il faut généralement penser à des jalons dans plusieurs de ces catégories :

- **Conceptualisation / Formalisation / Diagnostic**
- **Formation / Sensibilisation**
- **Communication**
- **Acquisition d'une pratique / d'un réflexe**
- **Production / Contribution à la réalisation**
- **Autre**

Cette liste sert de checklist mentale pour vérifier qu'aucune dimension n'est oubliée.

---

## 9. Caractéristiques d'un jalon

| Attribut | Description |
|---|---|
| **Numéro** | Auto-calculé : 1.1, 1.2 pour axe Processus, 2.1 pour Organisation, etc. |
| **Nom** | Formulé au passé, spécifique, concis |
| **Description** | Texte libre, contexte et enjeux |
| **Date cible** | Mois + année (trimestre calculé automatiquement) |
| **Statut** | À venir / En cours / Réalisé / Bloqué |
| **Responsable** | Porteur opérationnel du jalon (souvent un **manager** ou chef de projet) — exécution et suivi terrain. Champ texte libre. |
| **Décideur** | Valideur **formel** du jalon (souvent un **membre CODIR** ou sponsor « owner ») — arbitrage et validation. Champ texte libre, distinct du responsable. |
| **KPI** | Indicateur de suivi + valeur cible sur le jalon « parent » ; un **jalon miroir** sur l'axe KPI peut être synchronisé automatiquement (même chantier, même échéance, intitulé piloté depuis le parent). |
| **Facette** | Conceptualisation, Formation, Acquisition, Production, Communication, Autre |
| **RACI** | **Pilote** = **une direction** organisationnelle (périmètre RACI), pas une personne — distinct du « Responsable » et du « Décideur ». Impliqué / Informé : autres directions. |
| **Dépendance** | Lien technique optionnel vers un autre jalon (`jalon_dependance_id` en base). **L'UI de saisie a été retirée** : la séquence sur la ligne de chantier porte la dépendance narrative ; la colonne reste pour réversibilité / usages futurs. |
| **Note de contexte** | Texte libre pour les points spécifiques |

---

## 10. Macro RACI et distinction Responsable / Décideur / Pilote

Le RACI classique (4 rôles) est trop lourd pour un pilotage de transformation. On utilise un RACI simplifié à 3 niveaux :

- **◉ PILOTE** → **Direction** organisationnelle porteuse de la ligne (périmètre RACI). **Une seule direction par jalon.** À ne pas confondre avec le champ libre **Responsable** (personne) ni **Décideur** (validateur).
- **◎ IMPLIQUÉ** → Contribue activement. 1 à N directions.
- **○ INFORMÉ** → Tenu au courant. 0 à N directions.

Plus un champ libre **Décideur** : qui valide formellement le jalon ? (peut être une personne physique, différente de la direction Pilote).

### Distinction Responsable / Décideur / Pilote

Ces trois notions sont **complémentaires**, pas redondantes. Elles répondent à 3 questions différentes sur le jalon :

**Responsable** (personne physique)

- *Qui porte l'atteinte du jalon sur le terrain, opérationnellement ?*
- Le plus souvent un **manager N-1 ou N-2** que le membre CODIR désigne
- C'est cette personne qui déclinera le jalon en **Plan d'Action d'Équipe** dans le futur module PAE (actions concrètes, ressources, planning détaillé)
- **Exemple** : « Sarah Lachaux, Responsable Qualité » pour un jalon « Les procédures HACCP ont été déployées »

**Décideur** (personne physique)

- *Qui valide formellement que le jalon est atteint ?*
- Typiquement le **membre CODIR owner de la roadmap** — mais peut être délégué à un pair du CODIR pour éviter le conflit « je me valide moi-même » sur certains jalons sensibles
- **Exemple** : « Directeur Général » pour valider un jalon stratégique, ou « Directeur Qualité » si délégation explicite

**Pilote** (direction organisationnelle, pas une personne)

- *Quelle direction porte la ligne d'axe dans le RACI macro ?*
- C'est la **direction fonctionnelle ou géographique** responsable de l'axe dans le chantier (ex. : DSI pilote l'axe Outils, DRH pilote l'axe Organisation RH)
- **Peut être différente** de la direction du Responsable si le jalon est co-porté (ex. : un manager RH est Responsable d'un jalon dont le Pilote RACI est la DSI parce que le jalon relève du système RH)
- **Exemple** : « Direction des Systèmes d'Information » pour un jalon « Le CRM a été déployé »

**En résumé** :

- **Responsable** = manager terrain N-1/N-2 (futur rédacteur du PAE)
- **Décideur** = membre CODIR qui valide (owner de la roadmap ou délégué)
- **Pilote** = direction organisationnelle portant la ligne (RACI macro)

**Contrainte technique** : un seul PILOTE par jalon (contrainte unique en base).

---

## 11. Maille temporelle et règles de pilotage

### Maille temporelle

**Unité de positionnement** : mois + année

**Unité d'agrégation** : trimestre (calculé automatiquement à partir du mois)
- Mois 1-3 → Q1
- Mois 4-6 → Q2
- Mois 7-9 → Q3
- Mois 10-12 → Q4

**Horizon pertinent** : 1 an glissant maximum. Poser des jalons à plus d'un an à la maille trimestre serait antinomique de la dynamique agile de transformation — la roadmap doit pouvoir s'adapter au fil des réalisations et des évolutions de contexte.

### Règles de pilotage

- **Enchaînement logique** : les jalons d'un même axe dans un chantier doivent se succéder dans un enchaînement logique. Chaque jalon succède au précédent en racontant le cheminement dans le temps.
- **Statut piloté manuellement** : le responsable déclare lui-même le passage d'un statut à l'autre. Pas de déclenchement automatique.
- **Dépendances inter-jalons** : la séquence de jalons sur une ligne de chantier exprime déjà l'enchaînement logique. Une dépendance explicite entre jalons peut rester stockée en base (`jalon_dependance_id`) pour réversibilité ou usages avancés, mais **n'est plus proposée dans l'interface** de détail jalon (simplification UX, décision produit 2026).
- **Alerte surcharge (règle future)** : si une direction est RACI Pilote ou Impliquée sur trop de jalons simultanés sur un même trimestre, une alerte est déclenchée.

---

## 12. Dialogue structuré — Réactions et réponses (phase future)

Chaque jalon peut recevoir des **réactions** des parties prenantes :

- **✋ Question** — « J'ai besoin d'éclaircissement »
- **💡 Proposition** — « Je propose une amélioration »
- **⚠️ Risque** — « Je vois un risque »

Le responsable du jalon apporte une **réponse** :

- **✅ OK** — accepté en l'état
- **❌ NOK** — refusé, avec motif
- **🔄 OUI, à condition que…** — accepté sous conditions explicitées

Chaque échange est horodaté et nominatif. C'est ça l'intelligence collective rendue visible et productive. Le **fil de controverse maîtrisée** est une feature différenciante de l'outil.

---

## 13. Exemples concrets

### Exemple 1 — Atelier Fouquet's (2017)

**Projet** : Obtenir un excellent niveau de service
**Chantier** : Améliorer la prise de réservations téléphoniques

**Axe Processus / Métier — séquence de jalons** :
- 1.1 « Les supports du standard ont été créés et distribués » (Juillet 2017)
- 1.2 « L'ensemble de l'équipe a été formée » (Août 2017)
- 1.3 « La procédure de contrôle a été déployée et le respect du standard est opérationnel » (Septembre 2017)

**Actions pour le jalon 1.1** (relèvera du PAE futur) :
- Créer et distribuer le support avec les détails du standard
- Rappel du standard : décrocher avant 3 sonneries / 10 secondes
- Formation sur la réponse standard : « Fouquet's Paris, [prénom], bonjour/bonsoir, en quoi puis-je vous aider ? »

### Exemple 2 — Construire sa maison (pédagogique)

**Projet** : Construire ma maison éco-responsable

**Séquence de jalons** (tous formulés au passé) :
- Jalon 1 : Le budget global est défini
- Jalon 2 : La recherche du terrain est effectuée avec le terrain choisi
- Jalon 3 : Le plan de construction est établi
- Jalon 4 : Le permis de construire est délivré
- Jalon 5 : Le terrain a été viabilisé
- Jalon 6 : Les prestataires sont retenus pour la construction avec devis validés
- Jalon 7 : La maison est livrée en bon fonctionnement

Chaque jalon a ses propres actions associées (qui seront dans le PAE).

### Exemple 3 — BEL Algérie (2016-2019)

**Structure constatée** : chaque direction (DAF, DRH, DSI, DC, SC) avait sa propre Maturity Roadmap.

**Numérotation par axe et par direction** :
- 1.1 DAF, 1.2 DAF (axe Processus — DAF)
- 2.1 DAF (axe Organisation — DAF)
- 3.1 DAF (axe Outils — DAF)
- 4.1 DAF (axe KPI — DAF)

**Exemple d'un jalon** :
- 1.1 DRH (axe Processus, direction DRH)
- Nom : « Le réseau documentaire HRBPs a été architecturé »
- Responsable : Zahia Tamendjari
- RACI Pilote : DRH
- RACI Impliqué : DSI
- Trimestre cible : Q1 2017

---

## 14. Philosophie de construction, différenciation et ressources

### Philosophie de construction de la roadmap

- **Être réaliste dans le timing** : prendre en compte la saisonnalité et la capacité du service à absorber les actions découlant des jalons.
- **Rendre compte du cheminement dans le temps** : chaque jalon doit succéder au précédent dans un enchaînement logique.
- **Capturer toutes les facettes** du chantier (voir § 8).
- **Identifier des indicateurs simples** : capacité à mesurer ou observer l'indicateur + facilité d'accès aux données.
- **Accepter que la roadmap évolue** : au fil des réalisations et des évolutions de contexte, les jalons peuvent être décalés, reformulés, ajoutés, retirés. La roadmap n'est pas gravée dans le marbre.

### Différenciation vs Excel / outils classiques

| Tableur | Maturity Roadmap |
|---|---|
| Vue statique | Mémoire vivante sur 6 mois – 2 ans |
| Un fichier par direction | Vue consolidée multi-directions |
| Pas de dialogue | Réactions/Réponses horodatées |
| Pas de dépendances visuelles | Chemin critique entre jalons |
| Pas d'alerte | Surcharge RACI détectée auto |
| Pas de traçabilité | Journal des décisions et arbitrages |
| Statut déclaratif local | Statut consolidé multi-acteurs |

### Ressources de référence

- **Atelier Fouquet's 7 juin 2018** — Y. Hedef & S. Lachaux — « Élaboration des jalons par projet »
- **Missions BEL Algérie 2016-2019** — Maturity Roadmaps DAF / DRH / DSI / DC / SC
- **Historique de conversation Claude du 17 avril 2026** — 117 pages de raisonnement méthodologique

---

# Partie III — Évolutions produit

## 15. Paramètres d'échéances (workspace)

**Qui configure** : consultant admin du client, ou client admin si client autonome — dans le panneau **paramètres du workspace** d'entreprise.

**Objectif** : adapter la **maille temporelle** et le **nombre de créneaux** affichés (au-delà du comportement par défaut trimestriel à 4 périodes + années + « Plus tard »).

**Pistes retenues pour une v1** :

- **Maille** : au choix parmi un ensemble fermé (ex. mois, trimestre, semestre, année).
- **Nombre d'échéances** : paramétrable avec **plafond technique** (lisibilité de la grille).
- **Option** : colonne « Plus tard » activable ou non.
- Les **révisions figées** de roadmap devront **conserver la config** d'échéances telle qu'au moment du figement pour une relecture fidèle.

*Détail d'implémentation* : dérivé de la même logique que `buildTimelineColumns()` / `defaultTargetMonthYearForColumn` aujourd'hui, mais **paramétrée** et stockée côté workspace (ex. JSON ou table dédiée).

---

## 16. Fenêtre temps glissante et lecture du retard

- **À venir** : conserver une **période glissante de 4 trimestres** (fenêtre « future » qui avance avec le calendrier).
- **Passé** : continuer d'afficher les **trimestres antérieurs échus** ; les jalons **non réalisés** y restent visibles = **retards**.
- Le **glissement** modifie surtout la **grille affichée** et le **placement en colonne** ; les **dates cibles** en base restent la référence pour statut / retard.

---

## 17. Déclinaison opérationnelle (hors module Roadmap cœur)

**Règle métier** : les **plans d'action** ne se déclinent en détail que pour les **2 premiers trimestres** de la fenêtre des 4 (logique d'**itération** : T+1 et T+2). Les deux derniers trimestres de la fenêtre restent une vision plus macro jusqu'à ce que le temps fasse entrer de nouvelles périodes dans T+1 / T+2.

**Périmètre produit** : les **plans d'action** et le **plan de charge** constituent un **autre module** (PAE / charge — déjà évoqué dans les règles métier comme cascade sous le jalon). **Ne pas** fondre cette logique dans la roadmap tant que le module n'existe pas ; prévoir seulement **repères UX** (zones « détail » vs « vision » sur les colonnes) quand l'écran sera prêt.

---

## 18. Versionnement de la roadmap, lecture et partage

| Élément | Règle |
|--------|--------|
| **Mineur** (1.1, 1.2, 1.3, …) | **Incrément à chaque sauvegarde** de la roadmap (snapshot intermédiaire, traçabilité du travail). |
| **Majeur** (V1, V2, V3, …) | **Bouton explicite** réservé à l'**owner** ; aligné sur la **démarche de controverse** avec les équipes (jalon de pilotage collectif, pas seulement un numéro technique). |

**États visés** :

- **Révisions enregistrées** : historique `major.minor`.
- **Charger une version pour modification** : ramener l'état dans un **brouillon** sans muter les snapshots déjà stockés (principe d'immutabilité des révisions sauvegardées).

**Lecture / partage vs édition** :

- Une **version figée** peut être **lue et partagée** (lien, droits viewer, export — à définir).
- L'**édition** continue sur un **brouillon** / ligne de travail distincte de la version partagée.
- Après versionnement avancé, préciser si le partage pointe sur **une révision** `major.minor` nommée ou sur la **dernière publiée**.

*Convention exacte `major.minor` et schéma SQL* : à figer au moment de l'implémentation.

---

## 19. Controverse et intelligence collective (parcours futur)

- **Court terme** : la **V majeure** est le geste produit qui matérialise une étape de **controverse / alignement** avec les équipes.
- **Plus tard** : parcours dédié **« controverse »** pour que les équipes **se représentent collectivement** où elles en sont dans l'avancement (intelligence collective). Ce parcours pourra **s'articuler** avec le passage en V majeure sans être bloquant pour une première version du versionnement.

---

## 20. Check-list, phases A→G et dépendances techniques

### Check-list pour les prochains chantiers d'implémentation

1. Stockage paramètres **échéances** workspace + lecture dans la grille et le modal jalon.
2. Ajustement **timeline** : 4 trimestres à venir + zone **passé** / retards.
3. Modèle **révisions** `major.minor`, sauvegarde mineure, **bouton V majeure** owner.
4. **Brouillon** vs **révisions** + chargement pour édition sans corruption de l'historique.
5. Règles **transverse** : co-owners + permissions CODIR / consultant (voir § 2 pour la règle alignée).
6. Module séparé **PAE / plan de charge** (hors scope roadmap cœur).
7. Parcours **controverse** (backlog produit distinct).

### Phase A — Paramètres d'échéances workspace

- Stocker la configuration d'échéances du workspace (`grain`, `slot_count`, `include_later`, etc.) dans `workspaces` (JSON) ou table dédiée.
- Appliquer des policies RLS : lecture membres workspace, écriture admin autorisés (consultant admin client / client admin autonome).
- Refactor de la construction des colonnes pour utiliser les paramètres (`buildTimelineColumns(settings, now)`).

### Phase B — Fenêtre glissante et retards

- Afficher en permanence **4 trimestres à venir** (fenêtre future glissante).
- Conserver une zone de périodes **échues** pour visualiser l'historique et les jalons en retard (non réalisés).
- Garder `mois_cible` / `annee_cible` comme référence en base ; seul le mapping visuel en colonnes évolue.

### Phase C — Versionnement `major.minor`

- Créer une table de révisions roadmap (ex. `roadmap_revisions`) avec `major`, `minor`, `snapshot jsonb`, auteur, horodatage.
- **Mineur** : incrément automatique **à chaque sauvegarde**.
- **Majeur** : action explicite owner via bouton dédié (alignée avec le cycle de controverse).
- **Chargement d'une version pour modification** : restaurer la version dans un brouillon de travail sans muter les snapshots passés.

### Phase D — Lecture / partage d'une version figée

- Partager en lecture une révision précise `major.minor` (lien tokenisé ou droits viewer).
- Découpler strictement l'état partagé (figé) de l'état éditable (brouillon courant).

### Phase E — Roadmaps transverses et co-owners

- Introduire le type de roadmap (direction vs transverse) et la liste des éditeurs (`owner`, `co_owner`, `consultant_support`).
- Activer les co-owners uniquement pour les roadmaps transverses multi-périmètres.
- Appliquer les permissions d'édition selon vos règles CODIR + consultant en renfort (voir § 2).

### Phase F — Modules futurs (hors scope immédiat)

- Garder les **plans d'action** et le **plan de charge** dans un module séparé, relié plus tard aux jalons.
- Préparer le futur parcours de **controverse** (intelligence collective), articulé avec les bascules de versions majeures.

### Phase G — Intégration des managers contributeurs dans le champ Responsable

**Contexte métier** : aujourd'hui, le champ **Responsable** d'un jalon est un texte libre où le membre CODIR inscrit manuellement le nom du manager opérationnel en charge de l'atteinte du jalon. Ce manager sera, à terme, la personne qui déclinera le jalon en Plan d'Action d'Équipe (PAE) dans le futur module EPIC 4.

**Évolution visée** : transformer le champ Responsable en un **sélecteur** lié à une liste de managers contributeurs définis dans le workspace. Cela permettra :

- d'éviter les erreurs de saisie (fautes de frappe, doublons « Jean Dupont » vs « J. Dupont ») ;
- de pré-remplir automatiquement le champ « Manager » lors de la création d'un PAE à partir d'un jalon ;
- de filtrer la roadmap par responsable (ex. : « Tous les jalons de Sarah ») ;
- de détecter les surcharges : si un même manager est responsable de trop de jalons simultanés, alerte automatique.

**Implémentation technique (à prévoir)** :

- Nouvelle table `managers` ou extension de la table `users` avec un flag `is_manager` et rattachement au workspace.
- Migration des responsables actuels (texte libre) vers des références si possible (détection par similarité de nom).
- Fallback : garder le texte libre pour les cas où le manager n'est pas encore dans le système.

**Prérequis** : dépend de l'existence du module PAE (EPIC 4) ou au minimum d'une gestion des contributeurs terrain dans l'application. **Pas prioritaire** tant que le PAE n'existe pas.

**Ordre de livraison** : après les Phases A→E. Peut être livrée en même temps ou juste avant le module PAE pour maximiser la valeur.

### Dépendance explicite (décision UI / données)

- La colonne **`jalon_dependance_id`** est **conservée** en PostgreSQL pour réversibilité et usages éventuels (reporting, ré-import).
- L'**interface de détail jalon** ne propose **plus** la sélection d'une dépendance : la **lecture métier** privilégie l'ordre des jalons sur la ligne de chantier.
- Alignement avec la section 9 (caractéristiques d'un jalon) et la section 11 (règles de pilotage).

### KPI ↔ jalon KPI auto (cohérence axe KPI)

- Lorsque le **parent** (hors miroir) porte un couple **indicateur + valeur cible** renseigné, l'app crée ou met à jour un **jalon miroir** sur l'**axe KPI**, dans un chantier KPI au **même intitulé** que le chantier parent, avec la **même échéance**.
- **Intitulé + échéance** du jalon miroir sont **verrouillés** côté UI sur le jalon KPI (pilotés depuis le parent).
- **Suppression manuelle** du jalon miroir : les champs KPI du **parent** sont **vidés** (le parent n'est pas supprimé).
- Script SQL : `docs/supabase-jalons-kpi-source.sql` (`kpi_source_jalon_id` + index unique).

### Ordre de livraison recommandé

1. Paramètres d'échéances (Phase A).
2. Fenêtre glissante + retards (Phase B).
3. Versionnement mineur/majeur + brouillon (Phase C).
4. Lecture/partage figé (Phase D).
5. Co-owners transverses et permissions avancées (Phase E).
6. Intégration managers contributeurs dans le champ Responsable (Phase G, conditionné au PAE ou à une gestion des contributeurs terrain).
7. Parcours controverse et module plans d'action (Phase F, ultérieur).

---

## 21. État technique dans le dépôt (constat au 6 mai 2026 — référence historique)

### Phase 1 (fonctionnelle)

- Écran **Maturity Roadmap** (chantiers, jalons 4 axes, RACI, grille timeline) branché sur Supabase.
- Schéma / évolutions SQL documentées dans `docs/` (ex. `supabase-maturity-roadmap-phase1.sql`, contraintes jalons/axes, validation décideur projets, etc.).

### Phase 2 — Solidification (livré)

- **Vagues 1–3 (avril 2026)** : fermeture modales/drawer sans faux positifs (sélection texte), RACI en grilles homogènes, **échéance jalon** alignée sur les colonnes timeline, **dépendance explicite masquée en UI**, **création de direction inline** (anti-doublon), **jalon KPI miroir** synchronisé avec le parent (`kpi_source_jalon_id`).
- **Vue décideur (MVP gouvernance)** : renommage UX, garde d'accès lecture/action par rôle, validation/retrait avec revue obligatoire, et historique des décisions via `audit_events`.
- **Sécurité backend** : garde SQL dédiée sur `projets.dg_validated_transfo` (autoriser `consultant/admin/pilote/superadmin`, bloquer `codir/contributeur`).
- **Mode test léger** : environnement unique maintenu, avec sandbox interne et script `docs/reset-demo.sql` pour remettre à zéro les données de recette manuelle.
- **API modulaire** : logique découpée en `src/lib/api/*.ts` (roadmap, workspaces, users, projets, directions, invitations, cache, audit, storage) avec **`src/lib/api.ts`** qui réexporte l'ensemble pour ne pas casser les imports existants.
- **Performances** : `getWorkspaceDirectionsWithProjects` charge les directions puis **tous les projets du workspace en une requête**, puis groupe côté client par `direction_id` (plus de requête projet par direction).
- **Qualité** : tests **Vitest** ciblés (`npm run test`) sur `normalizeAxeForDb`, tri des jalons par axe/ordre, construction des colonnes timeline et placement jalon / date cible (`src/lib/api/roadmap.test.ts`, `src/lib/roadmapTimelineColumns.test.ts`).
- **Storage** : les uploads d'images continuent d'exposer une **URL publique** via `getPublicUrl` ; une utilitaire **`createSignedAssetUrl`** est disponible pour une migration progressive vers des **URLs signées** (bucket assets — voir aussi `docs/supabase-storage-assets-hardening.sql`).
- **Grille timeline — colonne « Axe » (mai 2026)** : libellé **KPI** long découpé en deux bandes verticales via `AXE_META.KPI.axisColumnSplit` dans `src/lib/axeMeta.ts`, rendu par `AxisColumnTitle` dans `src/RoadmapTimelineGrid.tsx`, styles `mr-tgrid__axis-cell-title--split` dans `src/MaturityRoadmap.css`. Ordre de lecture vertical assuré par `flex-direction: row-reverse` sur le conteneur des bandes. Une tentative de centrage vertical du titre dans la cellule rowspan a été **rejetée** (revert) ; documenter toute nouvelle approche avant implémentation.

### Suite logique côté produit / code

Les **phases A à G** et le **volet Phase F** (controverse / plans d'action, ultérieur) restent la feuille de route fonctionnelle ; la Phase 2 prépare surtout la maintenance, les perfs liste directions/projets, et la bascule storage sécurisée sans bloquer les évolutions métier (paramètres workspace, fenêtre glissante, révisions, etc.).

---

# Partie IV — Cycle de revue (REF-7b)

## 22. Constitution et ouverture

- **Préalable métier** : une **réunion réelle** partage la **V1**. Ensuite seulement le CODIR ouvre la revue sur la roadmap figée.
- **Qui invite les reviewers** : le **CODIR propriétaire** invite ses N-1 **comme contributeurs** (rôle `contributeur`) à l'ouverture de la revue.
- **Qui peut ouvrir une revue** : `codir` (sa roadmap), `pilote`, `admin`, `superadmin` (et consultant selon les droits du dossier). `pilote`, `admin` et le consultant conservent le droit technique d'arbitrer en soutien du client / d'un CODIR, hors usage méthodologique courant (§ 25).
- **Projet transverse** : la fenêtre « Ouvrir la revue » propose aussi les personnes des **autres directions** quand la version figée contient un tel projet.
- **Contenu de l'ouverture** : sélection des reviewers, date limite (deadline), envoi de l'e-mail de connexion vers la revue (sans nom de version ni de date limite dans l'e-mail, décision du 19/10/2026), trace `snapshot_review_opened`.
- **Tableau de pilotage de la revue** (visibilité) : CODIR concerné, consultants rattachés au dossier, superadmin, **admin** de l'espace, **pilote** quand il existe. L'écran ne se resserre que pour les personnes invitées à commenter **cette** revue (§ 23). Chaîne d'états par reviewer (sans horodatage individuel) : e-mail envoyé → compte créé → revue commencée → revue soumise.

---

## 23. Écran pendant la revue

- Seules les personnes **invitées à commenter cette revue** voient l'**écran resserré** (barre de navigation réduite, retour dashboard, pas de hamburger en fenêtre étroite).
- Le **pilote garde le menu complet** quand il consulte une revue.
- `consultant`, `admin`, `superadmin` et le CODIR propriétaire gardent leur navigation complète.
- Le resserrement n'est **pas** un contrôle d'accès : les données restent protégées par RLS.

---

## 24. Reviewer, feedbacks, immuabilité

Règles reprises de `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` :

- **Lifecycle reviewer** : `pending` → `draft` → `submitted` → `closed` ; réouverture possible par le CODIR owner (`submitted`/`closed` → `draft`), avec audit `snapshot_review_reopened`. **Permissions (tranché le 21 déc. 2026)** : le reviewer peut seulement **démarrer** sa revue (`pending` → `draft`) et la **soumettre** (`draft` → `submitted`) sur sa propre ligne ; seul le **CODIR owner** ferme, rouvre ou retire (retrait seulement tant que `status ≠ submitted`).
- **Trois kinds de feedbacks** :
  - `reaction` : texte libre ; le CODIR coche « lu » (`reaction_acknowledged_at`) ; reste éditable par le reviewer tant que le snapshot est ouvert (même après lecture/ACK CODIR) ; la modifier remet le « lu » à zéro (tranché le 21 déc. 2026).
  - `decision` : constat + proposition + bénéfice, trois champs obligatoires ; **immuable après soumission**.
  - `proposition_chantier` : idem + projet père (parmi les projets de la V1), axe, titre du chantier ; **immuable après soumission**.
- **Targets commentables** : `chantier`, `jalon`, `raci_chantier`.
- **Après « Soumettre ma revue »** : aucun nouveau feedback ; décisions/propositions immuables ; réactions encore éditables tant que le snapshot est ouvert.
- **Suppression (tranché le 21 déc. 2026)** : le reviewer peut supprimer ses **propres retours en brouillon** (avant soumission de sa revue) ; après soumission, il ne peut plus les supprimer lui-même. Superadmin et consultant conservent leur droit de suppression.
- **Réouverture** : les décisions/propositions arbitrées ou en attente restent figées ; le reviewer peut créer de **nouvelles** propositions.
- **Responsable de campagne** : l'auteur du snapshot (`created_by`) ayant le rôle `codir` (**CODIR owner**) **ou le rôle `pilote`** (décision du 23 décembre 2026 : le pilote qui a créé la version figée gère sa campagne à chaque étape — ouvrir la revue, inviter/retirer les participants non soumis, fermer/rouvrir, arbitrer). Cas normal : création et gestion par le CODIR ; un pilote qui fige gère sa campagne ; **dépannage** (précision PO du 21 déc. 2026) : le consultant du dossier, l'admin de l'espace et le superadmin peuvent intervenir pour gérer la revue (campagne et participants). Les autres membres `codir` ne gèrent pas ; un pilote ne gère pas la campagne créée par un CODIR.
- **Fin de campagne** : **choix du 21 déc. 2026** — le bouton « Fermer la revue » garde son comportement actuel (le snapshot repasse `in_review → draft`, trace `snapshot_review_closed` ajoutée) ; le statut participant `closed` n'est pas utilisé dans le cycle actuel.
- **Retrait d'un reviewer** : seulement tant que `status ≠ submitted` (pending ou draft).
- **Isolation par défaut** : chaque reviewer ne voit que ses propres feedbacks et les réponses du CODIR à ses feedbacks. Le CODIR voit tous les feedbacks du snapshot. **Décision du 21 décembre 2026** : les options workspace de partage (propositions entre reviewers, réponses CODIR visibles à tous) et la hiérarchie profonde au-delà de 2 niveaux **ne sont pas implémentées maintenant** et sont reportées (à rouvrir plus tard). Fonctionnement actuel retenu : isolation stricte et 2 niveaux de réponse. La convention de trigramme reste réglée dans la fiche entreprise.
- **Notifications** : dédupliquées par timestamps (`invitation_sent_at`, `reviewer_notified_contributions_arbitrated_at`). Audit minimaliste : `snapshot_review_opened`, `reviewer_submitted`, `feedback_arbitrated`, `snapshot_review_closed`, `snapshot_review_reopened`. **Décision du 21 déc. 2026** : ajouter la trace `snapshot_review_closed` à la fermeture de campagne ; réouverture `submitted → draft` conservée (le statut `closed` n'est pas utilisé) avec trace `snapshot_review_reopened`. Emails via **Resend** (domaine `laforgeduchangement.com`) ; la notification interne dans l'application (cloche/liste) est reportée au backlog `7b.8`, hors lot actuel.

---

## 25. Arbitrage des retours

- **Arbitrage (décisions/propositions)** : `pending` (en attente), `ok` / `nok` / `sous_condition`. Motivation obligatoire si `nok` ou `sous_condition` ; optionnelle si `ok`. Le statut `noted` est retiré (décision du 21 déc. 2026).
- **Réactions** : pas d'arbitrage ; « lu » + réponse optionnelle.
- **Qui arbitre** :
  - le **CODIR propriétaire** de la roadmap (et, sur une roadmap transverse, chaque CODIR owner arbitre les feedbacks de ses reviewers) ;
  - `contributeur` (reviewer) : non ;
  - `pilote`, `admin` et le **consultant** du dossier (owner ou collaborateur) **conservent le droit technique d'arbitrer en soutien du client ou d'un membre CODIR** ; la méthodologie normale laisse l'arbitrage au CODIR, ce droit est une possibilité de soutien et pas un usage courant. Les droits RLS/écran actuels sont conservés pour ces trois rôles (arbitrage PO du 21 décembre 2026).
- **Trace** : `feedback_arbitrated` (statut, motivation, `codir_user_id`), notification cumulative au reviewer quand tous ses feedbacks sont arbitrés.

---

## 26. RLS et garde-fous techniques

- Toute table ou colonne sensible a une **policy RLS explicite** ; lister les policies existantes (`pg_policy`) puis supprimer avant de recréer.
- **Jamais** `SUPABASE_SERVICE_ROLE_KEY` côté client. Dans `/web`, le client admin (bypass RLS) ne sert que les **pages publiques** (`is_public = true`).
- Réutiliser les fonctions helper : `is_platform_superadmin()`, `current_app_user_id()`, `has_workspace_consultant_access()`, `current_member_workspace_id()`, `can_manage_workspace()`.
- **Ancrage technique des permissions** : les suppressions côté base passent par des politiques RLS **DELETE** sur `users`, `invitations` et `workspace_consultants` (migration `supabase/migrations/20260510153751_member_removal_rls_delete_policies.sql`). Les règles de sécurité applicables sont dans `docs/regles-securite-codage.md`.
- Avant toute migration RLS : voir `docs/regles-securite-codage.md` (les 8 règles).

---

## 27. Écarts constatés base ↔ règles (21 décembre 2026)

Constat Supabase + code du 21 décembre 2026, source : entrée **EPIC 3 « à attribuer »** de `docs/backlog.md`. **À arbitrer avant de poursuivre le fil revue** ; sujet touchant les droits → **revue sensible requise** avant plan. Ne pas corriger « au passage ».

1. RLS `roadmap_review_feedbacks` UPDATE autorise `pilote`, `admin` et `consultant` à modifier `codir_status` / `codir_motivation` : **tranché le 21 déc. 2026** — ces trois rôles conservent ce droit technique en soutien du client / d'un CODIR, la méthodologie normale laissant l'arbitrage au CODIR (cf. § 25) ; aucun changement base/écran.
2. Policy UPDATE `roadmap_snapshot_reviewers` laisse le reviewer modifier sa propre ligne, dont `status` → **tranché le 21 déc. 2026** : le reviewer peut seulement démarrer et soumettre sa revue ; le CODIR owner (créateur du snapshot avec rôle `codir`) gère la campagne, avec intervention de dépannage possible du consultant du dossier, de l'admin de l'espace ou du superadmin (précision PO du 21 déc. 2026 ; le `pilote` et les autres `codir` restent exclus) (cf. § 24). Base à resserrer en conséquence.
3. Réaction éditable seulement tant que `reaction_acknowledged_at IS NULL` (base + `canEditFeedback`) → **tranché le 21 déc. 2026** : une réaction reste éditable tant que la revue est ouverte, même après lecture CODIR ; la modifier remet le « lu » à zéro (cf. § 24). Base et écran à aligner.
4. `DELETE` feedbacks réservé superadmin / consultant → **tranché le 21 déc. 2026** : le reviewer peut supprimer ses propres retours en brouillon (avant soumission) ; superadmin et consultant conservent leur droit (cf. § 24). Base à aligner.
5. Table `roadmap_snapshot_review_config` absente : partage des propositions, réponses CODIR et hiérarchie profonde → **tranché le 21 déc. 2026** : non implémentés maintenant, reportés (isolation stricte et 2 niveaux retenus ; la convention de trigramme existe déjà dans la fiche entreprise) (cf. § 24).
6. Pas de timestamps de déduplication des notifications (`invitation_sent_at`, `reviewer_notified_contributions_arbitrated_at`), pas de champ `version` (verrou optimiste) → **tranché le 21 déc. 2026** : implémentation complète **avec plan** avant code — deux emails via Resend (revue soumise au comité ; contributions arbitrées au reviewer, seulement sur `decision`/`proposition_chantier` et une seule fois), déduplication par timestamps ; verrou anti-écrasement **sur chaque contribution uniquement** (plusieurs participants peuvent contribuer en même temps au même jalon/chantier, lignes distinctes) ; notification in-app reportée au backlog `7b.8`.
7. Audit : `snapshot_review_closed` absent ; `audit_reviewer_reopened` limité à `submitted → draft` → **tranché le 21 déc. 2026** : ajouter la trace de fermeture de campagne (`in_review → draft` conservé, `closed_at` renseigné) ; réouverture `submitted → draft` conservée avec trace (le statut participant `closed` n'est pas utilisé ; `closed → draft` accepté en compatibilité sans action écran) (cf. § 24). Base à aligner.
8. Contrainte `codir_status` accepte aussi `noted` → **tranché le 21 déc. 2026** : retirer `noted` ; garder `pending` / `ok` / `nok` / `sous_condition` ; les réactions n'ont pas de statut d'arbitrage (seulement lu / non lu) (cf. § 25). Base et écran à aligner (aucune donnée `noted` existante).

---

## 28. Sources

- `docs/doxa-metier-la-forge-du-changement.md` § 4.2 (rôles), § 4.3 (périmètre BUILD/CODIR, décision 1er nov. 2026 16 h 19), § 5, § 6.5, § 8, § 8.1.
- `docs/# Règles métier — REF-7b.2 Cycle de revue feedback.md` § 1–13 (cycle, feedbacks, isolation, permissions/RLS, arbitrage, notifications, audit).
- Documents fusionnés le 21 décembre 2026 (désormais renvois) : `docs/# Règles métier — Maturity Roadmap.md`, `docs/maturity-roadmap-synthese-evolutions-produit.md`, `docs/proposition-regles-matrice-permissions.md`.
- `docs/backlog.md` EPIC 2 · REF-3, EPIC 3, EPIC 10 · REF-47, EPIC 11 · REF-51, EPIC 16 · REF-89, priorisation « Maintenant ».
- `docs/history/2026-11-03-recette-masquage-revue.md` (écran resserré REF-7b.4).
- `docs/regles-securite-codage.md`, `docs/plan-suite-apres-owasp.md`.
