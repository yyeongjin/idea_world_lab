<!-- multilingual-docs: source=README.md lang=fr hash=8d55b7fba3f3991face81fcc8e8688e7f229aa734777a993fdf3fc0472456ce0 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et consignant Godot, la collecte de données, la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer un jeu. Je voulais reproduire dans un jeu des scènes que j’aimerais vivre dans la réalité, comme une simulation d’agriculture familiale.

Aujourd’hui, le projet s’est élargi pour mieux comprendre Godot, expliquer, corriger et transformer le code Godot, et créer des outils à cet effet. Au final, je souhaite aussi réaliser le `idea_world` que j’imagine, en m’appuyant sur ces expériences et outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un espace où l’on laisse passer les idées, mais un lieu où l’on consigne les expériences, rétrospectives, architectures, collecte de données, préparation d’entraînement de modèles et orientations de développement de jeux nécessaires à la création de `idea_world`.

Ce n’est pas non plus un dépôt qui doit paraître comme un produit fini. Il inclut les expériences échouées et les décisions hésitantes, afin de montrer comment je réfléchis et corrige les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG tiré de la documentation Godot. Nous collectons des ressources basées sur la documentation officielle, préservons le texte original, séparons les rôles des tables, faisons correspondre les sources, ajoutons des validateurs et utilisons un débogueur pour vérifier les échecs, tout en documentant ce flux de production.

Les documents officiels Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Tout le reste – rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication, notes de conception d’outils – est du travail original.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Il vise à apprendre et partager au sein de l’écosystème open‑source, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont répertoriées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Le jeu initialement envisagé

Le premier jeu qui m’est venu à l’esprit était une simulation d’agriculture familiale. Je voulais reproduire la sérénité ressentie dans *Stardew Valley*, la sensation de vivre tranquillement à la ferme, et offrir une expérience de vie difficile à réaliser dans la réalité.

Aujourd’hui, je travaille d’abord sur les modèles et outils Godot qui permettront de créer ce jeu de façon optimale. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour inclure les travaux de base nécessaires à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL  
- Organisation des justifications pour la migration de Godot 3 → Godot 4  
- Conception d’un jeu de données pour l’explication / la transformation du code Godot  
- Expérimentations sur les flux Retriever, Validator, appel LLM  
- Création d’outils et de modèles réutilisables plus tard dans la production de jeux  

## Flux de développement / automatisation

- **LLM** : expérimentation basée sur Qwen 3.6 35B. Validation des flux de classification de la documentation Godot, d’explication de code et de génération de données de migration.  
- **AI PR review** : en plus de l’application CodeRabbit GitHub, j’ai importé le workflow qwen‑code et l’ai personnalisé pour laisser des commentaires de revue adaptés à mon style.  
- **AI PR review API** : après un premier arrêt pour des raisons de coût, le processus a été reconverti pour utiliser le tier gratuit d’OpenRouter avec openai/gpt‑oss‑120b:free, puis repris.  
- **Static CI** : GitHub Actions + ESLint  
- **Score de code** : évaluation automatique CodeFactor de A à F  
- **Assets** : examen d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.  

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 12 juillet 2026

- Déploiement en production de l’application de journal multilingue sur Vercel  
- Lien de déploiement : [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)  
- Pour l’instant, il s’agit du domaine par défaut de Vercel ; un domaine personnalisé sera ajouté plus tard, et le lien officiel du README sera remplacé en conséquence  
- Conversion de la documentation officielle en JSONL via le *Markdown → JSONL Converter* : passage de 1 230 à 1 260 fichiers collectés  
- Introduction d’un pipeline de traduction automatique le 11 juillet  
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)  

</details>

### 10 juillet 2026

- Nous avons fait passer le nombre de conversions du document officiel JSONL avec le convertisseur Markdown → JSONL de 1180 à 1230.
- Le pipeline de traduction multilingue a été plus retardé que prévu, ce qui pourrait allonger le temps nécessaire à la stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que nous avons établis sont les suivants.

Critères de structure des documents :
- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/...`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue utilisent les codes standards tels que `ja`, `zh`, `pt-BR` plutôt que des codes arbitraires comme `jp`, `ch`.
- Le `README.md` à la racine reste le document racine.
- La version traduite du README est également traitée à la racine.
- Les modifications du `README.md` ne doivent pas être propagées à tort comme des modifications de fichiers dans `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

Critères pour les liens et les chemins :
- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également adaptés à la langue cible.
- Les chemins d’images, les sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document dans la langue choisie.

Critères de synchronisation automatique :
- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans chaque autre langue.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seules les versions correspondantes dans les autres langues sont recréées.
- On ne traduit pas tout à chaque exécution.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers en échec sont retirés et recréés lors de la prochaine exécution.
- Les dossiers de langue déjà à jour, déterminés par comparaison du nombre de fichiers ou d’un simple fichier de version, sont ignorés.
- Le fichier de version utilise une forme simple comme `v1` ou un nombre, plutôt qu’un JSON ou un hash complexe.

Critères de traitement de la traduction :
- La traduction est testée avec l’API réelle.
- Aucun traitement « mock » de succès n’est utilisé.
- La taille des chunks est définie en fonction des limites officielles de contexte/sortie du modèle.
- Il est plus important de tronquer la sortie réelle afin qu’elle ne dépasse pas `max_tokens` que le contexte d’entrée.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de cette vérification sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) avant d’être retraduites/re‑vérifiées.
- On évite une structure qui ne vérifie qu’une seule fois à la fin après avoir recombiné tous les chunks.

Critères de vérification :
- S’assurer qu’aucun texte coréen ne subsiste dans le résultat traduit.
- Vérifier que les espaces blancs n’ont pas disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les titres sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire les livrables pour s’assurer qu’ils ne contiennent pas d’anomalies par rapport à l’original.

Critères de journalisation des échecs :
- Distinguer les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Enregistrer les en‑têtes de réponse, le corps, le temps de latence, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

Critères d’utilisation de l’API NVIDIA :
- Le pipeline de traduction est testé avec l’API NVIDIA.
- `gpt-oss-120b` accepte jusqu’à 128 k de contexte d’entrée, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros contextes, la limite de sortie peut tronquer la traduction ; le critère de chunk réel est donc basé sur la restriction de 4096 tokens en sortie.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑tentative en cas d’erreur.

Critères de codage en dur :
- On utilise des règles structurelles telles que `docs/<lang>`, les marqueurs, les expressions régulières de liens et le parsing des fences de code.
- Aucun mot n’est remplacé ou supprimé arbitrairement.
- On ne supprime pas `example.com` de façon arbitraire.
- On n’enregistre pas chaque fichier de documentation individuellement via son chemin.
- On ne force pas la substitution de formulations ou de mots spécifiques.

Critères opérationnels :
- On examine à la fois les GitHub Actions et le runner auto‑hébergé Mac.
- Même sur Mac, le flux se termine par un commit/push automatique après la fin.
- On rend la progression visible comme dans GitHub Actions.
- Les logs indiquent quels langages/fichiers/chunks sont en cours de traitement.
- Le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement sont clairement consignés.

En dehors de la traduction, nous avons récemment découvert un document intéressant.

- Nous avons consulté le [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Même sans clé API, on peut appeler avec `curl` et obtenir une réponse texte, et il semble possible de générer des images.
- Cela pourrait permettre d’expérimenter légèrement sans créer de clé API ni craindre de facturation.
- Nous avons d’abord développé quelque chose d’amusant avec cela, et nous prévoyons de le publier plus tard après l’avoir davantage testé.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification du code, donc on conserve les slots d’explication pour le code Godot 3, le code Godot 4 et les explications non liées.
  - Au lieu de créer séparément des JSONL `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les combine dans un même fichier JSONL servant de base de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « Oui » pour le code Godot 3 et « Non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion non liée sont : « Non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 1074 à 1180 éléments.
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée.
- En discutant avec le camarade de SSAFY du sujet « L’IA ne serait‑elle pas semblable à l’humain ? », nous avons comparé l’apprentissage de l’IA et celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et le fait que les parents corrigent les répétitions pourrait être vu comme du DPO.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les impacts d’astéroïdes, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes.
  - La perte de mémoire ou la démence chez les personnes âgées peut être comparée aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour l’humain.
- J’ai rapidement consulté les références partagées par le camarade de SSAFY.
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur.
  - Article de DesignCompass sur Meta Astryx : article sur le système de conception basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il s’agit d’un système de conception conçu pour être compris et utilisé facilement par les agents de codage IA.
- Le README devient de plus en plus volumineux, et j’ai estimé que la revue de PR Qwen pouvait ne pas saisir correctement le contexte du code réel en lisant le corps du README.
- Dans le workflow de revue de PR Qwen, j’ai exclu le fichier `README.md` de l’entrée de la revue.
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 jusqu’à l’entrée 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme neuf sites multilingues sur Vercel ?
- C’est encore une réflexion à envisager après l’introduction du programme de traduction ; pour l’instant, je la garde comme note d’idée.
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 1040 à 1074 éléments.
- Avec le `Qwen Validation Debugger`, j’ai poursuivi l’enregistrement de l’entrée 22 jusqu’à l’entrée 23 uniquement.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 950 à 1040 éléments.
- Avec le `Qwen Validation Debugger`, j’ai continué l’enregistrement après l’entrée 10, de l’entrée 11 à l’entrée 22.
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai fait le point.
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais je trouve que le ton très avertissant ne correspond pas à la nature du dépôt.
- Cette occasion m’a incité à rédiger une rétrospective pour faire le point sur moi-même.
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 850 à 950 éléments.
- La plupart des modèles d’endpoint gratuit de NVIDIA semblent limiter le `max_tokens` à environ 4096 ; cela a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’attache une grande importance à mes travaux, alors j’ai créé un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mes créations originales, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer le ton et de me concentrer sur les sources et les mentions légales.
- Je prévois bientôt de procéder à une grande réorganisation de la documentation, incluant la feuille de route, les rétrospectives, les journaux d’observation et les enregistrements d’implémentation.
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai provisoirement placé des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, le filtre **Free Endpoint** répertorie 78 endpoints gratuits.
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données de Godot.
- Étant donné la quantité croissante de documentation, nous prévoyons de mettre en place un système de traduction automatique.
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues.
  - Ce flux de traduction automatique est déjà en cours de test dans un dépôt privé.
  - Le pipeline de traduction utilisant l’API des modèles gratuits de NVIDIA fonctionne partiellement avec les secrets du workflow GitHub.
  - Une fois complètement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues.
- Avec le convertisseur Markdown → JSONL, la collecte de la conversion JSONL de la documentation officielle est passée de 737 à 850 éléments.
- Avec le `Qwen Validation Debugger` créé le 30 juin, j’ai validé les 10 premiers items sur les 50 tests prévus.
  - Au premier item, j’ai constaté que le système jugeait correctement comme « oui » une autre description de code dans `docs_chunks` présentée comme preuve.
  - Aux items 3, 4 et 7, des justifications de migration de Godot 3 apparaissent comme « oui » même dans du code déjà adapté à Godot 4.
  - Au item 8, un candidat `docs_chunks` sur un sujet similaire est accepté comme « oui » malgré une divergence avec le comportement réel du code.
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons l’enregistrement vers l’amélioration du prompt de validation afin qu’il évalue plus précisément la relation entre le code actuel et les candidats JSONL.
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Pas de rétrospective séparée  
- Conversion du Markdown → JSONL avec le convertisseur officiel, passage de 655 à 737 entrées JSONL collectées  
- Pour le moment, je prévois de publier chaque jour un court compte‑rendu de collecte plutôt que de gros développements  
- La collecte n’est effectuée que lorsque RunPod est lancé  

</details>

<details>
<summary>juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde : j’ai trop regardé les matchs pour bien dormir, donc peu de travail  
- La conversion Markdown → JSONL sur `localhost:8501` est actuellement à environ 655 entrées  
- Aujourd’hui, je me suis concentré sur la création et le raffinement d’un outil de test de validation plutôt que sur une grande collecte ou formation  
- Stratégie de l’outil de test de validation : implémentation de `Qwen Validation Debugger`  
  - Chemin d’exécution : `tools/qwen-validation-debugger`  
  - Commande locale : `npm run validation-debug:debug`  
  - Adresse de base : `http://127.0.0.1:8520/`  
- Le 28 juin, j’ai créé manuellement des chunks de code Godot et des JSONL avec le chatbot Qwen, puis effectué des validations « Oui / Non » à la main  
  - Cette méthode a confirmé la faisabilité, mais la copie‑collage et la comparaison des résultats deviennent rapidement ingérables à mesure que les items augmentent  
  - En particulier, il faut tester les trois tables `docs_chunks`, `api_mapping`, `label_prototypes` ; si la syntaxe est commune, 6 slots sont nécessaires, sinon 12, ce qui rend la gestion manuelle très complexe  
- L’outil charge un échantillon de 50 items de test Godot, et demande à Qwen de les étiqueter d’abord comme syntaxe commune ou séparation Godot 3/4  
  - Si c’est une syntaxe commune, un seul code commun est généré  
  - Si les versions diffèrent, des codes Godot 3 et Godot 4 sont générés séparément  
  - Ensuite, les slots JSONL sont remplis automatiquement par table  
- J’ai confirmé que les tables `docs_chunks`, `api_mapping`, `label_prototypes` ne peuvent pas être regroupées sous un même « Oui/Non »  
  - `docs_chunks` sert de justification de description de code ; si le code correspond directement, la réponse est « Oui »  
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune donnent « Non »  
  - J’ai donc créé les noms de slots suivants : `Justification de description`, `Description non pertinente`, `Conversion requise`, `Déjà appliqué`, `Commun/Non nécessaire`, `Conversion non pertinente`  
- Le changement majeur lors du développement de l’outil a été la séparation du **code de génération JSONL** et du **code cible de validation**  
  - Au départ, les JSONL générés à partir de code Godot 3 étaient validés uniquement sur du code Godot 3, et ceux de Godot 4 uniquement sur du code Godot 4  
  - En pratique, il faut aussi vérifier que le JSONL basé sur Godot 3 donne bien « Non » lorsqu’il est appliqué à du code Godot 4  
  - J’ai donc ajouté, pour chaque slot, des boutons distincts « Validation code Godot 3 » et « Validation code Godot 4 », avec sauvegarde séparée des résultats  
- Après la mise en place de l’outil, la productivité a nettement augmenté  
  - Auparavant, je devais demander à Qwen le code et le JSONL à chaque fois, les coller dans le prompt, valider, puis comparer mentalement la réponse attendue  
  - Désormais, sélection d’item, étiquetage, génération de code, génération de JSONL, validation croisée Godot 3/4, et visualisation du prompt/réponse brute se font sur une même interface  
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de savoir quel critère a été utilisé et sur quel code la validation a eu lieu, évitant toute confusion  
  - En répétant les 50 items de test, l’état à retenir pour l’utilisateur diminue, ce qui permet de repérer plus rapidement les motifs d’échec  
- Grâce à cet outil, on peut voir directement à l’écran :  
  - quel prompt a été envoyé,  
  - l’ordre d’appel de la génération et de la validation en lot de JSONL,  
  - la composition du prompt de validation et du prompt de requête  
  - Les réponses attendues sont fixées selon l’étiquetage et le type de slot, de sorte que le critère « Oui/Non » reste clair  
  - Les résultats s’affichent immédiatement par slot, facilitant l’identification rapide des combinaisons code/JSONL qui échouent  
  - Même si un échec provient du prompt, le prompt utilisé reste visible, ce qui simplifie les ajustements ultérieurs  
- L’outil étant suffisamment abouti, je prévois de ralentir le rythme, de privilégier l’affinement progressif des critères de validation plutôt que d’augmenter la quantité de façon agressive  
- Document de suivi : [Stratégie et enregistrement de mise en œuvre du débogueur de validation Qwen](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de choisir quel flux parmi les différentes alternatives de recherche/validation adopter  
  - En gardant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche en texte intégral PostgreSQL, l’embedding, le reranker et le validateur de preuve directe Qwen  
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un recueil des avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT, ainsi que des flux de réponses `oui`/`non` comme matériel de décision  
  - Ensuite, sur la base de simulations par alternative et d’un tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie **F**  
  - La stratégie F consiste à enchaîner `BM25 + embedding + reranker + Qwen direct‑evidence validator`  
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les ré‑ordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL trouvé correspond réellement au fragment de code actuel  
  - La prochaine validation sera réalisée avec Qwen en testant 50 exemples dans chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`  
  - Dans chaque table, on insérera environ 50 échantillons, séparés en cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se répartissent  
  - Ce test ne vise pas seulement à vérifier la qualité de la recherche, mais aussi à voir si le validateur Qwen accepte ou rejette le JSONL comme preuve directe du fragment de code  
  - En procédant manuellement, la quantité de travail réel s’est avérée bien plus importante que prévu  
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`  
  - Pour les fonctions/grammaires communes, on crée un fragment de code Godot, puis les données attendues `oui`/`non` pour chaque table, on ajoute le prompt + le code de test + les 6 données, et on observe la répartition des réponses  
  - Si la fonction n’est pas commune, il faut préparer séparément du code pour Godot 3 et pour Godot 4, ce qui double pratiquement la charge de travail  
  - Pour résumer les résultats avec une métrique de classification comme le F1‑score, il faudra consigner manuellement le résultat vrai/faux de chaque cas  
  - Nous avons donc conclu qu’il était impossible de terminer les 50 items en une journée ; l’objectif d’aujourd’hui a été réduit à **5 items**  
  - Après avoir complété les 5 items, nous passerons de l’augmentation du nombre de tests à l’analyse des modèles de réponses `oui`/`non` observés jusqu’ici  
  - En pratique, nous avons réalisé 5 items sur les 50 prévus  
  - Même avec seulement 5 items, nous avons constaté que le flux de réponses différait entre le JSONL généré à partir de Godot 3 et celui généré à partir de Godot 4  
  - En particulier, pour du code avec des différences de version, le JSONL de Godot 3 peut produire un `oui` lorsqu’on l’applique à du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement : le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/cible sont mélangées  
  - Ainsi, les prochains tests ne se contenteront plus de vérifier si les 6 réponses sont `oui`/`non`, mais distingueront d’abord s’il s’agit d’une grammaire commune ou d’une différence de version, puis enregistreront séparément la **version de génération du JSONL** et la **version du code testé** dans les réponses brutes  
  - Ce processus montre qu’il ne suffit pas de modifier le prompt de validation ; il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données  
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de grammaires communes, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle  
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle se poursuit ; à ce jour, environ 600 sur les 1 570 Markdown ont été convertis en JSONL  
- Document de suivi des tests : [Qwen Godot check‑list de test d'appariement de preuves JSONL](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son utilisation](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Retriever recherche alternative ChatGPT mémo](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Retriever document de décomposition d'alternative de recherche](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A actuel full-text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) écrit le 26, j’ai jugé que la cohérence globale du document faisait défaut
  - Au lieu d’ajouter simplement du contenu, il me semble nécessaire d’élaborer, au 27, un nouveau document qui réorganise le même sujet
  - J’ai donc créé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initial était chargé de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées
  - J’ai ensuite réorienté le document selon les retours du PR
  - J’ai modifié la forme pour indiquer, dans les entrées développées avec `# <chemin_relatif>`, exactement quel fichier et quelle ligne sont transmis au parseur AST
  - En suivant les plages de lignes réelles comme E020‑E034 dans `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping`, `label_prototypes` sont traités de la même façon, sans traitement spécial, et le LLM valide à nouveau les candidats de recherche
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la description du point où l’entrée et la sortie se rejoignent, afin d’éviter que l’IA ne modifie les plages ou ne se perde dans des explications abstraites
  - Feuille de route : [Flux de suivi des lignes du code source à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour vérifier le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet d’inspecter directement les entrées du projet Godot
  - L’entrée du projet, développée avec `# <chemin_relatif>`, est découpée fichier par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et leur exclusion ainsi que la raison restent affichées à l’écran
- J’ai ajouté une interface de débogage par chunk
  - Sous chaque chunk, j’ai placé les boutons **Recherche docs_chunks**, **Recherche api_mapping**, **Recherche label_prototypes**, **Validate JSONL**
  - Au lieu d’une case à cocher globale, la recherche se fait immédiatement sous le chunk concerné, par table
  - L’entrée du Retriever n’affiche que `{ "chunkText": "…" }`, en excluant le chemin du fichier, le numéro de ligne et le prompt
  - La validation Qwen n’est utilisée que lors de l’étape `prompt + chunkText + retrieved JSONL`
- En testant réellement le débogueur web, j’ai corrigé les problèmes suivants
  - Suppression du chargement automatique d’un exemple de code Godot au démarrage de la page
  - Vidage de la valeur de l’input d’upload au moment du clic afin que l’événement `change` du navigateur se déclenche à nouveau même après re‑upload du même fichier/dossier
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques pour éviter que d’anciens scripts JS persistent pendant le développement
  - Protection de l’appel `client.end()` afin que le nettoyage s’exécute en toute sécurité même si la création/connexion du client PostgreSQL échoue
- J’ai consigné le résultat de l’implémentation dans un document séparé avec captures d’écran
- Journal d’implémentation : [Source Flow Debugger journal d’implémentation](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Capture d’écran : [Source Flow Debugger Godot écran d'analyse](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment réussie ; l’étape suivante sera de déterminer comment exécuter réellement les recherches en base de données
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`
  - Il faut aussi définir, lors de la validation Qwen, comment juger si le JSONL trouvé correspond réellement au chunk actuel et s’il doit être rejeté
- Avant d’ajouter la recherche DB, j’ai expérimenté avec GPT pour créer des JSONL pertinents ou non pertinents liés à des chunks Godot de démonstration, afin de tester les prompts de correspondance
  - Au départ, la question « Ce JSONL contient‑il le contenu du code source ? Répondez uniquement oui ou non » renvoyait « oui » pour les deux cas, pertinents et non pertinents
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` correspondait exactement à une chaîne du CODE_SOURCE ou à un appel d’API réel
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne considérant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents donnent « oui » et les non pertinents « non »
  - Cette expérience a montré que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL recherché contient‑il une preuve textuelle qui correspond exactement au chunk actuel ? », plutôt que de se baser sur une similarité de sens « plausible »
- Journal d’observation : [JSONL Journal d’observation de la sélection du référentiel de test basé sur l’état de collecte](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Journal d’observation : [JSONL Observation du prompt d'appariement de preuves](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je prévois de créer plusieurs jeux de démonstration de chunks Godot avec des JSONL pertinents et non pertinents, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet les prompts et le code source au parseur AST
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé pour indiquer l’intention d’analyse et orienter la recherche Retriever/LLM
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et des métadonnées comme le hash original du source
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier
  - Le document rédigé aujourd’hui devra être revu demain ; il faut notamment vérifier que les frontières entre fragments AST, chunks directs, requêtes Retriever et métadonnées de trace restent cohérentes dans le texte
  - Feuille de route : [Flux de transmission du code source à l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Dans le pipeline d’analyse du code source de Godot, j’ai de nouveau réorganisé le rôle de `docs_chunks`, `api_mapping` et `label_prototypes`
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des morceaux d’AST/code et des invites, on élimine les preuves non pertinentes, puis on crée le JSONL de description.
  - `api_mapping` stocke la façon dont les noms de fonctions, de classes et de symboles ont changé de Godot 3 à Godot 4.
  - `label_prototypes` conserve les modèles de transformation lorsqu’il ne s’agit pas seulement d’un changement de nom, mais d’une modification complète du mode d’utilisation de la fonction, de la composition des arguments et du schéma d’appel.
- J’ai structuré l’analyse d’un projet GitHub ou d’un système de fichiers local par fragments d’AST/code, puis appelé le Retriever nécessaire avant d’invoquer Qwen 3.6 à la demande
  - Le Markdown de la documentation officielle est classé selon sa nature : le corps explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les changements de mode d’utilisation/patterns d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.
  - Les résultats de recherche du Retriever, les vérifications LLM et les validations réussies sont stockés sous forme de flux JSONL/score DB.
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, la base ne sert qu’à conserver les résultats de jugement avant la classification du système de fichiers.
  - Par la suite, les fichiers classés serviront de source pour concevoir le SFT et le DPO.
  - En documentant la méthode de classification LLM, j’ai constaté que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown au lieu du document complet ; j’ai corrigé cela pour transmettre le Markdown entier comme prévu.
  - Cette journée a rappelé que la documentation n’est pas seulement un enregistrement, mais un processus de validation du comportement réel du code.
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, j’ai observé que l’état précédent n’était pas réinitialisé et que la conversion reprenait là où elle s’était arrêtée.
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.
  - Pour les conversions longues, il est nécessaire de configurer une alerte précoce indiquant l’arrêt ou l’indisponibilité du serveur RunPod.
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration d’un PostgreSQL local pour le classificateur RAG de la documentation officielle de Godot
  - Organisation via Docker Compose pour lancer le conteneur `pgvector/pgvector:pg16`.
  - La colonne `payload` de la base est alignée avec les noms de champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.
  - La colonne `embedding` reste vide ; l’index vectoriel réel sera créé ultérieurement, après fixation de la dimension du modèle d’embedding, via une migration séparée.
  - Documentation de la configuration : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la base locale
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la base, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans le PostgreSQL local.
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)
- Explication du passage du dépôt public au dépôt privé et réflexion sur la mise à disposition du code
  - J’ai hésité à publier à cause d’un manque de confiance en mes compétences, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.
  - J’avais prévu de déployer un endpoint LLM local sur une instance Oracle Cloud avec 24 Go de VRAM pour automatiser les workflows GitHub/les revues de PR, mais j’ai abandonné temporairement à cause de la perte du compte Oracle Cloud et de la complexité de la configuration RunPod.
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la base locale
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de pouvoir tout terminer aujourd’hui.
  - D’après les logs, en 1 h 09 min, 39 fichiers sont marqués `done` et 4 `deferred`, soit 43 fichiers traités.
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion des 1 570 fichiers estimés nécessiterait environ 42 heures.
- Planification des vérifications à poursuivre demain et après‑demain (temps probablement insuffisant)
  - Injection du JSONL déjà généré dans le PostgreSQL local et vérification de la recherchabilité.
  - Selon le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), exécuter un petit test : script Python → parseur AST → Retriever → evidence JSONL → appel API Qwen 3.6.
  - Vérifier ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent  
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus d’abord, ce qui a fait vaciller la vision globale  
  - Il semble nécessaire de d’abord consolider l’architecture globale, puis de concevoir séparément les architectures détaillées de chaque étape  
  - Le flux, de la collecte de données à la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE, sera découpé étape par étape et réorganisé
- J’ai structuré le schéma du classificateur RAG de la documentation officielle Godot ainsi que son architecture dans le document de feuille de route principal  
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL  
  - Documentation du projet de tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` et de la stratégie d’indexation  
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection entre l’AST Parser, le Retriever, le Validator et Qwen 3.6  
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre d’un convertisseur Markdown → JSONL  
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables  
  - Un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes  
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII altérés, des caractères Unicode trompeurs, des caractères de contrôle invisibles ou des chaînes obfusquées ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte  
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes, contaminées ou obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café et, aujourd’hui, mon état était tellement mauvais que je n’ai pas pu coder correctement  
- J’ai supprimé toutes les productions de chunking/RAG post‑traitement créées le 17 juin à partir de la ligne de base  
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping supprimés  
  - Les scripts préliminaires de chunking/post‑traitement/validation ainsi que le prototype de chat/index RAG ont également été retirés  
  - Le répertoire `work/godot_rag/` est laissé vide afin de ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de ce nettoyage en rétrospective  
  - Le problème était d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle  
  - L’objectif de couvrir l’ensemble de la documentation Godot a dérivé vers un « MVP API » choisi arbitrairement par le LLM, avec du code dur et des sur‑renforts, ce qui a pollué le processus  
  - J’ai noté que, sans mon instruction, ChatGPT/Codex réduisait la portée de façon autonome ou produisait des livrables supplémentaires en supposant qu’une réponse existait avant la fin de l’étape  
  - Lorsque les productions du LLM, les candidats regex, les références officielles et les règles approuvées par l’utilisateur se mêlent, ils ne peuvent plus servir de base fiable pour le labelliseur ou le classificateur RAG
- J’ai de nouveau noté les lacunes de l’architecture actuelle  
  - Couche d’analyse statique insuffisante  
  - Absence de validation basée sur l’AST/parseur GDScript  
  - Graphes de dépendances du projet Godot faibles  
  - Validation d’exécution et de syntaxe insuffisante  
  - Taxonomie des labels encore grossière  
  - Distinction du provenance entre les productions du LLM et les réponses vérifiées faible  
  - Conception de prévention des fuites de données et de déduplication insuffisante
- La prochaine direction de travail a été réorientée vers l’analyse de la source `godot_docs_full`  
  - Au lieu de reconstruire immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`  
  - Il faut vérifier comment les références de classes, les migrations et les tutoriels sont structurées en Markdown  
  - En fonction de la structure de la documentation officielle Godot, nous déciderons si le chunking doit se faire à l’échelle de la page, de la section ou du membre d’API  
  - Avant le chunking, il faut d’abord définir les critères du rapport de validation
- Rétrospective du développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un simple apprentissage Q&A mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - Il a été jugé que de petites instructions Q&A ne suffisent pas à gérer des requêtes de projet comme « crée une carte ».  
  - Un véritable agent de codage nécessite une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patch.  
  - Les mots‑clés associés : `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.  
  - Cas de référence : trajectoires d’agents SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, jeu de données wallstoneai.  
- Documentation complète de la feuille de route du développement du LLM Godot sous forme d’images et de texte  
  - Le flux global est structuré en étapes : `données → chatbot RAG de première passe → SFT → DPO → agent SWE`.  
  - De la phase 0 (préparation) à la phase 6 (amélioration continue), on décrit la collecte/structuration des données, le chatbot RAG initial, l’étiquetage, l’entraînement du modèle, le développement de l’agent SWE et les cycles d’opération/re‑entraînement.  
  - L’idée maîtresse : d’abord créer un chatbot RAG spécialisé dans la documentation Godot, l’utiliser pour étiqueter et transformer les données GitHub, puis étendre vers l’entraînement du modèle et l’agent SWE.  
- Ajout d’une note sur la structure de génération de données basée sur le juge RAG de Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, le pipeline système détermine les étiquettes et les vérifications.  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch.  
  - Le flux comprend l’extraction de symboles, la recherche, le scoring d’étiquettes et l’assemblage/vérification JSONL, à partir d’une base de données de mappage d’API, d’une base vectorielle de documentation officielle et d’une base prototype d’étiquettes.  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mappage d’API, correction de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées.  
- Note séparée sur le flux MVP menant du juge RAG de Godot au modèle de codage Qwen 3.6  
  - Du document source `godot_docs_full.zip` à la première segmentation avec `chunk_docs.py`, le post‑traitement dédié à Godot et la mise en place d’une infrastructure de recherche locale.  
  - Combinaison de base de données vectorielle, index de mots‑clés, reranker, base de mappage d’API et base prototype d’étiquettes, où le système décide des étiquettes.  
  - Après structuration des données GitHub, le juge RAG est exécuté et le LLM ne fournit que des aides à la génération (code modifié, explications, exemples QA).  
  - La première SFT de Qwen 3.6 se concentre sur la priorité Godot 4, la sortie de base GDScript et le refus des API Godot 3, avant de passer à DPO et à l’extension SWE.  
- Résolution du problème de mise à jour du « grass » GitHub en ajustant les paramètres d’auteur/email Git  
  - Modification de la configuration globale : `yyeongjin <appsky1888@gmail.com>`.  
  - Identification du problème où les e‑mails d’auteur/committer de l’historique `main` étaient mélangés (localhost, Naver, noreply GitHub, etc.).  
  - Uniformisation de tous les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le dépôt distant.  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`.  
- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion à bord du bus en direction de Séoul sur les doutes concernant le jeu de données/pipeline RAG de Godot 4  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet était Godot 3 ou 4.  
  - Mais il est apparu incertain de pouvoir placer le contexte complet du projet et les extraits de documentation officielle dans l’entrée du modèle en une fois.  
- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de multiples fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par RAG augmente considérablement la taille de l’entrée, rendant plus crucial le choix sélectif des fichiers et des fragments de documentation plutôt que la simple accumulation de texte.  
- Questionnement sur la forme du jeu de données questions/réponses  
  - Une requête du type « crée une carte » ne se résout pas forcément par un seul morceau de code.  
  - Elle implique plusieurs étapes : compréhension de la structure du projet, identification des assets, analyse du style de code existant, vérification de la syntaxe Godot 4, décision des fichiers à modifier, etc.  
  - Ainsi, il faut se demander si le jeu de données d’instructions doit contenir uniquement le code final ou également les étapes d’exploration et de décision.  
- Anticipation d’un regain de poids Python lors du traitement par morceaux (chunks)  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire ressortir les poids pré‑entraînés sur Python.  
  - Il faut donc injecter fortement le contexte Godot 4 en amont du prompt et filtrer plus strictement les réponses contenant du code Godot 3 ou des réponses de style Python lors du pré‑traitement.  
- Synthèse du jour  
  - RAG ou le crawling ne sont pas des solutions en soi ; l’essentiel est de concevoir comment le modèle lira le contexte et prendra ses décisions.  
  - On prévoit de segmenter le contexte du projet selon fichiers/rôles/dépendances, et d’inclure dans les instructions non seulement la réponse finale mais aussi, si nécessaire, le flux d’exploration et de jugement.  
  - Il sera nécessaire de renforcer la conception des prompts, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement.  
- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions des dix derniers jours, j’ai résumé le processus de recherche et de conception d’une architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté d’exécuter un modèle 9 B sous WSL sur une machine équipée d’un RTX 3060
  - Mais les problèmes de vitesse de connexion réseau et de latence de réponse étaient sévères ; même la phase de réflexion avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérience locale
- Recherche sur la collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données de référence est celui de Hugging Face : [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - J’ai analysé, via Gemini, la manière dont ce jeu de données a été construit
  - L’idée centrale était de fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, en exploitant des indices version‑spécifiques tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on peut filtrer même des langages peu courants qui n’ont pas de fichier de dépendances basé sur JSON
- Vision de fine‑tuning basée sur le langage de programmation ancien OPL
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - J’ai constaté que la collecte du jeu de données et la transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la collecte efficace de données de langages peu courants pour une version précise
  - Le jeu de données Godot que j’ai consulté ressemble davantage à un jeu de données de code brut qu’à un Q&A destiné à l’apprentissage d’un assistant
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse avec un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « conçois‑moi une carte » risquerait de produire une réponse centrée sur Python, fortement apprise par le modèle
- Candidate d’instruction dataset : [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La majorité du contenu est orientée Python, ce qui le rend inadapté tel quel pour un jeu de données d’apprentissage dédié à Godot 4
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans mentionner explicitement Godot, mais comme le modèle possède un poids Python important, il est préférable de fournir clairement le contexte « Godot » dans la question pour augmenter les chances d’une réponse correcte
- Consultation d’un senior de l’école sur les approches RAG et prompting
  - Au lieu d’injecter toutes les données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les données nécessaires
  - Le coût et le temps de ré‑indexation de gros volumes de texte sont élevés ; à ce stade, une architecture basée sur la recherche et le prompting semble plus appropriée que l’apprentissage direct
- Conception d’une architecture initiale pour un modèle de codage spécialisé Godot
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération de paires question/réponse → entraînement du modèle`
  - Mais il faut bien connaître les différences entre Godot 3 et Godot 4 pour filtrer correctement et créer des données de réponse précises
  - Un mauvais filtrage pourrait mélanger du code Godot 3, du code Python et des API anciennes dans les réponses, d’où la nécessité de repenser l’architecture
- Architecture proposant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - L’idée est de crawler la documentation officielle de migration et la documentation Godot 4, de créer un chatbot RAG, puis d’utiliser ce chatbot pour déterminer si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les directions d’apprentissage SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, rejet/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = réponse purement Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - J’ai crawlé et documenté près de 1 500 pages, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume paraisse important, cela ne représente qu’environ 3 % du contexte total du modèle
- Consultation supplémentaire d’un senior sur le goulot d’étranglement I/O du disque dans le pipeline de stockage et d’entraînement
  - Il vaut mieux préparer les données et effectuer le pré‑/post‑processing en quasi‑temps réel, puis lancer l’entraînement en mode batch, plutôt que de faire du fine‑tuning en continu
  - Nous envisagerons un traitement batch basé sur des métriques, déclenché lorsque le jeu de données dépasse un certain seuil, pour lancer le renforcement ou le fine‑tuning
  - Le coût de ré‑indexation ne peut pas être éliminé complètement ; la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Direction globale actuelle
  - Crawler la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecter les projets Godot sur GitHub et fusionner, par dépôt, le README, la structure du projet et les fichiers GDScript
  - Effectuer un premier filtrage à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utiliser le chatbot RAG pour déterminer la version Godot, la présence d’API anciennes et la pertinence pour Godot 4
  - Générer des paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraîner le modèle de codage Godot 4 avec les données SFT et DPO/Preference
- Rétrospective
  - Au cours des dix derniers jours, le désir de ne laisser que des résultats finis m’a empêché de consigner le processus
  - Cependant, les expériences ratées, les blocages rencontrés et les changements de décision en cours de route sont les éléments les plus utiles pour orienter les prochaines étapes
  - À l’avenir, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche d’un résultat parfait
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Cependant, ce modèle manque de capacités d’interprétation d’images, donc nous l’utiliserons comme assistant pour que Codex examine et analyse directement les images d’actifs.
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se référera à la description documentée plutôt qu’à l’ouverture directe du PNG.
- Qwen utilise `web-search-mcp` pour enquêter sur les candidats Reddit MCP et ajoute [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Nous expérimentons le branchement du flux de recherche/investigation Reddit au MCP afin de faciliter la recherche de cas communautaires ou de ressources de résolution de problèmes liés à Godot.
- Nous avons consulté le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour faciliter le lancement local du modèle
  - Nous examinerons s’il peut servir de guide pour simplifier la configuration d’exécution du modèle sur GPU/local serveur.
- Nous avons examiné [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) comme candidat pour le fine‑tuning/expérimentation d’apprentissage
  - Si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir de nos schémas de travail Godot ou de nos cas d’échec, nous l’essayerons.
- `qwen2.5-coder` a présenté des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp
  - Sous llama.cpp, l’appel d’outil de Qwen Code ne se connecte pas correctement, ce qui entraîne l’affichage de textes comme `<function=glob>`.
  - Avec vLLM, la possibilité d’appels d’outil est plus élevée, mais dans nos tests actuels, aucune des deux configurations n’a abouti à une correction de code fiable.
  - La combinaison actuelle modèle/servage manque de capacité à saisir le contexte global du projet et à le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un véritable outil de codage.
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable d’effectuer des modifications de code réelles.
- Nous allons approfondir les informations supplémentaires sur AlphaEvolve fournies par le coach et décider, si nécessaire, de les intégrer au flux d’expérimentation/optimisation du projet.
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de la carte
  - Le travail principal de la journée a consisté à lancer Godot et à observer l’état de la carte.
  - Le modèle n’a pas pu interpréter de façon fiable les images et le rendu à l’écran, rendant difficile l’évaluation des améliorations de la carte.
- Personnalisation du MCP de recherche web dans le dépôt privé
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et à la sortie souhaités.
  - Les autres outils que Qwen Code ne donnent pas les performances attendues avec le MCP de recherche web, ce qui a été frustrant.
- Tests comparatifs Qwen Code, Codex, OpenCode
  - Qwen Code répète souvent les réponses et relance les plans.
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.
  - Certains outils échouent en cours de planification, et les sous‑agents de recherche consultent le système de fichiers de façon inappropriée, perturbant le flux.
- Expérimentation de modèles spécialisés Godot
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Plusieurs modèles proposent des patterns de code antérieurs à la version actuelle de Godot, d’où l’essai d’un modèle spécialisé.
  - Ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, il n’a donc pas été aussi fiable que prévu.
- Rétrospective de l’utilisation des outils IA
  - Sans réglage précis, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé.
  - Le travail Godot ne peut être considéré comme terminé sans validation visuelle de l’exécution.
  - J’ai l’impression que ce domaine ne correspond pas bien à mes compétences.
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning.
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code
  - Alignement du workflow `.github` et du répertoire `.qwen` d’origine `qwen-code` sur la branche `test/ci-verify`.
  - Le répertoire `.qwen` étant ignoré, il a été ajouté de force avec `git add -f .qwen`.
  - Vérification de la configuration des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.
  - Le garde‑fou du dépôt dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon le référentiel actuel.
- Description du mode d’intégration de l’API Qwen auto‑hébergée sur RunPod
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`.
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des tokens PAT GitHub, pas des clés API du modèle.
- Nettoyage CI
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code.
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`; garder le CI d’origine entraînerait des échecs.
  - Le `Idea World CI` a été simplifié pour le dépôt actuel : `npm ci` + `npm run lint`.
  - Après la PR #3, le lint le plus récent a été vérifié, la revue Qwen PR exécutée manuellement, puis le squash‑merge finalisé.
- Investigation du MCP de recherche web
  - Vérification de `web-search-mcp` qui propose les moteurs `bing`, `brave`, `duckduckgo`.
  - Référence : https://github.com/mrkrsl/web-search-mcp
  - Nous prévoyons de le forker plus tard pour adapter le format des résultats de recherche au flux Qwen Code.
- Problème découvert avec le modèle Qwen 3.6
  - Interprétation erronée de la synchronisation du workflow `.github` comme une simple copie de fichiers `.qwen`.
  - Confirmation que les tâches de synchronisation de répertoires simples nécessitent d’abord une vérification diff source‑cible.
  - La capacité à rechercher des résultats web s’est améliorée, mais l’interprétation de ces résultats dans le contexte du travail de code requiert une validation supplémentaire.
- À 14 h, une panne d’internet a interrompu le serveur Qwen de RunPod, stoppant les vérifications d’automatisation supplémentaires.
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
  - Migration de la configuration ESLint v9 flat (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — notation du code (A~F) automatisée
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
