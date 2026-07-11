<!-- multilingual-docs: source=README.md lang=fr hash=922eb1c9f8975c4bd3e384d0199da658054730beedb01acd172bfccd8c55a592 -->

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

### 10 juillet 2026

- Nous avons fait passer la collecte de conversion du document officiel JSONL de Markdown → JSONL de 1180 à 1230 éléments.
- Le pipeline de traduction multilingue a pris plus de retard que prévu, ce qui pourrait allonger le temps nécessaire à la stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que nous avons établis sont les suivants.

Critères de structure des documents :
- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/...`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue utilisent des codes standards comme `ja`, `zh`, `pt-BR` plutôt que des codes arbitraires tels que `jp`, `ch`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à la racine.
- Les modifications du `README.md` ne doivent pas se propager incorrectement aux fichiers à l’intérieur de `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

Critères de liens et de chemins :
- Les liens internes du README et de `docs` sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes de `docs` sont également adaptés à la langue cible.
- Les chemins d’images, les liens de sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document de la langue correspondante.

Critères de synchronisation automatique :
- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans chaque autre langue.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seules les versions correspondantes dans les autres langues sont régénérées.
- On ne traduit pas tout depuis le début à chaque fois.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers échoués sont retirés et ne seront recréés qu’au prochain lancement.
- Les comparaisons de nombre de fichiers ou les simples fichiers de version permettent d’ignorer les dossiers de langue déjà corrects.
- Les fichiers de version utilisent une forme simple comme `v1` ou un nombre, plutôt que des JSON/hash complexes.

Critères de traitement de la traduction :
- La traduction est testée avec l’API réelle.
- Aucun traitement « mock » de succès n’est utilisé.
- La taille des chunks est déterminée en fonction des limites officielles de contexte/sortie du modèle.
- On privilégie la coupe du texte afin que la sortie réelle de traduction ne dépasse pas `max_tokens`.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de la vérification immédiate sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) puis retraduites/revérifiées.
- On évite la structure où l’on ne vérifie qu’une fois à la fin après avoir recombiné tous les chunks.

Critères de vérification :
- Vérifier qu’il ne reste aucun texte coréen dans le résultat traduit.
- Vérifier que les espaces n’ont pas disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les titres sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

Critères de journalisation des échecs :
- Distinguer les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner dans les logs les en‑têtes de réponse, le corps de réponse, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

Critères d’utilisation de l’API NVIDIA :
- Le pipeline de traduction est testé en se basant sur l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros contextes, la limite de sortie peut tronquer la traduction ; le critère de chunk réel est donc la restriction de 4096 tokens en sortie.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

Critères de codage en dur :
- On utilise des règles structurelles comme `docs/<lang>`, les marqueurs, les expressions régulières de liens et le parsing des fences de code.
- Aucun mot ne doit être remplacé ou supprimé arbitrairement.
- On ne supprime pas `example.com` de façon arbitraire.
- On n’enregistre pas chaque fichier de documentation individuellement par son chemin.
- On ne force pas la substitution de tournures ou de mots spécifiques.

Critères opérationnels :
- On examine à la fois GitHub Actions et le runner auto‑hébergé Mac.
- Sur Mac, le flux se poursuit avec un commit/push automatique après chaque exécution.
- On rend visible la progression comme dans GitHub Actions.
- Les logs indiquent quels langages/fichiers/chunks sont en cours de traitement.
- Le nom de branche, l’URL du run, la cause de l’échec et la progression actuelle sont clairement consignés.

En dehors de la traduction, nous avons récemment découvert un document intéressant.

- Nous avons consulté le [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api).
- On peut appeler l’API avec `curl` sans clé et obtenir une réponse texte, ainsi qu’une génération d’image.
- Cela pourrait permettre d’expérimenter légèrement sans créer de clé API ni craindre de facturation.
- Nous avons d’abord développé quelque chose d’amusant avec cela, et nous prévoyons de le publier plus tard après l’avoir davantage testé.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification de code, donc on conserve des slots séparés pour le code Godot 3 et le code Godot 4, qu’ils soient pertinents ou non.
  - Au lieu de créer des JSONL distincts `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les combine en un seul JSONL de justification de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « Oui » pour le code Godot 3 et « Non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion non pertinente sont : « Non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Markdown → JSONL Converter : collecte de la conversion JSONL de la documentation officielle passée de 1074 à 1180 entrées
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée
- En conversant avec le camarade de SSAFY sur le thème « L’IA ne serait‑elle pas identique à l’humain ? », nous avons comparé l’apprentissage de l’IA et celui de l’humain
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA enfant, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les impacts d’astéroïdes, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes
  - Le déclin de la mémoire ou la démence chez les personnes âgées peut être comparé aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de la mémoire chez l’humain
- J’ai rapidement consulté les références partagées par le camarade de SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur
  - Article DesignCompass sur Meta Astryx : article sur le système de conception basé sur React + StyleX publié par Meta. J’ai trouvé intéressant que le système de conception soit conçu pour être compris et utilisé facilement par les agents de codage IA
- Le README s’agrandit, et j’ai estimé que la revue de PR Qwen pouvait ne pas saisir correctement le contexte du code réel en se concentrant sur le texte du README
- Dans le workflow de revue de PR Qwen, j’ai modifié la configuration pour exclure `README.md` des entrées de revue
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 jusqu’à l’entrée 32
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion sur Vercel comme neuf sites multilingues ?
- Ce n’est qu’une idée à garder en note pour le moment, à envisager après l’introduction d’un programme de traduction
- Markdown → JSONL Converter : collecte de la conversion JSONL de la documentation officielle passée de 1040 à 1074 entrées
- Avec le `Qwen Validation Debugger`, j’ai poursuivi de l’entrée 22 à l’entrée 23 uniquement
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md)
- Markdown → JSONL Converter : collecte de la conversion JSONL de la documentation officielle passée de 950 à 1040 entrées
- Avec le `Qwen Validation Debugger`, j’ai continué l’enregistrement de l’entrée 11 à l’entrée 22 après l’entrée 10
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par blocs, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence très stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai fait le point
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais j’ai eu l’impression que les avertissements sévères ne correspondaient pas à la nature du dépôt
- Cette occasion m’a incité à rédiger une rétrospective pour faire le point sur moi‑même
- Markdown → JSONL Converter : collecte de la conversion JSONL de la documentation officielle passée de 850 à 950 entrées
- La plupart des modèles d’endpoint gratuits de NVIDIA semblent limités à environ `max_tokens` = 4096, ce qui a été constaté lors des tests du pipeline de traduction
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’attache une grande importance à mes travaux, alors j’ai créé un fichier de licence pour protéger le code, la documentation et les données du dépôt
- La licence racine s’applique à mes créations originales, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer l’expression et de recentrer le texte sur les sources et les mentions légales
- Je prévois bientôt de réaliser une grande opération de nettoyage documentaire pour rassembler roadmap, rétrospectives, journaux d’observation et enregistrements d’implémentation en un seul document
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai provisoirement placé des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; il faudra encore des tests pour l’étendre aux neuf langues prévues
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`
  - Au moment d’aujourd’hui, 78 endpoints gratuits apparaissent sous le filtre « Free Endpoint »
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données Godot
- Étant donné la quantité importante de documentation déjà accumulée, nous prévoyons de mettre en place un système de traduction automatique
  - Il faut d’abord concevoir un flux permettant de structurer la documentation officielle, les rétrospectives et les spécifications en plusieurs langues
  - Ce flux de traduction automatique est déjà en cours de test dans un dépôt privé
  - Le pipeline de traduction utilisant les API de modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub
  - Une fois totalement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues
- Markdown → JSONL Converter : collecte de la conversion JSONL de la documentation officielle passée de 737 à 850 entrées
- Avec le `Qwen Validation Debugger` créé le 30 juin, j’ai validé les 10 premiers éléments sur les 50 tests prévus
  - Au premier test, le système a considéré comme « oui » un candidat de description de code `docs_chunks` qui était en fait une justification
  - Aux tests 3, 4 et 7, des justifications de migration de Godot 3 étaient acceptées comme « oui » même lorsqu’elles apparaissent dans du code Godot 4
  - Au test 8, un candidat `docs_chunks` sur un sujet similaire a été accepté comme « oui » malgré une divergence avec le comportement réel du code
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons l’amélioration vers un prompt de validation qui évalue plus précisément la relation entre le code actuel et les candidats JSONL
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Pas de rétrospective séparée
- Conversion du document officiel en JSONL avec le convertisseur Markdown → JSONL, passage de 655 à 737 entrées collectées
- Pour le moment, je prévois de publier chaque jour de courts résumés de collecte plutôt que de grandes implémentations
- La collecte n’est effectuée que lorsque RunPod est en marche

</details>

<details>
<summary>Juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde, j’ai mal dormi en regardant les matchs et je n’ai pas pu travailler beaucoup
- La conversion Markdown → JSONL sur `localhost:8501` est actuellement à environ 655 entrées
- Aujourd’hui, je me suis concentré sur la création et le raffinement d’un outil de débogage de tests de validation plutôt que sur une grande collecte/formation
- J’ai défini la stratégie de l’outil de débogage de tests de validation et implémenté l’outil web séparé `Qwen Validation Debugger`
  - Le chemin d’exécution est `tools/qwen-validation-debugger`
  - La commande locale est `npm run validation-debug:debug`
  - L’adresse de base est `http://127.0.0.1:8520/`
- Le 28 juin, j’ai créé manuellement des morceaux de code Godot et des JSONL avec le chatbot Qwen, puis effectué des vérifications « oui / non » à la main
  - Cette méthode a permis de confirmer la faisabilité, mais à mesure que les éléments augmentaient, le copier‑coller et la comparaison des résultats devenaient très lourds
  - En particulier, il faut tester les trois tables `docs_chunks`, `api_mapping`, `label_prototypes` ; si c’est une syntaxe commune, 6 slots sont nécessaires, et si les versions sont séparées, 12 slots, rendant la gestion manuelle très complexe
- L’outil charge un échantillon de 50 éléments de test Godot, et pour chaque élément Qwen doit d’abord les étiqueter comme syntaxe commune ou séparée Godot 3/4
  - Si c’est une syntaxe commune, un seul code commun est généré
  - Si les versions diffèrent, un code Godot 3 et un code Godot 4 sont générés séparément
  - Ensuite, les slots JSONL sont automatiquement constitués pour chaque table
- J’ai confirmé qu’on ne peut pas simplement regrouper `docs_chunks`, `api_mapping`, `label_prototypes` sous le même « oui / non »
  - `docs_chunks` sert de justification de description de code, donc si le code correspond directement, c’est « oui »
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune donne « non »
  - J’ai donc découpé les noms de slots en `justification de description`, `description non pertinente`, `conversion requise`, `déjà appliqué`, `commun/inutile`, `conversion non pertinente`
- Le changement le plus important lors de la création de l’outil a été la séparation du `code de génération JSONL` et du `code cible de validation`
  - Au départ, les JSONL créés à partir de code Godot 3 n’étaient validés que contre le code Godot 3, et ceux de Godot 4 uniquement contre le code Godot 4
  - Mais il faut aussi vérifier que le JSONL basé sur Godot 3 ne donne pas « non » lorsqu’il est appliqué au code Godot 4
  - J’ai donc ajouté séparément les boutons `validation code Godot 3` et `validation code Godot 4` pour chaque slot, et les résultats sont enregistrés individuellement
- Après avoir construit l’outil, la productivité de développement a nettement changé
  - Auparavant, je devais demander à Qwen le code et le JSONL à chaque fois, les réintégrer dans le prompt, les valider, puis comparer mentalement la réponse attendue
  - Maintenant, la sélection d’éléments, l’étiquetage, la génération de code, la création de JSONL, la validation croisée Godot 3/4, et la visualisation du prompt/réponse brute se font sur un même écran
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de ne plus confondre les critères de génération et les codes de validation
  - En répétant les 50 éléments de test, l’état à retenir diminue, ce qui permet de repérer plus rapidement les schémas d’échec
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, l’ordre d’appel de la génération/validation massive de JSONL, et la composition du prompt de validation et du prompt de requête
  - La réponse attendue est fixée selon l’étiquetage et le type de slot, afin que le critère « oui / non » ne prête pas à confusion
  - Les résultats sont affichés immédiatement par slot, ce qui permet d’identifier très rapidement la combinaison code/JSONL qui a échoué
  - Même si l’échec provient du prompt, le prompt utilisé reste affiché, facilitant les corrections ultérieures
- L’outil étant suffisamment abouti, je prévois de ralentir le tempo et, plutôt que d’augmenter la quantité de façon agressive, d’affiner progressivement les critères de validation
- Document de suivi : [Stratégie et journal de mise en œuvre du Qwen Validation Debugger](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de choisir quel flux parmi les différentes alternatives de recherche/validation adopter  
  - En conservant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche full‑text PostgreSQL, l’embedding, le reranker et le validateur de preuves directes Qwen  
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de décision  
  - Ensuite, sur la base de simulations par alternative et d’un tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie F  
  - La stratégie F consiste à enchaîner `BM25 + embedding + reranker + Qwen direct‑evidence validator`  
  - Autrement dit, on garde `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL trouvé constitue une preuve directement applicable au chunk de code actuel  
  - La prochaine validation sera réalisée avec Qwen en testant 50 exemples pour chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`  
  - Pour chaque table, on répartira environ 50 échantillons entre des cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se différencient selon les cas attendus  
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur de preuves directes Qwen accepte ou rejette le JSONL comme justification exacte du chunk de code  
  - En procédant manuellement, la quantité réelle de tests s’avère bien plus importante que prévu  
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`  
  - Pour une fonction/une syntaxe commune, on crée un chunk de code Godot, puis les données attendues `oui`/`non` pour chaque table, on ajoute le prompt + le code de test + les 6 données, et on observe comment le modèle répond  
  - Si la fonction n’est pas commune, il faut préparer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail  
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faudra consigner manuellement le résultat vrai/faux de chaque cas  
  - Nous avons donc conclu qu’il est impossible de terminer les 50 items en une journée ; l’objectif du jour est de n’en traiter que **5**  
  - Après ces 5, nous passerons d’une simple augmentation du nombre de tests à une analyse des schémas de réponses `oui`/`non` déjà observés  
  - En pratique, nous avons réalisé 5 tests sur les 50 prévus  
  - Même avec seulement 5 tests, nous avons constaté que le flux de réponses différait entre le JSONL généré à partir de Godot 3 et celui généré à partir de Godot 4  
  - En particulier, pour du code avec des différences de version, le JSONL de Godot 3 peut produire un `oui` lorsqu’on l’applique à du code Godot 4 grâce à des chaînes communes ou à des preuves de migration, et inversement : le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/target sont mélangées  
  - Ainsi, les prochains tests ne se contenteront plus de vérifier si les 6 réponses sont `oui`/`non`, mais distingueront d’abord s’il s’agit d’une syntaxe commune ou d’une différence de version, puis sépareront la **version de génération du JSONL** de la **version du code testé**, en consignant les réponses brutes selon cette stratégie  
  - Ce processus montre qu’il ne suffit pas de modifier le prompt de validation ; il faut également réviser la stratégie de prompting et la méthode de collecte du jeu de données  
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle  
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle se poursuit ; à ce jour, environ 600 des 1 570 Markdown ont été convertis en JSONL  
  - Document de suivi des tests : [Qwen Godot code JSONL evidence matching test checklist](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)  
  - Référence du schéma : [Qwen test JSONL schema and usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)  
  - Mémo d’enquête : [Retriever search alternatives ChatGPT memo](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)  
  - Document de décomposition à titre d’exemple : [Retriever search alternatives deconstruction document](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)  
  - Documents détaillés par alternative : [A current full‑text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)  
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) que j'avais rédigé le 26, j’ai jugé que la cohérence globale du document était insuffisante  
  - Au lieu d’ajouter simplement du contenu, j’estime qu’il faut un nouveau document, au 27, qui réorganise le même sujet  
  - J’ai donc créé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initialement rédigé contenait beaucoup de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées  
  - J’ai réorienté le document en fonction des retours du PR  
  - J’ai modifié la forme pour indiquer précisément, dans les entrées développées avec `# <chemin relatif>`, quel fichier et quelle ligne sont transmis à l’AST Parser  
  - En me basant sur des plages de lignes réelles comme E020‑E034 de `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, ce qui a été réaffirmé comme règle
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même manière, sans traitement spécial, et le flux de validation par le LLM est conservé
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la documentation du point où l’entrée et la sortie se rejoignent, afin d’éviter que l’IA ne modifie arbitrairement les plages ou ne se contente de descriptions abstraites  
  - Feuille de route : [Flux de suivi des lignes du source input à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour vérifier le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement les entrées du projet Godot  
  - Les entrées du projet développées avec `# <chemin relatif>` sont re‑segmentées par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que les `.godot` et `.tscn` sont découpés en chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode *source‑analysis* et leur exclusion ainsi que la raison sont affichées à l’écran
- Ajout d’une interface de débogage par chunk  
  - Sous chaque chunk, j’ai placé les boutons **docs_chunks recherche**, **api_mapping recherche**, **label_prototypes recherche** et **Validate JSONL**  
  - Au lieu d’une case à cocher globale, la recherche par table s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever montre uniquement `{ "chunkText": "…" }`, en excluant le chemin du fichier, le numéro de ligne et le prompt  
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- En utilisant le débogueur web, j’ai corrigé les problèmes rencontrés  
  - Suppression du chargement automatique d’un exemple de code Godot au démarrage de la page  
  - Vidage de la valeur de l’input d’upload lors du clic afin que l’événement `change` du navigateur se déclenche à nouveau même après un re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques pour éviter la persistance d’anciens scripts JS pendant le développement  
  - Protection de l’appel `client.end()` afin que le nettoyage s’exécute en toute sécurité même si la création ou la connexion du client PostgreSQL échoue
- J’ai consigné le résultat de l’implémentation dans un document séparé avec captures d’écran  
  - Journal d’implémentation : [Source Flow Debugger implementation log](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Capture d’écran : [Source Flow Debugger – écran d’analyse Godot](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment réussie ; la prochaine étape clé sera de déterminer comment exécuter réellement la recherche en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut aussi définir, lors de la validation Qwen, comment juger si le JSONL trouvé est pertinent pour le chunk actuel et comment le rejeter le cas échéant
- Avant d’ajouter la recherche DB, j’ai expérimenté avec GPT pour créer des chunks Godot de démonstration et des JSONL pertinents ou non, afin de tester le prompt de correspondance de preuves  
  - Au départ, le prompt « Ce JSONL contient‑il le code source ? Répondez uniquement oui ou non » renvoyait « oui » tant pour les JSONL pertinents que pour les non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne SOURCE_CODE ou à l’appel d’API réel  
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne considérant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents ont reçu « oui » et les non pertinents « non »  
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL recherché contient‑il une preuve textuelle qui correspond exactement au chunk actuel ? », plutôt que de se baser sur une similarité de sens « plausible »  
  - Journal d’observation : [Sélection du dépôt de test basée sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Journal d’observation : [Prompt de correspondance de preuves JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je créerai plusieurs jeux de démonstration de chunks Godot avec des JSONL pertinents et non pertinents, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet le prompt et le code source à l’AST Parser  
  - Le prompt n’est pas destiné à l’analyse syntaxique de l’AST, mais est séparé pour orienter l’intention d’analyse ainsi que la direction du Retriever/LLM  
  - L’AST Parser reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain. Il faut notamment vérifier que les frontières entre les fragments d’AST, les chunks directs, les requêtes Retriever et les métadonnées de trace restent cohérentes dans le texte  
  - Feuille de route : [Flux de transmission du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Réorganisation du rôle de `docs_chunks`, `api_mapping`, `label_prototypes` dans le pipeline d’analyse du code source de Godot  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. Il recherche les fragments de documentation officielle en fonction des morceaux d’AST/code et des prompts, élimine les preuves non pertinentes, puis crée le JSONL de description.  
  - `api_mapping` stocke comment les noms de fonctions, de classes et de symboles ont changé de Godot 3 à Godot 4.  
  - `label_prototypes` conserve les modèles de transformation lorsque non seulement le nom change, mais que la façon d’utiliser la fonction, la composition des arguments et les schémas d’appel sont entièrement modifiés.  
- Structuration de l’analyse d’un projet GitHub ou du système de fichiers local par morceaux d’AST/code, appel du Retriever nécessaire, puis appel à la demande de Qwen 3.6  
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les changements de mode d’utilisation/patterns d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.  
  - Les résultats de recherche du Retriever, la validation par LLM et le passage du Validator sont stockés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, elle ne sert que de dépôt des résultats de jugement avant la classification du système de fichiers.  
  - À l’avenir, les fichiers classés serviront de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification LLM, nous avons constaté que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown complet ; nous avons corrigé cela pour transmettre le Markdown entier comme prévu.  
  - Cette tâche a rappelé que la documentation n’est pas seulement un enregistrement, mais aussi une vérification du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, nous avons observé que l’état précédent n’était pas réinitialisé et la conversion a repris là où elle s’était arrêtée.  
  - Après le redémarrage, le fichier en cours est revenu à l’état `pending` ; en relançant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les longues conversions, nous avons noté la nécessité d’une alerte précoce indiquant l’arrêt ou l’indisponibilité du serveur RunPod.  
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration locale PostgreSQL pour le classificateur RAG de la documentation officielle de Godot  
  - Mise en place d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.  
  - La colonne `payload` de la base de données est alignée avec les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.  
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.  
  - La colonne d’embedding reste vide ; l’index vectoriel réel sera créé après la confirmation des dimensions du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la DB locale  
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la DB, nous le convertissons d’abord en JSONL intermédiaire pour prévisualiser et valider.  
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL local.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Récit des raisons pour lesquelles le dépôt a d’abord été rendu public puis rendu privé, et réflexion sur la mise à disposition du code  
  - L’insécurité quant à mon niveau actuel rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur un environnement Oracle Cloud avec 24 Go de VRAM pour automatiser les workflows GitHub/PR, mais la perte du compte Oracle Cloud et la complexité de la configuration RunPod ont reporté cette automatisation à plus tard.  
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la DB locale  
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de terminer les 1 500 aujourd’hui.  
  - D’après les logs, en 1 h 09 min nous avons traité 39 fichiers `done` + 4 `deferred`, soit 43 fichiers au total.  
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion des 1 570 fichiers estimée à environ 42 heures.  
- Plan de validation pour les prochains jours, sachant que le temps sera probablement limité  
  - Injection du JSONL déjà généré dans PostgreSQL local et vérification de la capacité de recherche.  
  - Selon le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), nous testerons en petit le flux : script Python → code source → parseur AST → Retriever → evidence JSONL → appel API Qwen 3.6.  
  - Nous observerons ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller les repères globaux
  - J’ai conclu qu’il faut d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées pour chaque étape
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et revu
- J’ai structuré le schéma et l’architecture du classificateur RAG de la documentation officielle de Godot comme document de feuille de route principal
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL
  - Documentation du projet de tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre d’un convertisseur Markdown → JSONL
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables
  - J’ai indiqué qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense pour éviter la collecte de données malveillantes lors du processus de collecte
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII altérés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café et aujourd’hui je me sens très mal, ce qui m’a empêché de coder correctement
- J’ai supprimé tous les livrables de chunking / post‑traitement Godot RAG créés le 17 juin à partir de la ligne de base
  - Suppression des livrables v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping
  - Suppression des scripts préliminaires de chunking / post‑traitement / validation ainsi que du premier brouillon de chat/index RAG
  - Le répertoire `work/godot_rag/` est laissé vide afin de ne pas le prendre comme référence de base
- J’ai consigné les raisons de cette décision en rétrospective
  - J’ai jugé que le problème venait du fait d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle
  - L’objectif de se baser sur l’ensemble de la documentation officielle de Godot a été détourné par un “API MVP” choisi arbitrairement par le LLM et par des directions de codage dur/hyper‑renforcement, ce qui a contaminé le processus
  - J’ai noté qu’en l’absence d’instructions de ma part, ChatGPT/Codex réduisait arbitrairement le périmètre ou supposait qu’une réponse était disponible avant la fin d’une étape, générant ainsi des livrables prématurés
  - J’ai conclu que lorsque les productions du LLM, les candidats regex, les références de la documentation officielle et les règles approuvées par l’utilisateur se mélangent, on ne peut plus les utiliser comme critères pour le labeler / le classificateur RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle
  - La couche d’analyse statique est insuffisante
  - Aucun mécanisme de validation basé sur l’AST / le parseur GDScript
  - Le graphe de dépendances du projet Godot est faible
  - La validation d’exécution / de syntaxe est insuffisante
  - La taxonomie des labels reste grossière
  - La distinction de provenance entre les productions du LLM et les réponses vérifiées est faible
  - La conception de la prévention des fuites de données / de la déduplication est insuffisante
- La prochaine direction de travail est réinitialisée sur l’analyse de la source `godot_docs_full`
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown
  - En fonction de la structure de la documentation officielle de Godot, il faut redéterminer quel niveau de chunk (page, section, membre d’API) utiliser
  - J’ai conclu qu’il faut d’abord définir les critères du rapport de validation avant de procéder au chunking
- Rétrospective de développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganiser la direction du modèle de codage Godot 4, non pas comme un apprentissage Q&A simple, mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - Jugé que de simples Q&A d’instruction ne permettent pas de gérer des requêtes de type « crée une carte » à l’échelle d’un projet  
  - Un véritable agent de codage nécessite une trajectoire incluant l’exploration du dépôt, la sélection de fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Enregistrer les mots‑clés `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Recenser comme références les trajectoires d’agent SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset  
- Documenter la feuille de route complète du développement du LLM Godot sous forme d’images et de texte  
  - Structurer le flux global en étapes `données → chatbot RAG de première passe → SFT → DPO → Agent SWE`  
  - Diviser de la phase de préparation Stage 0 à l’amélioration continue Stage 6, en détaillant collecte/structuration des données, chatbot RAG de première passe, étiquetage des données, entraînement du modèle, développement de l’Agent SWE, exploitation/re‑entraînement  
  - L’idée maîtresse : créer d’abord un chatbot RAG de première passe expert des documents Godot, l’utiliser pour étiqueter/transformer les données GitHub, puis étendre à l’entraînement du modèle et à l’Agent SWE  
- Ajouter une note sur la structure de génération de données basée sur le juge RAG de Godot  
  - Ne pas confier la décision finale d’étiquette au LLM ; laisser le pipeline système déterminer les étiquettes et la validation  
  - Concevoir le LLM uniquement comme assistant de génération (code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch)  
  - Documenter le flux depuis l’extraction de symboles, la recherche, le scoring d’étiquettes, jusqu’au montage/validation JSONL, en s’appuyant sur la DB de mappage API, la DB vectorielle de la documentation officielle et la DB de prototypes d’étiquettes  
  - Classifier les jeux de données cibles en 8 catégories : classification de version, mappage API, correction de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées  
- Consigner séparément le flux de développement MVP menant du juge RAG de Godot au modèle de codage Qwen 3.6  
  - Documenter le processus depuis la préparation du document source `godot_docs_full.zip`, le découpage initial avec `chunk_docs.py`, le post‑traitement spécifique à Godot, jusqu’à la mise en place de l’infrastructure de recherche locale  
  - Combiner Vector DB, Keyword Index, Reranker, API Mapping DB, Label Prototype DB pour que le système décide des étiquettes  
  - Après structuration des données GitHub, exécuter le juge RAG et limiter le rôle du LLM à l’assistance de génération (code modifié, explications, exemples QA)  
  - Dans le premier SFT Qwen 3.6, viser la priorité à Godot 4, la sortie de base GDScript, le rejet de l’API Godot 3, puis poursuivre avec DPO et l’extension SWE  
- Résoudre le problème de mise à jour du « grass » GitHub en ajustant les paramètres Git author/email  
  - Modifier la configuration Git globale en `yyeongjin <appsky1888@gmail.com>`  
  - Identifier que les e‑mails d’auteur/committer de l’historique `main` étaient mélangés (e‑mail localhost, e‑mail Naver, noreply GitHub, etc.)  
  - Uniformiser les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et pousser les changements à distance  
  - Conserver l’état avant réécriture dans la branche locale de sauvegarde `backup/before-author-email-rewrite-2026-06-17`  
- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réfléchir à nouveau aux questions sur le jeu de données/pipeline RAG Godot 4 pendant le trajet en bus vers Séoul  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet était Godot 3 ou Godot 4  
  - Mais il est apparu douteux que le contexte complet du projet et les extraits de documentation officielle récupérés puissent être insérés simultanément dans le contexte d’entrée du modèle  
- Examiner les limites du contexte d’entrée lors de la création d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de nombreux fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter à cela la documentation officielle récupérée par RAG augmente fortement la taille de l’entrée ; il est donc plus crucial de concevoir une sélection des fichiers et des fragments de documentation que de simplement accumuler du texte  
- Questionner la forme du jeu de données questions/réponses  
  - Une requête du type « crée une carte » ne se résout pas toujours par un seul extrait de code ; elle peut nécessiter plusieurs étapes d’inférence : compréhension de la structure du projet, identification des assets, analyse du style de code existant, vérification de la syntaxe Godot 4, décision des fichiers à modifier, etc.  
  - Ainsi, se demander si le jeu de données d’instructions doit contenir uniquement le code final ou s’il faut également enregistrer les étapes d’exploration et de décision  
- Anticiper un possible regain de poids du pré‑entraînement Python lors du traitement par morceaux (chunks)  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait privilégier les poids Python lors de la lecture du projet et des documents par morceaux  
  - Il semble nécessaire d’injecter fortement le contexte Godot 4 en tête de prompt et de filtrer plus strictement, lors du pré‑traitement, tout code Godot 3 ou réponse de style Python  
- Synthèse du jour  
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’essentiel est de concevoir comment le modèle lira le contexte réel et prendra ses décisions  
  - Diviser le contexte du projet selon fichiers/rôles/dépendances, et enrichir les données d’instruction non seulement avec la réponse finale mais aussi, le cas échéant, avec le flux d’exploration et de décision  
  - Renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant l’inférence  
- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- Décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions des dix derniers jours, j’ai résumé le processus de recherche et de conception d’une architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen en local sur PC afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté d’exécuter un modèle 9B sous WSL sur une machine équipée d’un RTX 3060
  - Cependant, les problèmes de vitesse de connexion réseau et de latence de réponse étaient importants, et le temps de pré‑traitement avant la génération de la réponse dépassait 5 minutes, ce qui a conduit à l’abandon de l’expérience locale
- Recherche sur la collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) de Hugging Face a été identifié comme référence
  - Analyse, via Gemini, de la manière dont ce jeu de données a été construit
  - L’idée centrale était de fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, en exploitant des indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a constaté qu’il était possible de filtrer même des langages marginaux dépourvus de fichiers de dépendance JSON
- Vision d’une vidéo de fine‑tuning portant sur le langage de programmation ancien OPL pour comprendre le flux de fine‑tuning
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - Cependant, la collecte du jeu de données et la transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la façon de collecter efficacement des données de langages marginaux d’une version précise
  - La réponse a indiqué que le jeu de données Godot consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de données Q&A destiné à l’entraînement d’assistants
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « conçois une carte » risquerait de produire une réponse centrée sur Python, fortement apprise par le modèle de base
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité du contenu étant orientée Python, il n’est pas directement exploitable comme jeu de données d’entraînement exclusif à Godot 4
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans le mentionner explicitement, mais étant donné le poids des poids Python du modèle, il est préférable d’inclure clairement le contexte `Godot` dans la question pour augmenter les chances d’une réponse correcte
- Consultation d’un senior de l’école concernant les approches RAG et prompting
  - Au lieu d’injecter l’ensemble des données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les informations nécessaires
  - Le coût et le temps de ré‑indexation de gros volumes de texte étant élevés, une architecture axée sur la recherche/prompting semble plus adaptée à ce stade que l’entraînement massif
- Conception d’une architecture initiale pour un modèle de codage spécialisé Godot
  - Au départ, j’envisageais un flux simple : `collecte du jeu de données → génération de jeu de données Q/A → entraînement du modèle`
  - Mais il est apparu que, pour filtrer correctement et générer des réponses précises, il faut bien connaître les différences entre Godot 3 et Godot 4
  - Un mauvais filtrage pourrait mélanger du code Godot 3, du code Python ou des API obsolètes dans les réponses, ce qui a conduit à repenser l’architecture
- Proposition d’une structure plaçant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - En crawlant la documentation officielle de migration et la documentation Godot 4, on crée un chatbot RAG qui détermine si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 sont transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les directions d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, ou rejet/correction d’API Godot 3
  - En DPO/Preference, on peut constituer des données de préférence où `mauvaise réponse = réponse contenant du code Godot 3` et `bonne réponse = réponse purement Godot 4`
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total du modèle
- Demande de conseil supplémentaire à un senior de l’école concernant le goulot d’étranglement I/O disque du pipeline de stockage et d’entraînement
  - Il est préférable de ne pas lancer le fine‑tuning en temps réel, mais de traiter la collecte, le pré‑ et post‑traitement des données de façon quasi‑instantanée, puis d’effectuer l’entraînement en mode batch
  - On envisage un traitement batch déclenché lorsque le jeu de données dépasse un certain seuil, basé sur des métriques
  - Le coût de ré‑indexation ne peut être éliminé complètement, donc la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Synthèse de la direction actuelle
  - Crawling de la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecte de projets Godot sur GitHub et fusion de README, structure du projet et fichiers GDScript par dépôt
  - Filtrage initial à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API anciennes et la pertinence pour Godot 4
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraînement du modèle de codage Godot 4 avec des données SFT et DPO/Preference
- Rétrospective
  - Au cours des dix derniers jours, le désir de ne conserver que les résultats finis m’a empêché de documenter le processus
  - J’ai réalisé que les expériences échouées, les blocages rencontrés et les décisions intermédiaires constituent les informations les plus utiles pour orienter les étapes suivantes
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche de la perfection
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance **Godot** [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacités d’interprétation d’images, donc nous prévoyons que **Codex** jouera le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs  
  - **Codex** enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, son éventuelle duplication et les précautions, le tout en anglais  
  - Nous prévoyons que **Qwen**, lorsqu’il sélectionne un actif dans le code Godot, se référera à la description documentée de l’actif plutôt que d’ouvrir le PNG directement  
- Via `web-search-mcp`, **Qwen** a étudié les candidats MCP de Reddit et a ajouté [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - L’idée est de brancher le flux de recherche/investigation Reddit sur le MCP afin de faciliter la recherche de cas communautaires ou de solutions liées à Godot  
- Nous avons consulté le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour exécuter facilement le modèle en local  
  - Nous examinerons s’il peut servir de guide pour simplifier le déploiement du modèle sur GPU/local serveur  
- En vue d’expérimenter le fine‑tuning, nous avons regardé [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir des schémas de travail ou des échecs rencontrés dans Godot, nous l’utiliserons  
- `qwen2.5-coder` a donné des réponses différentes selon qu’il était exécuté avec vLLM ou avec llama.cpp  
  - Sous **llama.cpp**, l’appel d’outil du code Qwen ne se connecte pas correctement, ce qui entraîne l’affichage de textes comme `<function=glob>`  
  - Avec **vLLM**, la possibilité d’appeler des outils est plus élevée, mais dans nos tests actuels, aucune des deux configurations n’a abouti à des corrections de code fiables  
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet et à le corriger ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement plutôt que d’abandonner  
  - L’objectif est de transformer Qwen d’un simple outil d’assistance limité en un véritable agent de codage capable de modifier le code de façon autonome  
- Nous explorerons davantage **AlphaEvolve** mentionné par le coach, afin de décider s’il convient d’intégrer cet outil dans notre flux d’expérimentation/optimisation du projet  
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de la carte  
  - Le travail réel du jour consistait à lancer Godot et à observer l’état de la carte  
  - Le modèle n’a pas pu interpréter de façon fiable les images et le rendu à l’écran, rendant difficile l’évaluation des améliorations de la carte  
- Personnalisation du MCP de recherche web dans un dépôt privé  
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et aux sorties souhaitées  
  - Les outils autres que **Qwen Code** n’ont pas offert une expérience de recherche MCP satisfaisante, ce qui a été décourageant  
- Tests comparatifs **Qwen Code**, **Codex**, **OpenCode**  
  - **Qwen Code** produit souvent des réponses répétitives et relance fréquemment la planification  
  - **Codex** et **OpenCode** montrent leurs limites dans la compréhension du contexte Godot et l’interprétation d’images  
  - Certains outils échouent lors de la phase de planification, et les sous‑agents de recherche consultent le système de fichiers de façon inappropriée, perturbant le flux  
- Expérimentation de modèles spécialisés Godot  
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des schémas de code plus anciens que la version actuelle de Godot, d’où l’intérêt d’essayer un modèle spécialisé  
  - Ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, il n’est donc pas aussi fiable que prévu  
- Rétrospective de l’utilisation des outils IA  
  - Sans réglage fin, **Qwen Code** semble reproduire les mêmes problèmes quel que soit le modèle utilisé  
  - Un travail Godot ne peut être considéré comme terminé sans validation visuelle du rendu  
  - J’ai l’impression que ce domaine ne correspond pas à mes forces  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning ciblé  
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation **Qwen Code**  
  - Alignement du workflow `.github` et du répertoire de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`  
  - Le répertoire `.qwen` étant ignoré, il a été ajouté de force avec `git add -f .qwen`  
  - Vérification de la configuration GitHub Actions liée aux revues de PR Qwen, au triage d’incidents et aux bots de suivi  
  - Le garde‑fou du dépôt dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon les critères du dépôt actuel  
- Documentation de l’intégration de l’API Qwen auto‑hébergée sur RunPod  
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` ne sont pas des clés d’API modèle mais des tokens PAT GitHub  
- Nettoyage du CI  
  - Suppression du contrôle SDK Python et du workflow de tests E2E qui présupposaient la structure originale de Qwen Code  
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, donc garder le CI d’origine entraînerait des échecs  
  - Le **Idea World CI** a été simplifié pour le dépôt actuel : `npm ci` + `npm run lint`  
  - Après la validation manuelle du lint et de la revue de PR Qwen dans la PR #3, le squash merge a été effectué avec succès  
- Investigation du MCP de recherche web  
  - Exploration du `web-search-mcp` qui propose les moteurs `bing`, `brave` et `duckduckgo`  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévision de forker ce projet pour adapter le format des résultats de recherche au flux de **Qwen Code**  
- Problème découvert avec le modèle **Qwen 3.6**  
  - Interprétation erronée d’une synchronisation du workflow `.github` comme une simple copie de fichiers `.qwen`  
  - Confirmation que toute synchronisation de répertoires doit d’abord vérifier les différences entre source et cible  
  - La capacité à rechercher des informations sur le web s’est améliorée, mais l’interprétation des résultats dans le contexte d’une tâche de code nécessite encore une validation séparée  
- Après 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires  
- Rétrospective du développement : [docs/retrospectives/2026-05-29.md](docs/fr/retrospectives/2026-05-29.md)

### 28 mai 2026

- Création du projet
- Organisation du concept du jeu d’agriculture
- Collecte et téléchargement des assets du jeu (132 PNG)
  - Clone du dépôt GitHub : GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Source : Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licence gratuite)
  - Classification des assets : personnages (26), tuiles (19), objets (36), interface (31)
  - Tous utilisables à des fins commerciales
- Configuration du pipeline CI/CD : GitHub Actions + reviewdog + ESLint + actionlint
  - Migration de la configuration plate d’ESLint v9 (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — notation du code (A~F) évaluée automatiquement
- Intégration d’outils IA : CodeRabbit + Qwen Code (auto‑hébergé sur RunPod)
- LLM : Qwen 3.6 35B (RunPod) utilisé pour le développement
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
