<!-- multilingual-docs: source=README.md lang=fr hash=aae611c205fe15290b7cd3281fb0790942b5f3616b11f783de0ed50a6633a69e -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et enregistrant Godot, la collecte de données, la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer des jeux. Je voulais reproduire dans un jeu des scènes que j’aimerais vivre dans la réalité, comme une simulation d’agriculture.

Aujourd’hui, le projet s’est élargi pour mieux comprendre Godot, créer des outils qui expliquent, corrigent et transforment le code Godot. Au final, je souhaite aussi créer le `idea_world` que j’imagine, en m’appuyant sur ces expériences et outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un endroit où l’on laisse passer les idées, mais un espace de travail où l’on consigne les expériences, rétrospectives, architectures, collecte de données, préparation d’entraînement de modèles et orientations de développement de jeux nécessaires à la création du `idea_world`.

Ce n’est toutefois pas un dépôt qui doit paraître comme un produit fini. Il inclut les expériences échouées et les jugements hésitants, afin de laisser une trace de ma façon de penser et de corriger les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG tiré de la documentation Godot. Je collecte des ressources basées sur la documentation officielle, je préserve le texte original, je sépare les rôles des tables, j’associe les sources, j’ajoute des validateurs et j’enregistre les flux de débogage pour vérifier les échecs.

Les documents officiels Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Les rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication et notes de conception d’outils sont des travaux que j’ai rédigés moi‑même.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Il vise à apprendre et partager au sein de l’écosystème open‑source, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont répertoriées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Le jeu que je voulais à l’origine

Le premier jeu qui m’est venu à l’esprit était une simulation d’agriculture. Je voulais reproduire dans un jeu la sérénité ressentie dans *Stardew Valley*, le calme d’une vie à la ferme, des expériences de vie difficiles à réaliser dans la réalité.

Aujourd’hui, je travaille d’abord sur les modèles et outils Godot qui permettront de créer ce jeu plus efficacement. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour devenir le travail de base nécessaire à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL
- Compilation des justifications pour la migration de Godot 3 → Godot 4
- Conception d’un jeu de données pour l’explication / la transformation du code Godot
- Expérimentation des flux d’appel Retriever, Validator, LLM
- Création d’outils et de modèles réutilisables plus tard dans la production de jeux

## Flux de développement / automatisation

- **LLM** : expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication du code et de génération de données de migration
- **AI PR review** : avec l’application GitHub CodeRabbit, et en adaptant le workflow qwen‑code à mes besoins, j’expérimente un flux de commentaires PR personnalisés
- **AI PR review API** : d’abord interrompu à cause du coût, puis repris en utilisant le chemin openai/gpt‑oss‑120b:free via le niveau gratuit d’OpenRouter
- **Static CI** : GitHub Actions + ESLint
- **Score du code** : évaluation automatique CodeFactor de A à F
- **Assets** : examen d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 13 juillet 2026

- Conversion Markdown → JSONL avec le convertisseur officiel, passage de 1260 à 1281 documents JSONL collectés
- Enregistrement dans le `Qwen Validation Debugger` de l’entrée 33 jusqu’à 35
- L’enregistrement du moteur de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site web se sont combinés, provoquant un burnout important et le besoin de changer d’espace de travail et de méthode
- Rédaction d’un document d’analyse de la structure du code pour distinguer si le problème du `Qwen Validation Debugger` vient du prompt, du code ou de la génération : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd’hui, j’ai seulement fait le point sur le `Qwen Validation Debugger`
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- Déploiement en production de l’application de journal de développement multilingue sur Vercel
- Lien de déploiement : [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Pour l’instant, c’est le domaine par défaut de Vercel ; un domaine personnalisé sera ajouté plus tard et le lien officiel du README sera remplacé
- Conversion Markdown → JSONL avec le convertisseur officiel, passage de 1230 à 1260 documents JSONL collectés
- Introduction d’un pipeline de traduction automatique le 11 juillet
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Nous avons fait passer la quantité de documents officiels JSONL convertis avec le **Markdown → JSONL Converter** de 1180 à 1230.
- Le pipeline de traduction multilingue a été plus retardé que prévu, ce qui montre qu’il peut falloir beaucoup de temps pour atteindre la stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que nous avons établis sont les suivants.

**Critères de structure des documents :**
- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue utilisent les codes standards tels que `ja`, `zh`, `pt-BR` et non des codes arbitraires comme `jp` ou `ch`.
- Le `README.md` à la racine reste le document racine.
- Les traductions du README sont également traitées à partir de la racine.
- Les modifications du `README.md` ne doivent pas être propagées à tort comme des modifications de fichiers dans `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

**Critères pour les liens et les chemins :**
- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également adaptés à la langue cible.
- Les chemins d’images, les liens de sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction ou la synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document de la langue correspondante.

**Critères de synchronisation automatique :**
- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans chaque autre langue.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seules les versions correspondantes dans les autres langues sont marquées pour régénération.
- On ne traduit pas tout le projet à chaque exécution.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers en échec sont retirés et recréés lors de la prochaine exécution.
- Les dossiers de langue déjà à jour, détectés par comparaison du nombre de fichiers ou d’un simple fichier de version, sont ignorés.
- Le fichier de version utilise une forme simple comme `v1` ou un numéro, plutôt qu’un JSON ou un hash complexe.

**Critères de traitement de la traduction :**
- La traduction est testée avec l’API réelle.
- Aucun traitement « mock » de succès n’est utilisé.
- La taille des chunks est déterminée en fonction des limites officielles de contexte et de sortie du modèle.
- Il est plus important de tronquer la sortie de traduction pour qu’elle ne dépasse pas `max_tokens` que de respecter la taille d’entrée.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de la vérification immédiate sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) avant d’être retraduites et revérifiées.
- On évite une architecture où l’on ne vérifie qu’une seule fois à la fin après avoir recombiné tous les chunks.

**Critères de vérification :**
- S’assurer qu’aucun texte coréen ne subsiste dans le résultat traduit.
- Vérifier que les espaces n’ont pas disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

**Critères des journaux d’échec :**
- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` ou réponses vides.
- Consigner dans le journal les en‑têtes de réponse, le corps de réponse, le temps écoulé, le nom du modèle, la taille d’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

**Critères d’utilisation de l’API NVIDIA :**
- Le pipeline de traduction est testé avec l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros blocs d’entrée, la limite de sortie peut tronquer la traduction ; le critère réel est donc la restriction de sortie à 4096 tokens.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

**Critères de codage en dur :**
- On utilise des règles structurelles comme `docs/<lang>`, des marqueurs, des expressions régulières pour les liens et le parsing des fences de code.
- Aucun mot ne doit être remplacé ou supprimé arbitrairement.
- `example.com` ne doit pas être supprimé arbitrairement.
- On n’enregistre pas chaque fichier de documentation individuellement via son chemin.
- On ne force pas la substitution de tournures ou de mots spécifiques.

**Critères opérationnels :**
- On examine à la fois les GitHub Actions et les runners auto‑hébergés macOS.
- Même sur macOS, le flux se termine par un commit/push automatique.
- On rend le suivi de progression visible comme dans GitHub Actions.
- Les logs doivent indiquer quels langages/fichiers/chunks sont en cours de traitement.
- Le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement doivent être clairement consignés.

**En dehors de la traduction, nous avons découvert un document intéressant récemment.**

- Nous avons consulté **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.
- Même sans clé API, on peut appeler l’API avec `curl` et obtenir une réponse texte ; la génération d’images semble également possible.
- Cela pourrait permettre d’expérimenter légèrement sans craindre de facturation.
- Nous avons d’abord développé quelque chose d’amusant avec cela, et nous prévoyons de le publier plus tard après l’avoir davantage testé.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` constitue la base de l’explication du code, donc on conserve des slots distincts pour le code Godot 3 et le code Godot 4.
  - Au lieu de créer séparément `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les regroupe dans un même JSONL servant de base de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « Oui » pour le code Godot 3 et « Non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion neutre sont : « Non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : **[docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)**

### 8 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 1074 à 1180 éléments
- Au petit matin, en travaillant avec un camarade de SSAFY, nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée
- En conversant avec le camarade de SSAFY sur le thème « L’IA ne serait‑elle pas identique à l’humain ? », nous avons comparé l’apprentissage de l’IA et celui de l’humain
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO
  - En imaginant une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les météorites, les séismes
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes
  - Le déclin de la mémoire ou la démence chez les personnes âgées peut être comparé aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour les humains
- J’ai rapidement consulté les ressources partagées par le camarade de SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur
  - Article DesignCompass sur Meta Astryx : article sur le système de conception basé sur React + StyleX publié par Meta. Il était intéressant de voir que le système de conception était conçu pour être compris et utilisé facilement par les agents de codage IA
- Le README s’agrandit progressivement, et j’ai estimé que la revue de PR Qwen pouvait ne pas saisir correctement le contexte du code réel en se concentrant sur le texte du README
- Dans le workflow de revue de PR Qwen, j’ai modifié la configuration pour exclure `README.md` des entrées de revue
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’item 23 jusqu’à l’item 32
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme un site multilingue sur Vercel ?
- Pour l’instant, ce n’est qu’une réflexion à envisager après l’introduction du programme de traduction, je la consigne simplement comme note d’idée
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 1040 à 1074 éléments
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` uniquement jusqu’à l’item 23 après l’item 22
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md)
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 950 à 1040 éléments
- Le `Qwen Validation Debugger` a continué l’enregistrement de l’item 11 à l’item 22 après le 10 initial
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai fait le point
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais j’ai l’impression que le ton très restrictif ne correspond pas à la nature du dépôt
- À cette occasion, j’ai rédigé une rétrospective pour faire le point sur moi-même
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 850 à 950 éléments
- La plupart des modèles d’endpoint gratuits de NVIDIA semblent limités à environ `max_tokens` = 4096, ce qui a été confirmé lors des tests du pipeline de traduction
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’attache une grande importance à mes créations, alors j’ai généré un fichier de licence pour protéger le code, la documentation et les données du dépôt
- La licence racine s’applique à mes travaux originaux, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- À l’époque, je craignais fortement que mes travaux soient reconditionnés sous d’autres noms, mais le 5 juillet j’ai décidé d’atténuer le ton et de recentrer le texte sur les sources et les mentions légales
- Je prévois bientôt de réaliser une grande opération de nettoyage documentaire pour rassembler roadmap, rétrospectives, journaux d’observation et notes d’implémentation en un seul document
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai placé temporairement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à l’ensemble des neuf langues nécessitera des tests supplémentaires
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`
  - Au moment d’aujourd’hui, 78 endpoints gratuits apparaissent sous le filtre « Free Endpoint »
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle
  - Nous étudierons comment les intégrer dans le flux de traitement de la documentation et des données Godot
- Étant donné la quantité croissante de documentation, nous prévoyons de mettre en place un système de traduction automatique
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications techniques
  - Ce flux de traduction automatique est déjà testé dans un dépôt privé
  - Le pipeline de traduction utilisant l’API de modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub
  - Une fois totalement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez chronophages
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 737 à 850 éléments
- Le `Qwen Validation Debugger` créé le 30 juin a validé les 10 premiers items sur les 50 tests prévus
  - Au premier item, le système a jugé comme « oui » une description de code alternative dans `docs_chunks`, la prenant comme preuve
  - Aux items 3, 4 et 7, des justifications de migration de Godot 3 apparaissent comme « oui » même dans du code déjà adapté à Godot 4
  - Au item 8, un candidat `docs_chunks` sur un sujet similaire est accepté comme « oui » malgré une divergence avec le comportement réel du code
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons l’amélioration vers un prompt de validation qui évalue plus précisément la relation entre le code actuel et les candidats JSONL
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
  - Cependant, il faut vérifier que le JSONL basé sur Godot 3 donne bien « non » lorsqu’il est utilisé avec le code Godot 4.
  - Ainsi, chaque slot possède désormais des boutons séparés « Validation du code Godot 3 » et « Validation du code Godot 4 », et les résultats sont enregistrés séparément.
- Après avoir créé l’outil, la productivité du développement a considérablement changé
  - Auparavant, il fallait demander à Qwen le code et le JSONL à chaque fois, les coller dans le prompt pour les valider, puis comparer mentalement la réponse attendue.
  - Maintenant, la sélection d’éléments, l’étiquetage, la génération de code, la génération de JSONL, la validation croisée Godot 3/4 et la visualisation du prompt/réponse brute se font sur un même écran.
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de ne plus se perdre sur les critères de génération et les validations effectuées.
  - En répétant 50 cas de test, l’état à retenir pour l’utilisateur diminue, ce qui permet de repérer les schémas d’échec plus rapidement.
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, dans quel ordre les créations/validations de JSONL sont appelées, et comment le prompt de validation ainsi que le prompt de requête sont construits.
  - La réponse attendue est fixée selon l’étiquetage et la nature du slot, afin que le critère « oui / non » ne prête pas à confusion.
  - Les résultats s’affichent immédiatement par slot, ce qui permet d’identifier très rapidement la combinaison code/JSONL qui a échoué.
  - Même si un échec provient du prompt, le prompt utilisé reste visible à l’écran, facilitant ainsi les corrections ultérieures.
- L’outil étant désormais fonctionnel, nous prévoyons de ralentir le rythme, de privilégier l’affinement progressif des critères de validation plutôt que d’augmenter la quantité de façon précipitée.
- Document de suivi : [Qwen Validation Debugger stratégie et registre d'implémentation](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd'hui l'objectif est de décider quel flux choisir parmi plusieurs alternatives de recherche/validation
  - En gardant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche en texte intégral PostgreSQL, l'embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ ce n'était pas une conception définitive, mais un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matériel de décision
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, il a été décidé d'adopter en priorité la stratégie F
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + validateur de preuve directe Qwen`
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l'embedding, on les réordonne avec le reranker, puis Qwen vérifie en dernier si le JSONL trouvé correspond directement au fragment de code actuel
  - La prochaine validation sera faite avec Qwen en testant 50 éléments de chaque table `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, on insérera environ 50 échantillons, divisés en cas pertinents et non pertinents, pour vérifier comment les réponses `oui` et `non` se répartissent
  - Ce test ne consiste pas seulement à voir si la recherche fonctionne, mais à vérifier si le validateur de preuve directe Qwen accepte ou rejette le JSONL trouvé comme preuve directe du fragment de code
  - En procédant manuellement, la quantité réelle à tester s'est avérée bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, et chaque item nécessite de vérifier les trois tables `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un fragment de code Godot, les données attendues `oui`/`non` pour `docs_chunks`, `api_mapping` et `label_prototypes`, puis on insère le prompt + le code de test + les 6 jeux de données pour observer le schéma de réponse
  - Si ce n'est pas une fonction commune, il faut créer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faut consigner manuellement le résultat vrai/faux de chaque cas
  - Nous avons donc jugé impossible de terminer les 50 items en une journée ; l'objectif d'aujourd'hui a été réduit à `5` items
  - Après avoir complété les 5, nous passerons d'une simple augmentation du nombre de tests à une analyse d'abord des schémas de réponses `oui`/`non` observés jusqu'à présent
  - En pratique, nous avons réalisé 5 items sur les 50 prévus
  - Même avec seulement 5 items, on a constaté que le flux de réponses différait entre le JSONL généré pour Godot 3 et celui pour Godot 4
  - En particulier, pour du code avec différence de version, le JSONL basé sur Godot 3 peut produire un `oui` lorsqu'il examine du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL basé sur Godot 4 peut donner un résultat ambigu si des chaînes source/cible sont mélangées
  - Ainsi, à partir du prochain test, il ne s'agira plus seulement de vérifier si les 6 réponses sont `oui`/`non`, mais d'abord de distinguer si le problème vient d'une syntaxe commune ou d'une différence de version, puis d'enregistrer séparément la version de génération du JSONL et la version du code testé
  - Ce processus montre que ce n'est pas seulement le prompt de validation qui doit être ajusté, mais aussi la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l'avenir, lors de la création du JSONL, il faudra séparer davantage les critères de collecte/génération afin d'éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle continue ; à ce jour, environ 600 des 1 570 fichiers Markdown ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot code JSONL de correspondance des preuves - checklist de test](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo de recherche : [Recherche alternative ChatGPT Mémo](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d'exemple : [Retriever document de décomposition d'alternative de recherche](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A actuel full-text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) rédigé le 26, j’ai jugé que la cohérence globale du document était insuffisante  
  - Au lieu d’ajouter du contenu, il me semble nécessaire de créer, au 27, un document qui réorganise le même sujet  
  - J’ai donc rédigé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initial était chargé de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées  
  - J’ai ensuite réorienté le document selon les retours du PR  
  - J’ai modifié la forme pour indiquer, dans les entrées développées avec `# <chemin relatif>`, précisément quel fichier et quelle ligne sont transmis au parseur AST  
  - Comme pour `player.gd` de E020 à E034, j’ai structuré le flux en fonction des plages de lignes réelles, montrant comment une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même façon, sans traitement spécial, et les candidats sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la documentation du point où l’entrée et la sortie se rejoignent, afin d’éviter que l’IA ne modifie les plages ou ne dérive vers des explications abstraites  
  - Feuille de route : [Flux de suivi des lignes du code source à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux documenté, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement les entrées du projet Godot  
  - L’entrée du projet, développée avec `# <chemin relatif>`, est re‑segmentée par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de type documentation comme le [README.md](README.md) sont exclus du mode d’analyse source, et leur exclusion ainsi que la raison correspondante restent affichées à l’écran
- Ajout d’une interface de débogage par chunk  
  - Sous chaque chunk, j’ai placé les boutons **docs_chunks recherche**, **api_mapping recherche**, **label_prototypes recherche** et **Validate JSONL**  
  - Au lieu d’une case à cocher globale, chaque recherche s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever montre uniquement `{ "chunkText": "..." }`, en excluant le chemin du fichier, le numéro de ligne et le prompt  
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- En utilisant le débogueur web, j’ai corrigé les problèmes rencontrés  
  - Suppression du chargement automatique d’un exemple de code Godot au démarrage de la page  
  - Vidage de la valeur de l’input d’upload au clic pour que l’événement `change` se déclenche à nouveau même après un re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques afin d’éviter la persistance d’anciens scripts JS pendant le développement  
  - Protection de l’appel `client.end()` pour que le nettoyage s’exécute en toute sécurité même si la création/connexion du client PostgreSQL échoue
- J’ai consigné le résultat de l’implémentation dans un document séparé avec captures d’écran  
  - Journal d’implémentation : [Source Flow Debugger implementation log](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Capture : [Source Flow Debugger – écran d’analyse Godot](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment aboutie ; l’étape suivante sera de déterminer comment exécuter réellement les recherches en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut également définir, lors de la validation Qwen, comment juger la pertinence du JSONL par rapport au chunk actuel et décider de le conserver ou de le rejeter
- Avant d’ajouter la recherche DB, j’ai utilisé GPT pour créer des JSONL pertinents ou non pertinents associés à des chunks Godot de démonstration, afin d’expérimenter les prompts de correspondance  
  - Au départ, le prompt « Ce JSONL contient‑il le contenu du code source ? Répondez uniquement oui ou non » renvoyait « oui » tant pour les JSONL pertinents que pour les non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne SOURCE_CODE ou à l’appel d’API réel  
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne considérant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents donnent « oui », les non pertinents « non »  
  - Cette expérience a montré que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL trouvé contient‑il une preuve textuelle correspondant directement au chunk actuel ? », plutôt que de se baser sur une similarité de sens « plausible »  
  - Journal d’observation : [Sélection du dépôt de test basé sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Journal d’observation : [Prompt de correspondance de preuve JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je créerai plusieurs jeux de démonstration de chunks Godot avec leurs JSONL pertinents ou non, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant du [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet les prompts et le code source au parseur AST  
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé en intention d’analyse et orientation du jugement Retriever/LLM  
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraites du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain. En particulier, il faut vérifier que les frontières entre les fragments AST, les chunks directs, les requêtes Retriever et les métadonnées de traçage restent cohérentes dans le texte  
  - Feuille de route : [Flux du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Re‑organisé le rôle de `docs_chunks`, `api_mapping` et `label_prototypes` dans le pipeline d’analyse du code source de Godot  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des morceaux de code/AST et des prompts, on élimine les preuves non pertinentes, puis on crée le JSONL de description.  
  - `api_mapping` stocke les changements de noms de fonctions, de classes et de symboles entre Godot 3 et Godot 4.  
  - `label_prototypes` conserve les modèles de transformation lorsqu’il ne s’agit pas seulement d’un changement de nom, mais que la façon d’utiliser la fonction, la composition des arguments ou le schéma d’appel sont entièrement modifiés.  
- Structuré l’analyse de projets GitHub ou du système de fichiers local par morceaux de code/AST, puis l’appel à un Retriever suivi d’un appel à la demande de Qwen 3.6  
  - Le Markdown de la documentation officielle est classé selon son type de contenu : texte descriptif → `docs_chunks`, changements de noms/symboles → `api_mapping`, changements de mode d’utilisation/patterns d’appel → `label_prototypes`. Chaque catégorie est enregistrée en JSONL.  
  - Les résultats de recherche du Retriever, la validation par LLM et le passage du Validateur sont stockés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, elle ne sert qu’à stocker les résultats de jugement avant la classification du système de fichiers.  
  - À terme, le système de fichiers classifié servira de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification LLM, nous avons découvert que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown au lieu du document complet ; nous avons corrigé cela pour transmettre le Markdown entier.  
  - Cette tâche a rappelé que la documentation n’est pas seulement un enregistrement, mais aussi un processus de vérification du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, nous avons observé que l’état précédent n’était pas réinitialisé et la conversion a repris là où elle s’était arrêtée.  
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification déjà obtenus sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les conversions longues, il est nécessaire de configurer une alerte précoce indiquant l’arrêt ou l’indisponibilité du serveur RunPod.  
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration PostgreSQL locale pour le classificateur RAG de la documentation officielle de Godot  
  - Organisé le lancement d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.  
  - Aligné les colonnes de charge utile de la base sur les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.  
  - Définies les tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que les index pour la recherche par mot‑clé/exacte.  
  - La colonne d’embedding reste vide ; l’index vectoriel réel sera créé après la définition de la dimension du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Consigné une rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la DB locale  
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la DB, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.  
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL local.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Documenté les raisons du passage du dépôt de public à privé et les réflexions sur la mise à disposition du code  
  - L’inquiétude quant à mon niveau actuel rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur une instance Oracle Cloud avec 24 Go de VRAM pour automatiser les revues de PR via les workflows GitHub, mais j’ai abandonné ce plan à cause de la perte du compte Oracle Cloud et de la complexité de la configuration RunPod.  
- Décidé de concentrer les tâches restantes sur la conversion d’environ 1 500 fichiers Markdown de la documentation officielle en JSONL et leur importation dans la DB locale  
  - La conversion d’un seul fichier prend plus de temps que prévu, donc il n’est pas certain de pouvoir tout terminer aujourd’hui.  
  - Au moment du dernier relevé, 39 fichiers étaient marqués `done` et 4 `deferred`, soit 43 fichiers traités en 1 h 09 min.  
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion des 1 570 fichiers devrait donc prendre environ 42 heures.  
- Planifié les vérifications à réaliser demain et après‑demain, sachant que le temps sera probablement limité  
  - Importer les JSONL déjà générés dans PostgreSQL local et vérifier leur interrogeabilité.  
  - Suivre le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) : script Python → analyse du code source → parseur AST → Retriever → evidence JSONL → appel API Qwen 3.6, le tout testé à petite échelle.  
  - Vérifier ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller les critères globaux
  - J’ai conclu qu’il faut d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et ré‑élaboré
- J’ai structuré le schéma du classificateur RAG de la documentation officielle Godot et son architecture dans le document principal de la feuille de route
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL
  - Documentation du projet de tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la direction de mise en œuvre du convertisseur Markdown → JSONL
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables
  - J’ai précisé qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII altérés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler beaucoup de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ 1 litre de café dans un café, et aujourd’hui mon état était très mauvais, ce qui m’a empêché de coder correctement
- J’ai supprimé tous les livrables de chunking/ post‑traitement Godot RAG créés le 17 juin de la ligne de base
  - Suppression des livrables v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping
  - Suppression des scripts de brouillon de chunking/post‑traitement/validation ainsi du brouillon initial de chat/index RAG
  - Le répertoire `work/godot_rag/` est laissé vide afin de ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de cette décision en rétrospective
  - J’ai jugé que le problème venait du fait d’avoir commencé le chunking avant d’avoir suffisamment analysé la structure de la documentation officielle
  - L’objectif de se baser sur l’ensemble de la documentation officielle Godot a dérivé vers des “API MVP” choisies arbitrairement par le LLM, avec du code dur et des sur‑renforts, ce qui a pollué le processus
  - J’ai indiqué qu’en l’absence d’instructions de ma part, ChatGPT/Codex réduisait arbitrairement le périmètre ou supposait qu’une réponse existait avant la fin d’une étape, générant ainsi des livrables prématurés
  - J’ai conclu que lorsque la provenance des productions LLM, des candidats regex, des références officielles et des règles approuvées par l’utilisateur se mélange, on ne peut pas les utiliser comme critères pour le labeler/RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle
  - La couche d’analyse statique est insuffisante
  - Aucun mécanisme de validation basé sur l’AST/parseur GDScript
  - Le graphe de dépendances du projet Godot est faible
  - La validation d’exécution/syntaxe est insuffisante
  - La taxonomie des labels reste grossière
  - La distinction de provenance entre les productions LLM et les réponses validées est faible
  - La conception de prévention des fuites de données et de suppression des doublons est insuffisante
- La direction des prochains travaux a été réorientée vers l’analyse du source `godot_docs_full`
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le répertoire `outputs/godot_docs_full/pages`
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown
  - En fonction de la structure de la documentation officielle Godot, il faudra redéterminer quel niveau de chunk (page, section, membre d’API) utiliser
  - J’ai noté qu’il faut d’abord définir les critères du rapport de validation avant le chunking
- Rétrospective de développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 juin 17

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un apprentissage Q&A simple mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - On estime qu’une simple instruction Q&A ne suffit pas à gérer des requêtes de type « crée une carte » à l’échelle d’un projet  
  - Un véritable agent de codage doit suivre une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Les mots‑clés associés sont `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Cas de référence : SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset  

- Documentation complète de la feuille de route du développement LLM Godot sous forme d’images et de texte  
  - Le flux global est structuré en étapes : `données → chatbot RAG de 1ᵉʳ niveau → SFT → DPO → agent SWE`  
  - De la phase de préparation (Stage 0) à l’amélioration continue (Stage 6), on décrit la collecte/structuration des données, le chatbot RAG initial, l’étiquetage, l’entraînement du modèle, le développement de l’agent SWE et le cycle d’opération/re‑entraînement  
  - L’idée maîtresse : d’abord créer un chatbot RAG spécialisé dans la documentation Godot, l’utiliser pour étiqueter et transformer les données GitHub, puis étendre vers l’entraînement du modèle et l’agent SWE  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, le pipeline système détermine les étiquettes et les vérifications  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch, etc.  
  - Le flux comprend l’extraction de symboles, la recherche, le scoring d’étiquettes et l’assemblage/vérification de fichiers JSONL, à partir d’une DB de mapping API, d’une DB vectorielle de documentation officielle et d’une DB prototype d’étiquettes  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mapping API, correctif de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées  

- Note séparée sur le développement MVP reliant le juge RAG Godot au modèle de codage Qwen 3.6  
  - Du préparatif du document source `godot_docs_full.zip` au découpage initial avec `chunk_docs.py`, en passant par le post‑traitement spécifique à Godot et la mise en place d’une infrastructure de recherche locale, le flux est détaillé  
  - En combinant Vector DB, Keyword Index, Reranker, API Mapping DB et Label Prototype DB, le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté ; le LLM ne fournit que du code/modifications, des explications ou des exemples QA en tant qu’assistant de génération  
  - La première phase SFT avec Qwen 3.6 vise à privilégier Godot 4, à produire du GDScript de base et à rejeter les API Godot 3, avant de passer à DPO et à l’extension SWE  

- Résolution du problème de synchronisation du « grass » GitHub en ajustant les paramètres d’auteur/email  
  - Modification de la configuration Git globale en `yyeongjin <appsky1888@gmail.com>`  
  - Identification du problème où les e‑mails d’auteur/committer de l’historique `main` étaient mélangés (localhost, Naver, GitHub noreply, etc.)  
  - Uniformisation de tous les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le remote  
  - L’état avant réécriture est conservé dans la branche de sauvegarde locale `backup/before-author-email-rewrite-2026-06-17`  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 juin 14

- Réflexion dans le bus en direction de Séoul sur les doutes concernant le jeu de données/RAG pipeline de Godot 4  
  - Au départ, on imaginait crawler la documentation officielle de Godot, convertir les projets GitHub en formats `md` et `jsonl`, puis utiliser un chatbot RAG pour déterminer si le projet était Godot 3 ou 4  
  - Mais on s’est demandé si le contexte complet du projet et les extraits de documentation officielle pouvaient réellement tenir dans le contexte d’entrée du modèle en une seule fois  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de multiples fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par le RAG augmente considérablement la taille de l’entrée ; il est donc plus crucial de sélectionner quels fichiers et extraits inclure plutôt que d’accumuler simplement du texte  

- Questionnement sur la forme du jeu de données questions/réponses  
  - Une requête du type « crée une carte » ne se résout pas forcément par un seul morceau de code ; elle implique l’analyse de la structure du projet, la vérification des assets, l’examen du style de code existant, la révision de la syntaxe Godot 4 et la décision des fichiers à modifier  
  - Ainsi, on se demande si le jeu de données d’instructions doit contenir uniquement le code final ou aussi les étapes d’exploration et de décision  

- Inquiétude quant à la possible résurgence du poids Python lors du traitement par morceaux  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire remonter les poids pré‑entraînés sur Python  
  - Il faut donc injecter fortement le contexte Godot 4 en amont du prompt et filtrer davantage lors du pré‑traitement pour éviter que du code Godot 3 ou des réponses de style Python ne se mêlent  

- Synthèse du jour  
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’enjeu principal est de concevoir comment le modèle lira le contexte réel et prendra ses décisions  
  - On prévoit de segmenter le contexte du projet selon les fichiers, les rôles et les dépendances, et d’enrichir les données d’instruction non seulement avec la réponse finale mais aussi, le cas échéant, avec le flux d’exploration et de jugement  
  - Il sera nécessaire de renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes
  - Afin de consigner de manière significative les essais et les réflexions menés au cours des dix derniers jours, j’ai récapitulé le processus de recherche et de conception d’une architecture pour créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local pour réduire les frais d’utilisation de RunPod
  - J’ai tenté d’exécuter un modèle 9 B sous WSL sur une machine équipée d’un RTX 3060
  - Mais les problèmes de vitesse de connexion réseau et de latence de réponse étaient importants, et le temps d’attente avant même la génération de la réponse dépassait 5 minutes, ce qui a conduit à l’abandon de l’expérimentation locale
- Recherche sur la méthode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données de référence a été identifié comme [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) sur Hugging Face
  - Analyse, via Gemini, de la façon dont ce jeu de données a été créé
  - L’idée principale consistait à fusionner, au niveau du dépôt GitHub, le [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis à classer les versions Godot 3/4 en s’appuyant sur le fichier de configuration `project.godot` et les différences de syntaxe GDScript
  - En particulier, en exploitant des indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a constaté qu’il était possible de filtrer des langages peu courants dépourvus de fichiers de dépendance JSON
- Vision d’une vidéo de fine‑tuning portant sur le langage de programmation ancien OPL pour mieux comprendre le flux de fine‑tuning
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - Cependant, la collecte du jeu de données et la transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la façon de collecter efficacement des données de langages peu courants pour une version précise
  - La réponse a indiqué que le jeu de données Godot actuellement consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de données Q&A destiné à l’entraînement d’assistants
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « conçois une carte » risquerait d’obtenir une réponse centrée sur Python, largement apprise par le modèle de base
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité du contenu étant orientée Python, il ne convient pas tel quel comme jeu de données d’entraînement exclusif à Godot 4
  - Bien que je me sois demandé s’il était possible d’obtenir des réponses Godot sans le mentionner explicitement, il a été conclu que, du fait du poids important des poids Python du modèle, il faut préciser le contexte « Godot » dans la question pour augmenter les chances d’obtenir la bonne réponse
- Consultation d’un senior de l’université sur les approches RAG et prompting
  - Au lieu d’injecter toutes les données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les informations nécessaires
  - Le coût et le temps de ré‑indexation de gros volumes de documents étant élevés, il a été jugé que, à ce stade, une architecture basée sur la recherche et le prompting serait plus adaptée que l’entraînement direct
- Conception d’une architecture initiale pour le modèle de codage spécialisé Godot
  - Au départ, j’imaginais une chaîne simple : `collecte du jeu de données → génération du jeu de données Q&A → entraînement du modèle`
  - Mais il est nécessaire de bien connaître les différences entre Godot 3 et Godot 4 pour filtrer correctement et générer des réponses précises, ce qui pose un problème
  - Un mauvais filtrage pourrait mêler du code Godot 3, du code Python et des API anciennes dans les réponses, d’où la nécessité de repenser l’architecture
- Conception d’une structure plaçant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - L’idée est de crawler la documentation officielle de migration et la documentation Godot 4, de créer un chatbot RAG, puis d’utiliser ce chatbot pour déterminer si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les orientations d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que la classification Godot 3/4, la conversion Godot 3 → 4, la génération de code Godot 4, la correction d’erreurs Godot 4, le rejet/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = code pur Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total du modèle
- Consultation supplémentaire d’un senior sur le goulot d’étranglement I/O du disque dans le pipeline de stockage et d’entraînement
  - Il est préférable de ne pas lancer le fine‑tuning en temps réel, mais de traiter la collecte, le pré‑ et post‑traitement des données de façon quasi‑temps réel, puis d’effectuer l’entraînement en mode batch
  - Nous envisagerons un traitement batch déclenché par des métriques, par exemple lorsqu’un certain volume de jeu de données est atteint, on lance le renforcement ou le fine‑tuning
  - Comme le coût de ré‑indexation ne peut être éliminé complètement, la stabilité du pipeline de collecte et de transformation des données est jugée plus critique que la latence d’entraînement
- Direction globale actuelle
  - Crawler la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecter les projets Godot sur GitHub et fusionner, par dépôt, le README, la structure du projet et les fichiers GDScript
  - Effectuer un premier filtrage à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utiliser le chatbot RAG pour déterminer la version Godot (3/4), la présence d’API anciennes et la pertinence pour Godot 4
  - Générer des paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraîner le modèle de codage Godot 4 avec les données SFT et DPO/Preference
- Rétrospective
  - Au cours des dix derniers jours, le désir de ne laisser que des résultats aboutis m’a empêché de consigner le processus
  - J’ai réalisé que les expériences ratées, les blocages et les changements de décision intermédiaires constituent les informations les plus précieuses pour orienter les prochaines étapes
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche d’un résultat parfait
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc nous prévoyons que Codex joue le rôle d’assistant en vérifiant et en analysant directement les images d’actifs.  
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.  
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se référera à la description documentée plutôt qu’à l’ouverture directe du PNG.
- Depuis Qwen, nous avons étudié les candidats MCP Reddit via `web-search-mcp` et ajouté [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - L’idée est de brancher le flux de recherche/étude Reddit comme MCP afin de faciliter la recherche de cas communautaires ou de solutions liées à Godot.
- Nous avons consulté le projet de référence pour exécuter facilement le modèle en local, [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)  
  - Nous examinerons s’il peut servir de guide pour simplifier le déploiement du modèle sur GPU ou serveur local.
- En vue d’expérimenter le fine‑tuning, nous avons regardé [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Si, à l’avenir, nous accumulons des schémas de travail Godot ou des cas d’échec nécessitant une adaptation du modèle, nous envisagerons de l’utiliser.
- `qwen2.5-coder` a donné des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp  
  - Sous llama.cpp, l’appel d’outil de Qwen Code n’était pas correctement relié, ce qui entraînait l’affichage de textes comme `<function=glob>`.  
  - Avec vLLM, la possibilité d’appels d’outil est théoriquement meilleure, mais dans nos tests actuels, aucune des deux configurations n’a abouti à une correction de code fiable.  
  - La combinaison modèle/serveur actuelle manque de capacité à saisir le contexte global du projet et à le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un problème de fine‑tuning et d’ajustement d’environnement.  
  - L’objectif est de transformer Qwen d’un simple outil d’assistance en un véritable agent de codage capable d’apporter des modifications de code concrètes.
- Nous allons approfondir les informations supplémentaires sur AlphaEvolve mentionnées par le coach et décider, si nécessaire, de les intégrer au flux d’expérimentation/optimisation du projet.  
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de la carte  
  - Le travail principal de la journée a consisté à lancer Godot et à observer l’état de la carte.  
  - Le modèle n’a pas réussi à interpréter de façon fiable les images et le rendu à l’écran, rendant difficile l’évaluation des améliorations de la carte.
- Personnalisation du MCP de recherche web dans le dépôt privé  
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et au format de sortie souhaités.  
  - Les autres outils que Qwen Code n’ont pas offert une expérience satisfaisante avec le MCP, ce qui a été décourageant.
- Tests comparatifs Qwen Code, Codex, OpenCode  
  - Qwen Code produit souvent des réponses répétitives et des relances de planification.  
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.  
  - Certains outils échouent lors de la planification ou font intervenir des sous‑agents de recherche qui parcourent le système de fichiers, perturbant le flux.
- Expérimentation de modèles spécialisés Godot  
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des schémas de code correspondant à d’anciennes versions de Godot plutôt qu’à la version actuelle, d’où l’intérêt d’essayer un modèle spécialisé.  
  - Cependant, ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, ce qui le rend moins fiable que prévu.
- Rétrospective sur l’usage des outils IA  
  - Sans réglage fin, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé.  
  - Le travail Godot nécessite une validation visuelle réelle pour être considéré comme terminé.  
  - J’ai l’impression que ce domaine ne me convient pas très bien.  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning.
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code  
  - Alignement du workflow `.github` et du répertoire de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.  
  - Le répertoire `.qwen` étant ignoré, nous l’incluons de force avec `git add -f .qwen`.  
  - Vérification des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.  
  - Le garde‑fou du repository dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon les critères du dépôt actuel.
- Organisation de l’intégration de l’API Qwen via RunPod en mode auto‑hébergé  
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL` et `OPENAI_MODEL`.  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des tokens GitHub PAT, pas des clés d’API modèle.
- Nettoyage du CI  
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui partaient du code source de Qwen Code.  
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, donc conserver le CI d’origine entraînerait des échecs.  
  - Le CI « Idea World » a été simplifié à `npm ci` + `npm run lint` pour correspondre au dépôt.  
  - Après la validation manuelle du lint et de la revue PR Qwen dans la PR #3, le squash merge a été finalisé.
- Investigation du MCP de recherche web  
  - Découverte du `web-search-mcp` qui propose les moteurs `bing`, `brave` et `duckduckgo`.  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévu de le forker plus tard pour adapter le format des résultats de recherche au flux Qwen Code.
- Problèmes rencontrés avec le modèle Qwen 3.6  
  - Mauvaise interprétation de la synchronisation du workflow `.github` en copiant uniquement certains fichiers `.qwen`.  
  - Confirmation que toute synchronisation de répertoires doit d’abord vérifier les différences source/cible.  
  - La capacité de recherche web s’est améliorée, mais l’interprétation des résultats dans le contexte du code nécessite encore une validation séparée.
- À 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.  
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
  - Migration de la configuration ESLint v9 flat (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — notation automatique du code (A~F)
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
