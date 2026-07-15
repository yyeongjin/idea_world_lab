<!-- multilingual-docs: source=README.md lang=fr hash=77534edf6e4bf32f735beb13789ab959fd586602bdac87e61301214d73d87d84 -->

# Idea World Lab

[Coréen](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et documentant Godot, la collecte de données et la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, il a commencé comme un dépôt pour créer des jeux. Je voulais implémenter des scènes que je souhaitais essayer dans la vie réelle, comme une simulation d'agriculture, à l'intérieur d'un jeu.

Maintenant, ce processus s'est élargi pour mieux comprendre Godot, expliquer le code Godot, le corriger et créer des outils de transformation. En fin de compte, je veux créer le `idea_world` que je désire, en me basant sur cette expérience et ces outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n'est pas simplement un endroit où les idées surgissent et s'écoulent, mais un espace de travail où je consigne les expériences, les rétrospectives, l'architecture, la collecte de données, la préparation de l'entraînement de modèles et les orientations de développement de jeux nécessaires pour créer `idea_world`.

Ce n'est toutefois pas un dépôt destiné à ressembler à un produit fini. Il inclut les expériences échouées et les jugements hésitants, servant d'espace où je consigne la manière dont je réfléchis et corrige les choses.

## Nature du projet

Ce projet ne veut pas se limiter à un exemple RAG simplement copié à partir de la documentation de Godot. Nous collectons des données basées sur la documentation officielle, préservons le texte original, séparons les rôles des tableaux, faisons correspondre les sources, ajoutons un validateur et enregistrons le flux de production en vérifiant les échecs avec un débogueur.

Les documents officiels de Godot et les assets externes dans le dépôt respectent leurs licences d'origine et sont signalés séparément. Les rétrospectives, diagrammes, captures d'écran, flux de validation, ordre des explications et enregistrements de conception d'outils sont des travaux que nous avons créés nous‑mêmes.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Nous voulons apprendre et partager au sein de l'écosystème open‑source, tout en laissant clairement les sources et le contexte des échecs et des flux de conception que nous avons vécus.

Les licences et les sources externes sont détaillées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Jeu que nous voulions initialement créer

Le premier jeu qui nous est venu à l’esprit était une simulation d’agriculture. Nous voulions reproduire dans le jeu le calme ressenti dans Stardew Valley, la sensation de vivre tranquillement à la ferme, une vie difficile à réaliser immédiatement dans la réalité.

Aujourd’hui, nous nous concentrons d’abord sur la création d’un modèle et d’outils Godot pour mieux réaliser ce jeu, plutôt que sur la production du jeu lui‑même. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour devenir un travail de base nécessaire à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle de Godot et conversion en JSONL
- Organisation des justifications de la migration de Godot 3 → Godot 4
- Conception d’un jeu de données pour l’explication et la conversion du code Godot
- Expérimentation des flux d’appel du Retriever, du Validator et du LLM
- Création d’outils et de modèles pouvant être reconnectés ultérieurement à la production du jeu

## Flux de développement/automatisation

- **LLM** : Expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication du code et de génération de données de migration.
- **Revue PR IA** : En plus de l’application GitHub CodeRabbit, nous importons le workflow qwen‑code, le personnalisons à notre goût et testons le flux qui laisse des commentaires sur les PR.
- **API de revue PR IA** : Initialement interrompue à cause du coût, nous avons changé de voie en utilisant openai/gpt‑oss‑120b:free du niveau gratuit d’OpenRouter et nous réessayons.
- **CI statique** : GitHub Actions + ESLint
- **Score du code** : Évaluation automatique CodeFactor de A à F
- **Assets** : Examen d’actifs gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 15 juillet 2026

- Aujourd'hui, j'ai travaillé dans le bus qui monte à Séoul.
- En me basant sur le document d'analyse du code `Qwen Validation Debugger` rédigé le 13 juillet, j'ai revu depuis le début la classification, la génération de code composite, la génération de JSONL et le flux de validation.
- En analysant, j'ai identifié les problèmes suivants :
  - L'explication de l'étape de classification `common`/`separate` était directement reprise dans l'entrée de génération de code, ce qui pouvait mêler une syntaxe de version incorrecte comme base factuelle pour l'étape suivante.
  - Le code composite généré n'était pas vérifié pour savoir s'il était réellement analysé par le moteur Godot, ce qui permettait à une syntaxe propre à Godot 4 d'apparaître dans du code Godot 3 et de passer à l'étape suivante.
  - Il était difficile de garantir que le code généré indépendamment pour chaque version conservait les mêmes fonctions, flux d'entrée, cibles et résultats.
  - Le type de champ et la structure imbriquée des réponses JSONL n'étaient pas suffisamment restreints, ce qui pouvait produire des formes différentes du schéma existant.
  - La génération de JSONL négatif pouvait inclure le code actuel, entraînant le modèle à réutiliser directement les preuves du code actuel.
  - Lorsque les slots étaient d'une version différente ou qu'aucune preuve directe préalable n'existait, le modèle pouvait produire un « oui » erroné.
  - Les restrictions de nouvelle tentative et les contraintes de réponse structurée étaient insuffisantes pour distinguer les erreurs HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Plutôt que de corriger uniquement les invites, j'ai estimé qu'il fallait reprendre le flux fondamental, et j'ai rédigé un nouveau document définissant l'ordre d'entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- J'ai reformulé l'objectif du `Qwen Validation Debugger` : vérifier l'E2E avec des données synthétiques avant de créer le récupérateur et le validateur réels.
- J'ai séparé les résultats de classification de l'entrée de génération du code composite afin que les explications du modèle de classification ne se mélangent pas avec la génération de code Godot 3/4.
- J'ai amélioré le processus pour que le code composite généré soit immédiatement vérifié avec `--check-only --script` du moteur Godot 3/4, au lieu de le laisser uniquement au jugement du modèle Qwen.
- J'ai modifié la génération de JSONL négatif pour qu'elle ne copie pas le code actuel, en sélectionnant dynamiquement d'autres éléments de test et en vérifiant après génération si des preuves directes se chevauchent.
- J'ai ajouté une validation du schéma JSONL existant (champs obligatoires, types, enum et présence de champs supplémentaires) et j'ai déplacé les jugements pouvant être déterminés uniquement à partir de la version et de la preuve textuelle directe avant l'appel du modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- J'ai relié le domaine `ideaworldlab.com` acheté chez Cloudflare au projet Vercel, complété la vérification DNS et obtenu le certificat HTTPS.
- J'ai configuré la base SEO/GEO afin que les pages extraites du README et des docs soient automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD, sans devoir enregistrer chaque document individuellement.
- J'ai enregistré un sitemap dynamique contenant le coréen, l'anglais, le japonais, le chinois, le portugais (Brésil), l'espagnol, le français, l'allemand, le russe et `x-default` dans Google Search Console, et confirmé que 1 074 pages de `ideaworldlab.com` étaient reconnues correctement.
- Inscription sur Google, Bing, Naver et Yandex.
- Baidu a été exclu car l'inscription nécessite un numéro de téléphone chinois et des informations régionales chinoises.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le convertisseur Markdown → JSONL, j'ai porté le nombre de documents officiels convertis de 1 260 à 1 281.
- J'ai poursuivi les enregistrements du `Qwen Validation Debugger` de la 33ᵉ à la 35ᵉ entrée.
- L'inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont cumulés, entraînant un burnout important et le besoin de changer d'espace de travail et de méthode.
- J'ai rédigé un document d'analyse de la structure du code pour distinguer si le problème du `Qwen Validation Debugger` venait de l'invite, du code ou de la génération : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd'hui, je me suis seulement occupé de la synthèse du `Qwen Validation Debugger`.
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- J'ai déployé l'application de journal de développement multilingue sur Vercel en production.
- Lien de déploiement : [https://ideaworldlab.com](https://ideaworldlab.com)
- Le déploiement a commencé avec le domaine par défaut de Vercel, puis le lien officiel a été remplacé par le domaine personnalisé.
- Avec le convertisseur Markdown → JSONL, j'ai porté le nombre de documents officiels convertis de 1 230 à 1 260.
- Le 11, j'ai introduit un pipeline de traduction automatique.
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Nous avons fait passer la collecte de la conversion du document officiel JSONL via le **Markdown → JSONL Converter** de 1 180 à 1 230 éléments.
- Le pipeline de traduction multilingue a pris plus de retard que prévu, ce qui pourrait allonger le temps nécessaire à la stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que nous avons établis sont les suivants.

**Critères de structure des documents :**

- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue doivent être des codes standard tels que `ja`, `zh`, `pt-BR` et non des codes arbitraires comme `jp` ou `ch`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à partir de la racine.
- Les modifications du `README.md` ne doivent pas être propagées par erreur aux fichiers sous `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués (ex. : éviter `docs/ko/en`).
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

**Critères pour les liens et les chemins :**

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également ajustés selon la langue cible.
- Les chemins d’image, les liens de sous‑répertoire et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de naviguer ou de basculer vers le document de la langue correspondante.

**Critères de synchronisation automatique :**

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans les autres langues.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Si un fichier spécifique de `docs/ko` est modifié, seuls les fichiers correspondants dans les autres langues sont marqués pour régénération.
- On ne traduit pas tout à chaque fois depuis le début.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers en échec sont retirés et ne seront recréés qu’au prochain run.
- Les dossiers de langue déjà à jour, détectés via un simple fichier de version ou un comptage de fichiers, sont ignorés.
- Le fichier de version utilise un format simple comme `v1` ou un numéro, plutôt qu’un JSON/hash complexe.

**Critères de traitement de la traduction :**

- La traduction est testée avec l’API réelle.
- Aucun traitement « mock » de succès n’est utilisé.
- La taille des chunks est définie en fonction des limites officielles de contexte/sortie du modèle.
- Il est plus important de tronquer la sortie de traduction pour qu’elle ne dépasse pas `max_tokens` que le contexte d’entrée.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de cette vérification sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) avant d’être retraduites/re‑vérifiées.
- On évite une architecture où tous les chunks sont assemblés puis vérifiés une seule fois à la fin.

**Critères de vérification :**

- Vérifier que le texte coréen n’est pas resté dans le résultat traduit.
- Vérifier que les espaces n’ont pas disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les titres sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

**Critères de journalisation des échecs :**

- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Enregistrer dans les logs les en‑têtes de réponse, le corps, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

**Critères d’utilisation de l’API NVIDIA :**

- Le pipeline de traduction est testé en se basant sur l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4 096 tokens.
- Même si l’on peut fournir de gros contextes, la limite de sortie peut tronquer la traduction ; le critère réel est donc la restriction de sortie à 4 096 tokens.
- On vise 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

**Critères de codage en dur :**

- Utiliser des règles structurelles telles que `docs/<lang>`, les marqueurs, les expressions régulières de lien, le parsing des fences de code, etc.
- Ne pas remplacer ou supprimer arbitrairement des mots spécifiques.
- Ne pas supprimer arbitrairement `example.com`.
- Ne pas enregistrer chaque fichier de documentation individuellement via son chemin.
- Ne pas forcer la substitution de formulations ou de mots spécifiques.

**Critères opérationnels :**

- Examiner à la fois les GitHub Actions et les runners auto‑hébergés Mac.
- Même sur Mac, le flux doit se terminer par un commit/push automatique.
- Offrir une visibilité similaire à GitHub Actions sur l’avancement.
- Permettre de voir dans les logs quels langages/fichiers/chunks sont en cours de traitement.
- Consigner clairement le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement.

**En dehors de la traduction, nous avons découvert récemment un document intéressant.**

- Voir le fichier **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**
- Même sans clé API, on peut appeler l’API avec `curl` et obtenir une réponse texte ; la génération d’image semble également supportée.
- Cela pourrait permettre d’expérimenter sans créer de clé API ni craindre de facturation.
- Nous avons d’abord développé un petit prototype avec cela, et nous l’étendrons davantage avant de le publier.

- Nous avons réorganisé la structure JSONL des slots de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification de code, donc on conserve des slots séparés pour le code Godot 3, le code Godot 4 et les explications non liées.
  - Au lieu de créer des JSONL distincts `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les combine dans un même JSONL servant de base de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « oui » pour le code Godot 3 et « non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion non liée sont : « non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : **[docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)**

### 8 juillet 2026

- Conversion Markdown → JSONL : collecte de la documentation officielle passée de 1074 à 1180 entrées
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie de l’IA, d’astronomie et de diverses hypothèses ; j’ai eu l’impression que ma pensée s’est largement élargie
- En conversant avec ce camarade de SSAFY sur le thème « L’IA ne sera-t‑elle pas identique à l’humain ? », nous avons mis côte à côte l’apprentissage de l’IA et celui de l’humain
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA enfant, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les météorites, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il faudrait donc un écosystème d’IA avec des philosophies et des capacités différentes
  - La perte de mémoire ou la démence chez les personnes âgées peut être comparée aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour l’humain
- J’ai rapidement consulté les références partagées par le camarade de SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant de tester le site de documentation Docusaurus directement dans le navigateur
  - Article Meta Astryx de DesignCompass : article sur le système de conception basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il s’agit d’un système de conception conçu pour être compris et utilisé facilement par les agents de codage IA
- Le README grossit de jour en jour, et j’ai estimé que la revue de PR Qwen pouvait ne pas saisir le contexte réel du code en se concentrant sur le texte du README
- J’ai modifié le workflow de revue de PR Qwen pour exclure `README.md` des entrées de revue
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 à l’entrée 32
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme neuf sites multilingues sur Vercel ?
- C’est encore une réflexion à envisager après l’introduction du programme de traduction ; pour l’instant, je la consigne comme note d’idée
- Conversion Markdown → JSONL : collecte de la documentation officielle passée de 1040 à 1074 entrées
- J’ai poursuivi le `Qwen Validation Debugger` de l’entrée 22 à l’entrée 23 uniquement
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md)
- Conversion Markdown → JSONL : collecte de la documentation officielle passée de 950 à 1040 entrées
- Le `Qwen Validation Debugger` a enregistré les entrées 11 à 22 après la 10ᵉ
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai fait le point
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais je trouve que le ton très restrictif ne correspond pas à la nature du dépôt
- Cette occasion m’a incité à rédiger une rétrospective pour faire le point sur moi‑même
- Conversion Markdown → JSONL : collecte de la documentation officielle passée de 850 à 950 entrées
- La plupart des modèles d’endpoint gratuits de NVIDIA ont une limite de `max_tokens` d’environ 4096, ce qui a été confirmé lors des tests du pipeline de traduction
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- Attaché à mes travaux, j’ai créé un fichier de licence pour protéger le code, la documentation et les données du dépôt
- La licence racine s’applique à mes créations originales, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer le ton et de me concentrer sur les sources et les mentions légales
- Je prévois bientôt une grande opération de nettoyage : regrouper roadmap, rétrospectives, journaux d’observation et enregistrements d’implémentation en un seul document
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai temporairement placé des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à l’ensemble des neuf langues nécessitera des tests supplémentaires
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via Instagram Reels que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`
  - Au moment d’aujourd’hui, le filtre « Free Endpoint » répertorie 78 endpoints gratuits
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données Godot
- Étant donné la quantité croissante de documentation, je prévois de mettre en place un système de traduction automatique
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues
  - Ce flux de traduction automatique est déjà testé dans un dépôt privé
  - Le pipeline de traduction utilisant l’API des modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub
  - Une fois totalement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues
- Conversion Markdown → JSONL : collecte de la documentation officielle passée de 737 à 850 entrées
- Avec le `Qwen Validation Debugger` créé le 30 juin, j’ai validé les 10 premières des 50 cases de test
  - Dans le cas 1, le système a considéré comme « oui » un autre candidat d’explication de code dans `docs_chunks` en le traitant comme preuve
  - Dans les cas 3, 4 et 7, des justifications de migration basées sur Godot 3 ont été acceptées comme « oui » même lorsqu’elles concernaient du code Godot 4
  - Dans le cas 8, un candidat `docs_chunks` sur un sujet similaire a été accepté comme « oui » malgré une divergence avec le comportement réel du code
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons l’amélioration vers une reformulation du prompt de validation afin qu’il évalue plus précisément la relation entre le code actuel et les candidats JSONL
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Pas de rétrospective séparée
- Conversion du document officiel en JSONL avec Markdown -> JSONL Converter, le nombre d'éléments collectés est passé de 655 à 737
- Pour le moment, je prévois de publier chaque jour un bref enregistrement de collecte de cette manière plutôt que de grandes implémentations
- La collecte n'est effectuée que lorsque RunPod est en marche

</details>

<details>
<summary>juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde, je n’ai pas pu bien dormir à cause du visionnage et je n’ai pas pu faire beaucoup de travail
- La conversion Markdown → JSONL de `localhost:8501` est actuellement confirmée jusqu’à environ 655 éléments
- Aujourd’hui, je me suis concentré sur la création et le raffinement d’un outil de débogage de tests de validation plutôt que sur une grande collecte/formation
- J’ai élaboré une stratégie pour l’outil de débogage de tests de validation et implémenté l’outil web séparé `Qwen Validation Debugger`
  - Le chemin d’exécution est `tools/qwen-validation-debugger`
  - La commande d’exécution locale est `npm run validation-debug:debug`
  - L’adresse de base est `http://127.0.0.1:8520/`
- Le 28 juin, j’ai créé manuellement des morceaux de code Godot et des JSONL avec le chatbot Qwen, puis effectué une validation « Oui / Non » à la main
  - Cette méthode a permis de vérifier la faisabilité, mais à mesure que le nombre d’éléments augmente, les copier‑coller et les comparaisons de résultats deviennent excessifs
  - En particulier, il faut tester les trois tables `docs_chunks`, `api_mapping`, `label_prototypes` ; si c’est une syntaxe commune, 6 slots sont nécessaires, et si les versions sont séparées, 12 slots sont requis, rendant la gestion manuelle très complexe
- L’outil charge 50 éléments de test Godot en échantillon et demande à Qwen d’étiqueter d’abord chaque élément comme syntaxe commune ou séparée entre Godot 3/4
  - Si c’est une syntaxe commune, un code commun est généré
  - S’il y a une différence de version, le code Godot 3 et le code Godot 4 sont générés séparément
  - Ensuite, les slots JSONL sont automatiquement constitués pour chaque table
- J’ai confirmé à nouveau qu’on ne peut pas simplement regrouper `docs_chunks`, `api_mapping`, `label_prototypes` sous le même « Oui/Non »
  - `docs_chunks` constitue la justification de la description du code, donc si le code correspond directement, c’est « Oui »
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune correspond à « Non »
  - Ainsi, les noms de slots sont divisés en `Justification de description`, `Description non pertinente`, `Conversion nécessaire`, `Déjà appliqué`, `Commun/Inutile`, `Conversion non pertinente`
- En développant l’outil, la plus grande modification a été la séparation du `code de génération JSONL` et du `code cible de validation`.

- Au départ, les JSONL créés avec le code Godot 3 étaient validés uniquement avec le code Godot 3, et ceux créés avec le code Godot 4 étaient validés uniquement avec le code Godot 4.
  - Mais en pratique, il faut vérifier que le JSONL basé sur Godot 3 donne bien « non » lorsqu’il est utilisé avec le code Godot 4.
  - Ainsi, chaque slot possède désormais des boutons séparés « validation du code Godot 3 » et « validation du code Godot 4 », et les résultats sont enregistrés séparément.
- Après avoir créé l’outil, la productivité du développement a considérablement changé
  - Auparavant, il fallait demander à Qwen le code et le JSONL à chaque fois, les coller dans le prompt pour les valider, puis comparer mentalement la réponse attendue.
  - Maintenant, la sélection d’éléments, l’étiquetage, la génération de code, la génération de JSONL, la validation croisée Godot 3/4 et la consultation du prompt/brute réponse se font sur un même écran.
  - Plutôt que de simplement produire rapidement en grande quantité, le plus important est de ne plus se perdre sur les critères de génération et les codes de validation.
  - En répétant les 50 cas de test, l’état à retenir par l’utilisateur diminue, ce qui permet de repérer les schémas d’échec plus rapidement.
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, dans quel ordre les créations/validations de JSONL sont appelées, et comment le prompt de validation ainsi que le prompt de requête sont construits.
  - La réponse attendue est fixée selon l’étiquetage et la nature du slot, afin que le critère « oui »/« non » ne prête pas à confusion.
  - Les résultats s’affichent immédiatement par slot, ce qui permet de voir très rapidement quelle combinaison de code et de JSONL a échoué.
  - Même si un échec est dû au prompt, le prompt utilisé reste visible à l’écran, ce qui facilite la correction ultérieure.
- L’outil étant désormais suffisamment avancé, nous prévoyons de ralentir le rythme, de privilégier l’affinement progressif des critères de validation plutôt que d’augmenter la quantité de façon précipitée.
- Document de suivi : [Stratégie et journal d’implémentation du débogueur de validation Qwen](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de choisir quel flux parmi les différentes alternatives de recherche/validation adopter
  - En gardant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche full‑text PostgreSQL, l’embedding, le reranker et le validateur Qwen direct‑evidence
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `Oui`/`Non` étaient rassemblés comme matière de décision
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, la stratégie F a été priorisée
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis Qwen vérifie si le JSONL trouvé constitue une preuve directement applicable au chunk de code actuel
  - La prochaine validation sera réalisée avec Qwen en testant 50 exemples pour chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, on répartira environ 50 échantillons entre des cas pertinents et non pertinents, afin d’observer comment les réponses `Oui` et `Non` se différencient
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur Qwen direct‑evidence accepte ou rejette le JSONL comme preuve directement applicable au chunk de code
  - En procédant manuellement, la quantité de tests réels s’avère bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, chaque item nécessitant la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un chunk de code Godot, puis les données attendues `Oui`/`Non` pour chaque table, on les combine avec le prompt + le code de test + les 6 données, afin d’observer comment le modèle répond
  - Si la fonction n’est pas commune, il faut créer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faut consigner manuellement le résultat true/false de chaque cas
  - Nous avons donc jugé impossible de terminer les 50 items en une journée et avons limité l’objectif d’aujourd’hui à **5 items**
  - Après avoir rempli les 5 items, nous passerons d’une simple augmentation du nombre de tests à une analyse préalable des schémas de réponses `Oui`/`Non`
  - En pratique, nous avons traité 5 items sur les 50 prévus
  - Même avec seulement 5 items, nous avons observé que le flux de réponses différait entre le JSONL généré à partir de Godot 3 et celui de Godot 4
  - En particulier, pour du code avec différence de version, le JSONL basé sur Godot 3 peut produire `Oui` lorsqu’il examine du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL de Godot 4 peut donner des résultats ambigus sur du code Godot 3 si les chaînes source/target sont mélangées
  - Ainsi, à partir du prochain test, il ne s’agira plus seulement de vérifier si les 6 réponses sont `Oui/Non`, mais d’abord de distinguer syntaxe commune vs différence de version, puis d’enregistrer séparément la version de génération du JSONL et la version du code testé
  - Ce processus montre qu’il ne suffit pas de modifier le prompt de validation ; il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion officielle Markdown → JSONL se poursuit ; à ce jour, environ 600 sur les 1 570 Markdown ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot code JSONL correspondance de preuves test checklist](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Retriever alternative de recherche ChatGPT note](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Retriever document de décomposition d'alternative de recherche](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A actuel full-text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) que j'avais écrit le 26, j’ai jugé que la cohérence globale du document faisait défaut
  - Au lieu d’ajouter simplement du contenu, il me semble nécessaire de créer, au 27, un nouveau document qui réorganise le même sujet
  - J’ai donc rédigé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initialement rédigé contenait beaucoup de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées
  - J’ai ensuite réorienté le document en fonction des retours du PR
  - J’ai modifié la forme pour indiquer, dans les entrées développées avec `# <chemin relatif>`, quel fichier et quelle ligne sont transmis au parseur AST
  - En me basant sur des plages de lignes réelles, comme E020‑E034 dans `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping`, `label_prototypes` sont recherchés de la même façon, sans traitement spécial, et les candidats sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la façon dont les entrées et sorties se connectent, afin d’éviter que l’IA ne modifie les plages ou ne se perde dans des explications abstraites
  - Feuille de route : [Flux de suivi des lignes du code source à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement les entrées du projet Godot
  - L’entrée du projet, développée avec `# <chemin relatif>`, est découpée fichier par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont des chunks directs
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et leur exclusion ainsi que la raison sont affichées à l’écran
- J’ai ajouté une interface de débogage par chunk
  - Sous chaque chunk, j’ai placé les boutons **Recherche docs_chunks**, **Recherche api_mapping**, **Recherche label_prototypes**, **Validate JSONL**
  - Au lieu d’une case à cocher globale, chaque recherche s’effectue directement sous le chunk concerné
  - L’entrée du Retriever montre uniquement `{ "chunkText": "..." }`, en excluant le chemin, le numéro de ligne et le prompt
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- En utilisant réellement le débogueur web, j’ai corrigé les problèmes rencontrés
  - J’ai supprimé le chargement automatique d’un exemple de code Godot au démarrage de la page
  - Même après un nouveau téléchargement du même fichier/dossier, l’événement `change` du navigateur se déclenche de nouveau ; pour cela, la valeur de l’input d’upload est vidée au clic
  - J’ai ajouté `cache-control: no-store` aux réponses de fichiers statiques afin d’éviter que d’anciens scripts JS restent en cache
  - J’ai protégé l’appel `client.end()` pour que le nettoyage s’exécute en toute sécurité même si la création/connexion du client PostgreSQL échoue
- J’ai consigné le résultat de l’implémentation dans un document séparé avec captures d’écran
  - Journal d’implémentation : [Source Flow Debugger implementation log](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Capture d’écran : [Source Flow Debugger – Vue d’analyse Godot](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk semble suffisante ; l’étape suivante sera de déterminer comment exécuter réellement la recherche en base de données
  - Il faut vérifier, à partir de `chunkText` uniquement, quels candidats JSONL reviennent depuis `docs_chunks`, `api_mapping` et `label_prototypes`
  - Il faut aussi définir, lors de la validation Qwen, comment juger si le JSONL trouvé correspond réellement au chunk actuel et s’il doit être rejeté
- Avant d’ajouter la recherche DB, j’ai expérimenté avec GPT en créant des chunks Godot de démonstration et des JSONL pertinents ou non, afin de tester les prompts de correspondance
  - Au départ, en demandant simplement « Ce JSONL contient‑il le code source ? Répondez oui/non », les deux types de JSONL recevaient la réponse « oui », ce qui était problématique
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne/code source réel
  - En évitant les similarités lexicales larges ou les connaissances pré‑existantes du LLM sur Godot, et en ne regardant que les chaînes présentes dans le JSONL, les JSONL pertinents donnent « oui » et les non pertinents « non »
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL recherché contient‑il une preuve textuelle correspondant exactement au chunk actuel », et non pas se baser sur une similarité sémantique vague
  - Journal d’observation : [Sélection du dépôt de test basé sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Journal d’observation : [Prompt de correspondance des preuves JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je prévois de créer plusieurs ensembles de démonstration de chunks Godot avec des JSONL pertinents ou non, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet le prompt et le code source au parseur AST
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé pour indiquer l’intention d’analyse et orienter le Retriever/LLM
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source
  - Le Retriever doit rechercher dans la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier
  - Le document rédigé aujourd’hui devra être revu demain ; il faut surtout vérifier que les frontières entre fragments AST, chunks directs, requêtes Retriever et métadonnées de trace restent cohérentes dans le texte
  - Feuille de route : [Flux du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Dans le pipeline d’analyse du code source de Godot, j’ai réorganisé le rôle de `docs_chunks`, `api_mapping` et `label_prototypes`
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des fragments AST/code et des prompts, on élimine les preuves non pertinentes, puis on crée le JSONL de description.
  - `api_mapping` stocke comment les noms de fonctions, de classes et de symboles ont changé de Godot 3 à Godot 4.
  - `label_prototypes` conserve les modèles de transformation lorsqu’il ne s’agit pas seulement d’un changement de nom, mais d’un changement complet du mode d’utilisation de la fonction, de la composition des arguments et du schéma d’appel.
- J’ai structuré l’analyse du projet GitHub ou du système de fichiers local par fragments AST/code, l’appel du Retriever nécessaire, puis l’invocation à la demande de Qwen 3.6
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les changements de mode d’utilisation/patterns d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.
  - Les résultats de recherche du Retriever par fragment, les vérifications LLM et les validations réussies sont stockés dans un flux JSONL/score DB.
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, la base ne sert que de dépôt des résultats de jugement avant la classification du système de fichiers.
  - Par la suite, les systèmes de fichiers classés serviront de source pour concevoir le SFT et le DPO.
  - En documentant la méthode de classification LLM, j’ai constaté que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown au lieu du document complet ; j’ai corrigé cela pour transmettre le Markdown entier comme prévu.
  - Cette journée a rappelé que la documentation n’est pas seulement un enregistrement, mais un processus de validation du comportement réel du code.
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, j’ai observé que l’état précédent n’était pas réinitialisé et que la conversion reprenait là où elle s’était arrêtée.
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification déjà obtenus sont réutilisés et le traitement reprend à partir du même fichier.
  - Pour les conversions longues, il est nécessaire de configurer une alerte permettant de détecter tôt une interruption ou une indisponibilité du serveur RunPod.
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration locale PostgreSQL pour le classificateur RAG de la documentation officielle de Godot
  - Organisation pour lancer un conteneur `pgvector/pgvector:pg16` via Docker Compose.
  - La colonne `payload` de la base de données est alignée avec les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour les recherches keyword/exact.
  - La colonne `embedding` reste vide ; l’index vectoriel réel sera créé après la définition de la dimension du modèle d’embedding, via une migration séparée.
  - Documentation de la configuration : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la base locale
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la base, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL.
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)
- Récit des raisons pour lesquelles le dépôt a d’abord été rendu public puis rendu privé, et réflexion sur la publication
  - J’ai hésité à publier à cause d’un manque de confiance en mes compétences, mais je pense que partager les notes peut aider d’autres personnes et accélérer ma propre progression.
  - J’avais prévu de déployer un endpoint LLM local sur un environnement Oracle Cloud 24 GB VRAM afin d’automatiser les workflows GitHub/les revues PR, mais j’ai mis ce projet de côté à cause de la perte du compte Oracle Cloud et de la complexité de la configuration RunPod.
- Travail restant aujourd’hui : se concentrer sur la conversion d’environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la base locale
  - La conversion d’un seul fichier prend plus de temps que prévu, donc il n’est pas certain de pouvoir tout terminer aujourd’hui.
  - D’après les logs actuels, 39 fichiers sont marqués `done` et 4 `deferred`, soit 43 fichiers traités en ≈ 1 h 09 min.
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion des 1 570 fichiers estimés nécessiterait environ 42 heures.
- Planification des vérifications à poursuivre demain et après‑demain (probablement pas de temps disponible)
  - Injection du JSONL déjà généré dans PostgreSQL local et vérification de la capacité de recherche.
  - Selon le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), exécuter un petit test : script Python → parseur source → AST Parser → Retriever → evidence JSONL → appel API Qwen 3.6.
  - Vérifier ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire toute l’architecture Godot LLM/RAG/SWE Agent  
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller les repères globaux  
  - J’ai jugé qu’il fallait d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape  
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et revu
- J’ai structuré le schéma et l’architecture du classificateur RAG de la documentation officielle de Godot dans le document principal de la feuille de route  
  - Définition des critères de conversion des sources Markdown de `outputs/godot_docs_full/pages` en JSONL  
  - Documentation du brouillon des tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation  
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6  
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre d’un convertisseur Markdown → JSONL  
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables  
  - J’ai indiqué qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte  
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII transformés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte  
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café et aujourd’hui je me sens très mal, ce qui m’a empêché de coder correctement  
- J’ai supprimé tous les livrables de chunking/RAG post‑traitement créés le 17 juin à partir de la ligne de base  
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping supprimés  
  - Les scripts de brouillon de chunking/post‑traitement/validation ainsi que le brouillon initial du chat/index RAG ont également été supprimés  
  - `work/godot_rag/` est laissé vide pour ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de ce nettoyage en rétrospective  
  - J’ai jugé que le problème venait du fait d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle  
  - L’objectif de couvrir l’ensemble de la documentation officielle de Godot a dérivé vers un “MVP API clé” choisi arbitrairement par le LLM, avec des directions codées en dur et sur‑renforcées, ce qui a pollué le processus  
  - J’ai indiqué qu’il y avait eu des cas où ChatGPT/Codex, sans que je le demande, réduisait la portée ou supposait une réponse avant la fin d’une étape, générant ainsi des livrables prématurés  
  - J’ai conclu que lorsque les productions du LLM, les candidats regex, les références officielles et les règles approuvées par l’utilisateur se mélangent, on ne peut plus les utiliser comme critères pour les labelliseurs ou les classificateurs RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle  
  - La couche d’analyse statique est insuffisante  
  - Aucun mécanisme de validation basé sur l’AST/parseur GDScript  
  - Le graphe de dépendances des projets Godot est faible  
  - La validation d’exécution/syntaxe est insuffisante  
  - La taxonomie des labels reste grossière  
  - La distinction de provenance entre les productions du LLM et les réponses validées est faible  
  - La conception de la prévention des fuites de données et de la déduplication est insuffisante
- J’ai réorienté la prochaine étape vers l’analyse de la source `godot_docs_full`  
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`  
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown  
  - En fonction de la structure de la documentation officielle de Godot, il faudra redéfinir quel type d’unité de chunk (par page, par section, par membre d’API) utiliser  
  - J’ai noté qu’il faut d’abord définir les critères du rapport de validation avant de procéder au chunking
- Rétrospective du développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un apprentissage Q&A simple mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - On estime qu’une simple instruction Q&A ne suffit pas à gérer des requêtes de type « crée une carte » au niveau d’un projet complet  
  - Un véritable agent de codage doit suivre une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Les mots‑clés associés sont `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Cas de référence : SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset  

- Documentation complète de la feuille de route du développement du LLM Godot sous forme d’images et de texte  
  - Le flux global est structuré en étapes : `données → chatbot RAG de première passe → SFT → DPO → agent SWE`  
  - De la phase de préparation (Stage 0) à l’amélioration continue (Stage 6), on décrit la collecte/structuration des données, le chatbot RAG initial, l’étiquetage, l’entraînement du modèle, le développement de l’agent SWE et les cycles d’opération/re‑entraînement  
  - L’idée maîtresse est de créer d’abord un chatbot RAG spécialisé dans la documentation Godot, puis d’utiliser ce chatbot pour étiqueter et transformer les données GitHub avant de former le modèle et d’étendre vers l’agent SWE  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, le pipeline système détermine les étiquettes et la validation  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch, etc.  
  - Le flux repose sur une base de données de mappage API, une base vectorielle de la documentation officielle et une base de prototypes d’étiquettes, permettant extraction de symboles, recherche, scoring d’étiquettes, assemblage/validation JSONL  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mappage API, correction de migration, instruction SFT, préférence DPO, exploration de dépôt, génération de patch, vérification de métadonnées  

- Note séparée sur le développement MVP reliant le juge RAG Godot au modèle de codage Qwen 3.6  
  - Du pré‑traitement du document source `godot_docs_full.zip` à la première segmentation via `chunk_docs.py`, en passant par le post‑traitement spécifique à Godot et la mise en place d’une infrastructure de recherche locale, le flux est détaillé  
  - En combinant Vector DB, Keyword Index, Reranker, API Mapping DB et Label Prototype DB, le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté et le LLM ne se charge que de la génération d’assistance (code/modif, explications, exemples QA)  
  - Le premier SFT avec Qwen 3.6 vise à privilégier Godot 4, produire du GDScript de base et refuser les API Godot 3, avant de passer à DPO et à l’extension SWE  

- Résolution du problème de mise à jour du « grass » GitHub : réglage du `author/email` Git  
  - Modification de la configuration globale : `yyeongjin <appsky1888@gmail.com>`  
  - Identification d’un mélange d’adresses (localhost, Naver, noreply GitHub) dans les commits de la branche `main`  
  - Uniformisation des auteurs/committeurs de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le remote  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion dans le bus en direction de Séoul sur les doutes concernant le dataset/pipeline RAG Godot 4  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet concernait Godot 3 ou Godot 4  
  - Mais il est devenu douteux de pouvoir placer le contexte complet du projet et les extraits de documentation officielle dans le même contexte d’entrée du modèle  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de multiples fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par RAG augmente considérablement la taille de l’entrée, ce qui rend plus crucial la sélection des fichiers et des fragments pertinents que la simple accumulation de documents  

- Questionnement sur la forme du jeu de données questions/réponses  
  - Une requête du type « crée une carte » ne se résout pas forcément par un seul morceau de code  
  - Elle implique plusieurs étapes de raisonnement : compréhension de la structure du projet, identification des assets, analyse du style de code existant, vérification de la syntaxe Godot 4, décision des fichiers à modifier, etc.  
  - Ainsi, il faut se demander si le jeu d’instructions doit contenir uniquement le code final ou également les processus d’exploration et de décision  

- Réflexion sur le risque que le poids du pré‑entraînement Python domine à nouveau lors du traitement par chunks  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire remonter des poids pré‑entraînés orientés Python  
  - Il faut donc injecter fortement le contexte Godot 4 en amont du prompt et filtrer davantage lors du pré‑traitement pour éviter que du code Godot 3 ou des réponses de style Python ne se mêlent  

- Synthèse du jour  
  - RAG ou le crawling ne sont pas des solutions en soi ; l’enjeu principal est de concevoir comment le modèle lira le contexte et prendra ses décisions  
  - On propose de segmenter le contexte du projet selon les fichiers, les rôles et les dépendances, et d’inclure dans les instructions non seulement la réponse finale mais aussi, le cas échéant, le flux d’exploration et de jugement  
  - Il sera nécessaire de renforcer la conception des prompts, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un retour de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des traces parfaites m’a en fait fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions des dix derniers jours, j’ai récapitulé les recherches et la conception d’architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté de faire tourner un modèle 9 B sous WSL sur une machine équipée d’un RTX 3060
  - Cependant, les problèmes de vitesse de connexion réseau et de latence de réponse étaient importants, et même la phase de raisonnement avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérimentation locale
- Recherche sur la méthode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - J’ai identifié le jeu de données [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) sur Hugging Face comme référence
  - J’ai analysé, via Gemini, la façon dont ce jeu de données a été construit
  - Le principe était de fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour distinguer les versions Godot 3/4
  - En particulier, en exploitant des indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a constaté qu’il était possible de filtrer les langages peu courants, même sans fichier de dépendances JSON
- Pour comprendre le flux de fine‑tuning, j’ai consulté une vidéo de fine‑tuning portant sur le langage de programmation ancien OPL
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - J’ai réalisé que la collecte du jeu de données et sa transformation en format réellement entraînable sont deux problèmes distincts
- J’ai demandé à mon coach SSAFY comment collecter efficacement des données de langages peu courants pour une version précise
  - Il m’a indiqué que le jeu de données Godot consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de questions‑réponses pour l’apprentissage d’un assistant
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question‑réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « conçois‑moi une carte » risquerait d’obtenir une réponse centrée sur Python, fortement apprise par le modèle
- J’ai examiné le jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité des exemples sont orientés Python, ce qui le rend inadapté tel quel pour un jeu de données d’apprentissage dédié à Godot 4
  - Je me suis demandé s’il était possible de faire répondre le modèle à des questions sur Godot sans le mentionner explicitement, mais comme le modèle possède un fort poids sur Python, il est préférable d’inclure clairement le contexte « Godot » dans la question pour augmenter les chances d’obtenir la bonne réponse
- J’ai consulté un senior de mon école au sujet de la direction RAG et du prompting
  - Il m’a conseillé qu’il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les données nécessaires, plutôt que d’injecter l’ensemble du corpus dans le modèle
  - Re‑indexer de gros volumes de documents est coûteux en temps et en ressources ; à ce stade, une architecture axée sur la recherche et le prompting semble plus appropriée que l’apprentissage direct
- Conception d’une architecture préliminaire pour un modèle de codage spécialisé Godot
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération du jeu de questions/réponses → entraînement du modèle`
  - Mais il faut connaître en détail les différences entre Godot 3 et Godot 4 pour filtrer correctement et générer des réponses précises, sinon on risque d’inclure du code Godot 3, du code Python ou des API obsolètes dans les réponses
  - Cette contrainte m’a amené à repenser l’architecture
- Pour la classification et la conversion des versions Godot 3/4, j’ai prévu de placer un chatbot RAG basé sur la documentation officielle en amont
  - En crawlant la documentation officielle de migration et la documentation de Godot 4, on pourra créer un chatbot RAG qui déterminera si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 seront transformées en jeu de données d’instructions
- J’ai obtenu, via ChatGPT, des idées supplémentaires sur les orientations d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, rejet/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = code pur Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - J’ai crawlé et documenté près de 1 500 pages, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total d’un modèle
- Consultation supplémentaire d’un senior sur le goulot d’étranglement I/O du disque dans le pipeline de stockage et d’entraînement
  - Il m’a recommandé de privilégier un traitement en batch pour l’entraînement, tout en effectuant la collecte, le pré‑ et post‑traitement des données de façon quasi‑temps réel
  - Lorsque le jeu de données dépasse un certain seuil, on pourra lancer un apprentissage par renforcement ou un fine‑tuning basé sur des métriques batch
  - Le coût du ré‑indexage ne peut être éliminé complètement, donc la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Direction globale actuelle
  - Crawling de la documentation officielle pour créer une base de connaissances RAG centrée sur Godot 4
  - Collecte de projets Godot sur GitHub et fusion, par dépôt, du README, de la structure du projet et des fichiers GDScript
  - Filtrage initial à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API obsolètes et la pertinence pour Godot 4
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraînement du modèle de codage Godot 4 avec des données SFT et DPO/Preference
- Rétrospective
  - En voulant ne garder que les résultats aboutis des dix derniers jours, je n’ai pas consigné le processus
  - J’ai réalisé que les expériences échouées, les blocages et les changements de décision intermédiaires sont les éléments les plus utiles pour orienter les étapes suivantes
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche de la perfection
- Retour de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Décider d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc on le configure pour que Codex joue le rôle d’assistant qui examine directement les images d’actifs et les interprète.  
  - Codex enregistre dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.  
  - On prévoit que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se réfère à la description documentée plutôt qu’à l’ouverture directe du PNG.  
- Depuis Qwen, investigation des candidats Reddit MCP via `web-search-mcp` et ajout de [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Expérimenter en attachant le flux de recherche Reddit/MCP pour faciliter la découverte de cas communautaires ou de ressources de résolution de problèmes liés à Godot.  
- Vérifier le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour faciliter l’exécution locale du modèle  
  - Étudier s’il peut servir de guide pour simplifier la configuration d’exécution du modèle sur GPU/local serveur.  
- Examiner [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) comme candidat de fine‑tuning/formation  
  - Envisager de l’utiliser si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir de nos schémas de travail Godot et de nos cas d’échec.  
- `qwen2.5-coder` a montré des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp  
  - Sous llama.cpp, l’appel d’outil de Qwen Code ne se connecte pas correctement, produisant des textes comme `<function=glob>`.  
  - Avec vLLM, la possibilité d’appel d’outil est plus élevée, mais dans nos expériences actuelles, aucun des deux n’a conduit à une correction de code fiable.  
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet pour le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’alignement d’environnement pour le transformer en outil de codage.  
  - L’objectif est de faire de Qwen non pas seulement un assistant limité, mais un agent de codage capable de modifier réellement le code.  
- Explorer davantage AlphaEvolve mentionné par le coach, puis décider s’il faut l’intégrer au flux d’expérimentation/optimisation du projet.  
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de carte  
  - Le travail du jour consistait principalement à lancer Godot et à observer l’état de la carte.  
  - Le modèle n’a pas pu interpréter de façon fiable les images et le rendu, rendant difficile le jugement des améliorations de la carte.  
- Personnalisation du MCP de recherche web dans le dépôt privé  
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et aux sorties souhaitées.  
  - Les autres outils que Qwen Code offrent une expérience MCP moins satisfaisante, ce qui a été décourageant.  
- Tests comparatifs Qwen Code, Codex, OpenCode  
  - Qwen Code génère souvent des réponses répétitives et des reprises de plan.  
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.  
  - Certains outils échouent en cours de planification, ou le sous‑agent de recherche consulte le système de fichiers de façon inappropriée, perturbant le flux.  
- Expérimentation de modèles spécialisés Godot  
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des patterns de code plus anciens que la version actuelle de Godot, d’où l’essai d’un modèle spécialisé.  
  - Ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, donc il n’est pas aussi fiable que prévu.  
- Rétrospective de l’usage des outils IA  
  - Sans réglage précis, Qwen Code répète les mêmes problèmes quel que soit le modèle utilisé.  
  - Le travail Godot nécessite une validation visuelle de l’exécution pour être considéré comme terminé.  
  - J’ai l’impression que ce domaine ne me convient pas.  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning.  
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code  
  - Alignement du workflow `.github` et du chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.  
  - Le répertoire `.qwen` étant ignoré, on le force avec `git add -f .qwen`.  
  - Vérification des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.  
  - Ajustement du guard de repository dédié `QwenLM/qwen-code` dans le workflow d’automatisation Qwen selon le référentiel actuel.  
- Organisation de l’intégration de l’API Qwen sur RunPod en mode self‑hosted  
  - Selon les Secrets GitHub Actions, les variables `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` sont requises.  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des PAT GitHub, pas des clés d’API modèle.  
- Nettoyage CI  
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code.  
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`, donc garder le CI d’origine provoquerait des échecs.  
  - Le `Idea World CI` a été simplifié à `npm ci` + `npm run lint` pour correspondre au dépôt.  
  - Après la PR #3, le lint le plus récent a été vérifié, la revue Qwen PR exécutée manuellement, puis le squash‑merge finalisé.  
- Investigation du MCP de recherche web  
  - Vérification du `web-search-mcp` qui propose les moteurs `bing`, `brave`, `duckduckgo`.  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévoir de le forker plus tard pour adapter le format des résultats et le flux Qwen Code.  
- Problèmes rencontrés avec le modèle Qwen 3.6  
  - Interprétation erronée de la synchronisation du workflow `.github` comme une simple copie de fichiers `.qwen`.  
  - Confirmation que toute synchronisation de répertoires doit d’abord vérifier les diff source‑cible.  
  - La capacité à rechercher des résultats web s’est améliorée, mais l’interprétation de ces résultats dans le contexte du travail de code nécessite une validation supplémentaire.  
- Après 14 h, une panne internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.  
- Rétrospective du développement : [docs/retrospectives/2026-05-29.md](docs/fr/retrospectives/2026-05-29.md)

### 28 mai 2026

- Création du projet
- Organisation du concept du jeu d’agriculture
- Collecte et téléchargement des assets du jeu (132 PNG)
  - Clone du dépôt GitHub : GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Source : Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licence gratuite)
  - Classification des assets : personnages (26 éléments), tuiles (19 éléments), objets (36 éléments), interface (31 éléments)
  - Tous utilisables à des fins commerciales
- Configuration du pipeline CI/CD : GitHub Actions + reviewdog + ESLint + actionlint
  - Migration de la configuration plate ESLint v9 (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — notation du code (A~F) évaluée automatiquement
- Intégration d’outils IA : CodeRabbit + Qwen Code (auto‑hébergé sur RunPod)
- LLM : développement avec Qwen 3.6 35B (RunPod)
- Rétrospective du développement : [docs/retrospectives/2026-05-28.md](docs/fr/retrospectives/2026-05-28.md)

</details>

## Structure des assets
```
assets/
├── characters/    - personnages, sprites d'animaux
├── tiles/         - tileset (sol, eau, bâtiments, environnement)
├── objects/       - meubles, cultures, arbres, outils
├── ui/            - boutons, boîtes de dialogue, icônes, curseur de souris
├── music/         - BGM (non classé)
└── sfx/           - effets sonores (non classé)
```
## Préparation des données RAG de la documentation officielle de Godot

Pour entraîner le classificateur Godot 3/4 et, à l’avenir, le modèle de codage Godot basé sur Qwen, nous avons construit séparément des données RAG à partir de la documentation officielle. L’objectif est que le LLM ne décide pas arbitrairement des étiquettes, mais crée des candidats d’étiquettes à partir de fragments de preuve tirés de la documentation officielle et de règles système, tandis que le LLM ne se charge que d’assister à la génération d’explications, de code corrigé ou de données d’entraînement.

Les documents pertinents sont rassemblés aux emplacements suivants :

- [docs/README.md](docs/fr/README.md) : index du répertoire de documentation  
- `docs/research-notes/` : mémos de conception et structure de génération de données  
- `docs/roadmaps/` : feuille de route complète du développement  
- `docs/retrospectives/` : rétrospectives par date  
- `work/godot_rag/` : actuellement vide. Les artefacts de découpage et de post‑traitement RAG ont été supprimés  
- `outputs/godot_docs_full/` : résultats du crawling de la documentation officielle de Godot  

Rétrospectives associées :

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)  
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)  

### Données sources

Le texte original de la documentation officielle à utiliser pour le RAG se trouve à l’emplacement suivant.
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` est un dossier de récupération intermédiaire et n’est pas utilisé comme données de référence RAG.

Vérification finale de la collecte:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
La raison pour laquelle il y en a deux de plus est que les alias d'encodage d'URL `@GDScript`, `@GlobalScope` ont également été collectés.

### Chunking Status

Les livrables de RAG chunking/post‑traitement/catalogue créés le 17 juin ont été retirés de la ligne de base le 18 juin.

Portée supprimée:
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping livrable  
Script d'ébauche de regroupement/post‑traitement/validation  
Ébauche initiale chat/index
```
Raison de la suppression:
```text
Le processus de découpage a été effectué sans analyser suffisamment la structure du document officiel d'origine.  
En confiant le découpage et le post‑traitement à un LLM, les décisions intermédiaires sont devenues opaques.  
Certaines API ont été traitées comme le MVP central ou codées en dur, ce qui a affaibli l’objectif RAG basé sur l’ensemble du document.  
En conséquence, il est devenu difficile de vérifier séparément la qualité des morceaux, les métadonnées et la fiabilité du catalogue.
```
La tâche suivante ne consiste pas à créer immédiatement un nouveau chunk, mais à analyser d'abord la structure réelle du document source `outputs/godot_docs_full/pages`.
