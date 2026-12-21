# Règles métier — Maturity Roadmap

*Document de référence pour la construction du module Maturity Roadmap de La Forge du Changement. À conserver pour toute évolution future.*

> **Décision du 1er novembre 2026.** Pour le périmètre BUILD/CODIR/transverse, les droits, la Vue décideur et la revue, la référence alignée est [`docs/regles-metier-perimetre-droits-revue.md`](regles-metier-perimetre-droits-revue.md). Elle prime ici partout où ce fichier dit encore l'ancienne formule (notamment §1 bis).

---

## 1. Philosophie du module

La Maturity Roadmap est le **cœur** de l'outil. Elle transforme une intention stratégique (projet BUILD retenu par le CODIR) en réalisations concrètes, datées, sous la responsabilité de directions identifiées.

**Principe directeur** : *« Le processus est plus important que le résultat. »*

Ce n'est pas un outil de reporting. C'est un outil de **dialogue structuré** entre un DG, ses Directeurs et les équipes. La rédaction collective des jalons, les arbitrages sur le RACI, les réactions et réponses sur les points de controverse sont la vraie valeur — plus que la liste finale des jalons elle-même.

**Durée d'une transformation réelle** : 6 mois à 2 ans. L'outil devient la **mémoire vivante** de la transformation.

---

## 1 bis. Périmètre BUILD, CODIR et transversalité

Règle **structurelle** pour éviter les ambiguïtes de périmètre entre directions :

1. **Une roadmap par CODIR** : chaque membre CODIR prépare et porte **sa** roadmap ; elle ne se confond pas avec celle d’un autre CODIR du même workspace.
2. **BUILD disjoints entre CODIR** : tant qu’on n’est **pas** dans une **roadmap transversale** explicite, deux CODIR **ne partagent pas** les **mêmes** projets transformants (BUILD). Les périmètres BUILD sont **disjoints**.
3. **Exception — roadmap transversale** : lorsque la transformation est **volontairement** cross-directions, une roadmap dédiée peut faire porter les **mêmes** BUILD à plusieurs CODIR ; la gouvernance (co‑owners, lancement de revue, reviewers) suit alors les règles **transverses** documentées dans `docs/maturity-roadmap-synthese-evolutions-produit.md` §6 et le backlog.

Toute évolution produit (filtres, RLS, invitations) doit **respecter** cette distinction : pas de double-affectation BUILD « par défaut » hors cadre transversal.

---

## 2. Hiérarchie complète de la structure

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

## 3. Les 4 axes de transformation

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

## 4. Définition rigoureuse du jalon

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

## 5. Caractéristiques d'un jalon

| Attribut | Description |
|---|---|
| **Numéro** | Auto-calculé : 1.1, 1.2 pour axe Processus, 2.1 pour Organisation, etc. |
| **Nom** | Formulé au passé, spécifique, concis |
| **Description** | Texte libre, contexte et enjeux |
| **Date cible** | Mois + année (trimestre calculé automatiquement) |
| **Statut** | À venir / En cours / Réalisé / Bloqué |
| **Responsable** | Porteur opérationnel du jalon (souvent un **manager** ou chef de projet) — exécution et suivi terrain. Champ texte libre. |
| **Décideur** | Valideur **formel** du jalon (souvent un **membre CODIR** ou sponsor « owner ») — arbitrage et validation. Champ texte libre, distinct du responsable. |
| **KPI** | Indicateur de suivi + valeur cible sur le jalon « parent » ; un **jalon miroir** sur l’axe KPI peut être synchronisé automatiquement (même chantier, même échéance, intitulé piloté depuis le parent). |
| **Facette** | Conceptualisation, Formation, Acquisition, Production, Communication, Autre |
| **RACI** | **Pilote** = **une direction** organisationnelle (périmètre RACI), pas une personne — distinct du « Responsable » et du « Décideur ». Impliqué / Informé : autres directions. |
| **Dépendance** | Lien technique optionnel vers un autre jalon (`jalon_dependance_id` en base). **L’UI de saisie a été retirée** : la séquence sur la ligne de chantier porte la dépendance narrative ; la colonne reste pour réversibilité / usages futurs. |
| **Note de contexte** | Texte libre pour les points spécifiques |

---

## 6. Macro RACI (3 niveaux + Décideur)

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

### Contrainte technique
Un seul PILOTE par jalon (contrainte unique en base).

---

## 6 bis. Validation décideur = jalon de gouvernance

- La **validation décideur** ne se résume pas à un simple clic technique: elle matérialise une **revue de gouvernance** (échange avec le N-1, arbitrage explicite, traçabilité).
- L’action de validation impose une **date de revue** et un **commentaire de décision**.
- Le retrait de validation impose un **motif de retrait**.
- L’historique est consultable via `audit_events` (date/heure, action, acteur, commentaire ou motif).

### Distinction métier à conserver

- **Responsable**: porteur opérationnel qui exécute et suit.
- **Décideur**: valideur formel du jalon de gouvernance.
- **Pilote (RACI)**: direction organisationnelle transverse responsable de la coordination RACI (ce n’est pas une personne).

---

## 7. Maille temporelle

**Unité de positionnement** : mois + année

**Unité d'agrégation** : trimestre (calculé automatiquement à partir du mois)
- Mois 1-3 → Q1
- Mois 4-6 → Q2
- Mois 7-9 → Q3
- Mois 10-12 → Q4

**Horizon pertinent** : 1 an glissant maximum. Poser des jalons à plus d'un an à la maille trimestre serait antinomique de la dynamique agile de transformation — la roadmap doit pouvoir s'adapter au fil des réalisations et des évolutions de contexte.

---

## 8. Règles de pilotage

### Enchaînement logique
Les jalons d'un même axe dans un chantier doivent se succéder dans un enchaînement logique. Chaque jalon succède au précédent en racontant le cheminement dans le temps.

### Statut piloté manuellement
Le responsable déclare lui-même le passage d'un statut à l'autre. Pas de déclenchement automatique.

### Dépendances inter-jalons
La **séquence de jalons** sur une ligne de chantier exprime déjà l’enchaînement logique. Une **dépendance explicite** entre jalons peut rester stockée en base (`jalon_dependance_id`) pour réversibilité ou usages avancés, mais **n’est plus proposée dans l’interface** de détail jalon (simplification UX, décision produit 2026).

### Alerte surcharge (règle future)
Si une direction est RACI Pilote ou Impliquée sur trop de jalons simultanés sur un même trimestre, une alerte est déclenchée.

---

## 9. Dialogue structuré — Réactions et réponses (phase future)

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

## 10. Exemples concrets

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

## 11. Philosophie de construction de la roadmap

**Être réaliste dans le timing** : prendre en compte la saisonnalité et la capacité du service à absorber les actions découlant des jalons.

**Rendre compte du cheminement dans le temps** : chaque jalon doit succéder au précédent dans un enchaînement logique.

**Capturer toutes les facettes** du chantier (voir section 4).

**Identifier des indicateurs simples** : capacité à mesurer ou observer l'indicateur + facilité d'accès aux données.

**Accepter que la roadmap évolue** : au fil des réalisations et des évolutions de contexte, les jalons peuvent être décalés, reformulés, ajoutés, retirés. La roadmap n'est pas gravée dans le marbre.

---

## 12. Différenciation vs Excel / outils classiques

Ce que la Maturity Roadmap apporte qu'un tableur ne peut pas faire :

| Tableur | Maturity Roadmap |
|---|---|
| Vue statique | Mémoire vivante sur 6 mois – 2 ans |
| Un fichier par direction | Vue consolidée multi-directions |
| Pas de dialogue | Réactions/Réponses horodatées |
| Pas de dépendances visuelles | Chemin critique entre jalons |
| Pas d'alerte | Surcharge RACI détectée auto |
| Pas de traçabilité | Journal des décisions et arbitrages |
| Statut déclaratif local | Statut consolidé multi-acteurs |

---

## 13. Ressources de référence

- **Atelier Fouquet's 7 juin 2018** — Y. Hedef & S. Lachaux — « Élaboration des jalons par projet »
- **Missions BEL Algérie 2016-2019** — Maturity Roadmaps DAF / DRH / DSI / DC / SC
- **Historique de conversation Claude du 17 avril 2026** — 117 pages de raisonnement méthodologique
- **Document régles permissions** — `docs/proposition-regles-matrice-permissions.md`

---

*Document créé le 18 avril 2026. À mettre à jour au fil des évolutions méthodologiques et des retours d'usage.*