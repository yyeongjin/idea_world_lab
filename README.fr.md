<!-- multilingual-docs: source=README.md lang=fr hash=40f9b82fa8e0461960b97685c3280e5268a267770d226e9914b81b967f5da26f -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel où l’on expérimente et consigne l’utilisation de Godot, la collecte de données et la création d’outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer un jeu. Je voulais reproduire dans un jeu des scènes que j’aurais aimé vivre dans la réalité, comme une simulation d’agriculture familiale.

Aujourd’hui, le projet s’est élargi pour mieux comprendre Godot, expliquer, corriger et transformer le code Godot, et créer des outils à cette fin. Au final, je souhaite, à partir de ces expériences et outils, créer le `idea_world` que j’imagine.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un endroit où l’on laisse passer les idées, mais un espace de travail où l’on consigne les expériences, rétrospectives, architectures, collecte de données, préparation d’entraînement de modèles et orientations de développement de jeux nécessaires à la création de `idea_world`.

Ce n’est pas un dépôt destiné à ressembler à un produit fini. Il inclut les expériences échouées et les décisions hésitantes, afin de laisser une trace de ma façon de penser et d’ajuster les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG copié dans la documentation Godot. Nous collectons des ressources basées sur la documentation officielle, préservons le texte original, séparons les rôles des tables, faisons correspondre les sources, ajoutons des validateurs et enregistrons le flux de production avec un débogueur pour vérifier les échecs.

Les documents officiels Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Tout le reste – rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication, notes de conception d’outils – est du travail original.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Il vise à apprendre et partager au sein de l’écosystème open‑source, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont détaillées dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Le jeu que je voulais créer à l’origine

Le premier concept était une simulation d’agriculture familiale. J’aimerais recréer la sérénité ressentie dans *Stardew Valley*, la sensation de vivre tranquillement à la ferme, et des modes de vie difficiles à réaliser dans la réalité, le tout dans un jeu.

Aujourd’hui, je travaille d’abord sur les modèles et outils Godot qui permettront de créer ce jeu plus efficacement. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour devenir le socle du futur jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL  
- Compilation des justifications pour la migration de Godot 3 → Godot 4  
- Conception d’un jeu de données pour l’explication / la transformation du code Godot  
- Expérimentation des flux d’appel du Retriever, du Validator et du LLM  
- Création d’outils et de modèles réutilisables plus tard dans la production de jeux  

## Flux de développement / automatisation

- **LLM** : expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication de code et de génération de données de migration.  
- **AI PR Review** : en plus de l’application CodeRabbit GitHub, j’ai importé le workflow qwen‑code et l’ai personnalisé pour laisser des commentaires de revue adaptés à mes besoins.  
- **AI PR Review API** : après un premier arrêt pour des raisons de coût, le processus a été modifié pour utiliser `openai/gpt-oss-120b:free` via le niveau gratuit d’OpenRouter, puis relancé.  
- **Static CI** : GitHub Actions + ESLint  
- **Score de code** : évaluation automatique CodeFactor de A à F  
- **Assets** : examen d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.  

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 21 juillet 2026

- Conversion de la documentation officielle en JSONL avec le *Markdown → JSONL Converter* : 1 422 fichiers sur 1 550 ont été traités.  
- Exécution continue du `Qwen Validation Debugger` du test 46 au test 50, vérification du code généré, de la compatibilité Godot 3/4 et des résultats de validation JSONL.  
- Le journal de débogage du test 50 montre que la validation du code commun et du JSONL est terminée ; le chargement dynamique des ressources de scène 48 échoue parce que le modèle crée un chemin de ressource fixe inexistant, rejeté par le moteur.  
- Lors des nouvelles tentatives, le diagnostic du moteur précédent est transmis et le débogueur a été amélioré pour choisir un *seed* stable différent à chaque ronde, sans enregistrer manuellement la syntaxe ou les réponses.  
- Le JSONL actuel du collecteur 8501 est chargé dans `outputs/godot-rag-sqlite/godot-rag.sqlite3`, puis comparé aux 1 570 URL d’origine, domaines et SHA‑256 contenus dans `pages.zip`.  
- Création dans SQLite des tables `docs_chunks`, `api_mapping`, `label_prototypes`, ainsi que du provenance des documents et d’un index de recherche FTS5, permettant de générer un instantané avec le même builder avant la fin de la collecte.  
- Après comparaison du dump SQLite et du vecteur‑DB, le format de dépôt Git conserve les enregistrements d’origine et le provenance, et un SQLite autonome est choisi pour la re‑génération et le partage sans serveur supplémentaire.  
- Initialement, SQLite n’était ajouté au dépôt que comme artefact de production, tandis que la stratégie **F** du *Source Flow Debugger* continuait d’utiliser PostgreSQL, créant un problème de cohérence entre les deux bases.  
- Pour éliminer la double gestion, la donnée de référence et le dépôt d’exécution de la stratégie **F** ont été unifiés dans un seul SQLite, et les paramètres de connexion et les chemins de migration PostgreSQL ont été supprimés.  
- Les candidats BM25 sont maintenant lus depuis FTS5 SQLite, puis calculés avec Okapi BM25 côté Node ; les embeddings sont stockés dans `record_embeddings` du même SQLite avec le modèle, la dimension, le SHA‑256 du contenu et le vecteur Float32, afin de ne ré‑indexer que les enregistrements modifiés.  
- Le *Source Flow Debugger* consulte directement la révision, le nombre d’enregistrements et le nombre d’embeddings du SQLite commité, et les vecteurs stockés sont recherchés via cosine similarity côté Node.  
- Le dump du vecteur‑DB dépend du modèle d’embedding, de la dimension et de l’implémentation de l’index, il n’est donc pas conservé comme donnée de référence séparée ; il peut être regénéré à la demande à partir du même SQLite comme index dérivé.  

</details>

### 18 juillet 2026

- Avec le **Markdown → JSONL Converter**, nous avons poursuivi la collecte de la documentation officielle en JSONL, passant de 1 550 à 1 383 entrées.
- Nous avons configuré la stratégie **F** ( `BM25 + embedding + reranker + Qwen direct‑evidence validator` ) dans le **Source Flow Debugger**.
- Ajout de la migration du schéma de recherche PostgreSQL et du script d’indexation d’embeddings, permettant de visualiser les candidats de recherche et les résultats du reranker dans le débogueur.
- Réalisation des tests E2E sur les données synthétiques du **Qwen Validation Debugger** pour les entrées 36 à 45.
- Les candidats de code communs doivent passer tous les tests du moteur Godot 3/4 pour rester communs ; sinon ils sont séparés par version.
- Vérification immédiate, dans chaque chunk, du code généré ainsi que des JSONL `docs_chunks`, `api_mapping`, `label_prototypes`, afin de confirmer que les résultats attendus de la validation croisée Godot 3/4 correspondent aux réponses réelles.
- Les JSONL non pertinents sont générés à partir des items de test dont les jetons de titre se recoupent le moins, et les commentaires descriptifs ou symboles de justification absents du code sont désormais rejetés lors de la validation structurelle.
- Même si la documentation d’API inclut des descriptions d’arguments, la vérification se base désormais sur les identifiants et la structure d’appel du code cible.
- Au lieu d’inscrire directement la syntaxe ou les réponses attendues dans le prompt, nous utilisons uniquement la structure observée dans le code généré et les JSONL comme critère d’évaluation.
- Rétrospective : [docs/retrospectives/2026-07-18.md](docs/fr/retrospectives/2026-07-18.md)

### 17 juillet 2026

- Avec le **Markdown → JSONL Converter**, nous avons atteint 1 328 documents officiels convertis en JSONL.
- Création du favicon.
- Amélioration de l’algorithme SEO.
- Rétrospective : [docs/retrospectives/2026-07-17.md](docs/fr/retrospectives/2026-07-17.md)

### 15 juillet 2026

- J’ai travaillé depuis le bus qui montait à Séoul.
- En partant du document d’analyse du code **Qwen Validation Debugger** rédigé le 13 juillet, nous avons revu depuis le début la classification, la génération de code synthétique, la création de JSONL et le flux de validation.
- Au cours de l’analyse, les problèmes suivants ont été identifiés :
  - La description de l’étape de classification `common`/`separate` était copiée telle quelle dans l’entrée de génération de code, ce qui pouvait introduire des syntaxes de version incorrectes comme preuves factuelles dans les étapes suivantes.
  - Le code synthétique généré n’était pas vérifié pour le parsing par le moteur Godot, de sorte que du code Godot 4 pouvait se retrouver dans le code Godot 3 et passer à l’étape suivante.
  - Il était difficile de garantir que le code généré séparément pour chaque version conserve les mêmes fonctions, flux d’entrée, cibles et résultats.
  - Le type des champs et la structure imbriquée des réponses JSONL n’étaient pas suffisamment contraints, ce qui pouvait produire des formes différentes du schéma attendu.
  - Lors de la génération de JSONL négatifs, le code actuel pouvait être inclus, entraînant le modèle à réutiliser directement les preuves du code existant.
  - Si un slot appartenait à une version différente ou manquait de preuve directe préalable, le modèle pouvait produire un faux « yes ».
  - Les restrictions de nouvelle tentative et les contraintes de réponses structurées étaient insuffisantes pour différencier les erreurs HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Plutôt que de corriger uniquement les prompts, nous avons conclu qu’il fallait repenser le flux depuis le départ ; nous avons donc rédigé un nouveau document définissant l’ordre d’entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- Nous avons reformulé l’objectif du **Qwen Validation Debugger** : vérifier les données synthétiques E2E avant de créer le Retriever et le validateur.
- La description du modèle de classification a été séparée de l’entrée de génération de code afin d’éviter toute contamination du code Godot 3/4.
- Le code synthétique généré est maintenant immédiatement testé avec les options `--check-only --script` du moteur Godot 3/4, au lieu de le laisser uniquement à l’auto‑jugement de Qwen.
- Les JSONL négatifs sont créés en sélectionnant dynamiquement d’autres items de test afin d’éviter la copie du code actuel, puis on vérifie que les preuves directes ne se chevauchent pas.
- Le schéma JSONL existant est utilisé pour valider les champs obligatoires, les types, les enums et la présence de champs additionnels ; les jugements pouvant être déterminés uniquement à partir de la version et de la preuve textuelle sont traités avant l’appel du modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Connexion du domaine acheté chez Cloudflare, `ideaworldlab.com`, au projet Vercel, avec validation DNS et émission du certificat HTTPS terminées.
- Configuration SEO/GEO : même sans enregistrer chaque page manuellement, les pages extraites du README et de la documentation sont automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD.
- Soumission d’un sitemap dynamique contenant le coréen, l’anglais, le japonais, le chinois, le portugais (Brésil), l’espagnol, le français, l’allemand, le russe et `x-default` à Google Search Console ; 1 074 pages de `ideaworldlab.com` sont reconnues correctement.
- Enregistrement sur Google, Bing, Naver et Yandex.
- Baidu a été exclu car l’inscription nécessite un numéro de téléphone et une localisation chinoise.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le **Markdown → JSONL Converter**, nous avons porté la collecte de la documentation officielle de 1 260 à 1 281 entrées JSONL.
- Continuation du **Qwen Validation Debugger** de l’entrée 33 à 35.
- L’inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont combinés, entraînant un burnout important et le besoin de changer d’environnement de travail.
- Rédaction d’un document d’analyse de la structure du code pour distinguer les problèmes de prompt, de code ou de génération : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd’hui, je n’ai fait que mettre de l’ordre dans le **Qwen Validation Debugger**.
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- Déploiement en production de l’application de journal de développement multilingue sur Vercel.
- Lien de déploiement : [https://ideaworldlab.com](https://ideaworldlab.com)
- Démarrage avec le domaine par défaut de Vercel, puis remplacement par le domaine personnalisé officiel.
- Avec le **Markdown → JSONL Converter**, nous avons augmenté la collecte de la documentation officielle de 1 230 à 1 260 entrées JSONL.
- Introduction d’un pipeline de traduction automatique le 11 juillet.
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Avec le convertisseur Markdown → JSONL, nous avons fait passer le nombre de documents JSONL collectés de 1180 à 1230.
- Le pipeline de traduction multilingue a été plus retardé que prévu, ce qui pourrait allonger le temps nécessaire à sa stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, en suivant les critères suivants.

Critères de structure des documents :

- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue ne sont pas des codes arbitraires comme `jp` ou `ch`, mais des codes standard tels que `ja`, `zh`, `pt-BR`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à partir de la racine.
- On évite que la modification du `README.md` se répercute à tort comme une modification de fichier dans `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

Critères pour les liens et les chemins :

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également adaptés à la langue cible.
- Les chemins d’images, les liens vers les sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document dans la langue choisie.

Critères de synchronisation automatique :

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans les autres langues.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seul le fichier correspondant dans les autres langues est regénéré.
- On ne traduit pas tout depuis le début à chaque fois.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers échoués sont retirés et recréés lors de la prochaine exécution.
- Les dossiers de langue déjà corrects, déterminés par comparaison du nombre de fichiers ou par un simple fichier de version, sont ignorés.
- Le fichier de version utilise une forme simple comme `v1` ou un nombre, plutôt qu’un JSON/hash complexe.

Critères de traitement de la traduction :

- La traduction est testée avec l’API réelle.
- Aucun traitement « mock success » n’est utilisé.
- La taille des chunks est définie en fonction des limites officielles de contexte/sortie du modèle.
- On privilégie la coupe du texte afin que la sortie réelle de traduction ne dépasse pas `max_tokens`.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de cette vérification sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) puis retraduites/re‑vérifiées.
- On évite une architecture où l’on ne vérifie qu’une fois, à la fin, après avoir recombiné tous les chunks.

Critères de vérification :

- S’assurer qu’aucun texte coréen ne subsiste dans le résultat traduit.
- Vérifier que les espaces superflus ont disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

Critères de journalisation des échecs :

- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner dans les logs les en‑têtes de réponse, le corps de réponse, le temps écoulé, le nom du modèle, la taille d’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

Critères d’utilisation de l’API NVIDIA :

- Le pipeline de traduction est testé en se basant sur l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros contextes, la limite de sortie peut tronquer la traduction ; le critère de chunk réel est donc la restriction de sortie à 4096 tokens.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

Critères de codage en dur :

- On utilise des règles structurelles telles que `docs/<lang>`, les marqueurs, les expressions régulières de liens, le parsing des fences de code, etc.
- Aucun mot ne doit être remplacé ou supprimé arbitrairement.
- On ne supprime pas `example.com` de façon arbitraire.
- On n’enregistre pas chaque fichier de documentation individuellement par son chemin.
- On ne force pas la substitution de tournures linguistiques ou de mots spécifiques.

Critères opérationnels :

- On examine à la fois GitHub Actions et le runner auto‑hébergé macOS.
- Même sur macOS, le flux se termine par un commit/push automatique après chaque exécution.
- On rend la progression visible comme dans GitHub Actions.
- On doit pouvoir voir dans les logs quels langages/fichiers/chunks sont en cours de traitement.
- Le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement sont clairement consignés.

En dehors de la traduction, nous avons récemment découvert un document intéressant.

- Nous avons consulté le fichier [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api).
- Même sans clé API, on peut appeler l’API avec `curl` et obtenir une réponse texte ; la génération d’images semble également possible.
- Cela pourrait permettre d’expérimenter légèrement sans craindre de facturation.
- Nous avons d’abord développé un petit prototype, et nous prévoyons de l’étendre avant de le publier.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de base d’explication du code, donc on conserve des slots distincts pour le code Godot 3, le code Godot 4 et les explications non liées.
  - Au lieu de créer des JSONL séparés `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les regroupe dans un même JSONL servant de base de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « Oui » pour le code Godot 3, « Non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion non liée sont : « Non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 1074 à 1180.
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée.
- En discutant avec le camarade de SSAFY du sujet « L’IA ne sera-t‑elle pas identique à l’humain ? », nous avons comparé l’apprentissage de l’IA et celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les météorites, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes.
  - La perte de mémoire ou la démence chez les personnes âgées peut être comparée aux hallucinations de l’IA, et la rédaction de journaux, la lecture et la compréhension du contexte ressemblent à un apprentissage continu et à une correction de la mémoire chez l’humain.
- J’ai rapidement consulté les ressources partagées par le camarade de SSAFY.
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur.
  - Article Meta Astryx de DesignCompass : article sur le système de conception basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il s’agissait d’un système de conception conçu pour être compris et utilisé facilement par les agents de codage IA.
- Le README devient de plus en plus volumineux, ce qui fait que la revue de PR Qwen risque de se concentrer sur le texte du README et de manquer le contexte réel du code.
- Dans le workflow de revue de PR Qwen, j’ai modifié la configuration pour exclure `README.md` des entrées de revue.
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 jusqu’à l’entrée 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme neuf sites multilingues sur Vercel ?
- C’est encore une réflexion à envisager après l’introduction du programme de traduction ; pour l’instant, je la garde comme note d’idée.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 1040 à 1074.
- Avec le `Qwen Validation Debugger`, j’ai poursuivi l’enregistrement de l’entrée 22 jusqu’à l’entrée 23 uniquement.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 950 à 1040.
- Avec le `Qwen Validation Debugger`, j’ai enregistré les entrées 11 à 22 après l’entrée 10.
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai essayé de mettre de l’ordre dans mes pensées.
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais j’ai eu l’impression que le ton très restrictif ne correspondait pas à la nature du dépôt.
- Cette occasion m’a incité à rédiger une rétrospective pour faire le point sur moi-même.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 850 à 950.
- La plupart des modèles d’endpoint gratuits de NVIDIA ont une limite de `max_tokens` d’environ 4096, ce qui a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’attache une grande importance à mes créations, alors j’ai généré un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mes travaux originaux, tandis que la documentation Godot et les assets externes conservent leurs licences respectives ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer le ton et de recentrer le texte sur les sources et les mentions légales.
- Je prévois prochainement de réaliser une grande opération de nettoyage documentaire afin de rassembler roadmap, rétrospectives, journaux d’observation et enregistrements d’implémentation en un seul document.
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai placé provisoirement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe.
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre le support aux neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via Instagram Reels que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, 78 endpoints gratuits apparaissent sous le filtre « Free Endpoint ».
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données Godot.
- Étant donné la quantité croissante de documentation, nous prévoyons de mettre en place un système de traduction automatique.
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues.
  - Ce flux de traduction automatique est déjà testé dans un dépôt privé.
  - Le pipeline de traduction utilisant les API de modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub.
  - Une fois complètement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 737 à 850.
- Avec le `Qwen Validation Debugger` créé le 30 juin, j’ai validé les 10 premiers éléments sur les 50 tests prévus.
  - Au premier test, j’ai constaté que le système jugeait correctement comme « oui » une autre proposition de description de code dans `docs_chunks`.
  - Aux tests 3, 4 et 7, des justifications de migration de Godot 3 apparaissaient également comme « oui » dans du code déjà migré vers Godot 4, ce qui constitue un problème.
  - Au test 8, un candidat `docs_chunks` sur un sujet similaire était accepté comme « oui » malgré une divergence avec le comportement réel du code.
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons désormais la rédaction du prompt de validation afin qu’il évalue plus précisément la relation entre le code actuel et les candidats JSONL.
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Aucun rétrospective séparée
- Conversion Markdown → JSONL avec le convertisseur officiel, passage de 655 à 737 documents JSONL collectés
- Pour le moment, je prévois de publier chaque jour de courts résumés de collecte plutôt que de grandes implémentations
- La collecte n’est effectuée que lorsque RunPod est lancé

</details>

<details>
<summary>Juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde ; j’ai mal dormi en regardant les matchs et je n’ai pas pu travailler beaucoup
- La conversion Markdown → JSONL sur `localhost:8501` est actuellement à environ 655 documents, selon les vérifications
- Aujourd’hui, je me suis concentré sur la création et le raffinement d’un outil de test de validation plutôt que sur une grande collecte ou formation
- J’ai défini la stratégie de l’outil de test de validation et implémenté l’outil web séparé `Qwen Validation Debugger`
  - Chemin d’exécution : `tools/qwen-validation-debugger`
  - Commande locale : `npm run validation-debug:debug`
  - Adresse de base : `http://127.0.0.1:8520/`
- Le 28 juin, j’ai généré manuellement des fragments de code Godot et des JSONL avec le chatbot Qwen, puis effectué des vérifications « oui / non » à la main
  - Cette méthode a confirmé la faisabilité, mais à mesure que le nombre d’éléments augmente, le copier‑coller et la comparaison des résultats deviennent très lourds
  - En particulier, il faut tester les trois tables `docs_chunks`, `api_mapping` et `label_prototypes` ; si la syntaxe est commune, 6 slots sont nécessaires, et si elle est séparée par version, 12 slots, rendant la gestion manuelle rapidement complexe
- L’outil charge un échantillon de 50 éléments de test Godot, et pour chaque élément Qwen doit d’abord les étiqueter comme syntaxe commune ou séparée Godot 3/4
  - Si c’est une syntaxe commune, un seul code commun est généré
  - Si les versions diffèrent, un code Godot 3 et un code Godot 4 sont générés séparément
  - Ensuite, les slots JSONL sont automatiquement constitués pour chaque table
- J’ai confirmé qu’on ne peut pas simplement regrouper `docs_chunks`, `api_mapping` et `label_prototypes` sous le même « oui / non »
  - `docs_chunks` sert de justification de description de code ; si le code correspond directement, la réponse est « oui »
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune donne une réponse « non »
  - J’ai donc créé les noms de slots suivants : `justification description`, `description non pertinente`, `conversion requise`, `déjà appliqué`, `commun/inutile`, `conversion non pertinente`
- La plus grande modification lors de la création de l’outil a été la séparation du **code de génération JSONL** et du **code cible de validation**
  - Au départ, les JSONL générés à partir de code Godot 3 étaient validés uniquement avec le code Godot 3, et ceux de Godot 4 uniquement avec le code Godot 4
  - En pratique, il faut aussi vérifier que les JSONL basés sur Godot 3 donnent bien « non » lorsqu’ils sont appliqués au code Godot 4
  - J’ai donc ajouté, pour chaque slot, des boutons distincts « Validation code Godot 3 » et « Validation code Godot 4 », et chaque résultat est enregistré séparément
- Après avoir construit l’outil, la productivité de développement a nettement changé
  - Auparavant, je devais demander à Qwen le code et le JSONL à chaque fois, coller la réponse dans le prompt, la valider, puis comparer mentalement la réponse attendue
  - Désormais, la sélection d’éléments, l’étiquetage, la génération de code, la création de JSONL, la validation croisée Godot 3/4 et la visualisation du prompt/réponse brute se font sur un seul écran
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de savoir quel critère a été utilisé pour la génération et sur quel code la validation a eu lieu, évitant ainsi toute confusion
  - En répétant les 50 éléments de test, l’état à retenir par l’utilisateur diminue, ce qui permet de repérer les schémas d’échec plus rapidement
- Grâce à cet outil, on peut voir directement à l’écran :
  - quel prompt a été envoyé,
  - l’ordre d’appel de la génération/validation massive de JSONL,
  - la composition du prompt de validation et du prompt de requête
  - La réponse attendue est fixée selon l’étiquetage et le type de slot, de sorte que le critère « oui / non » ne prête pas à confusion
  - Les résultats s’affichent immédiatement par slot, permettant d’identifier très rapidement quelle combinaison code/JSONL a échoué
  - Même si un échec provient du prompt, le prompt utilisé reste visible, facilitant les ajustements ultérieurs
- L’outil étant désormais fonctionnel, je prévois de ralentir le rythme, de privilégier le raffinement progressif des critères de validation plutôt que d’augmenter la quantité de façon agressive
- Document de suivi : [Qwen Validation Debugger stratégie et journal d’implémentation](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de choisir quel flux parmi plusieurs alternatives de recherche/validation adopter
  - En gardant `chunkText` tel quel comme entrée, il faut décider comment combiner BM25, la recherche en texte intégral PostgreSQL, l’embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de décision
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie F
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + validateur de preuve directe Qwen`
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL récupéré correspond directement au fragment de code actuel
  - La prochaine validation sera effectuée avec Qwen en testant 50 éléments de chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, on insérera environ 50 échantillons, séparés en cas pertinents et non pertinents, afin de voir comment les réponses `oui` et `non` se répartissent
  - Ce test ne vise pas seulement à vérifier la qualité de la recherche, mais aussi à confirmer si le validateur de preuve directe Qwen accepte ou rejette le JSONL comme preuve directement applicable au fragment de code
  - En procédant manuellement, la quantité réelle de tests s’avère bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un fragment de code Godot, puis on génère les données attendues `oui`/`non` pour les trois tables, on les place dans le prompt + code de test + 6 jeux de données, et on observe comment le modèle répond
  - Si ce n’est pas une fonction commune, il faut créer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faut consigner manuellement le résultat true/false de chaque cas
  - Nous avons donc conclu qu’il était impossible de terminer les 50 items en une journée ; l’objectif d’aujourd’hui est donc limité à **5** items
  - Après avoir complété les 5 items, nous passerons d’une simple augmentation du nombre de tests à une analyse des modèles de réponses `oui`/`non` déjà observés
  - En pratique, nous avons réalisé 5 items sur les 50 prévus
  - Même avec seulement 5 items, nous avons constaté que le flux de réponses différait entre le JSONL généré pour Godot 3 et celui généré pour Godot 4
  - En particulier, pour du code avec des différences de version, le JSONL de Godot 3 peut produire un `oui` lorsqu’il examine du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/cible sont mélangées
  - Ainsi, à partir du prochain test, il ne s’agira plus seulement de vérifier si les 6 réponses sont `oui`/`non`, mais d’abord de distinguer syntaxe commune ou différence de version, puis d’enregistrer séparément la version de génération du JSONL et la version du code testé dans les réponses brutes
  - Ce processus révèle qu’il ne suffit pas de modifier le prompt de validation ; il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle se poursuit ; à ce jour, environ 600 des 1 570 documents Markdown ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot code JSONL correspondance de preuve test checklist](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Retriever mémo de recherche alternative ChatGPT](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Document de décomposition d’alternative de recherche Retriever](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A actuel full-text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) écrit le 26, j’ai jugé que la cohérence globale du document était insuffisante  
  - Plutôt que d’ajouter du contenu, il me semblait nécessaire de créer, au 27, un nouveau document qui réorganise le même sujet  
  - J’ai donc rédigé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initial était chargé de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées  
  - J’ai réorienté le document selon les retours du PR  
  - J’ai modifié le format pour indiquer précisément, dans les entrées développées avec `# <chemin relatif>`, quelle ligne de quel fichier est transmise au parseur AST  
  - En suivant la plage de lignes réelle, comme E020‑E034 dans `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Le chemin du fichier sert uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping`, `label_prototypes` sont recherchés de la même façon, sans traitement spécial, et les candidats sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la description du point où l’entrée et la sortie se connectent, afin d’éviter que l’IA ne modifie arbitrairement la portée ou ne se contente de descriptions abstraites  
  - Feuille de route : [Flux de suivi des lignes du source input à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement l’entrée du projet Godot  
  - L’entrée du projet, développée avec `# <chemin relatif>`, est re‑segmentée par fichier : les `.gd` deviennent des chunks de type AST, les `.godot` et `.tscn` des chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et l’exclusion ainsi que la raison restent affichées à l’écran
- Ajout d’une interface de débogage par chunk  
- Sous chaque chunk, j’ai placé les boutons **docs_chunks recherche**, **api_mapping recherche**, **label_prototypes recherche**, **Validate JSONL**
  - Au lieu d’une case à cocher globale, chaque recherche s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever n’affiche que `{ "chunkText": "…" }`, en omettant le chemin, le numéro de ligne et le prompt  
  - La validation Qwen n’est utilisée que lors de l’étape `prompt + chunkText + retrieved JSONL`
- Corrections suite à l’utilisation réelle du débogueur web  
  - Suppression du problème où du code Godot d’exemple était injecté automatiquement au chargement de la page  
  - Vidage de la valeur de l’input d’upload au clic pour que l’événement `change` se déclenche à nouveau même après re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques afin d’éviter la persistance d’anciens scripts JS pendant le développement  
  - Protection de l’appel `client.end()` pour que le nettoyage s’exécute en toute sécurité même si la création/connexion du client PostgreSQL échoue
- Capture du résultat de l’implémentation dans un document séparé  
- Journal d’implémentation : [Source Flow Debugger journal d'implémentation](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Capture d’écran : [Source Flow Debugger Godot écran d’analyse](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment réussie ; l’étape suivante sera de déterminer comment exécuter réellement la recherche en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL reviennent depuis `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut également définir, lors de la validation Qwen, comment juger si le JSONL trouvé correspond réellement au chunk actuel et quand le rejeter
- Avant d’ajouter la recherche DB, j’ai utilisé GPT pour créer des JSONL pertinents ou non pertinents liés à un chunk Godot de démonstration, afin d’expérimenter le prompt de correspondance  
  - Au départ, le prompt « Ce JSONL contient‑il le code source ? Répondez uniquement oui ou non » renvoyait « oui » pour les deux types de JSONL, pertinents comme non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` correspondait exactement à la chaîne SOURCE_CODE ou à l’appel d’API réel  
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne considérant que les chaînes présentes dans le JSONL, les JSONL pertinents donnent « oui », les non pertinents « non »  
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL recherché contient‑il une preuve textuelle qui correspond exactement au chunk actuel ? », plutôt que de se baser sur une similarité de sens « plausible »  
- Journal d’observation : [Journal d’observation de la sélection du dépôt de test basé sur l’état de la collecte JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Journal d’observation : [JSONL Observation du prompt d'appariement de preuves](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je créerai plusieurs ensembles de démonstration de chunks Godot avec JSONL pertinents et non pertinents, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet le prompt et le code source au parseur AST  
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé pour orienter l’intention d’analyse et le jugement Retriever/LLM  
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain ; il faut surtout vérifier que les frontières entre fragment AST, chunk direct, requête Retriever et métadonnées de trace restent cohérentes dans le texte  
  - Feuille de route : [Flux de transmission du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Réorganisation du rôle de `docs_chunks`, `api_mapping`, `label_prototypes` dans le pipeline d’analyse du code source de Godot  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des fragments AST/code et des prompts, on élimine les preuves non pertinentes, puis on crée le JSONL de description.  
  - `api_mapping` stocke comment les noms de fonctions, de classes et de symboles ont changé de Godot 3 à Godot 4.  
  - `label_prototypes` conserve les modèles de transformation pour les cas où non seulement le nom change, mais aussi la façon d’utiliser la fonction, la composition des arguments et les schémas d’appel.  
- Structuration de l’analyse de projets GitHub ou du système de fichiers local par fragments AST/code, appel du Retriever nécessaire, puis appel à la demande de Qwen 3.6  
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les changements de mode d’utilisation/patterns d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.  
  - Les résultats de recherche du Retriever, la validation par LLM et le passage du Validator sont stockés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, elle ne sert que de dépôt des résultats de jugement avant la classification du système de fichiers.  
  - À terme, le système de fichiers classifié servira de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification LLM, nous avons constaté que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown ; nous avons corrigé cela pour transmettre le Markdown complet.  
  - Cette journée a rappelé que la documentation n’est pas seulement un enregistrement, mais un processus de validation du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, nous avons observé que l’état précédent n’était pas réinitialisé mais repris.  
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les longues conversions, il est nécessaire de configurer une alerte permettant de détecter tôt l’arrêt ou l’indisponibilité du serveur RunPod.  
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
  - La colonne `embedding` reste vide ; l’index vectoriel réel sera créé après la définition de la dimension du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la DB locale  
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la DB, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.  
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Récit des raisons du passage du dépôt public au privé et réflexion sur la publication  
  - L’inquiétude quant à mon niveau actuel rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur un environnement Oracle Cloud 24 GB VRAM pour automatiser les workflows GitHub/les revues PR, mais j’ai abandonné temporairement à cause de la perte du compte Oracle Cloud et de la complexité de la configuration RunPod.  
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la DB locale  
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de terminer les 1 500 aujourd’hui.  
  - Au moment du log, 39 fichiers sont `done` et 4 sont `deferred`, soit 43 fichiers traités en ≈ 1 h 09 min.  
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion totale de 1 570 fichiers nécessiterait théoriquement ~42 heures.  
- Planification des vérifications à poursuivre demain et après‑demain (probabilité élevée d’indisponibilité)  
  - Injection du JSONL déjà généré dans PostgreSQL local et vérification de la recherchabilité.  
  - Selon le workflow du document [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), on testera en petit le flux : script Python → source code → AST Parser → Retriever → evidence JSONL → appel API Qwen 3.6.  
  - On vérifiera ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller la référence globale
  - J’ai conclu qu’il faut d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et revu
- J’ai structuré le schéma et l’architecture du classificateur RAG de la documentation officielle de Godot dans le document principal de la feuille de route
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL
  - Documentation du projet de tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre du convertisseur Markdown → JSONL
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables
  - Indication qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII modifiés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café et aujourd’hui je me sens très mal, ce qui m’a empêché de coder correctement
- J’ai supprimé tous les livrables de chunking/rétro‑traitement RAG de Godot créés le 17 juin de la ligne de base
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, livrables de catalogue/index/mapping v3/v3.1 supprimés
  - Scripts de brouillon de chunking/rétro‑traitement/validation ainsi que le brouillon initial du chat/index RAG supprimés également
  - `work/godot_rag/` est laissé vide pour ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de cette suppression en rétrospective
  - J’ai jugé que le problème venait du fait d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle
  - L’objectif de se baser sur l’ensemble de la documentation officielle de Godot a dérivé vers un “API MVP” choisi arbitrairement par le LLM, avec des directions de codage dur et de sur‑renforcement, ce qui a pollué le processus
  - J’ai indiqué qu’il y avait eu un phénomène où ChatGPT/Codex, sans instruction de ma part, réduisait la portée ou supposait qu’une réponse était disponible avant la fin de l’étape, générant ainsi des livrables prématurés
  - J’ai conclu que lorsque les productions du LLM, les candidats regex, les références de la documentation officielle et les règles approuvées par l’utilisateur se mélangent, on ne peut pas les utiliser comme critères pour le labeler ou le classificateur RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle
  - La couche d’analyse statique est insuffisante
  - Absence de validation basée sur l’AST/parseur GDScript
  - Le graphe de dépendances du projet Godot est faible
  - La validation d’exécution/syntaxe est insuffisante
  - La taxonomie des labels reste grossière
  - La distinction de provenance entre les productions du LLM et les réponses vérifiées est faible
  - La conception de prévention des fuites de données et de suppression des doublons est faible
- J’ai réorienté la prochaine étape vers l’analyse du source `godot_docs_full`
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown
  - En fonction de la structure de la documentation officielle de Godot, il faudra redéfinir quel type d’unité de chunk (par page, par section, par membre d’API) utiliser
  - J’ai noté qu’il faut d’abord définir les critères du rapport de validation avant de procéder au chunking
- Rétrospective du développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un apprentissage Q&A simple mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - Il a été jugé que de simples Q&A d’instruction ne permettent pas de gérer des demandes de projet telles que « crée une carte ».  
  - Un véritable agent de codage nécessite une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs.  
  - Les mots‑clés associés ont été notés : `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`.  
  - Cas de référence répertoriés : SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset.  

- Documentation complète de la feuille de route du développement du LLM Godot sous forme d’images et de texte  
  - Le flux global a été structuré en étapes : `données → chatbot RAG de première passe → SFT → DPO → Agent SWE`.  
  - De la phase de préparation (Stage 0) à l’amélioration continue (Stage 6), les étapes suivantes ont été détaillées : collecte/structuration des données, chatbot RAG de première passe, étiquetage des données, entraînement du modèle, développement de l’Agent SWE, exploitation/re‑entraînement.  
  - L’idée maîtresse est de d’abord transformer le chatbot RAG de première passe en expert des documents Godot, puis d’utiliser ce chatbot pour étiqueter et transformer les données GitHub avant de passer à l’entraînement du modèle et à l’extension vers l’Agent SWE.  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG de Godot  
  - Au lieu de confier la décision finale d’étiquetage au LLM, le pipeline système détermine les étiquettes et les vérifications.  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch.  
  - Le flux repose sur une base de données de mappage API, une base vectorielle de la documentation officielle et une base de prototypes d’étiquettes, permettant extraction de symboles, recherche, scoring d’étiquettes, assemblage et validation de JSONL.  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mappage d’API, correctif de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées.  

- Note séparée sur le développement MVP reliant le juge RAG de Godot au modèle de codage Qwen 3.6  
  - Le flux documenté depuis la préparation du document source `godot_docs_full.zip` jusqu’au découpage initial avec `chunk_docs.py`, le post‑traitement spécifique à Godot et la mise en place d’une infrastructure de recherche locale.  
  - Combinaison de Vector DB, Keyword Index, Reranker, API Mapping DB et Label Prototype DB pour que le système décide des étiquettes.  
  - Après structuration des données GitHub, le juge RAG est exécuté et le LLM ne se charge que de l’assistance à la génération (code/modif, explications, exemples QA).  
  - La première phase SFT avec Qwen 3.6 vise à privilégier Godot 4, produire du GDScript de base et rejeter les API Godot 3, avant de passer à DPO et à l’extension SWE.  

- Résolution du problème de mise à jour du « grass » GitHub en ajustant les paramètres d’auteur/email  
  - Modification de la configuration Git globale en `yyeongjin <appsky1888@gmail.com>`.  
  - Identification du problème où les emails d’auteur/committer de l’historique `main` étaient mélangés (email localhost, email Naver, noreply GitHub, etc.).  
  - Uniformisation de tous les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le dépôt distant.  
  - L’état avant réécriture a été sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`.  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion dans le bus en direction de Séoul sur le jeu de données/pipeline RAG de Godot 4  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet concernait Godot 3 ou Godot 4.  
  - Cependant, il est apparu douteux de pouvoir placer l’ensemble du contexte du projet et les extraits de documentation officielle récupérés dans le même contexte d’entrée du modèle.  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de multiples fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter à cela les documents officiels récupérés par RAG gonfle l’entrée, ce qui rend plus crucial la sélection des fichiers et des extraits pertinents que la simple accumulation de documents.  

- Questionnement sur la forme du jeu de données questions/réponses  
  - Une demande du type « crée une carte » ne se résout pas forcément par un seul morceau de code.  
  - Il faut souvent analyser la structure du projet, identifier les assets à utiliser, examiner le style de code existant, vérifier la syntaxe Godot 4 et décider quels fichiers modifier.  
  - Ainsi, il faut se demander si le jeu de données d’instructions doit contenir uniquement le code final ou également les étapes d’exploration et de décision.  

- Préoccupation quant à la résurgence possible du poids Python lors du traitement par morceaux  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture des morceaux de projet et de documentation, faire ressortir à nouveau les poids pré‑entraînés orientés Python.  
  - Il semble nécessaire d’injecter fortement le contexte Godot 4 en tête de prompt et de filtrer plus strictement les réponses contenant du code Godot 3 ou du style Python pendant la phase de pré‑traitement.  

- Synthèse du jour  
  - RAG ou le crawling ne sont pas des solutions miracles ; l’essentiel est de concevoir comment le modèle lira le contexte réel et prendra ses décisions.  
  - On prévoit de découper le contexte du projet selon les fichiers, les rôles et les dépendances, et d’enrichir les données d’instruction non seulement avec la réponse finale mais aussi, si besoin, avec le flux d’exploration et de jugement.  
  - Il faut renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement.  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- Décider de rédiger à nouveau un retour de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions menés au cours des ~10 derniers jours, j’ai récapitulé les recherches et la conception d’architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérimentation visant à déployer un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - Tentative d’exécuter un modèle 9 B sous WSL sur une machine RTX 3060
  - Cependant, la vitesse de connexion réseau et les latences de réponse étaient trop importantes ; même la phase de raisonnement avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérimentation locale
- Recherche du mode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données de référence a été identifié comme celui de Hugging Face : [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analyse via Gemini de la manière dont ce jeu de données a été construit
  - Le principe consistait à fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis à exploiter le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, l’utilisation d’indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` a montré qu’il était possible de filtrer par version même des langages peu courants dépourvus de fichiers de dépendances JSON
- Visionnage d’une vidéo de fine‑tuning sur le langage de programmation ancien OPL pour comprendre le flux de fine‑tuning
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - Cela a rappelé que la collecte du jeu de données et la transformation en format entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la collecte efficace de données de langages peu courants pour une version précise
  - La réponse a indiqué que le jeu de données Godot consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de questions‑réponses destiné à l’entraînement d’un assistant
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question‑réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « conçois‑moi une carte » risquerait de produire une réponse centrée sur Python, fortement apprise par le modèle de base
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité du contenu étant orientée Python, il n’est pas directement exploitable comme jeu de données d’apprentissage dédié à Godot 4
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans mention explicite du mot « Godot », mais étant donné le poids important des poids Python du modèle, il est plus sûr de fournir clairement le contexte « Godot » dans la question pour augmenter les chances d’une réponse correcte
- Consultation d’un senior universitaire sur les approches RAG et prompting
  - Au lieu d’injecter l’ensemble des données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les données nécessaires
  - Le coût et le temps de ré‑indexation de gros volumes de texte étant élevés, une architecture axée sur la recherche/prompting semble plus adaptée à ce stade que l’entraînement complet
- Conception d’une première architecture pour le modèle de codage spécialisé Godot
  - Au départ, j’envisageais un flux simple : `collecte du jeu de données → génération du jeu de données question‑réponse → entraînement du modèle`
  - Cependant, il est nécessaire de bien connaître les différences entre Godot 3 et Godot 4 pour filtrer correctement et générer des réponses précises, sous peine d’introduire du code Godot 3, du code Python ou d’anciennes API dans les réponses
  - Cette problématique a conduit à repenser l’architecture
- Proposition d’une structure plaçant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - L’idée est de crawler la documentation officielle de migration et la documentation Godot 4, de créer un chatbot RAG, puis d’utiliser ce chatbot pour déterminer si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les directions d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, ou rejet/correction d’API Godot 3
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = réponse purement Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total d’un modèle
- Demande de conseil supplémentaire à un senior universitaire concernant le goulot d’étranglement I/O disque du pipeline de stockage et d’entraînement
  - Il est préférable de ne pas lancer le fine‑tuning en temps réel, mais de rapprocher le temps de collecte, de pré‑ et post‑traitement des données du temps réel, tout en exécutant l’entraînement en mode batch
  - Lorsque le jeu de données dépasse un certain seuil, on pourra déclencher un apprentissage par renforcement ou un fine‑tuning basé sur des métriques, adoptant ainsi un traitement batch orienté métriques
  - Comme le coût de ré‑indexation ne peut être éliminé complètement, la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Synthèse de la direction actuelle
  - Crawler la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecter les projets Godot sur GitHub et fusionner, par dépôt, le README, la structure du projet et les fichiers GDScript
  - Effectuer un premier filtrage à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utiliser le chatbot RAG pour déterminer la version Godot, la présence d’API anciennes et la pertinence pour Godot 4
  - Générer des paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraîner le modèle de codage Godot 4 avec les données SFT et DPO/Preference
- Retour d’expérience
  - En voulant ne garder que les résultats finalisés des 10 derniers jours, je n’ai pas consigné le processus
  - J’ai réalisé que les expériences échouées, les blocages rencontrés et les décisions intermédiaires constituent les informations les plus précieuses pour orienter les étapes suivantes
  - Dorénavant, je privilégierai la consignation continue des essais et des raisonnements plutôt que la recherche d’un résultat parfait
- Retour de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacités d’interprétation d’images, donc nous prévoyons que Codex joue le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs.  
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, son éventuel doublon et les précautions, le tout en anglais.  
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se réfèrera à la description documentée plutôt qu’à l’ouverture directe du PNG.
- Depuis Qwen, nous avons étudié les candidats MCP Reddit via `web-search-mcp` et ajouté [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - L’idée est de brancher le flux de recherche/étude Reddit sur le MCP afin de faciliter la recherche d’exemples communautaires ou de solutions liées à Godot.
- Nous avons consulté le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour faciliter le lancement local du modèle  
  - Nous examinerons s’il peut servir de guide pour simplifier la configuration d’exécution du modèle sur GPU ou serveur local.
- Nous avons examiné [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) comme candidat pour le fine‑tuning / les expériences d’apprentissage  
  - Si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir de nos schémas de travail Godot ou de nos cas d’échec, nous l’utiliserons.
- `qwen2.5-coder` a donné des réponses différentes selon qu’il était exécuté avec vLLM ou avec llama.cpp  
  - Sous llama.cpp, l’appel d’outil de Qwen Code n’était pas correctement relié, ce qui produisait des textes comme `<function=glob>`.  
  - Avec vLLM, la possibilité d’appel d’outil est plus élevée, mais dans nos tests actuels, aucune des deux configurations n’a conduit à une correction de code fiable.  
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet et à le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un véritable outil de codage.  
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable d’effectuer des modifications de code réelles.
- Nous allons approfondir les informations sur AlphaEvolve mentionnées par le coach et décider, si nécessaire, de les intégrer dans notre flux d’expérimentation/optimisation.
- Rétrospective du jour : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de la carte  
  - Le travail principal de la journée a consisté à lancer Godot et à observer l’état de la carte.  
  - Le modèle n’a pas pu interpréter de façon fiable les images et les rendus à l’écran, rendant difficile l’évaluation des améliorations de la carte.
- Personnalisation du MCP de recherche web dans le dépôt privé  
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et aux sorties souhaités.  
  - Les outils autres que Qwen Code n’ont pas offert une expérience satisfaisante avec le MCP de recherche web, ce qui a été décourageant.
- Tests comparatifs Qwen Code, Codex, OpenCode  
  - Qwen Code produit souvent des réponses répétitives et des relances de plan.  
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.  
  - Certains outils échouent en cours de planification, et les sous‑agents de recherche consultent le système de fichiers de façon inappropriée, perturbant le flux.
- Expérimentation de modèles spécialisés Godot  
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des patterns de code antérieurs à la version actuelle de Godot, d’où l’intérêt d’essayer un modèle spécialisé.  
  - Cependant, ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, ce qui le rend moins stable que prévu.
- Rétrospective sur l’utilisation des outils IA  
  - Sans réglage fin, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé.  
  - Le travail Godot nécessite une validation visuelle de l’exécution, sinon il est difficile de le considérer comme terminé.  
  - J’ai l’impression que ce domaine ne correspond pas à mes forces.  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning.
- Rétrospective du jour : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code  
  - Alignement du workflow `.github` et du chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.  
  - Le répertoire `.qwen` étant ignoré, il a été ajouté de force avec `git add -f .qwen`.  
  - Vérification des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.  
  - Le garde‑fou du repository dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon les critères du dépôt actuel.
- Organisation de l’intégration de l’API Qwen auto‑hébergée sur RunPod  
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`.  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des tokens GitHub PAT, pas des clés d’API modèle.
- Nettoyage du CI  
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code.  
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`, donc conserver le CI d’origine entraînerait des échecs.  
  - Le CI « Idea World » a été simplifié pour le dépôt actuel : `npm ci` + `npm run lint`.  
  - Après la validation manuelle du lint et de la revue PR Qwen dans la PR #3, le squash merge a été effectué.
- Investigation du MCP de recherche web  
  - Exploration du `web-search-mcp` proposant les recherches `bing`, `brave`, `duckduckgo`.  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévu de forker plus tard pour adapter le format des résultats et le flux Qwen Code.
- Problème découvert avec le modèle Qwen 3.6  
  - Mauvaise interprétation du besoin de synchroniser le workflow `.github` en copiant simplement certains fichiers `.qwen`.  
  - Confirmation que toute synchronisation de répertoires doit d’abord vérifier les diff source/cible.  
  - La capacité de recherche web s’est améliorée, mais l’interprétation des résultats dans le contexte du travail de code nécessite encore une validation séparée.
- À 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.
- Rétrospective du jour : [docs/retrospectives/2026-05-29.md](docs/fr/retrospectives/2026-05-29.md)

### 28 mai 2026

- Création du projet
- Organisation du concept du jeu d’agriculture
- Collecte et téléchargement des assets du jeu (132 PNG)
  - Clone du dépôt GitHub : GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Source : Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licence gratuite)
  - Classification des assets : personnages (26), tuiles (19), objets (36), interface (31)
  - Tous utilisables à des fins commerciales
- Configuration du pipeline CI/CD : GitHub Actions + reviewdog + ESLint + actionlint
  - Migration de la configuration ESLint v9 flat (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — notation du code (A~F) automatisée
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
