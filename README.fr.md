<!-- multilingual-docs: source=README.md lang=fr hash=10f7d8bfde3fbfeec843c5e16f1ddef8988792011b2d60aa775f0fc778dff49c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et consignant Godot, la collecte de données, la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer des jeux. Je voulais reproduire dans un jeu des scènes que j’aimerais vivre dans la réalité, comme une simulation d’agriculture.

Aujourd’hui, le projet s’est élargi pour mieux comprendre Godot, et pour créer des outils qui expliquent, corrigent et transforment le code Godot. En fin de compte, je veux aussi créer le `idea_world` que je désire, en m’appuyant sur ces expériences et ces outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un endroit où l’on laisse passer les idées, mais un espace de travail où l’on consigne les expériences, les rétrospectives, l’architecture, la collecte de données, la préparation de l’entraînement de modèles et les orientations de développement de jeux, au fur et à mesure.

Ce n’est toutefois pas un dépôt qui doit ressembler à un produit fini. Il inclut les expériences échouées et les jugements hésitants, afin de laisser une trace de ma façon de penser et d’ajuster les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG tiré de la documentation Godot. Nous collectons des ressources basées sur la documentation officielle, préservons le texte original, séparons les rôles des tables, faisons correspondre les sources, ajoutons des validateurs et enregistrons le flux de production en vérifiant les échecs avec un débogueur.

La documentation officielle Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Tout le reste – rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication, notes de conception d’outils – est du travail que j’ai rédigé moi‑même.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Dans l’écosystème open‑source, nous apprenons et partageons, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont répertoriées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Jeu initialement prévu

Le premier jeu qui m’est venu à l’esprit était une simulation d’agriculture. J’aimerais reproduire dans un jeu la sérénité ressentie dans Stardew Valley, la sensation de vivre tranquillement à la ferme, et une vie difficile à réaliser immédiatement dans la réalité.

Aujourd’hui, je travaille d’abord sur les modèles et les outils Godot qui permettront de créer ce jeu plus efficacement. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour devenir le travail de base nécessaire à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL
- Compilation des justifications pour la migration de Godot 3 → Godot 4
- Conception d’un jeu de données pour l’explication / la conversion du code Godot
- Expérimentations sur les flux d’appel du Retriever, du Validator et du LLM
- Création d’outils et de modèles réutilisables plus tard dans la production de jeux

## Flux de développement / automatisation

- **LLM** : Expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication du code et de génération de données de migration
- **AI PR review** : En plus de l’application CodeRabbit GitHub, j’ai importé le workflow qwen‑code, l’ai personnalisé à mon goût et expérimente le flux d’ajout de commentaires aux PR
- **AI PR review API** : Après un premier arrêt pour des raisons de coût, j’ai changé de voie en utilisant openai/gpt‑oss‑120b:free via le niveau gratuit d’OpenRouter, et je réessaie
- **Static CI** : GitHub Actions + ESLint
- **Score du code** : Évaluation automatique CodeFactor de A à F
- **Assets** : Examination d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 17 juillet 2026

- Conversion Markdown → JSONL avec le convertisseur officiel, collecte de 1328 documents JSONL
- Création d’un favicon
- Amélioration de l’algorithme SEO
- Rétrospective : [docs/retrospectives/2026-07-17.md](docs/fr/retrospectives/2026-07-17.md)

### 15 juillet 2026

- J’ai travaillé dans le bus en direction de Séoul.
- En me basant sur le document d’analyse du code `Qwen Validation Debugger` rédigé le 13 juillet, j’ai revu depuis le début la classification, la génération de code synthétique, la création de JSONL et le flux de validation.
- Au cours de l’analyse, les problèmes suivants ont été identifiés :
  - L’explication de l’étape de classification `common`/`separate` était directement reprise dans l’entrée de génération de code, ce qui pouvait introduire une syntaxe de version incorrecte comme preuve factuelle dans l’étape suivante.
  - Le code synthétique généré n’était pas vérifié pour savoir s’il était correctement analysé par le moteur Godot, de sorte que du code propre à Godot 4 pouvait se retrouver dans du code Godot 3 et passer à l’étape suivante.
  - Il était difficile de garantir que les codes générés séparément pour chaque version conservaient les mêmes fonctions, flux d’entrée, cibles et résultats.
  - Le type des champs et la structure imbriquée des réponses JSONL n’étaient pas suffisamment contraints, ce qui pouvait produire des formes différentes du schéma attendu.
  - La génération de JSONL négatif pouvait inclure le code actuel, entraînant le modèle à réutiliser directement la preuve du code existant.
  - Lorsque les slots étaient d’une version différente ou qu’il n’y avait aucune preuve directe préalable, le modèle pouvait produire un `oui` erroné.
  - Les restrictions de nouvelle tentative et les contraintes de réponse structurée étaient insuffisantes pour distinguer les erreurs HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Au lieu de corriger uniquement les invites, j’ai conclu qu’il fallait repenser le flux fondamental ; j’ai donc rédigé un nouveau document définissant l’ordre d’entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- J’ai reformulé l’objectif du `Qwen Validation Debugger` : vérifier l’E2E avec des données synthétiques avant de créer le récupérateur et le validateur réels.
- J’ai séparé les résultats de classification des entrées de génération de code synthétique afin d’éviter toute contamination du code Godot 3/4.
- J’ai amélioré le processus en faisant vérifier immédiatement le code synthétique par le moteur Godot 3/4 avec `--check-only --script`, au lieu de le laisser uniquement au jugement du modèle Qwen.
- Pour les JSONL négatifs, j’ai fait en sorte de ne pas copier le code actuel ; d’autres éléments de test sont sélectionnés dynamiquement, puis on vérifie après génération si le code actuel et la preuve directe se chevauchent.
- J’ai ajouté une validation du schéma JSONL existant (champs obligatoires, types, enum, présence de champs supplémentaires) et j’ai déplacé les jugements qui peuvent être déterminés uniquement à partir de la version et de la preuve textuelle avant l’appel au modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- J’ai connecté le domaine `ideaworldlab.com` acheté chez Cloudflare à un projet Vercel et terminé la vérification DNS ainsi que l’émission du certificat HTTPS.
- J’ai configuré la base SEO/GEO afin que les pages extraites du README et de la documentation soient automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD, sans devoir les enregistrer manuellement.
- Un sitemap dynamique incluant le coréen, l’anglais, le japonais, le chinois, le portugais (Brésil), l’espagnol, le français, l’allemand, le russe et le `x-default` a été soumis à Google Search Console ; 1 074 pages de `ideaworldlab.com` ont été reconnues correctement.
- Inscription sur Google, Bing, Naver et Yandex.
- Baidu a été exclu car l’inscription nécessite un numéro de téléphone et une localisation en Chine.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le convertisseur Markdown → JSONL, j’ai porté le nombre de documents officiels convertis de 1 260 à 1 281.
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 33 à l’entrée 35.
- L’inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont accumulés, provoquant un burnout important et le besoin de changer d’environnement et de méthode de travail.
- J’ai rédigé un document d’analyse de la structure du code pour distinguer si le problème venait de l’invite, du code ou de la génération : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd’hui, je me suis uniquement consacré à la synthèse du `Qwen Validation Debugger`.
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- J’ai déployé l’application de journal de développement multilingue sur Vercel en production.
- Lien de déploiement : [https://ideaworldlab.com](https://ideaworldlab.com)
- Le déploiement a commencé avec le domaine par défaut de Vercel, puis le lien officiel a été remplacé par le domaine personnalisé.
- Avec le convertisseur Markdown → JSONL, j’ai porté le nombre de documents officiels convertis de 1 230 à 1 260.
- Le 11 juillet, j’ai introduit une pipeline de traduction automatique.
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Nous avons procédé à la conversion de la documentation officielle en JSONL avec le convertisseur Markdown → JSONL, passant de 1180 à 1230 entrées collectées.
- Le pipeline de traduction multilingue a pris plus de retard que prévu, ce qui peut allonger le temps nécessaire à sa stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, en établissant les critères suivants.

**Critères de structure des documents :**

- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue utilisent les codes standards (ex. : `ja`, `zh`, `pt-BR`) et non des codes arbitraires comme `jp` ou `ch`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à partir de la racine.
- Les modifications du `README.md` ne doivent pas se propager incorrectement aux fichiers à l’intérieur de `docs/`.
- Les dossiers de langue existants (`docs/en`, `docs/ja`, etc.) ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

**Critères pour les liens et les chemins :**

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également ajustés selon la langue cible.
- Les chemins d’images, les sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction ou la synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de naviguer ou de basculer vers le document de la langue correspondante.

**Critères de synchronisation automatique :**

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans chaque autre langue.
- Lorsqu’un fichier est supprimé de `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seules les versions correspondantes dans les autres langues sont marquées pour regénération.
- On ne traduit pas l’ensemble à chaque fois depuis le début.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers en échec sont retirés et recréés lors de la prochaine exécution.
- Les dossiers de langue déjà à jour, déterminés par le nombre de fichiers ou un simple fichier de version, sont ignorés.
- Le fichier de version utilise une forme simple comme `v1` ou un nombre, plutôt qu’un JSON ou un hash complexe.

**Critères de traitement de la traduction :**

- La traduction est testée avec l’API réelle.
- Aucun traitement de succès factice (mock) n’est utilisé.
- La taille des chunks est définie en fonction des limites de contexte et de sortie du modèle officiel.
- Il est plus important de tronquer la sortie de traduction pour qu’elle ne dépasse pas `max_tokens` que le contexte d’entrée.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de cette vérification sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) avant d’être retraduites et revérifiées.
- On évite une structure où tous les chunks sont assemblés puis vérifiés une seule fois à la fin.

**Critères de vérification :**

- S’assurer qu’aucun texte coréen ne subsiste dans le résultat traduit.
- Vérifier que les espaces n’ont pas disparu.
- Vérifier que la structure Markdown est préservée.
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont conservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport au texte source.

**Critères de journalisation des échecs :**

- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner les en‑têtes de réponse, le corps, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas de répétition d’échecs, analyser d’abord la cause.

**Critères d’utilisation de l’API NVIDIA :**

- Le pipeline de traduction est testé avec l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’entrée peut être très grande, la sortie peut être tronquée ; le critère de chunk réel se base donc sur la limite de sortie de 4096 tokens.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

**Critères de codage en dur :**

- Utiliser des règles structurelles telles que `docs/<lang>`, les marqueurs, les expressions régulières de liens et le parsing des fences de code.
- Ne pas remplacer ou supprimer arbitrairement des mots spécifiques.
- Ne pas supprimer arbitrairement `example.com`.
- Ne pas enregistrer chaque fichier de documentation individuellement via son chemin.
- Ne pas forcer la substitution de tournures ou de mots spécifiques.

**Critères opérationnels :**

- Examiner à la fois les GitHub Actions et les runners auto‑hébergés sur Mac.
- Même sur Mac, le flux doit se terminer par un commit/push automatique.
- Offrir une visibilité similaire à GitHub Actions sur l’avancement.
- Permettre de voir dans les logs quels langages/fichiers/chunks sont en cours de traitement.
- Consigner clairement le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement.

En dehors de la traduction, nous avons récemment découvert un document intéressant.

- Nous avons consulté [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Même sans clé API, on peut appeler l’API avec `curl` et obtenir une réponse texte, ainsi que générer des images.
- Cela pourrait permettre d’expérimenter légèrement sans craindre de facturation.
- Nous avons d’abord développé quelque chose d’amusant avec cela, et nous prévoyons de le publier plus tard après l’avoir davantage testé.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification du code, donc nous conservons des slots séparés pour le code Godot 3 et le code Godot 4, même s’ils ne sont pas liés.
  - Au lieu de créer des JSONL distincts `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, nous les combinons en un seul JSONL de conversion `3 → 4` contenant les deux versions de code.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « Oui » pour le code Godot 3 et « Non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion non liée sont : « Non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le convertisseur **Markdown → JSONL**, la collecte de documents officiels a été portée de 1 074 à 1 180 items.
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie de l’IA, d’astronomie et de diverses hypothèses ; j’ai eu l’impression que ma pensée s’est largement élargie.
- En conversant avec ce camarade de SSAFY sur le thème « L’IA ne sera‑t‑elle pas identique à l’humain », nous avons comparé l’apprentissage de l’IA à celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc., ressemble à un SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme un DPO.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les impacts d’astéroïdes ou les séismes.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il faudrait donc un écosystème d’IA avec des philosophies et des capacités variées.
  - Le déclin de la mémoire ou la démence chez les personnes âgées peut être comparé aux hallucinations de l’IA, et la prise de notes, la lecture ou la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour l’humain.
- J’ai rapidement consulté les ressources partagées par mon camarade de SSAFY :
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant de tester le site de documentation Docusaurus directement dans le navigateur.
  - Article **Meta Astryx** de DesignCompass : article sur le système de design basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il était conçu pour être compris et utilisé facilement par les agents de codage IA.
- Au fur et à mesure que le README grossit, j’ai estimé que la revue de PR Qwen pouvait ne pas saisir le contexte réel du code parce qu’elle était absorbée par la lecture du texte du README.
- J’ai modifié le workflow **Qwen PR Review** afin d’exclure `README.md` des entrées de revue.
- J’ai poursuivi l’enregistrement avec le **Qwen Validation Debugger** de l’entrée 23 à l’entrée 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme un site multilingue hébergé sur Vercel, à la manière de 9 sites différents ?
- Pour l’instant, ce n’est qu’une note d’idée, à envisager après l’introduction d’un programme de traduction.
- Avec le convertisseur **Markdown → JSONL**, la collecte de documents officiels a été portée de 1 040 à 1 074 items.
- J’ai poursuivi le **Qwen Validation Debugger** de l’entrée 22 à l’entrée 23 uniquement.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le convertisseur **Markdown → JSONL**, la collecte de documents officiels a été portée de 950 à 1 040 items.
- Le **Qwen Validation Debugger** a continué l’enregistrement de l’entrée 11 à l’entrée 22 après l’entrée 10.
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, je n’ai pas pu dormir et mon esprit était agité, alors j’ai fait le point.
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais j’ai eu l’impression que le ton très avertissant ne correspondait pas à la nature du dépôt.
- Cette occasion m’a incité à rédiger une rétrospective personnelle.
- Avec le convertisseur **Markdown → JSONL**, la collecte de documents officiels a été portée de 850 à 950 items.
- La plupart des modèles d’endpoint gratuits de NVIDIA semblent limiter `max_tokens` à environ 4 096 ; cela a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- Attaché à mes créations, j’ai généré un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mon travail original, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer le ton et de recentrer le texte sur les sources et les mentions légales.
- Je prévois bientôt une grande opération de nettoyage : regrouper roadmap, rétrospectives, journaux d’observation et notes d’implémentation en un seul document.
- En m’inspirant du flux de traduction officiel de GitHub, j’ai placé provisoirement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe.
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API à l’adresse `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, le filtre **Free Endpoint** répertorie 78 endpoints gratuits.
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - Nous étudierons comment intégrer cela dans le flux de traitement de la documentation et des données Godot.
- Étant donné la quantité croissante de documentation, je prévois de mettre en place un système de traduction automatique :
  - D’abord, concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues.
  - Ce flux automatisé est déjà testé dans un dépôt privé.
  - Le pipeline de traduction utilisant l’API des modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub.
  - Une fois totalement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues.
- Avec le convertisseur **Markdown → JSONL**, la collecte de documents officiels a été portée de 737 à 850 items.
- Le **Qwen Validation Debugger** créé le 30 juin a vérifié les 10 premiers items sur un total de 50 tests.
  - Au premier item, le système a considéré comme « oui » une proposition de description de code différente dans `docs_chunks`, en la traitant comme une preuve.
  - Aux items 3, 4 et 7, des justifications de migration de Godot 3 ont été acceptées comme « oui » même lorsqu’elles apparaissent dans du code Godot 4.
  - Au item 8, un `docs_chunks` sur un sujet similaire a été accepté comme « oui » malgré une divergence avec le comportement réel du code.
  - Au lieu de bloquer certaines chaînes, nous avons orienté l’amélioration vers un prompt de validation qui évalue plus précisément la relation entre le code actuel et les candidats JSONL.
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

- Au départ, le JSONL créé avec le code Godot 3 était validé uniquement avec le code Godot 3, et le JSONL créé avec le code Godot 4 était validé uniquement avec le code Godot 4.
- Mais en pratique, il faut vérifier que le JSONL basé sur Godot 3 donne bien « non » lorsqu’il est utilisé avec le code Godot 4.
- Ainsi, chaque slot possède maintenant des boutons séparés « validation du code Godot 3 » et « validation du code Godot 4 », et les résultats sont enregistrés séparément.
- Après avoir créé l’outil, la productivité du développement a considérablement changé.
  - Auparavant, il fallait demander à Qwen le code et le JSONL à chaque fois, les coller dans le prompt pour les valider, puis comparer mentalement la réponse attendue.
  - Maintenant, la sélection d’items, l’étiquetage, la génération de code, la génération de JSONL, la validation croisée Godot 3/4 et la consultation du prompt/réponse brute se font sur un même écran.
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de ne plus se tromper sur les critères de génération et sur le code utilisé pour la validation.
  - En répétant 50 cas de test, l’état à retenir diminue, ce qui permet de repérer les schémas d’échec plus rapidement.
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, dans quel ordre le JSONL est généré et validé en masse, et comment le prompt de validation et le prompt de requête sont construits.
  - La réponse attendue est fixée selon l’étiquetage et la nature du slot, afin que le critère « oui / non » ne prête pas à confusion.
  - Les résultats s’affichent immédiatement par slot, ce qui permet de voir très rapidement quelle combinaison de code et de JSONL a échoué.
  - Même si un échec est dû au prompt, le prompt utilisé reste affiché, ce qui facilite la correction ultérieure.
- L’outil étant désormais suffisamment abouti, nous prévoyons de ralentir le rythme, de privilégier l’affinement progressif des critères de validation plutôt que d’augmenter la quantité de façon précipitée.
- Document de suivi : [Qwen Validation Debugger stratégie et enregistrement de mise en œuvre](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd'hui, l'objectif est de décider quel flux choisir parmi plusieurs alternatives de recherche/validation
  - En gardant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche en texte intégral PostgreSQL, l'embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ, il ne s'agissait pas d'une conception définitive, mais d'un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de décision
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, nous avons décidé d'adopter en priorité la stratégie F
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l'embedding, on les réordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL recherché constitue une preuve directement applicable au chunk de code actuel
  - La prochaine validation sera effectuée avec Qwen en testant 50 éléments de chaque table `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, on insérera environ 50 échantillons, séparés en cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se répartissent
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur de preuve directe Qwen accepte ou rejette le JSONL comme preuve directement applicable au chunk de code
  - En procédant manuellement, la quantité de tests réels s’avère bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un chunk de code Godot, puis les données attendues `oui`/`non` pour `docs_chunks`, `api_mapping` et `label_prototypes`, on ajoute le prompt + le code de test + les 6 jeux de données, et on observe comment le modèle répond
  - Si ce n’est pas une fonction commune, il faut créer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faut consigner manuellement le résultat true/false de chaque cas
  - Nous avons donc conclu qu’il était impossible de tout terminer en une journée, et nous avons limité l’objectif d’aujourd’hui à **5** items
  - Après avoir complété les 5 items, nous passerons d’une simple augmentation du nombre de tests à une analyse d’abord des schémas de réponses `oui`/`non` observés jusqu’ici
  - En pratique, nous avons réalisé 5 items sur les 50 prévus
  - Même avec seulement 5 items, nous avons constaté que le flux de réponses différait entre le JSONL généré pour Godot 3 et celui généré pour Godot 4
  - En particulier, pour du code avec des différences de version, le JSONL de Godot 3 peut produire un `oui` lorsqu’on l’applique à du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/cible sont mélangées
  - Ainsi, à partir du prochain test, il ne suffit plus de vérifier si les 6 réponses sont `oui`/`non` ; il faut d’abord distinguer si le problème relève d’une syntaxe commune ou d’une différence de version, puis séparer la **version de référence du JSONL** de la **version du code testé**, et enregistrer les réponses brutes en conséquence
  - Ce processus montre qu’il ne suffit pas de modifier le prompt de validation, mais qu’il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle se poursuit ; à ce jour, environ 600 des 1 570 fichiers Markdown ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot liste de contrôle du test d'appariement des preuves JSONL](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son utilisation](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Mémo de recherche alternative Retriever ChatGPT](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Document de décomposition alternatif de recherche Retriever](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A texte intégral actuel](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B uniquement BM25](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C uniquement embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E profil de requête Qwen](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) rédigé le 26, j’ai constaté un manque de cohérence dans le document entier  
  - Au lieu d’ajouter du contenu, il me semble nécessaire d’élaborer, au 27, un nouveau document qui réorganise le même sujet  
  - J’ai donc créé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initial était trop chargé en descriptions d’objets et de structures, rendant difficile le suivi du flux réel des entrées  
  - J’ai réorienté le document en fonction des retours du PR  
  - J’ai modifié la forme pour indiquer, dans les entrées développées avec `# <chemin relatif>`, exactement quel fichier et quelle ligne sont transmis au parseur AST  
  - En suivant les plages de lignes réelles comme E020‑E034 de `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code ou du texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même façon, sans traitement spécial, et le LLM valide ensuite les candidats trouvés  
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la façon dont les entrées et sorties se relient, afin d’éviter que l’IA modifie les plages ou se perde dans des explications abstraites  
  - Feuille de route : [Flux de suivi des lignes du code source à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour vérifier le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet d’inspecter directement les entrées du projet Godot  
  - Les entrées du projet développées avec `# <chemin relatif>` sont re‑segmentées par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de documentation comme le [README.md](README.md) sont exclus du mode d’analyse source, et leur exclusion ainsi que la raison apparaissent à l’écran
- Ajout d’une interface de débogage par chunk  
  - Sous chaque chunk, j’ai placé les boutons **docs_chunks recherche**, **api_mapping recherche**, **label_prototypes recherche** et **Validate JSONL**  
  - Au lieu d’une case à cocher globale, chaque recherche s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever n’affiche que `{ "chunkText": "..." }`, en excluant le chemin, le numéro de ligne et le prompt  
  - La validation Qwen n’est utilisée que lors de l’étape `prompt + chunkText + retrieved JSONL`
- Corrections des problèmes découverts en utilisant le débogueur web  
  - Suppression du chargement automatique d’un exemple de code Godot à l’ouverture de la page  
  - Vidage de la valeur de l’input d’upload au clic afin que l’événement `change` du navigateur se déclenche à nouveau même après un re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques pour éviter la persistance d’anciens scripts JS pendant le développement  
  - Protection de l’appel `client.end()` afin que le nettoyage s’exécute en toute sécurité même si la création ou la connexion du client PostgreSQL échoue
- Le résultat de l’implémentation a été consigné dans un document séparé avec captures d’écran  
  - Journal d’implémentation : [Source Flow Debugger implémentation journal](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Capture d’écran : [Source Flow Debugger vue d’analyse Godot](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est considérée comme partiellement réussie ; l’étape suivante sera de déterminer comment exécuter réellement les recherches en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL reviennent de `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut aussi définir, lors de la validation Qwen, comment juger si le JSONL trouvé est réellement lié au chunk actuel et comment le rejeter le cas échéant
- Avant d’ajouter la recherche DB, j’ai utilisé GPT pour créer des JSONL pertinents ou non pertinents pour des chunks Godot de démonstration, afin d’expérimenter les prompts de correspondance  
  - Au départ, le prompt « Ce JSONL contient‑il le code source ? Répondez uniquement oui ou non » renvoyait « oui » tant pour les JSONL pertinents que non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne SOURCE_CODE ou à l’appel d’API réel  
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne considérant que les chaînes présentes dans le JSONL, les JSONL pertinents donnent « oui », les non pertinents « non »  
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL recherché contient‑il une preuve textuelle qui correspond directement au chunk actuel ? », et non pas se baser sur une similarité de sens vague  
  - Journal d’observation : [Sélection du dépôt de test basé sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Journal d’observation : [Prompt de correspondance des preuves JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je créerai plusieurs ensembles de démonstration de chunks Godot avec des JSONL pertinents et non pertinents, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non ».

### 26 juin 2026

- En partant du [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet les prompts et le code source au parseur AST  
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé pour guider l’intention d’analyse et les décisions du Retriever/LLM  
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et le hachage original comme métadonnées du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain ; il faut notamment vérifier que les frontières entre les fragments AST, les chunks directs, les requêtes Retriever et les métadonnées de trace restent cohérentes dans le texte  
  - Feuille de route : [Flux du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Dans le pipeline d’analyse du code source de Godot, les rôles de `docs_chunks`, `api_mapping` et `label_prototypes` ont été réexaminés  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des morceaux d’AST/code et des invites, on élimine les preuves non pertinentes, puis on crée un JSONL de description.  
  - `api_mapping` stocke les changements de noms de fonctions, de classes et de symboles entre Godot 3 et Godot 4.  
  - `label_prototypes` conserve les modèles de transformation lorsque ce n’est pas seulement le nom qui change, mais que la façon d’utiliser la fonction, la composition des arguments et les schémas d’appel sont entièrement modifiés.  
- Le processus a été structuré pour analyser un projet GitHub ou le système de fichiers local par morceaux d’AST/code, appeler le Retriever approprié, puis invoquer Qwen 3.6 à la demande  
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les modifications de mode d’utilisation ou de schéma d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.  
  - Les résultats de recherche du Retriever, la validation par LLM et le passage du Validateur sont stockés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les étiquettes de classification de la base de scores ne sont pas encore définies ; pour l’instant, la base ne sert que de stockage des résultats pré‑classification avant la catégorisation du système de fichiers.  
  - À terme, le système de fichiers classifié servira de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification par LLM, nous avons constaté que, contrairement à la demande initiale, le LLM ne transmettait que les 3000 premiers caractères du Markdown. Le problème a été corrigé pour envoyer le Markdown complet.  
  - Cette journée a rappelé que la documentation n’est pas seulement un enregistrement, mais aussi une vérification du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, nous avons observé que l’état précédent n’était pas réinitialisé et que le traitement reprenait correctement.  
  - Après le redémarrage, le fichier en cours est revenu à l’état `pending` ; en relançant, les résultats de classification déjà obtenus sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les longues conversions, il est nécessaire de configurer une alerte permettant de détecter rapidement l’arrêt ou l’indisponibilité du serveur RunPod.  
  - Roadmap : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roadmap : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roadmap : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration locale PostgreSQL pour le classificateur RAG de la documentation officielle de Godot  
  - Mise en place d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.  
  - La colonne `payload` de la base de données est alignée sur les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.  
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.  
  - La colonne d’embedding reste vide ; l’index vectoriel sera créé ultérieurement, après confirmation de la dimension du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Rétrospective sur le processus de conversion Markdown → JSONL et d’injection dans la base locale  
  - Au lieu d’insérer directement le Markdown dans la base, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.  
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Réflexion sur la décision d’avoir rendu le dépôt public puis de le repasser en privé  
  - L’insécurité quant à mes compétences rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur une instance Oracle Cloud 24 GB VRAM pour automatiser les revues de PR via les workflows GitHub, mais la perte du compte Oracle Cloud et la complexité de la configuration RunPod ont reporté ce projet.  
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la base locale  
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de terminer les 1 500 aujourd’hui.  
  - Au moment du dernier relevé, 39 fichiers étaient `done` et 4 `deferred`, soit 43 fichiers traités en 1 h 09 min.  
  - La vitesse moyenne est d’environ 1,6 min par fichier, ce qui donne une estimation de 42 heures pour les 1 570 fichiers.  
- Planification des vérifications à venir (demain et après‑demain)  
  - Injection des JSONL déjà générés dans PostgreSQL local et vérification de leur interrogeabilité.  
  - Selon le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), exécuter un petit test : script Python → analyseur de code source → AST Parser → Retriever → evidence JSONL → appel API Qwen 3.6.  
  - Vérifier ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai senti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller les repères globaux
  - J’ai conclu qu’il faut d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et ré‑établi
- J’ai structuré le schéma du classificateur RAG de la documentation officielle de Godot comme document de feuille de route principal
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL
  - Documentation du brouillon des tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre du convertisseur Markdown → JSONL
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables
  - J’ai précisé qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII transformés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café et aujourd’hui mon état était très mauvais, ce qui m’a empêché de coder correctement
- J’ai supprimé tous les livrables de chunking/post‑traitement de Godot RAG créés le 17 juin, en les retirant de la ligne de base
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping supprimés
  - Les scripts de brouillon de chunking/post‑traitement/validation ainsi que le premier brouillon du chat/index RAG ont également été supprimés
  - `work/godot_rag/` est maintenant laissé vide afin de ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de ce nettoyage en rétrospective
  - J’ai jugé que le problème venait du fait d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle
  - L’objectif de couvrir l’ensemble de la documentation officielle de Godot a dérivé vers un “MVP API clé” choisi arbitrairement par le LLM, avec des directions de codage dur et de sur‑renforcement, ce qui a pollué le processus
  - J’ai noté que, sans mon instruction, ChatGPT/Codex réduisait arbitrairement le périmètre ou supposait qu’une réponse existait avant la fin d’une étape, générant ainsi des livrables prématurés
  - J’ai conclu que lorsque les productions du LLM, les candidats regex, les références de la documentation officielle et les règles approuvées par l’utilisateur se mêlent, on ne peut plus les utiliser comme critère pour le labeler ou le classificateur RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle
  - La couche d’analyse statique est insuffisante
  - Aucun mécanisme de validation basé sur l’AST/parseur GDScript
  - Le graphe de dépendances du projet Godot est faible
  - La validation d’exécution/syntaxe est insuffisante
  - La taxonomie des labels reste encore grossière
  - La distinction de provenance entre les productions du LLM et les réponses vérifiées est faible
  - La conception de la prévention des fuites et de la déduplication des données est insuffisante
- La prochaine direction de travail a été réinitialisée sur l’analyse du source `godot_docs_full`
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown
  - En fonction de la structure de la documentation officielle de Godot, il faudra redéfinir quel niveau de chunk (page, section, membre d’API) utiliser
  - J’ai conclu qu’il faut d’abord définir les critères du rapport de validation avant de procéder au chunking
- Rétrospective de développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisé la direction du modèle de codage Godot 4 non pas comme un apprentissage Q&R simple, mais sous l’angle de l’apprentissage de trajectoires d’agent SWE
  - Jugé que de simples Q&R d’instruction ne permettent pas de gérer des demandes de projet telles que « crée une carte »  
  - Constaté que l’agent de codage réel nécessite une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de correctifs  
  - Enregistré les mots‑clés `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Répertorié les cas de référence : SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documenté la feuille de route complète du développement du LLM Godot sous forme d’images et de texte
  - Structuré le flux global en étapes `données → chatbot RAG de première passe → SFT → DPO → Agent SWE`  
  - Divisé de la phase de préparation Stage 0 à l’amélioration continue Stage 6, couvrant collecte/structuration des données, chatbot RAG de première passe, étiquetage des données, entraînement du modèle, développement de l’Agent SWE, exploitation/re‑entraînement  
  - L’idée centrale : d’abord transformer le chatbot RAG de première passe en expert de la documentation Godot, puis l’utiliser pour étiqueter/transformer les données GitHub avant d’étendre l’entraînement du modèle et l’Agent SWE
- Ajouté une note sur la structure de génération de données basée sur le juge RAG de Godot
  - Au lieu de confier la décision finale d’étiquette au LLM, la pipeline système détermine les étiquettes et la validation  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de correctif, etc.  
  - Documenté le flux depuis l’extraction de symboles, la recherche, le scoring d’étiquette, jusqu’au montage/validation JSONL, en s’appuyant sur la DB de mapping API, la DB vectorielle de la documentation officielle et la DB de prototypes d’étiquettes  
  - Classifié les jeux de données cibles en 8 catégories : classification de version, mapping API, correctif de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de correctif, vérification de métadonnées
- Consigné séparément le flux MVP menant du juge RAG de Godot au modèle de codage Qwen 3.6
  - De la préparation du document source `godot_docs_full.zip` au découpage initial avec `chunk_docs.py`, en passant par le post‑traitement dédié à Godot et la mise en place d’une infrastructure de recherche locale  
  - Assemblé Vector DB, Keyword Index, Reranker, API Mapping DB, Label Prototype DB pour que le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté et le LLM ne se charge que de l’assistance à la génération (code modifié, explications, exemples QA)  
  - Le premier SFT Qwen 3.6 vise à privilégier Godot 4, produire du GDScript de base, refuser les API Godot 3, puis passe à DPO et à l’extension SWE
- Résumé des réglages Git pour refléter correctement le « grass‑grass » GitHub
  - Modifié la configuration Git globale en `yyeongjin <appsky1888@gmail.com>`  
  - Identifié que les e‑mails d’auteur/committer de l’historique `main` étaient mélangés entre e‑mail localhost, e‑mail Naver, noreply GitHub, etc.  
  - Uniformisé les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et poussé les changements vers le remote  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`
- Documents
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Dans le bus en direction de Séoul, j’ai de nouveau structuré les questions sur le jeu de données/pipeline RAG de Godot 4
  - Au départ, je pensais crawler la documentation officielle de Godot, convertir les projets GitHub en formats `md` et `jsonl`, puis laisser le chatbot RAG déterminer si le projet était Godot 3 ou 4  
  - Mais je me suis demandé si le contexte complet du projet et les extraits de documentation officielle pouvaient réellement tenir dans le contexte d’entrée du modèle en une fois
- Réflexion sur les limites du contexte d’entrée du chatbot RAG
  - Un projet GitHub comprend le README, la structure des répertoires, de nombreux fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par le RAG augmente encore la taille de l’entrée ; il est donc plus crucial de concevoir une sélection des fichiers et des fragments de documents que de simplement accumuler du texte
- Questionnements sur la forme du jeu de données questions/réponses
  - Une demande telle que « crée une carte » ne se résout pas forcément par un seul extrait de code  
  - Elle implique plusieurs étapes de raisonnement : compréhension de la structure du projet, identification des assets, analyse du style de code existant, vérification de la syntaxe Godot 4, décision des fichiers à modifier, etc.  
  - Ainsi, je me demande si le jeu de données d’instructions doit contenir uniquement le code final ou s’il faut également enregistrer les étapes d’exploration et de décision
- Inquiétude que le poids du Python revienne à dominer lors du traitement par morceaux
  - Même si l’on demande « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture du projet et des documents par morceaux, faire ressortir à nouveau les poids pré‑entraînés centrés sur Python  
  - Il faut donc injecter fortement le contexte Godot 4 en tête du prompt et filtrer plus strictement lors du pré‑traitement pour éviter que du code Godot 3 ou des réponses de style Python ne se glissent
- Synthèse du jour
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’essentiel est de concevoir comment le modèle lira le contexte réel et prendra ses décisions  
  - Nous allons segmenter le contexte du projet selon fichiers/rôles/dépendances, et envisager d’inclure dans les données d’instruction non seulement la réponse finale mais aussi, le cas échéant, le flux d’exploration et de décision  
  - Il faut renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement
- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un retour de développement après une longue pause  
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes  
  - Pour consigner de manière significative les essais et les réflexions des dix derniers jours, j’ai récapitulé les recherches et la conception d’architecture visant à créer un modèle de codage spécialisé pour Godot  
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod  
  - J’ai tenté de faire tourner un modèle 9B sous WSL sur une machine RTX 3060  
  - Cependant, les problèmes de vitesse de connexion réseau et de latence de réponse étaient importants, et même la phase de raisonnement avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérimentation locale  
- Recherche du mode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot  
  - Le jeu de données de référence a été identifié comme celui de Hugging Face : [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)  
  - J’ai analysé, via Gemini, la façon dont ce jeu de données a été construit  
  - Le principe était de fusionner, au niveau du dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4  
  - En particulier, en exploitant des indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a découvert qu’il était possible de filtrer par version même des langages peu courants dépourvus de fichiers de dépendances JSON  
- Pour comprendre le flux de fine‑tuning, j’ai consulté une vidéo de fine‑tuning portant sur le langage de programmation ancien OPL  
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4  
  - J’ai toutefois constaté que la collecte du jeu de données et sa transformation en un format réellement entraînable sont deux problèmes distincts  
- J’ai demandé à mon coach SSAFY comment collecter efficacement des données de langages peu courants pour une version précise  
  - La réponse a indiqué que le jeu de données Godot actuellement consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de questions‑réponses destiné à l’entraînement d’assistants  
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question‑réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles  
  - Sans cette étape, une requête du type « Conçois‑moi une carte » risquerait de produire une réponse centrée sur Python, largement apprise par le modèle de base  
- J’ai examiné comme candidat d’instruction le jeu de données [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)  
  - La majorité du contenu étant orientée Python, il n’est pas directement adapté à un jeu de données d’entraînement dédié à Godot 4  
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans le mentionner explicitement, mais j’ai conclu que, étant donné le poids important des poids Python du modèle, il est préférable d’inclure clairement le contexte « Godot » dans la question pour augmenter les chances d’obtenir la bonne réponse  
- J’ai sollicité un ancien camarade d’université au sujet de la direction RAG et du prompting  
  - Il m’a conseillé qu’au lieu d’injecter toutes les données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les données nécessaires  
  - Étant donné le coût et le temps de ré‑indexation de gros volumes de documents, il semble plus judicieux, à ce stade, de privilégier une architecture basée sur la recherche et le prompting plutôt que sur l’entraînement complet  
- Conception d’une architecture initiale pour le modèle de codage spécialisé Godot  
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération du jeu de questions/réponses → entraînement du modèle`  
  - Cependant, il est nécessaire de bien connaître les différences entre Godot 3 et Godot 4 pour assurer un filtrage précis et la génération de réponses correctes, ce qui complique le schéma initial  
  - Un mauvais filtrage pourrait mêler du code Godot 3, du code Python ou des API obsolètes dans les réponses, d’où la nécessité de repenser l’architecture  
- Pour la classification et la conversion des versions Godot 3/4, j’ai prévu de placer un chatbot RAG basé sur la documentation officielle en amont  
  - En crawlant la documentation officielle de migration et la documentation Godot 4, on pourrait créer un chatbot RAG qui détermine si les données collectées appartiennent à Godot 3 ou 4  
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions  
- J’ai obtenu, via ChatGPT, des idées supplémentaires sur les orientations d’entraînement SFT/DPO  
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, ou rejet/correction d’API Godot 3  
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = réponse purement Godot 4 »  
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot  
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html  
  - J’ai crawlé et documenté près de 1 500 pages, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels Godot 4  
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total du modèle, selon mon estimation  
- Consultation supplémentaire d’un senior universitaire concernant le goulot d’étranglement I/O disque du pipeline de stockage et d’entraînement  
  - Il a recommandé de privilégier le pré‑traitement et le post‑traitement des données en temps quasi réel, tout en exécutant l’entraînement en mode batch, plutôt que d’essayer de faire du fine‑tuning en continu  
  - Nous envisagerons donc un traitement batch déclenché lorsque le jeu de données atteint un certain seuil, basé sur des métriques  
  - Le coût de ré‑indexation ne peut être éliminé complètement, donc la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement en temps réel  
- Synthèse de la direction actuelle  
  - Crawling de la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4  
  - Collecte de projets Godot sur GitHub et fusion, par dépôt, du README, de la structure du projet et des fichiers GDScript  
  - Filtrage initial à l’aide du fichier de configuration `project.godot` et des différences de syntaxe Godot 3/4  
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API anciennes et la pertinence pour Godot 4  
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4  
  - Entraînement du modèle de codage Godot 4 avec des données SFT et DPO/Preference  
- Retour d’expérience  
  - Au cours des dix derniers jours, le désir de ne garder que les résultats finalisés m’a empêché de consigner le processus  
  - Pourtant, les expériences ratées, les blocages et les changements de décision en cours de route constituent les informations les plus précieuses pour orienter les étapes suivantes  
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche d’un résultat parfait dès le départ  
- Retour de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Décider d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc on le configure pour que Codex joue le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs.  
  - Codex enregistre dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.  
  - L’idée est que Qwen, lorsqu’il doit choisir un actif pendant le codage Godot, se réfère à la description documentée plutôt qu’à l’ouverture directe du PNG.  
- Via `web-search-mcp`, Qwen explore les candidats MCP Reddit et ajoute [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Expérimenter en attachant le flux de recherche/ enquête Reddit au MCP afin de faciliter la recherche de cas communautaires ou de ressources de résolution de problèmes Godot.  
- Consulter le projet de référence pour exécuter facilement le modèle en local : [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)  
  - Étudier s’il peut servir de guide pour simplifier le déploiement du modèle sur GPU/local serveur.  
- Examiner comme candidat de fine‑tuning : [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Envisager de l’utiliser si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir des schémas de travail ou des cas d’échec Godot.  
- `qwen2.5-coder` a montré des réponses différentes selon qu’il était exécuté avec vLLM ou avec llama.cpp  
  - Sous llama.cpp, l’appel d’outil de Qwen Code ne se connecte pas correctement, ce qui entraîne l’affichage de textes comme `<function=glob>`.  
  - Avec vLLM, la possibilité d’appeler des outils est plus élevée, mais dans les expériences actuelles, aucune des deux configurations n’a abouti à une correction de code fiable.  
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet et à le corriger, mais on ne l’abandonne pas ; on la considère comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un véritable outil de codage.  
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable d’effectuer des modifications de code réelles.  
- Explorer davantage AlphaEvolve mentionné par le coach, puis décider s’il faut l’intégrer au flux d’expérimentation/optimisation du projet.  
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécuter le projet Godot et vérifier le résultat de la génération de la carte  
  - Le travail du jour consistait principalement à lancer Godot et à observer l’état de la carte.  
  - Le modèle n’a pas pu interpréter de façon fiable les images et le rendu à l’écran, rendant difficile le jugement des améliorations de la carte.  
- Personnaliser le MCP de recherche web dans le dépôt privé  
  - Ajuster `web-search-mcp` pour qu’il corresponde au flux de recherche et aux sorties souhaitées.  
  - Les autres outils que Qwen Code offrent une expérience de MCP web‑search moins satisfaisante que prévu, ce qui a été décourageant.  
- Tests comparatifs Qwen Code, Codex, OpenCode  
  - Qwen Code répète souvent les réponses et relance les plans.  
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.  
  - Certains outils échouent en cours de planification, ou le sous‑agent de recherche parcourt le système de fichiers de façon inappropriée, perturbant le flux.  
- Expérimentation de modèles spécialisés Godot  
  - Utiliser le modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des patterns de code antérieurs à la version actuelle de Godot, d’où l’essai d’un modèle spécialisé.  
  - Cependant, ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle faible, ce qui le rend moins fiable que prévu.  
- Rétrospective de l’usage des outils IA  
  - Sans réglage fin, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé.  
  - Le travail Godot nécessite une validation visuelle de l’exécution pour être considéré comme terminé.  
  - J’ai l’impression que ce domaine ne correspond pas à mes forces.  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et de lancer un fine‑tuning.  
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code  
  - Aligner les workflows `.github` et le chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.  
  - Le répertoire `.qwen` étant ignoré, l’ajouter de force avec `git add -f .qwen`.  
  - Vérifier la configuration des GitHub Actions liées aux revues PR Qwen, au triage d’incidents et au bot de suivi.  
  - Adapter le guard du repository dédié `QwenLM/qwen-code` aux critères du dépôt actuel dans le workflow d’automatisation Qwen.  
- Documentation de l’intégration de l’API Qwen auto‑hébergée sur RunPod  
  - Selon les secrets GitHub Actions, les variables `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` sont requises.  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des tokens GitHub PAT, pas des clés d’API modèle.  
- Nettoyage CI  
  - Supprimer les vérifications SDK Python et le workflow E2E Tests qui supposent la structure originale de Qwen Code.  
  - Le projet actuel ne possède pas `packages/sdk-python`, `npm run build`, `npm run bundle` ni `test:e2e`, donc garder le CI d’origine provoquerait des échecs.  
  - Simplifier le CI « Idea World » à `npm ci` + `npm run lint` pour correspondre au dépôt.  
  - Après la validation manuelle du lint et de la revue PR Qwen dans la PR #3, procéder au squash‑merge.  
- Investigation du MCP de recherche web  
  - Identifier le `web-search-mcp` qui propose les recherches `bing`, `brave`, `duckduckgo`.  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévoir de le forker et de le personnaliser pour adapter le format des résultats et le flux Qwen Code.  
- Problème découvert avec le modèle Qwen 3.6  
  - Interpréter à tort la synchronisation du workflow `.github` comme une simple copie de fichiers `.qwen`.  
  - Confirmer que toute synchronisation de répertoires nécessite d’abord une vérification des diff source/cible.  
  - La capacité de recherche web s’est améliorée, mais l’interprétation des résultats dans le contexte du travail de code requiert une validation supplémentaire.  
- À 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.  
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
  - Migration ESLint v9 configuration plate (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration CodeFactor terminée — notation du code (A~F) automatisée
- Intégration d’outils IA : CodeRabbit + Qwen Code (auto‑hébergé sur RunPod)
- LLM : Qwen 3.6 35B (RunPod) pour le développement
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
