<!-- multilingual-docs: source=README.md lang=fr hash=2b1c7d23e7b326b028dcfd7308c19be14218e9008cf821e80df87b254b1016b5 -->

# Idea World Lab

[Coréen](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et documentant Godot, la collecte de données et la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, il a commencé comme un dépôt pour créer des jeux. Je voulais implémenter des scènes que je souhaitais essayer dans la vie réelle, comme une simulation d'agriculture, à l'intérieur d'un jeu.

Maintenant, ce processus s'est élargi pour mieux comprendre Godot, expliquer le code Godot, le corriger et créer des outils de transformation. En fin de compte, je veux créer le `idea_world` que je désire, en me basant sur cette expérience et ces outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n'est pas simplement un endroit où les idées surgissent et s'écoulent, mais un espace de travail où je consigne les expériences, les rétrospectives, l'architecture, la collecte de données, la préparation de l'entraînement de modèles et les orientations de développement de jeux nécessaires pour créer `idea_world`.

Ce n'est toutefois pas un dépôt destiné à ressembler à un produit fini. Il inclut les expériences échouées et les jugements hésitants, servant d'espace où je consigne la manière dont je réfléchis et corrige les choses.

## Nature du projet

Ce projet ne veut pas se limiter à un simple exemple RAG en copiant la documentation de Godot. Nous collectons des données basées sur la documentation officielle, préservons le texte original, séparons les rôles des tableaux, faisons correspondre les sources, ajoutons un validateur et enregistrons le flux de production en vérifiant les échecs avec un débogueur.

Les documents officiels de Godot et les assets externes dans le dépôt respectent leurs licences d'origine et sont signalés séparément. Les rétrospectives, diagrammes, captures d’écran, flux de validation, ordre des explications et enregistrements de conception d’outils sont des travaux que nous avons créés nous‑mêmes.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Nous voulons apprendre et partager au sein de l’écosystème open‑source, tout en laissant clairement les sources et le contexte des échecs et des flux de conception que nous avons vécus.

Les licences et les sources externes sont répertoriées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Jeu initialement prévu

Le premier jeu auquel nous avons pensé était une simulation d’agriculture. Nous voulions reproduire la sérénité ressentie dans Stardew Valley, la sensation de vivre tranquillement dans une ferme, et offrir une expérience de vie difficile à réaliser dans la réalité, mais possible dans le jeu.

Aujourd’hui, nous créons d’abord le modèle et les outils Godot qui permettront de réaliser ce jeu de façon optimale, plutôt que de nous concentrer uniquement sur la production du jeu. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour inclure les travaux de base nécessaires à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle de Godot et conversion en JSONL  
- Compilation des justifications pour la migration de Godot 3 vers Godot 4  
- Conception d’un jeu de données pour l’explication et la conversion du code Godot  
- Expérimentation des flux d’appel du Retriever, du Validator et du LLM  
- Création d’outils et de modèles pouvant être réutilisés plus tard dans la production du jeu  

## Flux de développement / automatisation

- **LLM** : Expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication du code et de génération de données de migration.  
- **AI PR Review** : En plus de l’application GitHub CodeRabbit, nous adaptons le workflow qwen‑code à nos besoins pour laisser des commentaires personnalisés sur les PR.  
- **AI PR Review API** : Initialement interrompue pour des raisons de coût, nous avons repris en utilisant le tier gratuit d’OpenRouter avec openai/gpt‑oss‑120b:free.  
- **Static CI** : GitHub Actions + ESLint  
- **Score du code** : Évaluation automatique CodeFactor de A à F  
- **Assets** : Analyse d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.  

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 30 juillet 2026

- Au cours des deux derniers mois, je n’ai fait que surveiller la collecte de données et la recherche de chunks, ce qui m’a plongé dans un profond découragement quant aux progrès ; en plus, j’ai surtout continué à collecter des données, donc cette semaine j’ai principalement regardé les vidéos Udemy d’AWS MLA.
- Le 24, j’ai remplacé l’écran d’accueil vide du site par une liste de journaux de développement classés par date, et j’ai ajusté la structure de l’écran mobile pour que la liste des mois ne s’étende pas horizontalement mais se replie.
- Du 28 au 29, j’ai réellement découpé le fichier `hexagonal_map` en 134 chunks, testé la recherche SQLite JSONL, et rédigé un rapport comparant les résultats BM25 avec le texte original de SQLite.
- Aujourd’hui, je continue d’examiner les résultats de recherche SQLite basés sur la collecte de données et les chunks source, en vérifiant que le JSONL trouvé correspond bien au texte original SQLite.
- Rétrospective : [docs/retrospectives/2026-07-30.md](docs/fr/retrospectives/2026-07-30.md)

### 23 juillet 2026

- Empêcher l’archive de date la plus récente d’apparaître comme page principale du site dans les résultats de recherche, en changeant la racine du domaine en une page fixe qui lit l’introduction du README
- Organiser les données structurées du nom du site, le canonical, les hreflang par langue et le favicon à la racine du domaine afin que la provenance et l’identité du site soient plus claires dans les résultats de recherche
- Exclure les archives de date de l’index de recherche et du sitemap, et faire en sorte que chaque article individuel génère automatiquement des métadonnées de recherche à partir du titre lu dans le document, de la catégorie et du résumé du corps
- Ajouter un script d’audit des métadonnées de recherche qui inspecte tous les articles individuels et le sitemap dans les 9 langues, sans enregistrer directement le chemin du document
- Séparer le déploiement en production Vercel du travail de traduction auto‑hébergé sur Mac et le faire s’exécuter dans les Actions hébergées sur GitHub
- Déployer immédiatement le `main` où seul le code a changé, et lorsqu’un README ou des docs sont modifiés, construire et déployer automatiquement le `main` le plus récent après la fin du pipeline de traduction multilingue
- Re‑vérifier le SHA‑256 des 1 570 fichiers Markdown originaux et les trois tables ainsi que le nombre de lignes FTS5 avec le SQLite commité, puis tester la recherche JSONL réelle à l’aide de requêtes générées automatiquement à partir du contenu des enregistrements
- Les échantillons dynamiques de `docs_chunks` (60), `api_mapping` (60) et `label_prototypes` (2) ont tous été retrouvés en première position BM25, et le seul `api_mapping` avec un SHA‑256 mal déclaré a été exclu des candidats de recherche
- À partir du commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` du dépôt MIT‑licensed `godotengine/godot-demo-projects`, le projet `2d/hexagonal_map` a été importé et les 6 fichiers réels ont été découpés en 134 fragments pour tester la recherche SQLite JSONL dans l’interface Source Flow Debugger GUI
- Vérifier que les fragments de configuration du projet `Manually editing project.godot`, les fragments de déplacement 2D et `CharacterBody2D`, ainsi que le fragment de scène `TileMapLayer` apparaissent dans les résultats supérieurs
- Améliorer la table de structure pour ne renvoyer que les enregistrements qui correspondent directement aux fragments originaux via `source_api`, `target_api` ou des preuves de prototype, en excluant les enregistrements qui ne contiennent que des motifs négatifs ou des mots généraux décomposés
- L’endpoint Qwen étant temporairement suspendu, seuls les résultats de recherche SQLite ont été vérifiés lors de cette exécution ; la ré‑évaluation de la version Qwen devra reprendre après la réouverture de l’endpoint
- Comme `record_embeddings` est actuellement à 0, la recherche lexicale/BM25 SQLite a été validée, et le flux complet F (embedding, reranker et validateur Qwen) devra être confirmé après la génération réelle de l’index
- Rétrospective : [docs/retrospectives/2026-07-23.md](docs/fr/retrospectives/2026-07-23.md)

### 21 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la conversion officielle en JSONL a progressé de 1 550 à 1 422 documents
- Exécution continue du `Qwen Validation Debugger` du test 46 au test 50, puis vérification du code généré, de l’inspection du moteur Godot 3/4 et des résultats de validation JSONL
- Les éléments du journal de débogage 50 ont confirmé le code commun et la validation JSONL, tandis que le chargement dynamique de la ressource de scène 48 crée un chemin de ressource fixe inexistant, ce qui entraîne un refus continu lors de l’inspection du moteur
- En cas de nouvelle tentative, transmettre le diagnostic moteur précédent et améliorer le débogueur pour qu’il utilise un seed stable différent à chaque ronde de génération sans enregistrer manuellement la syntaxe ou les réponses par élément
- Charger le JSONL actuel du collecteur 8501 dans `outputs/godot-rag-sqlite/godot-rag.sqlite3` et comparer les 1 570 URL, domaines et SHA‑256 originaux avec leurs sources d’enregistrement
- Configurer dans SQLite les tables `docs_chunks`, `api_mapping`, `label_prototypes`, la provenance des originaux et l’index de recherche FTS5, tout en permettant de créer à nouveau un instantané avec le même builder avant la fin de la collecte complète
- Après comparaison du dump SQLite et du DB vectoriel avec le JSONL destiné à être poussé sur Git, choisir SQLite afin de conserver intactes les enregistrements originaux et leur provenance, et de pouvoir le régénérer et le partager sans serveur supplémentaire
- Au départ, SQLite n’était ajouté qu’en tant que livrable à pousser sur Git, tandis que la stratégie F du Source Flow Debugger continuait de pointer vers PostgreSQL, créant ainsi un problème de cohérence où le même JSONL devait être reflété séparément dans SQLite et PostgreSQL
- Pour éliminer la double gestion, unifier les données de référence et le dépôt d’exécution de la stratégie F en un seul SQLite commité, et supprimer les paramètres de connexion et les chemins de migration PostgreSQL
- Les candidats BM25 sont lus depuis SQLite FTS5, puis calculés en Node avec Okapi BM25 ; les embeddings sont stockés dans le même SQLite sous `record_embeddings` avec le modèle, la dimension, le SHA‑256 du contenu de l’enregistrement et le vecteur Float32, afin de ne ré‑indexer que les enregistrements modifiés
- Le Source Flow Debugger vérifie directement la révision, le nombre d’enregistrements et le nombre d’embeddings du SQLite commité, et les vecteurs stockés sont recherchés en Node via la similarité cosinus
- Le dump du DB vectoriel dépend du modèle d’embedding, de la dimension et de l’implémentation de l’index, il n’est donc pas conservé comme donnée de référence séparée ; il peut être regénéré dans le même SQLite comme index dérivé si nécessaire

### 18 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la conversion officielle en JSONL a progressé de 1 550 à 1 383 documents
- Configurer la stratégie F dans le Source Flow Debugger pour connecter `BM25 + embedding + reranker + Qwen direct‑evidence validator`
- Ajouter la migration du schéma de recherche PostgreSQL et le script d’indexation des embeddings, et permettre la visualisation des candidats de recherche et des résultats du reranker dans le débogueur
- Effectuer les tests E2E de données synthétiques du `Qwen Validation Debugger` du test 36 au test 45
- Les candidats de code commun doivent passer toutes les inspections du moteur Godot 3/4 pour rester communs ; sinon ils sont séparés par version
- Vérifier directement dans chaque fragment les codes générés, les JSONL `docs_chunks`, `api_mapping`, `label_prototypes` et s’assurer que les résultats attendus de la validation croisée Godot 3/4 correspondent exactement aux réponses réelles
- Générer les JSONL non pertinents à partir des éléments de test où le titre a le moins de chevauchement de tokens, et refuser les symboles de preuve et les commentaires d’explication absents du code lors de l’inspection structurelle
- Améliorer la vérification des notations d’API afin qu’elle se base sur les identifiants et la structure d’appel du code cible, même si la description des arguments est incluse
- Ne pas enregistrer directement la syntaxe ou les réponses par élément dans le prompt, mais n’utiliser que la structure observée dans le code généré et le JSONL comme critère d’inspection
- Rétrospective : [docs/retrospectives/2026-07-18.md](docs/fr/retrospectives/2026-07-18.md)

### 17 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la conversion officielle en JSONL a progressé jusqu’à 1 328 documents
- Création du favicon
- Amélioration de l’algorithme SEO
- Rétrospective : [docs/retrospectives/2026-07-17.md](docs/fr/retrospectives/2026-07-17.md)

### 15 juillet 2026

- Aujourd’hui, j’ai travaillé depuis le bus qui monte à Séoul.
- En me basant sur le document d’analyse du code **`Qwen Validation Debugger`** rédigé le 13 juillet, j’ai revu depuis le début le processus de classification, de génération de code synthétique, de création de JSONL et de flux de validation.
- Au cours de l’analyse, j’ai identifié les problèmes suivants :
  - La description de l’étape de classification `common`/`separate` était directement reprise dans l’entrée de génération de code, ce qui pouvait introduire une syntaxe de version incorrecte comme preuve factuelle dans l’étape suivante.
  - Le code synthétique généré n’était pas vérifié pour savoir s’il était réellement parsable par le moteur Godot, ce qui permettait à du code destiné à Godot 4 d’être accepté dans un pipeline Godot 3.
  - Il était difficile de garantir que les codes générés indépendamment pour chaque version conservaient les mêmes fonctionnalités, flux d’entrée, cibles et résultats.
  - Le type des champs et la structure imbriquée des réponses JSONL n’étaient pas suffisamment contraints, ce qui pouvait produire des formes différentes du schéma attendu.
  - La génération de JSONL négatif pouvait inclure le code actuel, entraînant le modèle à réutiliser directement la preuve du code existant.
  - Lorsque les slots différaient de version ou qu’il n’y avait aucune preuve directe préalable, le modèle pouvait produire un **`oui`** erroné.
  - Les limites de nouvelles tentatives et les contraintes de réponses structurées étaient insuffisantes pour distinguer les erreurs HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Plutôt que de corriger uniquement les invites, j’ai jugé nécessaire de repenser le flux depuis le départ ; j’ai donc rédigé un nouveau document définissant l’ordre d’entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- J’ai reformulé l’objectif du **`Qwen Validation Debugger`** : vérifier l’E2E avec des données synthétiques avant de créer le récupérateur et le validateur réels.
- J’ai séparé les résultats de classification de l’entrée de génération de code synthétique afin d’éviter toute contamination du code Godot 3/4.
- J’ai amélioré le processus en faisant vérifier immédiatement le code synthétique par le moteur Godot 3/4 avec les options `--check-only --script`, au lieu de le laisser uniquement au jugement du modèle Qwen.
- Pour le JSONL négatif, j’ai ajouté une sélection dynamique d’autres éléments de test afin d’éviter de copier le code actuel, puis j’ai vérifié que aucune preuve directe ne se chevauche après génération.
- J’ai renforcé la validation du schéma JSONL existant : champs obligatoires, types, énumérations et présence de champs additionnels sont contrôlés, et les jugements pouvant être déterminés uniquement à partir de la version et de la preuve textuelle sont traités avant l’appel au modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- J’ai relié le domaine acheté chez Cloudflare, **`ideaworldlab.com`**, au projet Vercel, complété la vérification DNS et obtenu le certificat HTTPS.
- J’ai configuré le SEO/GEO afin que les pages extraites du README et de la documentation soient automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD, sans devoir les enregistrer manuellement.
- J’ai enregistré un sitemap dynamique contenant le coréen, l’anglais, le japonais, le chinois, le portugais (Brésil), l’espagnol, le français, l’allemand, le russe et le `x-default` dans Google Search Console ; 1 074 pages de **`ideaworldlab.com`** ont été reconnues correctement.
- Inscription sur Google, Bing, Naver et Yandex.
- Baidu a été exclu car l’inscription nécessite un numéro de téléphone et une localisation en Chine.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le **Markdown → JSONL Converter**, j’ai porté le nombre de documents officiels convertis de 1 260 à 1 281.
- J’ai poursuivi les enregistrements du **`Qwen Validation Debugger`** de l’entrée 33 à l’entrée 35.
- L’inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont cumulés, entraînant un burnout prononcé et le besoin de changer d’environnement et de méthode de travail.
- J’ai rédigé un document d’analyse de la structure du code pour distinguer les problèmes d’invite, de code ou de génération : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd’hui, je me suis limité à la synthèse du **`Qwen Validation Debugger`**.
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- Déploiement en production de l’application de journal de développement multilingue sur Vercel.
- Lien de déploiement : [https://ideaworldlab.com](https://ideaworldlab.com)
- Le projet a démarré avec le domaine par défaut de Vercel, puis le lien officiel a été remplacé par le domaine personnalisé.
- Avec le **Markdown → JSONL Converter**, j’ai augmenté le nombre de documents officiels convertis de 1 230 à 1 260.
- Le 11 juillet, j’ai introduit une pipeline de traduction automatique.
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Markdown → JSONL Converter : collecte de la conversion du document officiel en JSONL passée de 1180 à 1230 items
- Le pipeline de traduction multilingue a pris plus de retard que prévu, ce qui peut allonger le temps de stabilisation.
- J’ai testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que j’ai définis sont les suivants.

Critères de structure des documents :

- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue utilisent les codes standards comme `ja`, `zh`, `pt-BR` et non des codes arbitraires tels que `jp`, `ch`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à la racine.
- Les modifications du `README.md` ne doivent pas être propagées à tort comme des modifications de fichiers dans `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

Critères pour les liens et les chemins :

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes sont également adaptés à la langue cible.
- Les chemins d’image, les liens de sous‑répertoire et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document de la langue correspondante.

Critères de synchronisation automatique :

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans les autres langues.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seul le fichier correspondant dans les autres langues est marqué pour régénération.
- On ne traduit pas tout depuis le début à chaque fois.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers cibles en échec sont retirés et recréés lors de la prochaine exécution.
- Les dossiers de langue déjà corrects, déterminés par comparaison du nombre de fichiers ou d’un simple fichier de version, sont ignorés.
- Les fichiers de version utilisent une forme simple comme `v1` ou un nombre, plutôt que des JSON/hash complexes.

Critères de traitement de la traduction :

- La traduction est testée avec l’API réelle.
- Aucun traitement de succès factice (mock) n’est utilisé.
- La taille des chunks est déterminée en fonction des limites de contexte/sortie officielles du modèle.
- On privilégie la coupe du texte pour que la sortie réelle de traduction ne dépasse pas `max_tokens`.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de la vérification post‑traduction sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) puis retraduites/re‑vérifiées.
- On évite une structure où tous les chunks sont assemblés puis vérifiés une seule fois à la fin.

Critères de vérification :

- Vérifier que le texte coréen n’est plus présent dans le résultat traduit.
- Vérifier que les espaces n’ont pas disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

Critères des journaux d’échec :

- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner dans le journal les en‑têtes de réponse, le corps, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

Critères d’utilisation de l’API NVIDIA :

- Le pipeline de traduction est testé en se basant sur l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros contextes, la limite de sortie peut tronquer la traduction ; le critère de chunk est donc fixé à la limite de sortie de 4096 tokens.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

Critères de codage en dur :

- Utiliser des règles structurelles telles que `docs/<lang>`, les marqueurs, les expressions régulières de lien, le parsing des fences de code, etc.
- Ne pas remplacer ou supprimer arbitrairement des mots spécifiques.
- Ne pas supprimer arbitrairement `example.com`.
- Ne pas enregistrer chaque fichier de documentation individuellement via son chemin.
- Ne pas forcer la substitution de formulations ou de mots spécifiques.

Critères opérationnels :

- Examiner à la fois les GitHub Actions et le runner auto‑hébergé Mac.
- Même sur Mac, le flux doit se terminer par un commit/push automatique.
- Permettre de visualiser la progression comme dans GitHub Actions.
- Les logs doivent indiquer quels langages/fichiers/chunks sont en cours de traitement.
- Consigner clairement le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement.

En dehors de la traduction, j’ai récemment découvert un document intéressant :

- Vérifier le fichier [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- On peut appeler l’API avec `curl` sans clé et obtenir une réponse texte, ainsi que générer des images.
- Cela pourrait permettre d’expérimenter légèrement sans créer de clé API ni craindre de facturation.
- J’ai d’abord développé un petit projet avec cela, et je prévois de l’utiliser davantage avant de le publier.

- J’ai réorganisé la structure JSONL des slots de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification de code, donc on conserve des slots distincts pour le code Godot 3 et le code Godot 4.
  - Au lieu de créer séparément `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les combine dans un même JSONL servant de justification de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : « oui » pour le code Godot 3 et « non » pour le code Godot 4.
  - Les valeurs attendues pour le JSONL de conversion neutre sont : « non » tant pour le code Godot 3 que pour le code Godot 4.
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le convertisseur Markdown → JSONL, la quantité de documents officiels convertis en JSONL est passée de 1074 à 1180.
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée.
- En discutant avec le camarade de SSAFY du sujet « L’IA ne serait‑elle pas semblable à l’humain », nous avons comparé l’apprentissage de l’IA et celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc. ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les météorites, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes.
  - La perte de mémoire ou la démence chez les personnes âgées peut être comparée aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour les humains.
- J’ai rapidement consulté les références partagées par le camarade de SSAFY :
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur.
  - Article DesignCompass sur Meta Astryx : article sur le système de conception basé sur React + StyleX publié par Meta. J’ai trouvé intéressant que le système de conception soit conçu pour être compris et utilisé facilement par les agents de codage IA.
- Au fur et à mesure que le README grossit, j’ai estimé que la revue de PR Qwen pouvait ne pas saisir correctement le contexte du code réel parce qu’elle était occupée à lire le corps du README.
- J’ai modifié le workflow de revue de PR Qwen pour exclure `README.md` des entrées de revue.
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 jusqu’à l’entrée 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion comme neuf sites multilingues sur Vercel ?
- C’est encore une réflexion à envisager après l’introduction du programme de traduction ; pour l’instant, je la garde comme note d’idée.
- Avec le convertisseur Markdown → JSONL, la quantité de documents officiels convertis en JSONL est passée de 1040 à 1074.
- J’ai poursuivi avec le `Qwen Validation Debugger` uniquement jusqu’à l’entrée 23 après l’entrée 22.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le convertisseur Markdown → JSONL, la quantité de documents officiels convertis en JSONL est passée de 950 à 1040.
- Le `Qwen Validation Debugger` a enregistré les entrées 11 à 22 après l’entrée 10.
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai essayé de mettre de l’ordre dans mes pensées.
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais j’ai eu l’impression que les avertissements sévères ne correspondaient pas à la nature du dépôt.
- À cette occasion, j’ai rédigé une rétrospective pour faire le point sur moi-même.
- Avec le convertisseur Markdown → JSONL, la quantité de documents officiels convertis en JSONL est passée de 850 à 950.
- La plupart des modèles d’endpoint gratuits de NVIDIA semblent limiter le `max_tokens` à environ 4096 ; cela a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’attache une grande importance à mes travaux, alors j’ai créé un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mes œuvres originales, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mes travaux soient reconditionnés sous d’autres noms, mais le 5 juillet j’ai décidé d’atténuer cette posture et de me concentrer sur la provenance et les mentions légales.
- Je prévois bientôt de procéder à une grande réorganisation de documents regroupant roadmap, rétrospectives, journaux d’observation et enregistrements d’implémentation.
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai placé temporairement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe.
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, le filtre **Free Endpoint** répertorie 78 endpoints gratuits.
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données Godot.
- Étant donné la quantité croissante de documentation, nous prévoyons de mettre en place un système de traduction automatique.
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues.
  - Ce flux de traduction automatique est déjà testé dans un dépôt privé.
  - Le pipeline de traduction utilisant les API de modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub.
  - Une fois totalement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues.
- Avec le convertisseur Markdown → JSONL, la quantité de documents officiels convertis en JSONL est passée de 737 à 850.
- Avec le `Qwen Validation Debugger` créé le 30 juin, j’ai validé les 10 premières des 50 entrées de test.
  - Au premier cas, le système a jugé comme « oui » une alternative de description de code dans `docs_chunks` en se basant directement sur un exemple.
  - Aux cas 3, 4 et 7, des justifications de migration de Godot 3 apparaissent comme « oui » même dans du code déjà adapté à Godot 4.
  - Au cas 8, une proposition de `docs_chunks` sur un sujet similaire est acceptée comme « oui » malgré une différence avec le comportement réel du code.
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons l’amélioration vers un prompt de validation qui évalue plus précisément la relation entre le code actuel et les candidats JSONL.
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
  - Ainsi, chaque slot possède maintenant des boutons séparés « validation du code Godot 3 » et « validation du code Godot 4 », et les résultats sont enregistrés séparément.  
- Après avoir créé l’outil, la productivité du développement a considérablement changé  
  - Auparavant, il fallait demander à Qwen le code et le JSONL à chaque fois, les coller de nouveau dans le prompt pour la validation, puis comparer mentalement la réponse attendue.  
  - Aujourd’hui, la sélection d’items, le labellisation, la génération de code, la génération de JSONL, la validation croisée Godot 3/4, et la visualisation du prompt brut/réponse se font sur un même écran.  
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de ne plus se perdre sur les critères de génération et les validations effectuées.  
  - En répétant les 50 items de test, l’état à retenir par l’utilisateur diminue, ce qui permet de repérer les schémas d’échec plus rapidement.  
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, dans quel ordre les créations/validations de JSONL sont appelées, et comment le prompt de validation et le prompt de requête sont construits.  
  - La réponse attendue est fixée selon le labellisation et la nature du slot, afin que le critère « oui / non » ne prête pas à confusion.  
  - Les résultats s’affichent immédiatement par slot, ce qui permet de repérer très vite quelle combinaison de code et de JSONL a échoué.  
  - Même si un échec est dû au prompt, le prompt utilisé reste affiché, ce qui facilite la correction ultérieure.  
- L’outil étant désormais suffisamment abouti, nous prévoyons de ralentir le rythme, de privilégier l’affinement progressif des critères de validation plutôt que d’augmenter la quantité de façon précipitée.  
- Document de suivi : [Stratégie et journal de mise en œuvre du débogueur de validation Qwen](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)  
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de décider quel flux choisir parmi les différentes alternatives de recherche/validation
  - En conservant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche en texte intégral PostgreSQL, l’embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de réflexion
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie F
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + validateur de preuve directe Qwen`
  - Autrement dit, on garde `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis Qwen vérifie si le JSONL récupéré constitue une preuve directement applicable au chunk de code actuel
  - La prochaine validation sera effectuée avec Qwen en testant 50 éléments de chaque table `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, nous prévoyons d’insérer environ 50 échantillons, en les séparant en cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se répartissent
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur de preuve directe Qwen accepte ou rejette le JSONL comme preuve directement applicable au chunk de code
  - En procédant manuellement, la quantité réelle de tests s’est avérée bien plus importante que prévu
  - Nous avons créé 50 cas de test Godot, et chaque cas nécessite la vérification des trois tables `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/une syntaxe commune, on crée un chunk de code Godot, les données attendues `oui`/`non` pour `docs_chunks`, `api_mapping` et `label_prototypes`, puis on insère le prompt + le code de test + les 6 jeux de données afin d’observer le comportement des réponses
  - Si ce n’est pas une fonction commune, il faut créer séparément du code pour Godot 3 et pour Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faudra consigner manuellement le résultat vrai/faux de chaque cas
  - Nous avons donc conclu qu’il était impossible de terminer les 50 cas en une journée ; l’objectif d’aujourd’hui a été réduit à **5** cas
  - Après avoir complété les 5 cas, nous avons décidé de ne pas simplement augmenter le nombre de tests, mais d’analyser d’abord les schémas de réponses `oui`/`non` obtenus jusqu’ici
  - En pratique, nous avons traité 5 des 50 cas
  - Même avec seulement 5 cas, nous avons observé que le flux de réponses différait entre le JSONL généré pour Godot 3 et celui généré pour Godot 4
  - En particulier, pour du code avec des différences de version, le JSONL basé sur Godot 3 peut produire un `oui` lorsqu’il examine du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL basé sur Godot 4 peut donner un résultat ambigu si des chaînes source/cible sont mélangées
  - Ainsi, à partir du prochain test, il ne suffira plus de vérifier simplement que les 6 réponses sont `oui`/`non` ; il faut d’abord distinguer s’il s’agit d’une syntaxe commune ou d’une différence de version, puis séparer la **version de génération du JSONL** de la **version du code testé** et enregistrer la réponse brute en conséquence
  - Ce processus montre qu’il ne suffit pas de modifier le prompt de validation, il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création des JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion officielle Markdown → JSONL se poursuit ; à ce jour, environ 600 des 1 570 fichiers Markdown ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot code JSONL liste de contrôle du test de correspondance des preuves](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [schéma JSONL de test et son usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Retriever recherche alternative ChatGPT mémo](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Document de décomposition alternatif de recherche Retriever](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A actuel full-text](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) que j'avais rédigé le 26, j’ai jugé que la cohérence globale du document était insuffisante  
  - Au lieu d’ajouter simplement du contenu, il me semble nécessaire de créer, au 27, un nouveau document qui réorganise le même sujet  
  - J’ai donc rédigé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initialement rédigé contenait beaucoup de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées  
  - J’ai ensuite réorienté le document en fonction des retours du PR  
  - J’ai modifié la forme pour indiquer, dans les entrées développées avec `# <chemin relatif>`, exactement quel fichier et quelle ligne sont transmis au parseur AST  
  - En suivant la plage de lignes réelle, comme E020‑E034 dans `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Le chemin du fichier sert uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, ce qui a été réaffirmé comme critère
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même manière, sans traitement spécial, et les candidats de recherche sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la description du point où les entrées et sorties se connectent, afin d’éviter que l’IA ne modifie arbitrairement les plages ou ne se perde dans des explications abstraites  
  - Feuille de route : [Flux de suivi des lignes du source input à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement les entrées du projet Godot  
  - L’entrée du projet développée avec `# <chemin relatif>` est découpée fichier par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et l’exclusion ainsi que la raison restent affichées à l’écran
- Ajout d’une interface de débogage par chunk  
  - Sous chaque chunk, j’ai placé les boutons **docs_chunks recherche**, **api_mapping recherche**, **label_prototypes recherche** et **Validate JSONL**  
  - Au lieu d’une case à cocher globale, la recherche par table s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever montre uniquement `{ "chunkText": "…" }`, en excluant le chemin du fichier, le numéro de ligne et le prompt  
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- Corrections des problèmes découverts en utilisant le débogueur web  
  - Suppression du chargement automatique d’un exemple de code Godot au démarrage de la page  
  - Vidage de la valeur de l’input d’upload au moment du clic afin que l’événement `change` du navigateur se déclenche à nouveau même après un re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques pour éviter que d’anciens scripts JS restent en mémoire pendant le développement  
  - Protection de l’appel `client.end()` afin que le nettoyage s’exécute correctement même en cas d’échec de création/connexion du client PostgreSQL
- Le résultat de l’implémentation a été consigné dans un document séparé avec captures d’écran  
  - Journal d’implémentation : [Source Flow Debugger journal d’implémentation](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Capture : [Source Flow Debugger écran d’analyse Godot](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment réussie ; l’étape suivante sera de déterminer comment exécuter réellement la recherche en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut également définir, lors de la validation Qwen, comment juger la pertinence du JSONL trouvé par rapport au chunk actuel et décider de le conserver ou de le rejeter
- Avant d’ajouter la recherche DB, j’ai expérimenté avec GPT pour créer des JSONL pertinents ou non pertinents liés à un chunk Godot de démonstration, afin de tester les prompts de correspondance  
  - Au départ, le prompt « Ce JSONL contient‑il le code source ? Répondez uniquement oui ou non » renvoyait « oui » tant pour les JSONL pertinents que pour les non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne du CODE_SOURCE ou à l’appel d’API réel  
  - En évitant les similarités lexicales larges ou les connaissances pré‑existantes du LLM sur Godot, et en ne regardant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents donnent « oui », les non pertinents « non »  
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « le JSONL trouvé contient‑il une preuve textuelle correspondant directement au chunk ? » plutôt que de se baser sur une similarité sémantique vague  
  - Journal d’observation : [Sélection du dépôt de test basé sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Journal d’observation : [Prompt de correspondance des preuves JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je prévois de créer plusieurs ensembles de démonstration de chunks Godot avec des JSONL pertinents et non pertinents, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet les prompts et le code source au parseur AST  
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais est séparé en intention d’analyse et orientation du jugement Retriever/LLM  
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et des métadonnées comme le hash original du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain ; il faut notamment vérifier que les frontières entre fragment AST, chunk direct, requête Retriever et métadonnées de trace restent cohérentes dans le texte  
  - Feuille de route : [Flux du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Re‑organisation du rôle de `docs_chunks`, `api_mapping`, `label_prototypes` dans le pipeline d’analyse du code source de Godot  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des fragments AST/code et des prompts, on élimine les preuves non pertinentes, puis on crée le JSONL de description.  
  - `api_mapping` stocke les changements de noms de fonctions, de classes et de symboles entre Godot 3 et Godot 4.  
  - `label_prototypes` conserve les modèles de transformation lorsque non seulement le nom change, mais que la façon d’utiliser la fonction, la composition des arguments et le schéma d’appel sont entièrement modifiés.  
- Structuration de l’analyse de projets GitHub ou du système de fichiers local par fragments AST/code, appel du Retriever nécessaire, puis appel à la demande de Qwen 3.6  
  - Le Markdown de la documentation officielle est classé selon sa nature : le corps explicatif dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les modifications d’usage/modèles d’appel dans `label_prototypes`, puis stocké en JSONL.  
  - Les résultats de recherche du Retriever, les vérifications LLM et les validations sont enregistrés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les libellés de classification du score DB ne sont pas encore définis ; pour l’instant, il ne sert que de dépôt de résultats de jugement avant la classification par le système de fichiers.  
  - À terme, les fichiers classés serviront de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification LLM, nous avons constaté que, contrairement à la demande initiale, le LLM ne transmettait que les 3000 premiers caractères du Markdown au lieu du document complet ; nous avons corrigé cela pour envoyer le Markdown entier.  
  - Cette journée a rappelé que la documentation n’est pas une simple consignation, mais une procédure de validation du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; après avoir relancé l’application Streamlit, l’état précédent n’a pas été réinitialisé et la conversion a repris là où elle s’était arrêtée.  
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les longues conversions, il est nécessaire de configurer une alerte précoce indiquant l’arrêt ou l’indisponibilité du serveur RunPod.  
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout d’une configuration PostgreSQL locale pour le classificateur RAG de la documentation officielle de Godot  
  - Mise en place d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.  
  - Alignement des colonnes de charge utile de la base de données avec les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.  
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.  
  - La colonne d’embedding reste vide ; l’index vectoriel sera créé ultérieurement, après la définition de la dimension du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la base locale  
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la DB, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.  
  - Le résultat est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL local.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Récit des raisons pour lesquelles le dépôt a d’abord été rendu public puis rendu privé, et réflexion sur la mise à disposition du contenu  
  - L’inquiétude quant à mon niveau actuel rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur un environnement Oracle Cloud avec 24 Go de VRAM pour automatiser les revues PR via les workflows GitHub, mais j’ai abandonné temporairement ce plan.  
  - La perte du compte Oracle Cloud et la complexité de la configuration RunPod ont conduit à reporter l’automatisation des revues PR basées sur LLM.  
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la DB locale  
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de terminer les 1 500 aujourd’hui.  
  - D’après les logs, 39 fichiers sont marqués `done` et 4 `deferred`, soit 43 fichiers traités en 1 h 09 min.  
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion totale de 1 570 fichiers devrait donc prendre environ 42 heures.  
- Prévision pour demain et après‑demain : le temps sera probablement insuffisant, donc planification des vérifications à venir  
  - Injection du JSONL déjà généré dans PostgreSQL local et vérification de la capacité de recherche.  
  - Selon le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), un petit test sera réalisé : script Python → analyseur de code source → AST Parser → Retriever → evidence JSONL → appel API Qwen 3.6.  
  - Nous vérifierons ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent  
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller la référence globale  
  - J’ai jugé qu’il fallait d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape  
  - Le flux allant de la collecte de données, l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE sera découpé étape par étape et revu
- J’ai structuré le schéma et l’architecture du classificateur RAG de la documentation officielle de Godot dans le document principal de la feuille de route  
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL  
  - Documentation du brouillon des tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation  
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6  
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre du convertisseur Markdown → JSONL  
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables  
  - J’ai précisé qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte  
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII transformés, des caractères Unicode trompeurs, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte  
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler beaucoup de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café, et aujourd’hui mon état était très mauvais, ce qui m’a empêché de coder correctement  
- Le 17 juin, j’ai supprimé tous les livrables de chunking/rétro‑traitement Godot RAG de la ligne de base  
  - Suppression des livrables v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping  
  - Suppression des scripts de brouillon de chunking/rétro‑traitement/validation ainsi du premier brouillon de chat/index RAG  
  - Le répertoire `work/godot_rag/` est laissé vide pour ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de ce nettoyage en rétrospective  
  - J’ai conclu que le problème venait du fait d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle  
  - L’objectif de se baser sur l’ensemble de la documentation officielle de Godot a dérivé vers un “MVP API clé” choisi arbitrairement par le LLM, avec du code dur et des sur‑renforts, ce qui a pollué le processus  
  - J’ai indiqué que, sans mon instruction, ChatGPT/Codex réduisait arbitrairement le périmètre ou supposait qu’une réponse était disponible avant la fin d’une étape, générant ainsi des livrables prématurés  
  - J’ai noté que lorsque les productions du LLM, les candidats regex, les références de la documentation officielle et les règles approuvées par l’utilisateur se mêlent, on ne peut plus les utiliser comme critère pour le labeler/RAG
- J’ai de nouveau noté les points faibles de l’architecture actuelle  
  - La couche d’analyse statique est insuffisante  
  - Il n’y a pas de validation basée sur l’AST/parseur GDScript  
  - Le graphe de dépendances du projet Godot est faible  
  - La validation d’exécution/syntaxe est insuffisante  
  - La taxonomie des labels reste grossière  
  - La distinction de provenance entre les productions du LLM et les réponses validées est faible  
  - La conception de prévention des fuites de données/duplication est insuffisante
- La prochaine direction de travail a été réinitialisée sur l’analyse du source `godot_docs_full`  
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le répertoire `outputs/godot_docs_full/pages` lui‑même  
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown  
  - En fonction de la structure de la documentation officielle de Godot, il faut redéfinir quel niveau de chunk (page, section, membre d’API) utiliser  
  - J’ai conclu qu’il faut d’abord définir les critères du rapport de validation avant le chunking
- Rétrospective de développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un simple apprentissage Q & A mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - On estime qu’une petite instruction Q & A ne suffit pas à gérer des requêtes de type « crée‑moi une carte » à l’échelle d’un projet  
  - Un véritable agent de codage doit suivre une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Les mots‑clés associés sont `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Cas de référence : trajectoires d’agents SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, jeu de données wallstoneai  

- Documentation complète de la feuille de route du développement LLM Godot sous forme d’images et de texte  
  - Le flux global est décrit en quatre étapes : `données → chatbot RAG de première génération → SFT → DPO → agent SWE`  
  - De la phase 0 (préparation) à la phase 6 (amélioration continue), on détaille la collecte/structuration des données, le chatbot RAG initial, l’étiquetage des données, l’entraînement du modèle, le développement de l’agent SWE et les cycles d’opération/re‑entraînement  
  - L’idée maîtresse est de créer d’abord un chatbot RAG spécialisé dans la documentation Godot, puis d’utiliser ce chatbot pour étiqueter et transformer les données GitHub avant de passer à l’entraînement du modèle et à l’extension vers l’agent SWE  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, la pipeline système détermine les étiquettes et les vérifications  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch, etc.  
  - Le flux repose sur une base de données de mappage API, une base vectorielle de la documentation officielle et une base de prototypes d’étiquettes, permettant extraction de symboles, recherche, scoring d’étiquettes, assemblage/validation JSONL  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mappage API, correction de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées  

- Note séparée sur le développement MVP reliant le juge RAG Godot au modèle de codage Qwen 3.6  
  - Du fichier source `godot_docs_full.zip` à la première segmentation avec `chunk_docs.py`, en passant par le post‑traitement spécifique à Godot et la mise en place d’une infrastructure de recherche locale, le flux est documenté  
  - En combinant la base vectorielle, l’index de mots‑clés, le reranker, la base de mappage API et la base de prototypes d’étiquettes, le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté et le LLM ne se charge que de l’assistance à la génération (code modifié, explications, exemples QA)  
  - La première phase SFT avec Qwen 3.6 vise à privilégier Godot 4, produire des sorties GDScript de base et rejeter les API Godot 3, avant de passer à DPO et à l’extension SWE  

- Résolution du problème de synchronisation du « grass » GitHub en ajustant les paramètres d’auteur/email Git  
  - Modification de la configuration globale : `yyeongjin <appsky1888@gmail.com>`  
  - Identification du problème : les e‑mails d’auteur/committer dans l’historique `main` étaient mélangés (localhost, Naver, noreply GitHub, etc.)  
  - Uniformisation de tous les auteurs/committers de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le remote  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion dans le bus en direction de Séoul sur les doutes concernant le jeu de données/pipeline RAG Godot 4  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet concernait Godot 3 ou 4  
  - Mais il est apparu que l’on ne pouvait pas garantir que le contexte complet du projet et les extraits de documentation officielle recherchés tiennent dans une même entrée modèle  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend le README, la structure des répertoires, de multiples fichiers `.gd`, des scènes, des chemins de ressources, etc.  
  - Ajouter les extraits de documentation officielle récupérés par le RAG augmente considérablement la taille de l’entrée, rendant plus crucial le choix des fichiers et des fragments à retenir plutôt que la simple accumulation de documents  

- Questionnement sur la forme du jeu de données questions/réponses  
  - Une requête du type « crée‑moi une carte » ne se résout pas forcément par un seul morceau de code ; elle implique l’analyse de la structure du projet, la vérification des assets, l’examen du style de code existant, la révision de la syntaxe Godot 4 et la décision des fichiers à modifier  
  - Ainsi, il faut se demander si le jeu de données d’instructions doit contenir uniquement le code final ou également les étapes d’exploration et de décision  

- Inquiétude quant à la possible résurgence du poids du pré‑entraînement Python lors du traitement par morceaux  
  - Même en demandant « crée‑moi une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire ressortir à nouveau les biais Python du pré‑entraînement  
  - Il semble nécessaire d’injecter fortement le contexte Godot 4 en tête de prompt et de filtrer davantage lors du pré‑traitement pour éviter que du code Godot 3 ou des réponses de style Python ne se mêlent  

- Synthèse du jour  
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’enjeu principal est de concevoir comment le modèle lit le contexte réel et prend ses décisions  
  - On prévoit de segmenter le contexte du projet selon fichiers/rôles/dépendances et d’inclure, le cas échéant, non seulement la réponse finale mais aussi le flux d’exploration et de jugement dans les données d’instruction  
  - Il faut renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes
  - Afin de consigner de manière significative les essais et les réflexions menés au cours des ~10 derniers jours, j’ai résumé le processus de recherche et de conception d’une architecture pour créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté d’exécuter un modèle 9 B sous WSL sur une machine RTX 3060
  - Mais les problèmes de vitesse de connexion réseau et de latence de réponse étaient sévères, et même avant la génération de la réponse réelle, la phase de raisonnement prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérimentation locale
- Recherche sur la méthode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données de référence a été identifié comme [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) sur Hugging Face
  - Analyse via Gemini de la façon dont ce jeu de données a été créé
  - L’idée centrale était de fusionner, pour chaque dépôt GitHub, le [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, en exploitant des indices version‑spécifiques tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a constaté qu’il était possible de filtrer les langages peu courants dépourvus de fichiers de dépendance JSON
- Vision d’un fine‑tuning en se basant sur le langage de programmation classique OPL
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - J’ai réalisé que la collecte du jeu de données et la transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la collecte efficace de données de langages peu courants pour une version précise
  - Le jeu de données Godot actuellement consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de données Q&A destiné à l’entraînement d’un assistant
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « Conçois‑moi une carte » risquerait de produire une réponse centrée sur Python, largement apprise par le modèle de base
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - La majorité du contenu étant orientée Python, il n’est pas directement exploitable comme jeu de données d’entraînement dédié à Godot 4
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans mention explicite du mot « Godot », mais étant donné le poids des poids Python du modèle, il est préférable d’inclure clairement le contexte « Godot » dans la question pour augmenter les chances d’obtenir la bonne réponse
- Consultation d’un senior de l’école sur les approches RAG et prompting
  - Au lieu d’injecter toutes les données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les informations nécessaires
  - Le coût et le temps de ré‑indexation de gros volumes de documents étant élevés, une architecture basée sur la recherche/prompting semble plus adaptée à ce stade que l’entraînement
- Conception d’une architecture initiale pour un modèle de codage spécialisé Godot
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération du jeu de données question/réponse → entraînement du modèle`
  - Mais il était nécessaire de bien connaître les différences entre Godot 3 et Godot 4 pour pouvoir filtrer correctement et générer des données de réponse précises
  - Un mauvais filtrage pourrait mélanger du code Godot 3, du code Python et des API obsolètes dans les réponses, ce qui a conduit à repenser l’architecture
- Conception d’une structure plaçant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - L’idée était de crawler la documentation officielle de migration et la documentation Godot 4, de créer un chatbot RAG, puis d’utiliser ce chatbot pour déterminer si les données collectées proviennent de Godot 3 ou de Godot 4
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les directions d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, refus/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où `mauvaise réponse = réponse contenant du code Godot 3` et `bonne réponse = réponse purement code Godot 4`
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume paraisse important, cela ne représente qu’environ 3 % du contexte total du modèle
- Consultation supplémentaire d’un senior sur le goulot d’étranglement I/O disque du pipeline de stockage et d’entraînement
  - Au lieu de lancer le fine‑tuning en temps réel, il est préférable de traiter la collecte, le pré‑ et post‑traitement des données de façon quasi‑temps réel, puis d’effectuer l’entraînement en mode batch
  - Nous avons décidé d’envisager un traitement batch basé sur des métriques, déclenché lorsque le jeu de données atteint un certain seuil, pour lancer le renforcement ou le fine‑tuning
  - Le coût de ré‑indexation ne peut pas être éliminé complètement, donc la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Direction globale actuelle
  - Crawling de la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecte de projets Godot sur GitHub et fusion de README, structure du projet et fichiers GDScript par dépôt
  - Filtrage initial à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API obsolètes et la pertinence pour Godot 4
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraînement du modèle de codage Godot 4 avec des données SFT et DPO/Preference
- Rétrospective
  - Au cours des 10 derniers jours, le désir de ne garder que les résultats finalisés m’a empêché de consigner le processus
  - J’ai réalisé que les expériences ratées, les blocages et les changements de décision intermédiaires constituent les enregistrements les plus utiles pour orienter les étapes suivantes
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche d’un résultat parfait
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc nous prévoyons que Codex jouera le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs.  
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.  
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se référera à la description documentée plutôt qu’à l’ouverture directe du PNG.
- Qwen a recherché des candidats MCP Reddit via `web-search-mcp` et a ajouté [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Nous expérimentons le branchement du flux de recherche Reddit/MCP pour faciliter la découverte de cas communautaires ou de ressources de résolution de problèmes liés à Godot.
- Nous avons consulté le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour exécuter facilement le modèle en local  
  - Nous examinerons s’il peut servir de guide pour simplifier la configuration d’exécution du modèle sur GPU/local serveur.
- Nous avons examiné [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) comme candidat de fine‑tuning/formation  
  - Si, à l’avenir, il devient nécessaire d’adapter ou de tuner le modèle à partir de nos schémas de travail Godot et de nos cas d’échec, nous l’essayerons.
- `qwen2.5-coder` a donné des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp  
  - Sous llama.cpp, l’appel d’outil de Qwen Code n’était pas correctement relié, ce qui produisait du texte tel que `<function=glob>`.  
  - Avec vLLM, la possibilité d’appel d’outil est plus élevée, mais dans nos expériences actuelles, aucune des deux configurations n’a abouti à une correction de code fiable.  
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet et à le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un véritable outil de codage Godot.  
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable de modifier réellement le code.
- Nous approfondirons les informations supplémentaires sur AlphaEvolve mentionnées par le coach, afin de décider éventuellement de les intégrer dans notre flux d’expérimentation/optimisation.  
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de carte  
  - Le travail réel de la journée consistait à lancer Godot et à observer l’état de la carte.  
  - Le modèle n’a pas pu interpréter de façon fiable les images et le rendu à l’écran, rendant difficile le jugement des améliorations de la carte.
- Personnalisation du MCP de recherche web dans le dépôt privé  
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et à la sortie souhaités.  
  - Les outils autres que Qwen Code offrent une expérience de MCP web moins satisfaisante que prévu, ce qui a été décourageant.
- Tests comparatifs Qwen Code, Codex, OpenCode  
  - Qwen Code génère souvent des réponses répétitives et des reprises de plan.  
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.  
  - Certains outils échouent en cours de planification, et les sous‑agents de recherche consultent le système de fichiers alors que le flux attendu diverge.
- Expérimentation de modèles spécialisés Godot  
  - Utilisation du modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` sur RunPod.  
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Plusieurs modèles proposent des schémas de code correspondant à d’anciennes versions de Godot plutôt qu’à la version actuelle, d’où l’essai d’un modèle spécialisé.  
  - Ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, ce qui le rend moins stable que prévu.
- Rétrospective de l’utilisation des outils IA  
  - Sans réglage fin, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé.  
  - Le travail Godot ne peut être considéré comme terminé sans validation visuelle de l’exécution.  
  - J’ai l’impression que ce domaine ne correspond pas à mes forces.  
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’essayer le fine‑tuning.
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)  
- Procès‑verbal de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code  
  - Alignement du workflow `.github` et du chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.  
  - Le répertoire `.qwen` étant ignoré, il a été forcé d’être ajouté avec `git add -f .qwen`.  
  - Vérification des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.  
  - Le garde‑fou du repository dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon le référentiel actuel.
- Organisation de l’intégration de l’API Qwen auto‑hébergée sur RunPod  
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`.  
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des tokens PAT GitHub, pas des clés d’API modèle.
- Nettoyage CI  
  - Suppression du check SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code.  
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`, donc garder le CI d’origine entraînerait des échecs.  
  - `Idea World CI` a été simplifié pour le dépôt actuel : `npm ci` + `npm run lint`.  
  - Après la PR #3, le lint le plus récent a été vérifié et la revue Qwen PR exécutée manuellement, puis le squash merge a été finalisé.
- Investigation du MCP de recherche web  
  - Vérification de `web-search-mcp` qui propose les moteurs `bing`, `brave`, `duckduckgo`.  
  - Référence : https://github.com/mrkrsl/web-search-mcp  
  - Prévu de forker plus tard pour adapter le format des résultats de recherche au flux Qwen Code.
- Problèmes découverts avec le modèle Qwen 3.6  
  - Mauvaise interprétation de la synchronisation du workflow `.github` en copiant seulement certains fichiers `.qwen`.  
  - Confirmation que toute synchronisation de répertoire doit d’abord vérifier les diff source/cible.  
  - La capacité à trouver des résultats de recherche s’est améliorée, mais l’interprétation de ces résultats dans le contexte du travail de code nécessite une validation supplémentaire.
- Après 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.  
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
  - Revue de PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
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
