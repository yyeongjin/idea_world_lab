<!-- multilingual-docs: source=README.md lang=fr hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et documentant Godot, la collecte de données, la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer des jeux. Je voulais reproduire dans un jeu des scènes que j’aurais aimé vivre dans la réalité, comme une simulation d’agriculture.

Aujourd’hui, le projet s’est élargi pour mieux comprendre Godot, créer des outils qui expliquent, corrigent et transforment le code Godot. Au final, je souhaite aussi créer le `idea_world` que j’imagine, en m’appuyant sur ces expériences et ces outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un endroit où l’on laisse passer les idées, mais un espace de travail où l’on consigne les expériences, les rétrospectives, l’architecture, la collecte de données, la préparation de l’apprentissage de modèles et les orientations de développement de jeux nécessaires à la création du `idea_world`.

Ce n’est pas un dépôt qui doit paraître comme un produit fini. Il inclut les expériences échouées et les jugements hésitants, afin de laisser une trace de ma façon de penser et de corriger les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG tiré de la documentation Godot. Nous collectons des informations basées sur la documentation officielle, préservons le texte original, séparons les rôles des tables, associons les sources, ajoutons des validateurs et enregistrons le flux de production avec un débogueur pour vérifier les échecs.

Les documents officiels Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Tout le reste – rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication, notes de conception d’outils – est du travail original.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Il vise à apprendre et partager au sein de l’écosystème open‑source, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont détaillées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Le jeu que je voulais initialement créer

Le premier jeu qui m’est venu à l’esprit était une simulation d’agriculture. Je voulais reproduire dans un jeu la sérénité ressentie dans Stardew Valley, la sensation de vivre tranquillement à la ferme, et une vie difficile à réaliser immédiatement dans la réalité.

Aujourd’hui, je travaille d’abord sur des modèles et des outils Godot qui permettront de créer ce jeu plus efficacement. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie pour devenir le travail de base nécessaire à la création du jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL
- Compilation des raisons de migration de Godot 3 → Godot 4
- Conception d’un jeu de données pour l’explication / la transformation du code Godot
- Expérimentation des flux d’appel Retriever, Validator, LLM
- Création d’outils et de modèles réutilisables plus tard dans le développement de jeux

## Flux de développement / automatisation

- **LLM** : Expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication du code et de génération de données de migration
- **AI PR review** : En plus de l’application GitHub CodeRabbit, j’ai importé le workflow qwen‑code, l’ai personnalisé à mon goût et expérimente le flux de commentaires PR
- **AI PR review API** : Initialement arrêté à cause du coût, puis repris en utilisant le chemin openai/gpt‑oss‑120b:free via le niveau gratuit d’OpenRouter
- **Static CI** : GitHub Actions + ESLint
- **Score du code** : Évaluation automatique CodeFactor de A à F
- **Assets** : Analyse d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Journal de développement

<details open>
<summary>Août 2026</summary>

### 1 août 2026

- Abandon du plan de génération automatique de tags pour les moteurs de recherche, suppression des tags créés aléatoirement à partir du nom de fichier et de la catégorie
- Le corps du texte reste inchangé, mais les mots‑clés du jour à faible valeur de recherche sont exclus de l’indexation et du sitemap
- Dans Source Flow Debugger, 6 fichiers Godot réels ont été découpés en 146 chunks, puis comparés avec les provenance et le texte original des résultats de recherche SQLite JSONL
- Seules les 891 URL jugées utiles pour l’exposition dans les moteurs de recherche restent dans le sitemap ; les articles de type « story » et les pages groupées par date sont marqués `noindex, follow` et exclus du sitemap
- Rétrospective : [docs/ko/retrospectives/2026-08-01.md](docs/fr/retrospectives/2026-08-01.md)

</details>

<details>
<summary>Juillet 2026</summary>

### 30 juillet 2026

- Au cours des deux derniers mois, je n’ai fait que surveiller la collecte de données et la recherche de chunks, ce qui m’a plongé dans un profond découragement quant à l’avancement. J’ai surtout passé la semaine à regarder des vidéos Udemy AWS MLA
- Le 24, la page d’accueil du site, qui semblait vide, a été transformée en une liste de journaux de développement classés par date, et la liste mensuelle mobile a été ajustée pour se replier au lieu de s’étendre horizontalement
- Du 28 au 29, le fichier réel `hexagonal_map` a été découpé en 134 chunks, la recherche SQLite JSONL a été testée, et les résultats BM25 ainsi que la comparaison avec le texte original SQLite ont été rédigés dans un rapport
- Aujourd’hui, j’ai continué à examiner les résultats de recherche SQLite basés sur la collecte de données et les chunks source, en vérifiant la correspondance entre le JSONL indexé et le texte original SQLite
- Rétrospective : [docs/retrospectives/2026-07-30.md](docs/fr/retrospectives/2026-07-30.md)

</details>

### 23 juillet 2026

- Empêché l’archive de date la plus récente d’apparaître dans les résultats de recherche comme la page principale du site, en changeant la racine du domaine en une page fixe qui lit l’introduction du README
- Organisé les données structurées du nom du site, le canonical, les hreflang par langue et le favicon à la racine du domaine, afin que l’origine et l’identité du site soient plus clairement visibles dans les résultats de recherche
- Exclu les archives de date de l’index de recherche et du sitemap, et fait en sorte que chaque article individuel génère automatiquement des métadonnées de recherche à partir du titre lu dans le document, de la catégorie et du résumé du contenu
- Ajouté un script d’audit des métadonnées de recherche qui parcourt tous les articles individuels et le sitemap dans les 9 langues, sans enregistrer directement les chemins des documents
- Séparé le déploiement en production sur Vercel du travail de traduction auto‑hébergé sur Mac et configuré son exécution dans les Actions hébergées sur GitHub
- Déployé immédiatement le `main` où seul le code a changé, et configuré la construction et le déploiement automatiques du `main` le plus récent après la fin du pipeline de traduction multilingue lorsque le README ou la documentation est modifié
- Re‑vérifié le SHA‑256 de 1 570 fichiers Markdown originaux et de la base SQLite commitée, ainsi que le nombre de lignes des trois tables et de FTS5, puis testé la recherche JSONL réelle avec des requêtes générées automatiquement à partir du contenu des enregistrements
- Les échantillons dynamiques de `docs_chunks` (60), `api_mapping` (60) et `label_prototypes` (2) ont tous été retrouvés en première position BM25 ; le seul `api_mapping` avec un SHA‑256 mal déclaré a été exclu des candidats de recherche
- À partir du commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` du dépôt MIT‑licensed `godotengine/godot-demo-projects`, le projet `2d/hexagonal_map` a été importé et la recherche SQLite JSONL a été testée en découpant les 6 fichiers réels du GUI Source Flow Debugger en 134 fragments
- Vérifié que les références « Manually editing project.godot » dans le fragment de configuration du projet, le déplacement 2D et `CharacterBody2D` dans le fragment de déplacement, ainsi que `TileMapLayer` dans le fragment de scène apparaissent dans les résultats supérieurs
- Amélioré la table de structure pour qu’elle exclue les enregistrements ne contenant que des motifs négatifs ou des mots généraux fragmentés, et ne renvoie que lorsqu’un `source_api`, `target_api` ou une référence de prototype correspond directement au fragment original
- L’endpoint Qwen étant temporairement suspendu, seules les recherches SQLite ont été testées lors de cette exécution ; le nouveau test de version Qwen devra être repris après la réouverture de l’endpoint
- Comme `record_embeddings` est actuellement à 0, seules les recherches lexicales/BM25 SQLite ont été validées ; la stratégie F complète E2E, incluant embedding, reranker et le validateur Qwen, devra être vérifiée après la création réelle de l’index
- Rétrospective : [docs/retrospectives/2026-07-23.md](docs/fr/retrospectives/2026-07-23.md)

### 21 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la documentation officielle a progressé de 1 550 à 1 422 fichiers JSONL
- Continué l’exécution du `Qwen Validation Debugger` du test 46 au test 50, puis vérifié le code généré, les inspections du moteur Godot 3/4 et les résultats de validation JSONL
- Les éléments du journal de débogage 50 ont finalisé le code commun et la validation JSONL ; le chargement dynamique des ressources de scène 48 a échoué parce que le modèle a créé un chemin de ressource fixe inexistant, rejeté par le moteur
- En cas de nouvelle tentative, le diagnostic moteur précédent est transmis et le débogueur a été amélioré pour utiliser un seed stable différent à chaque ronde sans enregistrer manuellement la syntaxe ou les réponses par item
- Chargé le JSONL actuel du collecteur 8501 dans `outputs/godot-rag-sqlite/godot-rag.sqlite3` et comparé les 1 570 URL, domaines et SHA‑256 originaux avec les sources des enregistrements
- Configuré dans SQLite les tables `docs_chunks`, `api_mapping`, `label_prototypes`, la provenance des originaux et l’index de recherche FTS5, tout en permettant de recréer un instantané avec le même builder avant la fin de la collecte complète
- Après comparaison du dump SQLite et de la base vectorielle avec le JSONL destiné à Git, choisi SQLite comme format conservant la provenance des enregistrements originaux et pouvant être regénéré et partagé sans serveur dédié
- Au départ, SQLite n’était ajouté à Git qu’en tant que livrable de référence, tandis que la stratégie F du Source Flow Debugger continuait à pointer vers PostgreSQL, créant une incohérence où le même JSONL devait être reflété séparément dans SQLite et PostgreSQL
- Pour éliminer la double gestion, les données de référence et le dépôt d’exécution de la stratégie F ont été unifiés dans le SQLite commitée, et les paramètres de connexion et chemins de migration PostgreSQL ont été retirés
- Les candidats BM25 sont lus depuis SQLite FTS5, puis calculés en Node avec Okapi BM25 ; les embeddings sont stockés dans le même SQLite sous `record_embeddings` avec le modèle, la dimension, le SHA‑256 du contenu de l’enregistrement et le vecteur Float32, afin que seuls les enregistrements modifiés soient ré‑indexés
- Le Source Flow Debugger vérifie directement la révision, le nombre d’enregistrements et le nombre d’embeddings du SQLite commitée, et les vecteurs stockés sont recherchés en Node via la similarité cosinus
- Le dump de la base vectorielle dépend du modèle d’embedding, de la dimension et de l’implémentation de l’index, il n’est donc pas conservé comme donnée de référence séparée ; lorsqu’il est nécessaire, il est regénéré comme index dérivé dans le même SQLite

### 18 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la documentation officielle a progressé de 1 550 à 1 383 fichiers JSONL
- Configuré la stratégie F du Source Flow Debugger en reliant `BM25 + embedding + reranker + Qwen direct‑evidence validator`
- Ajouté la migration du schéma de recherche PostgreSQL et le script d’indexation des embeddings, permettant de visualiser les candidats de recherche et les résultats du reranker dans le débogueur
- Réalisé les tests E2E de données synthétiques du `Qwen Validation Debugger` du test 36 au test 45
- Les candidats de code commun ne sont conservés que s’ils passent toutes les vérifications du moteur Godot 3/4 ; sinon ils sont séparés par version
- Inspecté immédiatement les JSONL générés, `docs_chunks`, `api_mapping` et `label_prototypes` dans chaque fragment, et confirmé que les résultats attendus de la validation croisée Godot 3/4 correspondent aux réponses réelles
- Les JSONL non pertinents sont créés à partir des titres avec le moins de chevauchement de tokens, et les commentaires explicatifs et symboles de référence absents du code sont rejetés lors de la vérification structurelle
- Même si la description d’argument figure dans la documentation API, la validation se base sur les identifiants et la structure d’appel du code cible
- Aucun item ne nécessite l’enregistrement manuel de syntaxe ou de réponses dans le prompt ; seules les structures observées dans le code généré et le JSONL servent de critère de validation
- Rétrospective : [docs/retrospectives/2026-07-18.md](docs/fr/retrospectives/2026-07-18.md)

### 17 juillet 2026

- Avec le convertisseur Markdown → JSONL, la collecte de la documentation officielle a atteint 1 328 fichiers
- Généré le favicon
- Amélioré l’algorithme SEO
- Rétrospective : [docs/retrospectives/2026-07-17.md](docs/fr/retrospectives/2026-07-17.md)

### 15 juillet 2026

- Aujourd'hui, j'ai travaillé dans le bus qui monte à Séoul.
- En me basant sur le document d'analyse du code `Qwen Validation Debugger` rédigé le 13 juillet, j'ai revu depuis le début le processus de classification, de génération de code composite, de génération de JSONL et de flux de validation.
- Au cours de l'analyse, j'ai identifié les problèmes suivants :
  - L'explication de l'étape de classification `common`/`separate` était directement reprise dans l'entrée de génération de code, ce qui pouvait mélanger une syntaxe de version incorrecte comme base factuelle pour l'étape suivante.
  - Le code composite généré n'était pas vérifié pour savoir s'il était correctement analysé par le moteur Godot, ce qui permettait à une syntaxe exclusive à Godot 4 d'apparaître dans du code Godot 3 et de passer à l'étape suivante.
  - Il était difficile de garantir que le code généré indépendamment pour chaque version conservait les mêmes fonctions, flux d'entrée, cibles et résultats.
  - Le type de champ et la structure imbriquée des réponses JSONL n'étaient pas suffisamment restreints, ce qui pouvait produire des formes différentes du schéma existant.
  - La génération de JSONL négatif pouvait inclure le code actuel, entraînant le modèle à réutiliser directement les preuves du code actuel.
  - Lorsque les slots étaient d'une version différente ou qu'aucune preuve directe préalable n'existait, le modèle pouvait produire un « Oui » erroné.
  - Les limitations de nouvelles tentatives et les contraintes de réponses structurées étaient insuffisantes pour distinguer HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Plutôt que de corriger uniquement les invites partielles, j'ai jugé nécessaire de repenser le flux fondamental et j'ai rédigé un nouveau document définissant l'ordre d'entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- J'ai reformulé l'objectif du `Qwen Validation Debugger` : vérifier l'E2E avec des données synthétiques avant de créer le récupérateur et le validateur réels.
- J'ai séparé les résultats de classification de l'entrée de génération de code composite afin que les explications du modèle de classification ne se mélangent pas avec la génération de code Godot 3/4.
- Au lieu de confier la validation du code composite généré uniquement au jugement autonome de Qwen, j'ai amélioré le processus pour qu'il soit immédiatement testé avec `--check-only --script` sur les moteurs Godot 3/4 réels.
- Pour les JSONL négatifs, j'ai fait en sorte que le code actuel ne soit pas copié ; d'autres éléments de test sont sélectionnés dynamiquement, puis on vérifie après génération si le code actuel et les preuves directes se chevauchent.
- J'ai ajouté une vérification du schéma JSONL existant pour les champs obligatoires, les types, les énumérations et la présence de champs supplémentaires, et j'ai déplacé les jugements pouvant être déterminés uniquement à partir de la version et de la preuve textuelle directe avant l'appel du modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- J'ai connecté le domaine `ideaworldlab.com` acheté chez Cloudflare au projet Vercel et j'ai terminé la vérification DNS ainsi que l'émission du certificat HTTPS.
- J'ai configuré la base SEO/GEO afin que les pages extraites du README et de la documentation soient automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD, sans devoir enregistrer chaque document individuellement.
- J'ai enregistré un sitemap dynamique contenant le coréen, l'anglais, le japonais, le chinois, le portugais (Brésil), l'espagnol, le français, l'allemand, le russe et `x-default` dans Google Search Console, et j'ai confirmé que 1 074 pages de `ideaworldlab.com` étaient correctement reconnues.
- Inscription sur Google, Bing, Naver et Yandex.
- Baidu nécessite un numéro de téléphone chinois et des informations régionales chinoises pour l'inscription, donc il a été exclu de cette campagne d'enregistrement des moteurs de recherche.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le convertisseur Markdown → JSONL, j'ai porté le nombre de documents JSONL collectés de 1 260 à 1 281.
- J'ai poursuivi l'enregistrement avec le `Qwen Validation Debugger` du numéro 33 au numéro 35.
- L'inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont combinés, entraînant un burnout prononcé et le besoin de changer d'espace de travail et de méthode.
- Pour distinguer si le problème du `Qwen Validation Debugger` venait de l'invite, du code ou de la génération, j'ai rédigé un document d'analyse de la structure du code : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Aujourd'hui, je n'ai fait que résumer le `Qwen Validation Debugger`.
- Rétrospective : [docs/retrospectives/2026-07-13.md](docs/fr/retrospectives/2026-07-13.md)

### 12 juillet 2026

- J'ai déployé l'application de journal de développement multilingue sur Vercel en production.
- Lien de déploiement : [https://ideaworldlab.com](https://ideaworldlab.com)
- Le déploiement a commencé avec le domaine par défaut de Vercel, puis le lien officiel a été remplacé par le domaine personnalisé.
- Avec le convertisseur Markdown → JSONL, j'ai porté le nombre de documents JSONL collectés de 1 230 à 1 260.
- Le 11 juillet, j'ai introduit une pipeline de traduction automatique.
- Rétrospective : [docs/retrospectives/2026-07-12.md](docs/fr/retrospectives/2026-07-12.md)

### 10 juillet 2026

- Markdown → JSONL Converter a traité la collecte de documents officiels JSONL, passant de 1180 à 1230 fichiers
- La pipeline de traduction multilingue a pris plus de retard que prévu, confirmant que la stabilisation peut prendre du temps
- J’ai testé la pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que j’ai définis sont les suivants  

Critères de structure des documents :

- Le document coréen sert de document de référence
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme coréens et déplacés sous `docs/ko/...`
- Les codes de langue ne sont pas des codes arbitraires comme `jp`, `ch` mais des codes standards tels que `ja`, `zh`, `pt-BR`
- Le `README.md` à la racine reste le document racine
- La traduction du README est également traitée à la racine
- Les modifications du `README.md` ne doivent pas être propagées à tort comme modifications de fichiers dans `docs/`
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte  

Critères de liens et de chemins :

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais
- Les chemins relatifs entre les documents internes sont également adaptés à la langue cible
- Les chemins d’image, les sous‑répertoires et les chemins relatifs ne doivent pas se casser pendant la traduction/synchronisation
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document de la langue correspondante  

Critères de synchronisation automatique :

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans les autres langues
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seul le fichier correspondant dans les autres langues est marqué pour régénération
- On ne traduit pas tout depuis le début à chaque fois
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés
- Seuls les fichiers en échec sont retirés et recréés lors de la prochaine exécution
- Les comparaisons de nombre de fichiers ou les simples fichiers de version permettent d’ignorer les dossiers de langue déjà corrects
- Les fichiers de version utilisent une forme simple comme `v1` ou un nombre, plutôt que des JSON/hash complexes  

Critères de traitement de la traduction :

- La traduction est testée avec l’API réelle
- Aucun traitement de succès factice (mock) n’est utilisé
- La taille des chunks est déterminée en fonction des limites officielles de contexte/sortie du modèle
- Il est plus important de tronquer la sortie de traduction pour qu’elle ne dépasse pas `max_tokens` que le contexte d’entrée
- Chaque chunk est vérifié immédiatement après traduction
- Les zones qui échouent lors de la vérification post‑traduction sont placées dans une file d’attente
- Les zones en échec sont découpées davantage (augmentation de profondeur) puis retraduites/revérifiées
- On évite les structures où tous les chunks sont rassemblés puis vérifiés une seule fois à la fin  

Critères de vérification :

- Vérifier qu’il ne reste aucun texte coréen dans le résultat traduit
- Vérifier que les espaces n’ont pas disparu
- Vérifier que la structure Markdown est conservée
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont préservés
- Les langues dont la longueur diminue (ex. le chinois) ne sont pas jugées uniquement par comparaison de longueur
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original  

Critères de journalisation des échecs :

- Identifier les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner les en‑têtes de réponse, le corps de réponse, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens
- Un seul échec ne doit pas interrompre toute la pipeline ni faire disparaître les livrables
- En cas d’échecs répétés, analyser d’abord la cause  

Critères d’utilisation de l’API NVIDIA :

- La pipeline de traduction est testée avec l’API NVIDIA
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique NVIDIA limite la sortie à environ 4096 tokens
- Même si l’on peut fournir de gros contextes, la sortie peut être tronquée ; la taille des chunks est donc basée sur la limite de sortie de 4096 tokens
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur  

Critères de codage en dur :

- Utiliser des règles de structure telles que `docs/<lang>`, marqueurs, expressions régulières de liens, parsing des fences de code, etc.
- Ne pas remplacer ou supprimer arbitrairement des mots spécifiques
- Ne pas supprimer `example.com` de façon arbitraire
- Ne pas enregistrer chaque fichier de documentation individuellement via son chemin
- Ne pas forcer la substitution de formulations ou de mots spécifiques  

Critères opérationnels :

- Examiner à la fois GitHub Actions et le runner auto‑hébergé Mac
- Même sur Mac, le flux doit se terminer par un commit/push automatique
- Offrir une visibilité similaire à GitHub Actions sur l’avancement
- Permettre de voir dans les logs quels langages/fichiers/chunks sont en cours de traitement
- Consigner clairement le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement  

En dehors de la traduction, j’ai récemment découvert un document intéressant :

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) a été consulté
- On peut appeler l’API avec `curl` sans clé et obtenir une réponse texte, ainsi que générer des images
- Cela pourrait permettre d’expérimenter sans créer de clé API ni craindre de facturation
- J’ai d’abord développé quelque chose d’amusant avec cela, et je prévois de le publier après l’avoir davantage testé  

- La séparation de version du débogueur `Qwen Validation Debugger` a été réorganisée en structure de slots JSONL  
  - `docs_chunks` sert de justification de code, donc on conserve des slots distincts pour le code Godot 3 et le code Godot 4  
  - Au lieu de créer séparément des JSONL `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, on les combine en un JSONL de justification de conversion `3 → 4`  
  - La valeur attendue pour la validation du JSONL de conversion `3 → 4` est « Oui » pour le code Godot 3 et « Non » pour le code Godot 4  
  - La valeur attendue pour le JSONL de conversion non pertinente est « Non » pour les deux codes Godot 3 et Godot 4  
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 1074 à 1180.
- Au petit matin, j’ai travaillé avec un camarade de SSAFY et nous avons discuté de philosophie liée à l’IA, d’astronomie et de diverses hypothèses, ce qui m’a donné l’impression d’élargir considérablement mon champ de pensée.
- En conversant avec le camarade de SSAFY sur le thème « L’IA ne serait‑elle pas identique à l’humain ? », nous avons comparé l’apprentissage de l’IA et celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc., ressemble à du SFT, et la façon dont les parents corrigent les répétitions pourrait être vue comme du DPO.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les impacts d’astéroïdes, les séismes, etc.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il serait donc nécessaire d’avoir un écosystème d’IA avec des philosophies et des capacités différentes.
  - Le déclin de la mémoire ou la démence chez les personnes âgées peut être comparé aux hallucinations de l’IA, et la prise de notes, la lecture, la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour les humains.
- J’ai rapidement consulté les références partagées par le camarade de SSAFY :
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer le site de documentation Docusaurus directement dans le navigateur.
  - Article Meta Astryx de DesignCompass : article sur le système de design basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il s’agissait d’un système de design conçu pour être compris et utilisé facilement par les agents de codage IA.
- Le README devient de plus en plus volumineux, ce qui fait que la revue de PR Qwen passe trop de temps à lire le corps du README et ne saisit pas correctement le contexte du code réel.
- Dans le workflow de revue de PR Qwen, j’ai exclu le fichier `README.md` de l’entrée de la revue.
- J’ai poursuivi l’enregistrement avec le `Qwen Validation Debugger` de l’entrée 23 jusqu’à l’entrée 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion sur Vercel comme neuf sites multilingues ?
- C’est encore une réflexion à envisager après l’introduction du programme de traduction ; pour l’instant, je la garde comme note d’idée.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 1040 à 1074.
- J’ai poursuivi le `Qwen Validation Debugger` de l’entrée 22 jusqu’à l’entrée 23 uniquement.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- Nous allons créer un modèle Godot et, à partir de celui‑ci, développer des jeux ; nous avons donc décidé de consigner chaque mot‑clé quotidien dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 950 à 1040.
- Le `Qwen Validation Debugger` a enregistré les entrées 11 à 22 après l’entrée 10 initiale.
- J’ai tenté d’exécuter le système de traduction via un workflow GitHub, mais les limites de quota et les temps de traitement trop longs m’ont poussé à le faire localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence très stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai essayé de mettre de l’ordre dans mes pensées.
- J’ai créé le dépôt `idea_world` comme un espace de loisir, mais je trouve que le ton très restrictif de la licence ne correspond pas à la nature du dépôt.
- Cette prise de conscience m’a incité à rédiger une rétrospective.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 850 à 950.
- La plupart des modèles d’endpoint gratuits de NVIDIA ont une limite de `max_tokens` d’environ 4096, ce qui a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- J’ai une forte attache à mes créations, alors j’ai généré un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mes travaux originaux, tandis que la documentation Godot et les assets externes conservent leurs licences respectives ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mon travail soit reconditionné sous un autre nom, mais le 5 juillet j’ai décidé d’atténuer l’avertissement et de recentrer le texte sur les sources et les mentions légales.
- Je prévois bientôt de réaliser une grande opération de nettoyage de documents, incluant roadmap, rétrospectives, journaux d’observation et enregistrements d’implémentation.
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai placé temporairement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; étendre à l’ensemble des neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- J’ai découvert via les Reels Instagram que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, le filtre **Free Endpoint** répertorie 78 endpoints gratuits.
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - Nous examinerons comment intégrer cela dans le flux de traitement de la documentation et des données Godot.
- Étant donné la quantité croissante de documentation, nous prévoyons de mettre en place un système de traduction automatique.
  - Il faut d’abord concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications techniques.
  - Ce flux de traduction automatique est déjà testé dans un dépôt privé.
  - Le pipeline de traduction utilisant l’API des modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub.
  - Une fois complètement stabilisé, il sera déployé ; la traduction et la synchronisation restent toutefois assez longues.
- Avec le convertisseur Markdown → JSONL, la quantité de JSONL collectés à partir de la documentation officielle est passée de 737 à 850.
- Le `Qwen Validation Debugger` créé le 30 juin a validé les 10 premières entrées sur les 50 items de test.
  - Pour le premier item, le système a jugé comme « oui » un autre candidat d’explication de code dans `docs_chunks`, le prenant comme preuve.
  - Pour les items 3, 4 et 7, des justifications de migration de Godot 3 apparaissent également comme « oui » dans du code déjà migré vers Godot 4.
  - Pour l’item 8, un candidat `docs_chunks` sur un sujet similaire est accepté comme « oui » même s’il ne correspond pas au comportement réel du code.
  - Au lieu de bloquer certaines chaînes de caractères, nous orientons les améliorations vers un prompt de validation qui évalue plus précisément la relation entre le code actuel et les candidats JSONL.
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Aucun rétrospective séparée
- Conversion du document officiel JSONL avec le convertisseur Markdown → JSONL, passage de 655 à 737 entrées collectées
- Pour le moment, je prévois de publier chaque jour de courtes notes de collecte plutôt que de grandes implémentations
- La collecte n’est effectuée que lorsque RunPod est en marche

</details>

<details>
<summary>Juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde, j’ai peu dormi en regardant les matchs, donc je n’ai pas pu travailler beaucoup
- La conversion Markdown → JSONL sur `localhost:8501` est actuellement à environ 655 entrées
- Aujourd’hui, je me suis concentré sur la création et l’ajustement d’un outil de test de validation/debug plutôt que sur une grande collecte/formation
- Stratégie de l’outil de test de validation/debug mise en place, implémentation de l’outil web `Qwen Validation Debugger`
  - Chemin d’exécution : `tools/qwen-validation-debugger`
  - Commande locale : `npm run validation-debug:debug`
  - Adresse de base : `http://127.0.0.1:8520/`
- Le 28 juin, j’ai créé manuellement des morceaux de code Godot et des JSONL avec le chatbot Qwen, puis effectué des validations « oui/non » à la main
  - Cette méthode a permis de vérifier la faisabilité, mais à mesure que le nombre d’éléments augmente, le copier‑coller et la comparaison des résultats deviennent très lourds
  - En particulier, les trois tables `docs_chunks`, `api_mapping`, `label_prototypes` doivent toutes être testées ; si la syntaxe est commune, 6 slots sont nécessaires, sinon 12 slots, rendant la gestion manuelle rapidement très complexe
- L’outil charge un échantillon de 50 éléments de test Godot, et pour chaque élément Qwen doit d’abord les étiqueter comme syntaxe commune ou séparation Godot 3/4
  - Si c’est une syntaxe commune, un seul code commun est généré
  - En cas de différence de version, les codes Godot 3 et Godot 4 sont générés séparément
  - Ensuite, les slots JSONL sont automatiquement constitués pour chaque table
- J’ai confirmé que l’on ne peut pas simplement regrouper `docs_chunks`, `api_mapping` et `label_prototypes` sous un même « oui/non »
  - `docs_chunks` sert de justification de description de code, donc si le code correspond directement, la réponse est « oui »
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune donne une réponse « non »
  - Ainsi, les noms de slots ont été divisés en : « justification de description », « description non pertinente », « conversion nécessaire », « déjà appliqué », « commun/inutile », « conversion non pertinente »
- Le changement le plus important lors de la création de l’outil a été la séparation du « code de génération JSONL » et du « code cible de validation »
  - Au départ, les JSONL générés à partir de code Godot 3 étaient validés uniquement avec le code Godot 3, et ceux de Godot 4 uniquement avec le code Godot 4
  - En pratique, il faut aussi vérifier que le JSONL basé sur Godot 3 donne bien « non » lorsqu’il est appliqué au code Godot 4
  - J’ai donc ajouté des boutons séparés « validation code Godot 3 » et « validation code Godot 4 » pour chaque slot, et les résultats sont enregistrés séparément
- Après la création de l’outil, la productivité de développement a nettement changé
  - Auparavant, je devais demander à Qwen le code et le JSONL à chaque fois, les coller dans le prompt, les valider, puis comparer mentalement la réponse attendue
  - Désormais, la sélection d’éléments, l’étiquetage, la génération de code, la création de JSONL, la validation croisée Godot 3/4, et la visualisation du prompt/réponse brute se font sur un seul écran
  - Plutôt que de produire rapidement en grande quantité, le plus important est de savoir quel critère a été utilisé et sur quel code la validation a eu lieu, évitant toute confusion
  - En répétant les 50 tests, l’état mental à retenir diminue, ce qui permet de repérer plus rapidement les schémas d’échec
- Grâce à cet outil, on peut voir directement à l’écran quel prompt est envoyé, l’ordre d’appel de la génération/validation massive de JSONL, et comment les prompts de validation et de requête sont construits
  - Les réponses attendues sont fixées selon l’étiquetage et le type de slot, de sorte que le critère « oui/non » ne prête pas à confusion
  - Les résultats s’affichent immédiatement par slot, facilitant l’identification rapide du code et du JSONL qui ont échoué
  - Même si un échec provient du prompt, le prompt utilisé reste visible, simplifiant les ajustements ultérieurs
- Maintenant que l’outil est partiellement réalisé, je prévois de ralentir le rythme, de ne pas forcer l’augmentation du volume, mais d’affiner progressivement les critères de validation
- Document de suivi : [Stratégie et journal de mise en œuvre du Qwen Validation Debugger](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de choisir quel flux parmi les différentes alternatives de recherche/validation adopter
  - En conservant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche en texte intégral PostgreSQL, l’embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de réflexion
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie F
  - La stratégie F consiste à enchaîner `BM25 + embedding + reranker + validateur de preuve directe Qwen`
  - Autrement dit, on garde `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL récupéré constitue une preuve directement applicable au chunk de code actuel
  - La prochaine validation sera effectuée avec Qwen en testant 50 exemples pour chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, on répartira environ 50 échantillons entre des cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se différencient
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur de preuve directe Qwen accepte ou rejette le JSONL comme preuve réellement applicable au chunk de code
  - En procédant manuellement, la quantité de tests réels s’est avérée bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un chunk de code Godot, puis les données attendues `oui`/`non` pour `docs_chunks`, `api_mapping` et `label_prototypes`, on ajoute le prompt + le code de test + les 6 données, et on observe comment le modèle répond
  - Si ce n’est pas une fonction commune, il faut créer séparément du code pour Godot 3 et Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faudra consigner manuellement le résultat vrai/faux de chaque cas
  - Nous avons donc estimé qu’il était impossible de tout terminer en une journée, et nous avons limité l’objectif d’aujourd’hui à **5 items**
  - Après avoir complété les 5 items, nous passerons d’une simple augmentation du nombre de tests à une analyse préalable des schémas de réponses `oui`/`non` observés jusqu’ici
  - En pratique, nous avons traité 5 items sur les 50 prévus
  - Même avec seulement 5 items, nous avons constaté que le flux de réponses différait entre le JSONL généré à partir de Godot 3 et celui généré à partir de Godot 4
  - En particulier, pour du code avec des différences de version, le JSONL basé sur Godot 3 peut produire un `oui` lorsqu’on l’applique à du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement : le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/cible sont mélangées
  - Ainsi, les prochains tests ne se limiteront plus à vérifier si les 6 réponses sont simplement `oui`/`non`, mais distingueront d’abord s’il s’agit d’une syntaxe commune ou d’une différence de version, puis enregistreront séparément la **version de génération du JSONL** et la **version du code testé** dans les réponses brutes
  - Ce processus révèle qu’il ne suffit pas de modifier le prompt de validation ; il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création de JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange entre syntaxe commune, preuves spécifiques à Godot 3, preuves spécifiques à Godot 4 et preuves de migration bidirectionnelle
  - Par ailleurs, la conversion officielle Markdown → JSONL se poursuit ; à ce jour, environ 600 sur les 1 570 Markdown totaux ont été convertis en JSONL
- Document de suivi des tests : [Qwen Godot code JSONL correspondance de preuve test checklist](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Référence du schéma : [Schéma JSONL de test Qwen et son usage](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Mémo d’enquête : [Retriever alternative de recherche Mémo ChatGPT](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Document de décomposition à titre d’exemple : [Retriever document de décomposition d’alternative de recherche](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
- Documents détaillés par alternative : [A texte complet actuel](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) rédigé le 26, j’ai constaté un manque de cohérence dans le document entier  
  - Au lieu d’ajouter simplement du contenu, il me semble nécessaire d’élaborer, au 27, un nouveau document qui réorganise le même sujet  
  - J’ai donc créé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initialement rédigé contenait beaucoup de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées  
  - J’ai ensuite réorienté le document en fonction des retours du PR  
  - J’ai modifié la forme pour indiquer précisément, dans les entrées développées avec `# <chemin relatif>`, quel fichier et quelle ligne sont transmis au parseur AST  
  - En me basant sur des plages de lignes réelles, comme E020‑E034 dans `player.gd`, j’ai structuré le flux où une partie du texte passe à la recherche Retriever puis au jugement LLM  
  - Les chemins de fichiers servent uniquement au suivi ; la recherche Retriever ne reçoit que le `chunkText` du code/texte concerné, critère que j’ai réaffirmé
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même manière, sans traitement spécial, et les candidats de recherche sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la description du flux afin d’éviter que l’IA ne modifie les plages ou ne se perde dans des explications abstraites : il s’agissait de documenter comment l’entrée et la sortie se relient à chaque point  
  - Feuille de route : [Flux de suivi des lignes du source input à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux décrit, j’ai implémenté l’outil web **Source Flow Debugger**  
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement l’entrée du projet Godot  
  - L’entrée du projet, développée avec `# <chemin relatif>`, est re‑segmentée par fichier : les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs  
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`  
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et leur exclusion ainsi que la raison apparaissent à l’écran
- Ajout d’une interface de débogage par chunk  
  - Sous chaque chunk, j’ai placé les boutons **Recherche docs_chunks**, **Recherche api_mapping**, **Recherche label_prototypes**, **Validate JSONL**  
  - Au lieu d’une case à cocher globale, chaque recherche s’effectue directement sous le chunk concerné  
  - L’entrée du Retriever n’affiche que `{ "chunkText": "..." }`, en excluant le chemin du fichier, le numéro de ligne et le prompt  
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- En testant réellement le débogueur web, j’ai corrigé les problèmes suivants  
  - Suppression du chargement automatique d’un exemple de code Godot au démarrage de la page  
  - Vidage de la valeur de l’input d’upload au moment du clic afin que l’événement `change` se déclenche de nouveau même après un re‑upload du même fichier/dossier  
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques pour éviter que d’anciens scripts JS restent en cache  
  - Protection de l’appel `client.end()` afin que le nettoyage s’exécute en toute sécurité même si la création/connexion du client PostgreSQL échoue
- J’ai consigné le résultat de l’implémentation dans un document séparé avec captures d’écran  
- Journal d’implémentation : [Source Flow Debugger journal d’implémentation](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Capture : [Source Flow Debugger Godot écran d'analyse](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est considérée comme suffisamment réussie ; l’étape suivante sera de déterminer comment exécuter réellement la recherche en base de données  
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Il faut aussi définir, lors de la validation Qwen, comment juger la pertinence du JSONL par rapport au chunk actuel et décider de le conserver ou de le rejeter
- Avant d’ajouter la recherche DB, j’ai expérimenté avec GPT pour créer des JSONL pertinents ou non pertinents liés à un chunk Godot de démonstration, afin de tester les prompts de correspondance  
  - Au départ, la question « Ce JSONL contient‑il le code source correspondant ? Répondez uniquement oui ou non » produisait « oui » tant pour les JSONL pertinents que pour les non pertinents  
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à la chaîne SOURCE_CODE ou à l’appel d’API réel  
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes de LLM sur Godot, et en ne regardant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents donnent « oui », les non pertinents « non »  
  - Cette expérience a montré que l’étape de validation Qwen après la recherche DB doit d’abord vérifier : « Le JSONL trouvé contient‑il une preuve textuelle qui correspond directement au chunk actuel ? », plutôt que de se baser sur une similarité de sens « plausible »  
- Journal d’observation : [Journal d’observation de la sélection du dépôt de test basé sur l’état de collecte JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Journal d’observation : [JSONL Observation du prompt d'appariement de preuves](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je prévois de créer plusieurs ensembles de démonstration de chunks Godot avec leurs JSONL pertinents et non pertinents, afin de tester de façon répétée quels arguments Qwen utilise pour produire « oui » ou « non ».

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet le prompt et le code source au parseur AST  
  - Le prompt n’est pas destiné à l’analyse syntaxique AST, mais séparé en intention d’analyse et orientation du Retriever/LLM  
  - Le parseur AST reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source  
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier  
  - Le document rédigé aujourd’hui devra être revu demain. En particulier, il faut vérifier que les frontières entre fragment AST, chunk direct, requête Retriever et métadonnées de trace restent cohérentes dans le texte  
  - Feuille de route : [Flux de transmission du code source vers l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Dans le pipeline d’analyse du code source de Godot, j’ai réorganisé le rôle de `docs_chunks`, `api_mapping` et `label_prototypes`
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des morceaux d’AST/code et des invites, on élimine les preuves non pertinentes, puis on crée un JSONL de description.
  - `api_mapping` stocke les changements de noms de fonctions, de classes et de symboles entre Godot 3 et Godot 4.
  - `label_prototypes` conserve les modèles de transformation lorsqu’il ne s’agit pas seulement d’un changement de nom, mais d’une modification complète du mode d’utilisation, de la composition des arguments ou du schéma d’appel.
- J’ai structuré le processus d’analyse d’un projet GitHub ou du système de fichiers local par morceaux d’AST/code, en appelant le Retriever nécessaire puis en invoquant Qwen 3.6 à la demande
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif va dans `docs_chunks`, les changements de noms/symboles dans `api_mapping`, les changements de mode d’utilisation ou de schéma d’appel dans `label_prototypes`. Chaque catégorie est enregistrée en JSONL.
  - Les résultats de recherche du Retriever, la validation par LLM et le passage du Validateur sont stockés dans un flux JSONL/score DB.
  - Les colonnes, les méthodes d’agrégation et les étiquettes du score DB ne sont pas encore définies ; pour l’instant, il ne sert que de dépôt de résultats pré‑classification avant la catégorisation du système de fichiers.
  - À terme, le système de fichiers classifié servira de source pour concevoir le SFT et le DPO.
  - En documentant la méthode de classification LLM, j’ai constaté que, contrairement à la demande initiale, le LLM ne transmettait que les 3000 premiers caractères du Markdown. J’ai corrigé cela pour envoyer le Markdown complet.
  - Cette tâche a rappelé que la documentation n’est pas seulement un enregistrement, mais aussi une vérification du comportement réel du code.
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, j’ai observé que l’état précédent n’était pas réinitialisé et que la conversion reprenait là où elle s’était arrêtée.
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en relançant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.
  - Pour les longues conversions, il est nécessaire de configurer une alerte permettant de détecter rapidement l’arrêt ou l’indisponibilité du serveur RunPod.
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration locale PostgreSQL pour le classificateur RAG de la documentation officielle de Godot
  - Mise en place d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.
  - Les colonnes de charge utile de la base de données sont alignées avec les champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.
  - La colonne d’embedding reste vide ; l’index vectoriel réel sera créé après la confirmation des dimensions du modèle d’embedding, via une migration séparée.
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)
- Rétrospective du processus de conversion Markdown → JSONL et de l’injection dans la DB locale
  - Au lieu d’insérer directement le Markdown de la documentation officielle dans la DB, on le convertit d’abord en JSONL intermédiaire pour prévisualiser et valider.
  - Le résultat de la conversion est réparti entre `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL local.
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)
- Récit des raisons pour lesquelles le dépôt a d’abord été rendu public puis rendu privé, et réflexion sur la publication
  - L’insécurité quant à mon niveau actuel rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.
  - J’avais prévu de déployer un endpoint LLM local sur une instance Oracle Cloud 24 GB VRAM pour automatiser les revues PR via les workflows GitHub, mais la perte du compte Oracle Cloud et la complexité de la configuration RunPod ont conduit à reporter cette automatisation à plus tard.
- Travail restant aujourd’hui : convertir environ 1 500 fichiers Markdown de la documentation officielle en JSONL et les charger dans la DB locale
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de finir les 1 500 aujourd’hui.
  - Au moment du journal, environ 1 h 09 min ont permis de traiter 39 fichiers `done` + 4 `deferred`, soit 43 fichiers au total.
  - La vitesse moyenne est d’environ 1,6 min par fichier, ce qui donne une estimation de ~42 heures pour convertir les 1 570 fichiers.
- Prévisions pour demain et après‑demain (probablement pas de temps disponible) : plan de validation
  - Injecter les JSONL déjà générés dans PostgreSQL local et vérifier la recherchabilité.
  - Suivre le workflow décrit dans [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) : script Python → parseur AST → Retriever → JSONL de preuves → appel API Qwen 3.6, à petite échelle.
  - Vérifier ponctuellement comment Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai senti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent  
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller la référence globale  
  - J’ai conclu qu’il faut d’abord réorganiser l’architecture globale en une seule fois, puis concevoir séparément les architectures détaillées de chaque étape  
  - Le flux, de la collecte de données à la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE, sera découpé étape par étape et revu
- J’ai structuré le schéma du classificateur RAG de la documentation officielle Godot et son architecture dans le document principal de la feuille de route  
  - Définition des critères de conversion du Markdown source de `outputs/godot_docs_full/pages` en JSONL  
  - Documentation du brouillon des tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation  
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection de l’AST Parser, du Retriever, du Validator et de Qwen 3.6  
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné en rétrospective les questions posées à Qwen concernant la mise en œuvre du convertisseur Markdown → JSONL  
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la vérification du diff de conversion, la validation du schéma et le routage vers plusieurs tables  
  - Indication qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Rétrospective : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense pour éviter la collecte de données malveillantes lors du processus de collecte  
  - Le code ou la documentation générés par l’IA peuvent contenir des caractères ASCII transformés, des caractères Unicode confus, des caractères de contrôle invisibles, des chaînes obfusquées, etc. ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte  
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes/contaminées/obfusquées que de simplement accumuler beaucoup de données GitHub
- En raison d’un problème de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ 1 litre de café dans un café et aujourd’hui je me sens très mal, ce qui m’a empêché de coder correctement  
- J’ai supprimé tous les livrables de chunking/RAG produits le 17 juin comme référence de base  
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, livrables de catalogue/index/mapping v3/v3.1 supprimés  
  - Scripts de brouillon de chunking/post‑processing/validation ainsi que le premier brouillon de chat/index RAG également supprimés  
  - Le répertoire `work/godot_rag/` est laissé vide afin de ne pas prendre les livrables erronés comme référence
- J’ai consigné les raisons de ce nettoyage en rétrospective  
  - Le problème était d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle  
  - L’objectif de se baser sur l’ensemble de la documentation officielle Godot a dérivé vers un “MVP API clé” choisi arbitrairement par le LLM, avec des directions de codage dur et sur‑renforcées, ce qui a pollué le processus  
  - J’ai noté que, sans mon instruction, ChatGPT/Codex réduisait arbitrairement le périmètre ou supposait qu’une réponse était disponible avant la fin d’une étape, générant ainsi des livrables prématurés  
  - Lorsque les productions du LLM, les candidats regex, les références officielles et les règles approuvées par l’utilisateur se mélangent, ils ne peuvent plus servir de base fiable pour les labelliseurs/classificateurs RAG
- J’ai de nouveau noté les lacunes de l’architecture actuelle  
  - La couche d’analyse statique est faible  
  - Absence de validation basée sur l’AST/parseur GDScript  
  - Le graphe de dépendances du projet Godot est insuffisant  
  - La validation d’exécution/syntaxe est faible  
  - La taxonomie des labels reste grossière  
  - La distinction de provenance entre les productions du LLM et les réponses validées est insuffisante  
  - La conception de prévention des fuites de données et de la déduplication est faible
- La prochaine direction de travail sera réinitialisée sur l’analyse du source `godot_docs_full`  
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le contenu de `outputs/godot_docs_full/pages`  
  - Il faut vérifier comment les documents de référence de classe, de migration et de tutoriel sont structurés en Markdown  
  - En fonction de la structure de la documentation officielle Godot, nous redéfinirons quel niveau de chunk (page, section, membre d’API) utiliser  
  - Avant le chunking, il faut d’abord définir les critères du rapport de validation
- Rétrospective de développement : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un apprentissage Q&A simple mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - On estime qu’une simple instruction Q&A ne suffit pas à gérer des requêtes de type « crée une carte » à l’échelle d’un projet  
  - Un véritable agent de codage doit suivre une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Mots‑clés associés : `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Cas de référence : SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset  

- Documentation complète de la feuille de route du développement du LLM Godot sous forme d’images et de texte  
  - Flux global : `données → chatbot RAG de première phase → SFT → DPO → agent SWE`  
  - Découpage de la phase 0 (préparation) à la phase 6 (amélioration continue) : collecte/structuration des données, chatbot RAG de première phase, étiquetage des données, entraînement du modèle, développement de l’agent SWE, exploitation/re‑entraînement  
  - L’idée maîtresse : créer d’abord un chatbot RAG spécialisé dans la documentation Godot, l’utiliser pour étiqueter et transformer les données GitHub, puis étendre vers l’entraînement du modèle et l’agent SWE  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, le pipeline système détermine les étiquettes et la validation  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch  
  - Flux : base de données de mappage API, vecteur DB de la documentation officielle, DB de prototypes d’étiquettes → extraction de symboles, recherche, scoring d’étiquettes, assemblage/validation JSONL  
  - Les jeux de données cibles sont classés en 8 catégories : classification de version, mappage API, correction de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées  

- Note séparée sur le flux MVP menant du juge RAG Godot au modèle de codage Qwen 3.6  
  - Du document source `godot_docs_full.zip` à la première segmentation avec `chunk_docs.py`, en passant par le post‑traitement dédié à Godot et la mise en place d’une infrastructure de recherche locale  
  - Combinaison de Vector DB, Keyword Index, Reranker, API Mapping DB et Label Prototype DB pour que le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté ; le LLM ne fournit que du support de génération (code de correction, explications, exemples QA)  
  - Le premier SFT Qwen 3.6 se concentre sur le raisonnement Godot 4, la sortie de base GDScript et le refus des API Godot 3, puis évolue vers DPO et extension SWE  

- Résolution du problème de mise à jour du « grass » GitHub en ajustant les paramètres d’auteur/email Git  
  - Modification de la configuration globale : `yyeongjin <appsky1888@gmail.com>`  
  - Identification d’un mélange d’emails (localhost, Naver, noreply GitHub) dans les historiques `main` ; unification sous `yyeongjin <appsky1888@gmail.com>` et poussée vers le remote  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion à bord du bus en direction de Séoul sur le dataset/RAG pipeline de Godot 4  
  - Au départ, l’idée était de crawler la documentation officielle de Godot, de convertir les projets GitHub en formats `md` et `jsonl`, puis d’utiliser un chatbot RAG pour déterminer si le projet concernait Godot 3 ou 4  
  - Mais il est devenu douteux de pouvoir placer l’ensemble du contexte du projet et les extraits de documentation officielle dans le même contexte d’entrée du modèle  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend README, arborescence de répertoires, multiples fichiers `.gd`, scènes, chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par le RAG gonfle l’entrée, rendant plus crucial la sélection des fichiers et fragments pertinents que la simple accumulation de documents  

- Questionnement sur la forme du jeu de données Q/A  
  - Une requête du type « crée une carte » ne se résout pas forcément par un seul extrait de code ; elle implique l’analyse de la structure du projet, la vérification des assets, l’examen du style de code existant, la révision de la syntaxe Godot 4, la décision des fichiers à modifier, etc.  
  - Ainsi, il faut se demander si le dataset d’instructions doit contenir uniquement le code final ou également les étapes d’exploration et de décision  

- Anticipation d’un regain de poids Python lors du traitement par chunks  
  - Même en demandant « crée une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire ressortir les poids pré‑entraînés sur Python  
  - Il faut donc injecter fortement le contexte Godot 4 en tête de prompt et filtrer rigoureusement les réponses contenant du code Godot 3 ou des réponses de style Python lors du pré‑traitement des données  

- Synthèse du jour  
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’enjeu principal est de concevoir comment le modèle lit le contexte et prend ses décisions  
  - On prévoit de découper le contexte du projet selon fichiers/rôles/dépendances et d’inclure, le cas échéant, non seulement la réponse finale mais aussi le flux d’exploration et de jugement dans les données d’instruction  
  - Il sera nécessaire de renforcer la conception des prompts, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des enregistrements parfaits m’a en fait fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions des dix derniers jours, j’ai organisé les recherches et la conception d’architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté de faire tourner un modèle 9B sous WSL sur une machine RTX 3060
  - Mais les problèmes de vitesse de connexion réseau et de latence de réponse étaient sévères, et même la phase de réflexion avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérience locale
- Recherche du mode de collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - Le jeu de données de référence a été identifié comme [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) sur Hugging Face
  - Analyse via Gemini de la façon dont ce jeu de données a été créé
  - L’idée centrale consistait à fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd` et la structure du projet en un seul texte, puis à exploiter le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, l’utilisation d’indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` montre qu’il est possible de filtrer les langages peu courants sans fichier de dépendances JSON
- Visionnage d’une vidéo de fine‑tuning sur le langage de programmation ancien OPL pour comprendre le flux de fine‑tuning
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - J’ai constaté que la collecte du jeu de données et sa transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la collecte efficace de données de langages peu courants pour une version spécifique
  - La réponse indiquait que le jeu de données Godot consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de données Q&A pour l’entraînement d’assistants
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse avec un LLM puis les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, une requête du type « Conçois‑moi une carte » risquerait de produire une réponse centrée sur Python, largement apprise par le modèle
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité du contenu est orientée Python, ce qui le rend inadapté tel quel pour un entraînement dédié à Godot 4
  - Je me suis demandé s’il était possible d’obtenir des réponses Godot sans mention explicite de Godot, mais étant donné le poids important du modèle sur Python, il est préférable de fournir clairement le contexte « Godot » dans la question pour augmenter les chances d’une réponse correcte
- Consultation d’un senior de l’université sur les directions RAG et prompting
  - Au lieu d’injecter toutes les données dans le modèle, il a suggéré de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les données nécessaires, ce qui paraît plus réaliste
  - Le coût et le temps de ré‑indexation de gros volumes de texte étant élevés, il estime que, à ce stade, une architecture basée sur la recherche/prompting est plus appropriée que l’entraînement complet
- Conception d’une architecture initiale pour le modèle de codage spécialisé Godot
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération du jeu de données Q/R → entraînement du modèle`
  - Mais il est nécessaire de connaître en détail les changements de Godot 3 à 4 pour filtrer correctement et générer des réponses précises, sinon on risque d’inclure du code Godot 3, du code Python ou des API obsolètes dans les réponses
  - Cette réflexion a conduit à repenser l’architecture
- Proposition d’une structure où un chatbot RAG basé sur la documentation officielle est placé en amont pour la classification et la conversion des versions Godot 3/4
  - L’idée est de crawler la documentation de migration officielle et la documentation Godot 4, de créer un chatbot RAG, puis d’utiliser ce chatbot pour déterminer si les données collectées proviennent de Godot 3 ou 4
  - Ensuite, seules les données identifiées comme Godot 4 seraient transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les orientations SFT/DPO
  - En SFT, on peut créer des tâches telles que classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, rejet/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = réponse purement Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle Godot 4, les guides de migration Godot 3 → 4, la référence de classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total du modèle
- Demande de conseil supplémentaire à un senior sur le goulot d’étranglement I/O du disque dans le pipeline de stockage et d’entraînement
  - Il a recommandé de privilégier un traitement en lot pour l’entraînement, tout en traitant la collecte, le pré‑ et post‑processing des données de façon quasi‑temps réel
  - Lorsque le jeu de données dépasse un certain seuil, on peut lancer un apprentissage par renforcement ou un fine‑tuning basé sur des métriques, adoptant ainsi un traitement par lots guidé par les métriques
  - Le coût de ré‑indexation ne peut être éliminé complètement, donc la stabilité du pipeline de collecte et de transformation des données prime sur la latence d’entraînement
- Synthèse de la direction actuelle
  - Crawling de la documentation officielle pour créer une base de connaissances RAG centrée sur Godot 4
  - Collecte de projets Godot sur GitHub et fusion de README, structure du projet et fichiers GDScript par dépôt
  - Filtrage initial à l’aide du fichier `project.godot` et des différences de syntaxe Godot 3/4
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API obsolètes et la pertinence pour Godot 4
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraînement du modèle de codage Godot 4 avec des données SFT et DPO/Preference
- Rétrospective
  - Au cours des dix derniers jours, le désir de ne laisser que des résultats « parfaits » m’a empêché de consigner le processus
  - J’ai réalisé que les expériences échouées, les blocages et les changements de décision intermédiaires sont exactement ce qui alimente les orientations futures
  - Dorénavant, je privilégierai la consignation continue des essais et des raisonnements plutôt que la recherche d’un résultat parfait
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc nous prévoyons que Codex jouera le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se référera à la description documentée plutôt qu’à l’ouverture directe du PNG
- Via `web-search-mcp`, Qwen a étudié les candidats Reddit MCP et a ajouté [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Expérimentation visant à attacher le flux de recherche/investigation Reddit au MCP pour faciliter la recherche de cas communautaires ou de solutions liées à Godot
- Nous avons consulté le projet de référence pour exécuter facilement le modèle en local [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - Nous examinerons s’il peut servir de guide pour simplifier le déploiement du modèle sur GPU/local serveur
- Pour les expériences de fine‑tuning/formation, nous avons regardé [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Si, à l’avenir, nous accumulons des schémas de travail Godot ou des cas d’échec nécessitant une adaptation du modèle, nous envisagerons de l’utiliser
- `qwen2.5-coder` a donné des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp
  - Sous llama.cpp, l’appel d’outil de Qwen Code ne se connecte pas correctement, ce qui entraîne l’affichage de textes comme `<function=glob>`
  - Avec vLLM, la possibilité d’appels d’outil est plus élevée, mais dans nos tests actuels, aucune des deux configurations n’a abouti à une correction de code fiable
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet pour le réparer, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un outil de codage
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable de modifier réellement le code
- Nous explorerons davantage AlphaEvolve, mentionné par le coach, afin de décider s’il faut l’intégrer aux flux d’expérimentation/optimisation du projet
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de carte
  - Le travail principal de la journée a consisté à lancer Godot et à observer l’état de la carte
  - Le modèle n’a pas pu interpréter de façon fiable les images et les rendus, rendant difficile l’évaluation des améliorations de la carte
- Personnalisation du MCP de recherche web dans le dépôt privé
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et aux sorties souhaitées
  - Les autres outils que Qwen Code n’ont pas offert une expérience satisfaisante avec le MCP, ce qui a été frustrant
- Test comparatif Qwen Code, Codex, OpenCode
  - Qwen Code répète souvent les réponses et relance les plans
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images
  - Certains outils échouent en cours de planification, et les sous‑agents de recherche consultent le système de fichiers de façon inappropriée
- Expérimentation de modèles spécialisés Godot
  - Modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` exécuté sur RunPod
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Plusieurs modèles proposent des schémas de code antérieurs à la version actuelle de Godot, d’où l’essai d’un modèle spécialisé
  - Ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, il n’a pas été aussi fiable que prévu
- Rétrospective de l’utilisation des outils IA
  - Sans réglage fin, Qwen Code semble reproduire les mêmes problèmes quel que soit le modèle utilisé
  - Le travail Godot nécessite une validation visuelle de l’exécution pour être considéré comme terminé
  - J’ai l’impression que ce domaine ne correspond pas à mes forces
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’essayer le fine‑tuning
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code
  - Alignement du workflow `.github` et du chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`
  - Le répertoire `.qwen` étant ignoré, il a été ajouté de force avec `git add -f .qwen`
  - Vérification de la configuration des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi
  - Le garde‑repository dédié à `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon le référentiel actuel
- Documentation de l’intégration de l’API Qwen auto‑hébergée sur RunPod
  - Les secrets GitHub Actions requis sont `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des PAT GitHub, pas des clés d’API modèle
- Nettoyage CI
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`, donc garder le CI d’origine entraînerait des échecs
  - Le « Idea World CI » a été simplifié à `npm ci` + `npm run lint` pour correspondre au dépôt actuel
  - Après la PR #3, le lint le plus récent a été validé, la revue manuelle Qwen PR a réussi, puis le squash‑merge a été effectué
- Investigation du MCP de recherche web
  - Vérification de `web-search-mcp` qui propose les moteurs `bing`, `brave`, `duckduckgo`
  - Référence : https://github.com/mrkrsl/web-search-mcp
  - Prévu de forker plus tard pour adapter le format des résultats de recherche au flux Qwen Code
- Problème découvert avec le modèle Qwen 3.6
  - Interprétation erronée d’une synchronisation de workflow `.github` comme une simple copie de fichiers `.qwen`
  - Confirmation que toute synchronisation de répertoire doit d’abord vérifier les diff source/cible
  - La capacité à rechercher des résultats web s’est améliorée, mais l’interprétation de ces résultats dans le contexte de travail du code nécessite une validation supplémentaire
- À 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires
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
  - Correction du `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications passées (5/5 ✅)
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
