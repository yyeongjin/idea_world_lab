<!-- multilingual-docs: source=README.md lang=fr hash=ba164f2e360bf7dc143866d83e4bcf3cd9963ed5df04b606215da23c98aa875c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Un laboratoire personnel expérimentant et documentant Godot, la collecte de données, la création d'outils pour créer `idea_world`.

## Direction du dépôt

Au départ, le dépôt était destiné à créer des jeux. Je voulais reproduire dans un jeu des scènes que j’aurais aimé vivre dans la réalité, comme une simulation d’agriculture.

Aujourd’hui, le but s’est élargi : mieux comprendre Godot, créer des outils pour expliquer, corriger et transformer le code Godot. Au final, je veux aussi créer le `idea_world` que j’imagine, en m’appuyant sur ces expériences et ces outils.

Ainsi, ce dépôt ressemble davantage à un `idea_world_lab`. Ce n’est pas simplement un endroit où l’on laisse passer les idées, mais un espace de travail où l’on consigne les expériences, les rétrospectives, l’architecture, la collecte de données, la préparation de l’apprentissage de modèles et les orientations de développement de jeux, au fur et à mesure.

Ce n’est toutefois pas un dépôt qui doit ressembler à un produit fini. Il inclut les expériences qui ont échoué et les décisions hésitantes, afin de laisser une trace de ma façon de penser et d’ajuster les choses.

## Nature du projet

Je ne veux pas que ce projet se limite à un simple exemple RAG tiré de la documentation Godot. Je collecte des ressources basées sur la documentation officielle, je préserve le texte original, je sépare les rôles des tables, j’associe les preuves, j’ajoute des validateurs et je consigne le flux de production en vérifiant les échecs avec un débogueur.

Les documents officiels Godot et les assets externes présents dans le dépôt respectent leurs licences d’origine et sont clairement indiqués. Tout le reste – rétrospectives, diagrammes, captures d’écran, flux de validation, ordre d’explication, notes de conception d’outils – est du travail original.

Ce projet ne cherche pas à monopoliser le concept abstrait de RAG. Il s’agit d’apprendre et de partager au sein de l’écosystème open‑source, tout en conservant clairement les sources et le contexte des échecs et des flux de conception que j’ai vécus.

Les licences et les sources externes sont répertoriées séparément dans [LICENSE](LICENSE) et [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Le jeu que je voulais à l’origine

Le premier jeu qui m’est venu à l’esprit était une simulation d’agriculture. Je voulais recréer dans un jeu la sérénité ressentie dans *Stardew Valley*, le calme d’une ferme, une vie difficile à vivre immédiatement dans la réalité.

Aujourd’hui, je travaille d’abord sur les modèles et les outils Godot qui permettront de créer ce jeu plus efficacement. Ce n’est pas que la direction a disparu, mais qu’elle s’est élargie en travaux préparatoires pour le jeu.

## Centres d’intérêt actuels

- Collecte de la documentation officielle Godot et conversion en JSONL
- Compilation des justifications pour la migration de Godot 3 → Godot 4
- Conception d’un jeu de données pour l’explication / la conversion du code Godot
- Expérimentations sur les flux d’appels Retriever, Validator, LLM
- Création d’outils et de modèles réutilisables plus tard dans la production de jeux

## Flux de développement / automatisation

- **LLM** : Expérimentation basée sur Qwen 3.6 35B. Validation du flux de classification de la documentation Godot, d’explication de code et de génération de données de migration
- **AI PR review** : En plus de l’application GitHub CodeRabbit, j’ai importé le workflow qwen‑code et l’ai personnalisé pour laisser des commentaires de PR
- **AI PR review API** : Après un premier arrêt pour des raisons de coût, j’ai changé de voie en utilisant openai/gpt‑oss‑120b:free via le tier gratuit d’OpenRouter, puis j’ai repris les essais
- **Static CI** : GitHub Actions + ESLint
- **Score du code** : Évaluation automatique CodeFactor A~F
- **Assets** : Analyse d’assets gratuits/CC0 tels que Sprout Lands, FarmLands, SpriteCook, Kenney

## Journal de développement

<details open>
<summary>Juillet 2026</summary>

### 23 juillet 2026

- Modifié la page d’accueil du domaine pour qu’elle ne ressemble plus à une archive de date récente dans les résultats de recherche, mais qu’elle affiche une page fixe lisant l’introduction du README
- Organisé les données structurées du nom du site, le canonical, les hreflang par langue et le favicon à la racine du domaine afin que la provenance et l’identité du site soient plus claires dans les résultats de recherche
- Exclu les archives de date de l’indexation et du sitemap, et fait en sorte que chaque article individuel génère automatiquement des métadonnées de recherche à partir du titre, de la catégorie et du résumé du texte
- Ajouté un script d’audit des métadonnées de recherche qui examine les 9 langues, tous les articles individuels et le sitemap sans enregistrer manuellement chaque chemin de document
- Séparé le déploiement de production Vercel du travail de traduction sur Mac auto‑hébergé, et fait exécuter le processus depuis les GitHub‑hosted Actions
- Déployé immédiatement la branche `main` lorsqu’elle ne contient que du code, et, si le README ou la documentation change, construit et déploie automatiquement la dernière `main` après la fin du pipeline de traduction multilingue
- Re‑vérifié le SHA‑256 de 1 570 fichiers Markdown originaux et de trois tables SQLite avec FTS5, puis testé la recherche JSONL réelle avec des requêtes générées automatiquement à partir du contenu des enregistrements
- Les échantillons dynamiques `docs_chunks` (60), `api_mapping` (60) et `label_prototypes` (2) ont tous été retrouvés en première position BM25 ; le seul `api_mapping` avec un SHA‑256 mal déclaré a été exclu des candidats de recherche
- À partir du commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` du dépôt MIT `godotengine/godot-demo-projects`, j’ai importé le projet `2d/hexagonal_map` et, dans le GUI Source Flow Debugger, découpé 6 fichiers réels en 134 chunks pour tester la recherche SQLite JSONL
- Vérifié que les preuves « Manually editing project.godot », le déplacement 2D et `CharacterBody2D`, ainsi que le chunk de scène `TileMapLayer` apparaissent dans les résultats supérieurs
- Amélioré la table de structure pour qu’elle exclue les enregistrements ne contenant que des motifs négatifs ou des mots génériques fragmentés, et ne renvoie que les `source_api`, `target_api` ou preuves de prototype correspondant exactement aux chunks originaux
- L’endpoint Qwen était temporairement suspendu, donc ce run n’a testé que les résultats de recherche SQLite ; les nouveaux tests de version Qwen seront repris après la réouverture de l’endpoint
- Comme `record_embeddings` est à 0, j’ai validé la recherche lexicale/BM25 SQLite ; le flux complet F‑strategy E2E reliant embedding, reranker et le validateur Qwen sera vérifié après la création réelle de l’index
- Rétrospective : [docs/retrospectives/2026-07-23.md](docs/fr/retrospectives/2026-07-23.md)

### 21 juillet 2026

- Markdown → JSONL Converter a permis de convertir jusqu’à 1 422 sur 1 550 documents officiels en JSONL
- Exécution continue du `Qwen Validation Debugger` du test 46 au test 50, avec vérification du code généré, de l’inspection des moteurs Godot 3/4 et des résultats de validation JSONL
- Le journal de débogage du test 50 indique que le code commun et la validation JSONL sont terminés, tandis que le chargement dynamique des ressources de scène 48 crée un chemin de ressource fixe inexistant, ce qui entraîne un refus continu lors de l’inspection du moteur
- Lors des nouvelles tentatives, le diagnostic du moteur précédent est transmis et le débogueur est amélioré pour utiliser un seed stable différent à chaque tour de génération, sans enregistrer manuellement la syntaxe ou les réponses par élément
- Le JSONL actuel du collecteur 8501 est chargé dans `outputs/godot-rag-sqlite/godot-rag.sqlite3` et les 1 570 URL, domaines et SHA‑256 d’origine du fichier `pages.zip` sont comparés aux sources des enregistrements
- SQLite est configuré avec les tables `docs_chunks`, `api_mapping`, `label_prototypes`, la provenance des documents et un index de recherche FTS5, permettant de créer à nouveau un instantané avec le même builder avant la fin de la collecte
- Après comparaison du dump SQLite et de la base vectorielle avec le JSONL destiné à Git, les enregistrements originaux et leur provenance sont conservés, et un fichier SQLite autonome est choisi pour la régénération et le partage sans serveur supplémentaire
- Au départ, SQLite n’était ajouté qu’en tant que livrable à pousser sur Git, tandis que la stratégie F du Source Flow Debugger continuait d’utiliser PostgreSQL, créant ainsi un problème de cohérence entre les deux bases
- Pour éliminer la double gestion, les données de référence et le dépôt d’exécution de la stratégie F sont unifiés dans un seul SQLite engagé, et les paramètres de connexion ainsi que le chemin de migration de PostgreSQL sont supprimés
- Les candidats BM25 sont lus depuis SQLite FTS5, puis calculés en Node avec Okapi BM25 ; les embeddings sont stockés dans `record_embeddings` du même SQLite avec le modèle, la dimension, le SHA‑256 du contenu de l’enregistrement et le vecteur Float32, afin de ne ré‑indexer que les enregistrements modifiés
- Le Source Flow Debugger vérifie directement la révision du SQLite engagé, le nombre d’enregistrements et le nombre d’embeddings, et les vecteurs stockés sont recherchés en Node via la similarité cosinus
- Les dumps de bases vectorielles dépendent du modèle d’embedding, de la dimension et de l’implémentation de l’index, ils ne sont donc pas traités comme données de référence séparées, mais comme des index dérivés recréés au besoin dans le même SQLite

### 18 juillet 2026

- Markdown → JSONL Converter a converti jusqu’à 1 383 sur 1 550 documents officiels en JSONL
- La stratégie F reliant `BM25 + embedding + reranker + Qwen direct‑evidence validator` a été configurée dans le Source Flow Debugger
- Ajout de la migration du schéma de recherche PostgreSQL et du script d’indexation des embeddings, permettant de visualiser les candidats de recherche et les résultats du reranker dans le débogueur
- Tests E2E de données synthétiques du `Qwen Validation Debugger` du test 36 au test 45
- Les candidats de code commun doivent passer toutes les inspections du moteur Godot 3/4 pour rester communs ; sinon ils sont séparés par version
- Le code généré ainsi que les JSONL `docs_chunks`, `api_mapping`, `label_prototypes` sont inspectés directement dans chaque chunk, en vérifiant que les résultats attendus de la validation croisée Godot 3/4 correspondent aux réponses réelles
- Les JSONL non pertinents sont générés à partir d’éléments de test où le chevauchement des tokens de titre est minimal, et les commentaires explicatifs et symboles de justification absents du code sont désormais rejetés lors de l’inspection structurelle
- Même si la documentation d’API inclut des descriptions d’arguments, l’inspection se base sur les identifiants et la structure d’appel du code cible
- Aucun prompt ne contient directement la syntaxe ou les réponses par élément ; seules les structures observées dans le code généré et le JSONL servent de critère d’inspection
- Rétrospective : [docs/retrospectives/2026-07-18.md](docs/fr/retrospectives/2026-07-18.md)

### 17 juillet 2026

- Markdown → JSONL Converter a converti jusqu’à 1 328 documents officiels en JSONL
- Création d’un favicon
- Amélioration de l’algorithme SEO
- Rétrospective : [docs/retrospectives/2026-07-17.md](docs/fr/retrospectives/2026-07-17.md)

### 15 juillet 2026

- Aujourd'hui, j'ai travaillé dans le bus qui monte à Séoul.
- En me basant sur le document d'analyse du code `Qwen Validation Debugger` rédigé le 13 juillet, j'ai revu depuis le début la classification, la génération de code composite, la création de JSONL et le flux de validation.
- En analysant, j'ai identifié les problèmes suivants :
  - L'explication de l'étape de classification `common`/`separate` était directement reprise dans l'entrée de génération de code, ce qui pouvait introduire une syntaxe de version incorrecte comme base factuelle pour l'étape suivante.
  - Le code composite généré n'était pas vérifié pour savoir s'il était correctement analysé par le moteur Godot, de sorte que du code propre à Godot 4 pouvait se retrouver dans du code Godot 3 et passer à l'étape suivante.
  - Il était difficile de garantir que les codes générés indépendamment pour chaque version conservaient les mêmes fonctions, flux d'entrée, cibles et résultats.
  - Le type de champ et la structure imbriquée des réponses JSONL n'étaient pas suffisamment restreints, ce qui pouvait produire des formes différentes du schéma existant.
  - La génération de JSONL négatif pouvait inclure le code actuel, entraînant le modèle à réutiliser directement les preuves du code actuel.
  - Lorsque les slots étaient d'une version différente ou qu'aucune preuve directe préalable n'existait, le modèle pouvait produire un « oui » erroné.
  - Les limitations de nouvelles tentatives et les contraintes de réponses structurées étaient insuffisantes pour distinguer HTTP 429, 502, 503, 504, les fermetures de connexion et les dépassements de délai.
- Plutôt que de corriger uniquement des parties du prompt, j'ai estimé qu'il fallait reprendre le flux fondamental, et j'ai rédigé un nouveau document définissant l'ordre d'entrée, de génération, de vérification, de schéma et de jugement pour les données synthétiques E2E.
- J'ai reformulé l'objectif du `Qwen Validation Debugger` : vérifier l'E2E avec des données synthétiques avant de créer le récupérateur et le validateur réels.
- J'ai séparé les résultats de classification de l'entrée de génération de code composite afin que les explications du modèle de classification ne se mélangent pas avec la génération de code Godot 3/4.
- J'ai amélioré le processus pour que le code composite généré soit immédiatement testé avec `--check-only --script` du moteur Godot 3/4, et non laissé uniquement au jugement autonome de Qwen.
- J'ai modifié la génération de JSONL négatif pour qu'il ne copie pas le code actuel, en sélectionnant dynamiquement d'autres éléments de test et en vérifiant après génération si des preuves directes se chevauchent.
- J'ai ajouté une validation du schéma JSONL existant (champs obligatoires, types, enum, présence de champs supplémentaires) et j'ai déplacé les jugements pouvant être déterminés uniquement à partir de la version et de la preuve textuelle directe avant l'appel du modèle.
- Conception et journal de test : [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/fr/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- J'ai relié le domaine `ideaworldlab.com` acheté chez Cloudflare au projet Vercel, complété la vérification DNS et l'émission du certificat HTTPS.
- J'ai configuré la base SEO/GEO afin que les pages extraites du README et de la documentation soient automatiquement reflétées dans les balises canonical, hreflang, sitemap, robots, Open Graph et JSON‑LD, sans devoir les enregistrer manuellement.
- J'ai enregistré un sitemap dynamique incluant le coréen, l'anglais, le japonais, le chinois, le portugais (Brésil), l'espagnol, le français, l'allemand, le russe et `x-default` dans Google Search Console, et confirmé que 1 074 pages de `ideaworldlab.com` étaient reconnues correctement.
- J'ai inscrit le site sur Google, Bing, Naver et Yandex.
- Baidu a été exclu car l'inscription nécessite un numéro de téléphone et des informations régionales chinoises.
- Rétrospective : [docs/retrospectives/2026-07-15.md](docs/fr/retrospectives/2026-07-15.md)

### 13 juillet 2026

- Avec le convertisseur Markdown → JSONL, j'ai porté le nombre de documents JSONL collectés de 1 260 à 1 281.
- J'ai poursuivi l'enregistrement avec le `Qwen Validation Debugger` de l'entrée 33 à l'entrée 35.
- L'inscription aux moteurs de recherche, la modification du programme de débogage, la fatigue et le mécontentement du design du site se sont cumulés, entraînant un burnout prononcé et le besoin de changer d'espace de travail et de méthode.
- Pour distinguer si le problème du `Qwen Validation Debugger` venait du prompt, du code ou de la génération, j'ai rédigé un document d'analyse de la structure du code : [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/fr/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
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

- Avec le convertisseur Markdown → JSONL, nous avons fait passer le nombre de documents JSONL collectés de 1180 à 1230.
- Le pipeline de traduction multilingue a pris plus de retard que prévu, ce qui montre qu’il peut falloir beaucoup de temps pour atteindre la stabilisation.
- Nous avons testé le pipeline de synchronisation des documents multilingues dans un dépôt privé, et les critères que nous avons établis sont les suivants.

Critères de structure des documents :

- Le document coréen sert de document de référence.
- Les documents multilingues sont placés sous la forme `docs/<lang>/…`.
- Les sous‑chemins qui se trouvaient directement sous `docs/` sont considérés comme des documents de référence coréens et sont déplacés sous `docs/ko/...`.
- Les codes de langue ne sont pas des codes arbitraires comme `jp` ou `ch`, mais des codes standards tels que `ja`, `zh`, `pt-BR`.
- Le `README.md` à la racine reste le document racine.
- La traduction du README est également traitée à partir de la racine.
- Les modifications du `README.md` ne doivent pas être propagées à tort comme des modifications de fichiers dans `docs/`.
- Les dossiers de langue existants comme `docs/en`, `docs/ja` ne doivent pas être imbriqués comme `docs/ko/en`.
- Lors des tests de fichiers compressés, seuls le `README` et le dossier `docs` sont extraits et pris en compte.

Critères pour les liens et les chemins :

- Les liens dans le README et dans les docs sont adaptés à la langue cible. Par exemple, le lien `docs/ko/...` du README coréen devient `docs/en/...` dans le README anglais.
- Les chemins relatifs entre les documents internes aux docs sont également adaptés à la langue cible.
- Les chemins d’image, les liens de sous‑répertoire et les chemins relatifs ne doivent pas se casser pendant le processus de traduction/synchronisation.
- Les liens de langue du README doivent être présentés de façon à ce que l’utilisateur ait l’impression de passer ou de basculer vers le document dans la langue choisie.

Critères de synchronisation automatique :

- Lorsqu’un fichier est ajouté dans `docs/ko`, un fichier correspondant est créé dans les autres langues.
- Lorsqu’un fichier est supprimé dans `docs/ko`, le fichier correspondant est également supprimé dans les autres langues.
- Lorsqu’un fichier spécifique de `docs/ko` est modifié, seul le fichier correspondant dans les autres langues est marqué pour regénération.
- On ne traduit pas tout le projet à chaque fois depuis le début.
- Les langues/fichiers déjà traduits avec succès ne sont pas retraduits.
- En cas d’échec, les livrables déjà réussis ne sont pas supprimés.
- Seuls les fichiers en échec sont retirés et seront recréés lors de la prochaine exécution.
- Les dossiers de langue déjà corrects, déterminés par comparaison du nombre de fichiers ou par un simple fichier de version, sont ignorés.
- Les fichiers de version utilisent une forme simple comme `v1` ou un nombre, plutôt que des JSON/hash complexes.

Critères de traitement de la traduction :

- La traduction est testée avec l’API réelle.
- Aucun traitement « mock » de succès n’est utilisé.
- La taille des chunks est définie en fonction des limites officielles de contexte/sortie du modèle.
- Il est plus important de tronquer la sortie de traduction pour qu’elle ne dépasse pas `max_tokens` que le contexte d’entrée.
- Chaque chunk est vérifié immédiatement après traduction.
- Les zones qui échouent lors de la vérification immédiate sont placées dans une file d’attente.
- Les zones en échec sont découpées davantage (augmentation de la profondeur) avant d’être retraduites/re‑vérifiées.
- On évite une structure où l’on ne vérifie qu’une seule fois à la fin après avoir concaténé tous les chunks.

Critères de vérification :

- Vérifier que le texte coréen n’est plus présent dans le résultat de traduction.
- Vérifier que les espaces superflus ont disparu.
- Vérifier que la structure Markdown est conservée.
- Vérifier que les fences de code, les liens, les images et les en‑têtes sont préservés.
- Pour les langues comme le chinois, dont la longueur diminue, on ne se base pas uniquement sur la comparaison de longueur.
- Lire le livrable final pour s’assurer qu’il n’y a pas d’anomalies par rapport à l’original.

Critères pour les journaux d’échec :

- Distinguer les causes d’échec telles que `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, réponses vides, etc.
- Consigner dans le journal les en‑têtes de réponse, le corps de réponse, le temps écoulé, le nom du modèle, la taille de l’entrée et la consommation de tokens.
- Un seul échec ne doit pas interrompre tout le pipeline ni faire disparaître les livrables.
- En cas d’échecs répétés, analyser d’abord la cause.

Critères d’utilisation de l’API NVIDIA :

- Le pipeline de traduction est testé en se basant sur l’API NVIDIA.
- `gpt-oss-120b` accepte un contexte d’entrée allant jusqu’à 128 k, mais la politique de l’API NVIDIA limite la sortie à environ 4096 tokens.
- Même si l’on peut fournir de gros blocs d’entrée, la limite de sortie peut tronquer la traduction ; le critère réel est donc la restriction de sortie à 4096 tokens.
- On tente jusqu’à 40 appels par minute, avec une politique d’attente/re‑essai en cas d’erreur.

Critères de codage en dur :

- Utiliser des règles structurelles telles que `docs/<lang>`, marqueurs, expressions régulières de liens, parsing des fences de code, etc.
- Ne pas remplacer ou supprimer arbitrairement des mots spécifiques.
- Ne pas supprimer arbitrairement `example.com`.
- Ne pas enregistrer chaque fichier de documentation individuellement par son chemin.
- Ne pas forcer la substitution de tournures ou de mots spécifiques.

Critères opérationnels :

- Examiner à la fois les GitHub Actions et les runners auto‑hébergés sur Mac.
- Même sur Mac, le flux doit se terminer par un commit/push automatique après la fin.
- Offrir une visibilité similaire à GitHub Actions sur l’avancement.
- Permettre de voir dans les logs quels langages/fichiers/chunks sont en cours de traitement.
- Consigner clairement le nom de branche, l’URL du run, la cause de l’échec et le pourcentage d’avancement.

En dehors de la traduction, nous avons récemment découvert un document intéressant.

- Voir le fichier [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- On peut appeler l’API avec `curl` sans clé et obtenir une réponse texte, ainsi qu’une génération d’image.
- Cela pourrait permettre d’expérimenter légèrement sans créer de clé API ni s’inquiéter de facturation.
- Nous avons d’abord développé quelque chose d’amusant avec cela, et nous prévoyons de le publier plus tard après l’avoir davantage testé.

- Nous avons réorganisé la structure des slots JSONL de séparation de version du **Qwen Validation Debugger** :
  - `docs_chunks` sert de justification de code, donc nous conservons des slots distincts pour le code Godot 3 et le code Godot 4.
  - Au lieu de créer séparément des JSONL `api_mapping` et `label_prototypes` pour Godot 3 et Godot 4, nous les combinons en un seul JSONL de justification de conversion `3 → 4`.
  - Les valeurs attendues pour la validation du JSONL de conversion `3 → 4` sont : code Godot 3 = « oui », code Godot 4 = « non ».
  - Les valeurs attendues pour le JSONL de conversion non liée sont : les deux codes Godot 3 et Godot 4 = « non ».
- Rétrospective : [docs/retrospectives/2026-07-10.md](docs/fr/retrospectives/2026-07-10.md)

### 8 juillet 2026

- Avec le **Markdown → JSONL Converter**, la collecte de documents officiels au format JSONL est passée de 1 074 à 1 180.
- Au petit matin, j’ai travaillé avec un·e camarade de SSAFY et nous avons discuté de philosophie de l’IA, d’astronomie et de diverses hypothèses ; j’ai eu l’impression que ma pensée s’est largement élargie.
- En conversant avec ce·tte camarade de SSAFY sur le thème « L’IA ne serait‑elle pas identique à l’humain ? », nous avons comparé l’apprentissage de l’IA à celui de l’humain.
  - Le processus par lequel un bébé apprend le monde à travers la vue, l’ouïe, l’odorat, etc., ressemble à du **SFT**, et le fait que les parents corrigent les répétitions pourrait être vu comme du **DPO**.
  - Si l’on créait une simulation d’IA, on pourrait y inclure une IA infantile, une IA entraînée, des événements de descendance/extinction/naissance, ainsi que des événements naturels comme la formation de la Terre, l’évolution, les impacts d’astéroïdes ou les séismes.
  - Si toutes les IA partageaient la même philosophie et les mêmes règles de sécurité, elles convergeraient vers la moyenne ou s’effondreraient ; il faudrait donc un écosystème d’IA avec des philosophies et des capacités différentes.
  - Le déclin de la mémoire ou la démence chez les personnes âgées peut être comparé aux hallucinations de l’IA, et la tenue d’un journal, la lecture ou la compréhension du contexte ressemblent à un apprentissage continu et à une correction de mémoire pour l’humain.
- J’ai rapidement consulté les ressources partagées par le·la camarade de SSAFY :
  - [Docusaurus Playground](https://docusaurus.io/docs/playground) : page permettant d’essayer directement le site de documentation Docusaurus dans le navigateur.
  - Article **Meta Astryx** de DesignCompass : article sur le système de design basé sur React + StyleX publié par Meta. Il était intéressant de voir qu’il était conçu pour être compris et utilisé facilement par les agents de codage IA.
- Le **README** s’agrandit, et j’ai constaté que la revue de PR de Qwen pouvait ne pas saisir le contexte réel du code parce qu’elle était occupée à lire le texte du README.
- J’ai modifié le workflow **Qwen PR Review** pour exclure `README.md` des entrées de revue.
- Avec le **Qwen Validation Debugger**, j’ai poursuivi l’enregistrement de l’item 23 jusqu’à l’item 32.
- Rétrospective : [docs/retrospectives/2026-07-08.md](docs/fr/retrospectives/2026-07-08.md)

### 7 juillet 2026

- En traduisant hier, une idée m’est venue : et si je publiais mes rétrospectives, mes échecs et mes processus de réflexion sur Vercel comme neuf sites multilingues ?
- Pour l’instant, ce n’est qu’une note d’idée, à envisager après l’intégration d’un programme de traduction.
- Avec le **Markdown → JSONL Converter**, la collecte de documents officiels est passée de 1 040 à 1 074.
- Le **Qwen Validation Debugger** a été utilisé de l’item 22 à l’item 23 uniquement.
- Rétrospective : [docs/retrospectives/2026-07-07.md](docs/fr/retrospectives/2026-07-07.md)

### 6 juillet 2026

- J’ai décidé de créer un modèle Godot et, à partir de celui‑ci, de développer des jeux ; chaque jour, je consignerai les mots‑clés dans [docs/story/README.md](docs/fr/story/README.md).
- Avec le **Markdown → JSONL Converter**, la collecte est passée de 950 à 1 040 documents.
- Le **Qwen Validation Debugger** a continué l’enregistrement de l’item 10 à l’item 22.
- J’ai tenté de faire tourner le système de traduction via un workflow GitHub, mais les limites de quota et le temps de traitement élevé m’ont poussé à le lancer localement sur mon MacBook. Cependant, lors de la traduction par morceaux, il arrive parfois d’obtenir des réponses vides, ce qui a temporairement retardé le déploiement.
- Rétrospective : [docs/retrospectives/2026-07-06.md](docs/fr/retrospectives/2026-07-06.md)

### 5 juillet 2026

- Après avoir appliqué une licence stricte le 4 juillet, j’ai eu du mal à dormir et mon esprit était agité, alors j’ai fait le point.
- J’ai créé le dépôt **idea_world** comme un espace de loisir, mais je trouve que le texte d’avertissement fort ne correspond pas vraiment à la nature du dépôt.
- Cette réflexion m’a incité à rédiger une rétrospective.
- Avec le **Markdown → JSONL Converter**, la collecte est passée de 850 à 950 documents.
- La plupart des modèles d’endpoint gratuit de NVIDIA semblent limités à environ **max_tokens = 4096**, ce qui a été confirmé lors des tests du pipeline de traduction.
- Rétrospective : [docs/retrospectives/2026-07-05.md](docs/fr/retrospectives/2026-07-05.md)

### 4 juillet 2026

- Attaché à mon travail, j’ai créé un fichier de licence pour protéger le code, la documentation et les données du dépôt.
- La licence racine s’applique à mon œuvre originale, tandis que la documentation Godot et les assets externes conservent leurs licences d’origine ; j’ai ajouté une mention séparée dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- À l’époque, je craignais fortement que mon travail soit re‑emballé sous un autre nom, mais le 5 juillet j’ai décidé de modérer le ton et de recentrer le texte sur les sources et les mentions légales.
- Je prévois bientôt une grande opération de nettoyage : regrouper roadmap, rétrospectives, journaux d’observation et notes d’implémentation en un seul document volumineux.
- En m’inspirant du flux de traduction de la documentation officielle de GitHub, j’ai placé temporairement des liens multilingues du README dans neuf langues :
  - anglais, coréen, japonais, chinois simplifié, portugais brésilien, espagnol, français, allemand, russe.
- Le pipeline de traduction testé le 3 juillet fonctionnait correctement pour quatre langues ; l’étendre aux neuf langues nécessitera des tests supplémentaires.
- Rétrospective : [docs/retrospectives/2026-07-04.md](docs/fr/retrospectives/2026-07-04.md)

### 3 juillet 2026

- Via les Reels d’Instagram, j’ai découvert que NVIDIA propose des modèles API sur `https://build.nvidia.com/models`.
  - Au moment d’aujourd’hui, le filtre **Free Endpoint** répertorie 78 endpoints gratuits.
  - Il faut vérifier la portée réelle de l’offre gratuite, les limites d’appels et les conditions d’utilisation propres à chaque modèle.
  - J’examinerai comment intégrer ces endpoints dans le flux de traitement de la documentation et des données Godot.
- Étant donné la quantité croissante de documentation, je prévois de mettre en place un système de traduction automatique :
  - D’abord, il faut concevoir un flux permettant de traduire la documentation officielle, les rétrospectives et les spécifications en plusieurs langues.
  - Ce flux automatisé est déjà testé dans un dépôt privé.
  - Le pipeline de traduction utilisant les API de modèles gratuits de NVIDIA fonctionne partiellement grâce aux secrets du workflow GitHub.
  - Une fois stabilisé, il sera déployé, même si la traduction et la synchronisation restent assez longues.
- Avec le **Markdown → JSONL Converter**, la collecte est passée de 737 à 850 documents.
- Le **Qwen Validation Debugger** créé le 30 juin a validé les items 1 à 10 sur 50 tests :
  - Au premier item, le système a considéré comme « oui » une autre description de code dans `docs_chunks` comme preuve directe.
  - Aux items 3, 4 et 7, des justifications de migration de Godot 3 ont été acceptées comme « oui » même lorsqu’elles apparaissent dans du code Godot 4.
  - Au item 8, un candidat `docs_chunks` sur un sujet similaire a été accepté comme « oui » malgré une divergence avec le code réel.
  - Au lieu de bloquer certaines chaînes, nous orientons l’amélioration du prompt de validation afin qu’il évalue plus précisément la relation entre le code actuel et les candidats JSONL.
- Rétrospective : [docs/retrospectives/2026-07-03.md](docs/fr/retrospectives/2026-07-03.md)

### 2 juillet 2026

- Aucun rétrospective séparée
- Conversion du document officiel en JSONL avec le convertisseur Markdown → JSONL, passage de 655 à 737 entrées collectées
- Pour le moment, je prévois de publier chaque jour de courts rapports de collecte plutôt que de grandes implémentations
- La collecte n’est effectuée que lorsque RunPod est lancé

</details>

<details>
<summary>Juin 2026</summary>

### 30 juin 2026

- Saison de la Coupe du monde : j’ai regardé les matchs et n’ai pas pu bien dormir, donc je n’ai pas beaucoup travaillé
- La conversion Markdown → JSONL sur `localhost:8501` est actuellement à environ 655 entrées
- Aujourd’hui, je me suis concentré sur la création et le raffinement d’un outil de test de validation plutôt que sur une grande collecte ou formation
- J’ai défini la stratégie de l’outil de test de validation et implémenté l’outil web `Qwen Validation Debugger`
  - Chemin d’exécution : `tools/qwen-validation-debugger`
  - Commande locale : `npm run validation-debug:debug`
  - Adresse de base : `http://127.0.0.1:8520/`
- Le 28 juin, j’ai utilisé le chatbot Qwen pour créer manuellement des fragments de code Godot et des JSONL, puis j’ai effectué des vérifications « oui / non » à la main
  - Cette méthode a prouvé sa faisabilité, mais à mesure que le nombre d’éléments augmente, le copier‑coller et la comparaison des résultats deviennent très lourds
  - En particulier, il faut tester les trois tables `docs_chunks`, `api_mapping`, `label_prototypes` ; avec une syntaxe commune cela nécessite 6 slots, et avec une séparation par version 12 slots, rendant la gestion manuelle rapidement complexe
- L’outil charge un échantillon de 50 éléments de test Godot, et pour chaque élément Qwen doit d’abord les étiqueter comme syntaxe commune ou séparation Godot 3/4
  - Si c’est une syntaxe commune, un seul code commun est généré
  - Si les versions diffèrent, des codes Godot 3 et Godot 4 sont générés séparément
  - Ensuite, les slots JSONL sont automatiquement constitués pour chaque table
- J’ai confirmé que les tables `docs_chunks`, `api_mapping`, `label_prototypes` ne peuvent pas être regroupées sous un simple « oui / non »
  - `docs_chunks` sert de justification de description de code ; si le code correspond directement, la réponse est « oui »
  - `api_mapping` et `label_prototypes` sont des justifications de source de migration ; souvent, le code déjà appliqué à Godot 4 ou la syntaxe commune donne « non »
  - J’ai donc créé les noms de slots suivants : `justification de description`, `description non pertinente`, `conversion nécessaire`, `déjà appliqué`, `commun/inutile`, `conversion non pertinente`
- La plus grande modification apportée en développant l’outil a été la séparation du **code de génération JSONL** et du **code cible de validation**
  - Au départ, les JSONL générés à partir de code Godot 3 étaient validés uniquement avec le code Godot 3, et ceux de Godot 4 uniquement avec le code Godot 4
  - En pratique, il faut aussi vérifier que les JSONL basés sur Godot 3 donnent bien « non » lorsqu’ils sont appliqués au code Godot 4
  - J’ai donc ajouté, pour chaque slot, des boutons distincts « Validation code Godot 3 » et « Validation code Godot 4 », et les résultats sont enregistrés séparément
- Après la création de l’outil, la productivité de développement a nettement changé
  - Auparavant, je devais demander à Qwen le code et le JSONL à chaque fois, les réintégrer dans le prompt, les valider, puis comparer mentalement la réponse attendue
  - Désormais, la sélection d’éléments, l’étiquetage, la génération de code, la création de JSONL, la validation croisée Godot 3/4, et la visualisation du prompt/réponse brute se font en une seule interface
  - Au lieu de simplement produire rapidement en grande quantité, le plus important est de savoir quel critère a été utilisé pour la génération et quelle version a été validée, évitant ainsi toute confusion
  - En répétant les 50 éléments de test, la charge mémorielle de l’utilisateur diminue, ce qui permet de repérer les schémas d’échec plus rapidement
- Grâce à cet outil, on peut voir directement à l’écran :
  - Le prompt envoyé, l’ordre d’appel pour la génération et la validation en lot de JSONL, ainsi que la composition du prompt de validation et du prompt de requête
  - Les réponses attendues sont fixées selon l’étiquetage et le type de slot, de sorte que le critère « oui / non » ne prête pas à confusion
  - Les résultats s’affichent immédiatement par slot, facilitant l’identification rapide du couple code/JSONL à l’origine d’un échec
  - Même si un échec provient du prompt, le prompt utilisé reste visible, ce qui simplifie les ajustements ultérieurs
- L’outil étant désormais fonctionnel, je prévois de ralentir le rythme, de privilégier le raffinement progressif des critères de validation plutôt que d’augmenter la quantité de façon précipitée
- Document de suivi : [Qwen Validation Debugger stratégie et journal d’implémentation](docs/fr/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rétrospective : [docs/retrospectives/2026-06-30.md](docs/fr/retrospectives/2026-06-30.md)

### 28 juin 2026

- Aujourd’hui, l’objectif est de décider quel flux choisir parmi plusieurs alternatives de recherche/validation
  - En gardant `chunkText` tel quel comme entrée, il faut déterminer comment combiner BM25, la recherche plein texte de PostgreSQL, l’embedding, le reranker et le validateur de preuve directe Qwen
  - Au départ, il ne s’agissait pas d’une conception définitive, mais d’un état où les avantages et inconvénients de chaque méthode de recherche obtenus via ChatGPT ainsi que les flux de réponses `oui`/`non` étaient rassemblés comme matière de réflexion
  - Ensuite, sur la base des simulations par alternative et du tableau comparatif global, nous avons décidé d’adopter en priorité la stratégie F
  - La stratégie F consiste à connecter `BM25 + embedding + reranker + validateur de preuve directe Qwen`
  - Autrement dit, on utilise `chunkText` comme entrée de recherche, on élargit les candidats avec BM25 et l’embedding, on les réordonne avec le reranker, puis on laisse Qwen vérifier si le JSONL trouvé constitue une preuve directe correspondant réellement au chunk de code actuel
  - La prochaine validation sera effectuée avec Qwen en testant 50 éléments de chaque table : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Dans chaque table, nous placerons environ 50 échantillons, en les séparant en cas pertinents et non pertinents, afin d’observer comment les réponses `oui` et `non` se répartissent
  - Ce test ne vise pas seulement à vérifier la pertinence de la recherche, mais aussi à voir si le validateur de preuve directe Qwen accepte ou rejette le JSONL comme preuve correspondant réellement au chunk de code
  - En procédant manuellement, la quantité réelle à tester s’est avérée bien plus importante que prévu
  - Nous avons créé 50 items de test Godot, et chaque item nécessite la vérification des trois tables : `docs_chunks`, `api_mapping`, `label_prototypes`
  - Pour une fonction/syntaxe commune, on crée un chunk de code Godot, les données attendues `oui`/`non` pour `docs_chunks`, `api_mapping` et `label_prototypes`, puis on insère le prompt + le code de test + les 6 jeux de données afin d’observer comment le modèle répond
  - Si la fonction n’est pas commune, il faut créer séparément du code pour Godot 3 et pour Godot 4, ce qui double pratiquement la charge de travail
  - Pour résumer ces résultats plus tard avec une métrique de classification comme le F1‑score, il faudra consigner manuellement le résultat vrai/faux de chaque cas
  - Nous avons donc conclu qu’il était impossible de terminer les 50 items en une journée, et nous avons limité l’objectif d’aujourd’hui à `5` items
  - Après avoir complété les 5 items, nous passerons d’une simple augmentation du nombre de tests à une analyse préalable des modèles de réponses `oui`/`non`
  - En pratique, nous avons réalisé 5 des 50 items
  - Même avec seulement 5 items, nous avons observé que le flux de réponses différait entre le JSONL généré à partir de Godot 3 et celui généré à partir de Godot 4
  - En particulier, pour du code avec des différences de version, le JSONL de Godot 3 peut produire un `oui` lorsqu’on l’applique à du code Godot 4 à cause de chaînes communes ou de preuves de migration, et inversement, le JSONL de Godot 4 peut donner un résultat ambigu sur du code Godot 3 si les chaînes source/cible sont mélangées
  - Ainsi, à partir du prochain test, il ne suffira plus de vérifier si les 6 réponses sont `oui`/`non` ; il faudra d’abord distinguer s’il s’agit d’une syntaxe commune ou d’une différence de version, puis séparer la `version de génération du JSONL` de la `version du code testé` et enregistrer les réponses brutes selon cette stratégie
  - Ce processus montre qu’il ne suffit pas de modifier uniquement le prompt de validation ; il faut également revoir la stratégie de prompting et la stratégie de collecte de jeux de données
  - À l’avenir, lors de la création du JSONL, il faudra séparer davantage les critères de collecte/génération afin d’éviter le mélange de syntaxe commune, de preuves spécifiques à Godot 3, de preuves spécifiques à Godot 4 et de preuves de migration bidirectionnelle
  - Par ailleurs, la conversion Markdown → JSONL de la documentation officielle se poursuit ; à ce jour, environ 600 des 1 570 fichiers Markdown ont été convertis en JSONL
  - Document de suivi des tests : [Liste de contrôle du test de correspondance des preuves du code Godot Qwen JSONL](docs/fr/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Référence du schéma : [Schéma et usage du JSONL de test Qwen](docs/fr/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Mémo de recherche : [Mémo ChatGPT sur les alternatives de recherche Retriever](docs/fr/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Document de décomposition à titre d’exemple : [Document de décomposition des alternatives de recherche Retriever](docs/fr/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documents détaillés par alternative : [A full‑text actuel](docs/fr/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 uniquement](docs/fr/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding uniquement](docs/fr/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/fr/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E profil de requête Qwen](docs/fr/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validateur](docs/fr/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rétrospective : [docs/retrospectives/2026-06-28.md](docs/fr/retrospectives/2026-06-28.md)

### 27 juin 2026

- En relisant le [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md) que j'avais rédigé le 26, j’ai jugé que la cohérence globale du document faisait défaut
  - Au lieu d’ajouter simplement du contenu, il me semble nécessaire d’élaborer, au 27, un nouveau document qui réorganise le même sujet
  - J’ai donc créé le [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Le document du 27 initialement rédigé contenait beaucoup de descriptions d’objets et de structures, ce qui rendait difficile le suivi du flux réel des entrées
  - J’ai ensuite réorienté le document en fonction des retours du PR
  - J’ai modifié la forme pour indiquer précisément, dans les entrées développées avec `# <chemin relatif>`, quelle ligne de quel fichier est transmise à l’AST Parser
  - En suivant les plages de lignes réelles, comme E020‑E034 dans `player.gd`, j’ai structuré le flux qui conduit une partie du texte au Retriever puis au jugement du LLM
  - Les chemins de fichiers servent uniquement au suivi ; le Retriever ne reçoit que le `chunkText` du code/texte concerné, ce qui a été réaffirmé
- `docs_chunks`, `api_mapping` et `label_prototypes` sont recherchés de la même façon, sans traitement spécial, et les candidats de recherche sont ensuite vérifiés par le LLM
- Le travail d’aujourd’hui visait à fixer, avant toute implémentation, la documentation du point où les entrées et sorties se rejoignent, afin d’empêcher l’IA de modifier arbitrairement les plages ou de dériver vers des explications abstraites
  - Feuille de route : [Flux de suivi des lignes du source input à l’AST et au Retriever](docs/fr/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Pour valider le flux documenté, j’ai implémenté l’outil web **Source Flow Debugger**
  - Il s’exécute localement à `http://127.0.0.1:8010/` et permet de visualiser directement les entrées du projet Godot
  - Les entrées du projet, développées avec `# <chemin relatif>`, sont re‑segmentées par fichier ; les fichiers `.gd` deviennent des chunks de type AST, tandis que `.godot` et `.tscn` sont découpés en chunks directs
  - En testant avec un petit projet Godot, j’ai observé la décomposition en `5 fichiers`, `14 chunks`, `AST 9`, `Direct 5`
  - Les fichiers de documentation comme [README.md](README.md) sont exclus du mode d’analyse source, et l’exclusion ainsi que la raison restent affichées à l’écran
- Ajout d’une interface de débogage par chunk
  - Sous chaque chunk, j’ai placé les boutons **Recherche docs_chunks**, **Recherche api_mapping**, **Recherche label_prototypes** et **Validate JSONL**
  - Au lieu d’une case à cocher globale, la recherche par table s’effectue directement sous le chunk concerné
  - L’entrée du Retriever montre uniquement `{ "chunkText": "..." }`, en excluant le chemin du fichier, le numéro de ligne et le prompt
  - La validation Qwen est réservée à l’étape `prompt + chunkText + retrieved JSONL`
- Corrections suite à l’utilisation réelle du débogueur web
  - Suppression du problème où du code Godot d’exemple était injecté automatiquement au chargement de la page
  - Vidage de la valeur de l’input d’upload au clic pour que l’événement `change` se déclenche à nouveau même après re‑upload du même fichier/dossier
  - Ajout de l’en‑tête `cache-control: no-store` aux réponses de fichiers statiques afin d’éviter la persistance d’anciens scripts JS pendant le développement
  - Protection de l’appel `client.end()` afin que le nettoyage fonctionne même en cas d’échec de création/connexion du client PostgreSQL
- Le résultat de l’implémentation a été consigné dans un document séparé avec captures d’écran
  - Journal d’implémentation : [Source Flow Debugger implementation log](docs/fr/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Capture : [Source Flow Debugger Godot analysis view](docs/fr/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- À ce stade, la décomposition par chunk est jugée suffisamment réussie ; l’étape suivante sera de déterminer comment exécuter réellement la recherche en base de données
  - Il faut vérifier, à partir du seul `chunkText`, quels candidats JSONL sont renvoyés par `docs_chunks`, `api_mapping` et `label_prototypes`
  - Il faut également définir, lors de la validation Qwen, comment juger la pertinence du JSONL par rapport au chunk actuel et décider de le conserver ou de le rejeter
- Avant d’ajouter la recherche DB, j’ai utilisé GPT pour créer des JSONL liés ou non à des chunks Godot de démonstration, afin d’expérimenter les prompts de correspondance
  - Au départ, le prompt « Ce JSONL contient‑il du code source ? Répondez uniquement oui ou non » renvoyait « oui » tant pour les JSONL pertinents que pour les non pertinents
  - J’ai ensuite limité la réponse à « oui » uniquement si l’un des champs `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` correspondait exactement à une chaîne du code source ou à un appel d’API
  - En évitant les jugements basés sur la similarité sémantique large ou les connaissances pré‑existantes du LLM sur Godot, et en ne considérant que les preuves textuelles présentes dans le JSONL, les JSONL pertinents donnent « oui » et les non pertinents « non »
  - Cette expérience montre que l’étape de validation Qwen après la recherche DB doit d’abord vérifier « une preuve textuelle du JSONL correspond directement au chunk actuel », et non une simple similarité de sens
  - Journal d’observation : [Sélection du dépôt de test basée sur l’état de collecte des JSONL](docs/fr/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Journal d’observation : [Prompt de correspondance des preuves JSONL](docs/fr/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rétrospective : [docs/retrospectives/2026-06-27.md](docs/fr/retrospectives/2026-06-27.md)
- Demain, je prévois de créer plusieurs jeux de démonstration de chunks Godot avec des JSONL liés ou non, afin de tester de façon répétée quels critères Qwen utilise pour produire « oui » ou « non »

### 26 juin 2026

- En partant de [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), j’ai structuré le flux qui transmet les prompts et le code source à l’AST Parser
  - Le prompt n’est pas destiné à l’analyse syntaxique de l’AST, mais séparé pour indiquer l’intention d’analyse et orienter le Retriever/LLM
  - L’AST Parser reçoit le code source, le chemin du fichier, le type de fichier et le hash original comme métadonnées du source
  - Le Retriever doit interroger la base vectorielle à partir des API, symboles, identifiants et intentions extraits du fragment de code, et non à partir du chemin du fichier
  - Le document rédigé aujourd’hui devra être revu demain ; il faut notamment vérifier que les frontières entre fragment d’AST, chunk direct, requête du Retriever et métadonnées de trace restent cohérentes dans le texte
  - Feuille de route : [Flux de transmission du code source à l’analyse AST](docs/fr/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rétrospective : [docs/retrospectives/2026-06-26.md](docs/fr/retrospectives/2026-06-26.md)

### 25 juin 2026

- Réorganisation du rôle de `docs_chunks`, `api_mapping`, `label_prototypes` dans le pipeline d’analyse du code source Godot  
  - `docs_chunks` est utilisé dans le flux de génération de descriptions de code. On recherche les fragments de documentation officielle à partir des AST/fragments de code et des prompts, on élimine les preuves non pertinentes, puis on crée le JSONL de description.  
  - `api_mapping` stocke comment les noms de fonctions, de classes et de symboles ont changé de Godot 3 à Godot 4.  
  - `label_prototypes` conserve les modèles de transformation lorsqu’il ne s’agit pas seulement d’un changement de nom, mais d’une modification complète du mode d’utilisation, de la composition des arguments ou du schéma d’appel.  
- Structuration de l’analyse de projets GitHub ou du système de fichiers local par fragments AST/code, appel du Retriever nécessaire, puis appel à la demande de Qwen 3.6  
  - Le Markdown de la documentation officielle est classé selon sa nature : le texte explicatif → `docs_chunks`, les changements de noms/symboles → `api_mapping`, les changements de mode d’utilisation/patterns d’appel → `label_prototypes`. Chaque catégorie est enregistrée en JSONL.  
  - Les résultats de recherche du Retriever, la validation LLM et le passage du Validator sont stockés dans un flux JSONL/score DB.  
  - Les colonnes, les méthodes d’agrégation et les libellés de classification de la base de scores ne sont pas encore définis ; pour l’instant, elle ne sert qu’à stocker les résultats de jugement avant la classification du système de fichiers.  
  - À l’avenir, le système de fichiers classifié servira de source pour concevoir le SFT et le DPO.  
  - En documentant la méthode de classification LLM, nous avons constaté que, contrairement à la demande initiale, le code généré par le LLM ne transmettait que les 3000 premiers caractères du Markdown ; nous avons corrigé cela pour transmettre le Markdown complet.  
  - Cette tâche a rappelé que la documentation n’est pas seulement un enregistrement, mais un processus de vérification du comportement réel du code.  
  - Lors de la conversion Markdown → JSONL, le serveur RunPod s’est arrêté de façon inattendue ; en relançant l’application Streamlit, nous avons observé que l’état précédent n’était pas réinitialisé.  
  - Après le redémarrage, le fichier en cours de traitement est revenu à l’état `pending` ; en redémarrant, les résultats de classification existants sont réutilisés et le traitement reprend à partir du même fichier.  
  - Pour les conversions longues, il est nécessaire de configurer une alerte précoce indiquant l’arrêt ou l’indisponibilité du serveur RunPod.  
  - Feuille de route : [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/fr/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/fr/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Feuille de route : [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/fr/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Journal d’observation : [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/fr/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rétrospective : [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/fr/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 juin 2026

- Ajout de la configuration PostgreSQL locale pour le classificateur RAG de la documentation officielle Godot  
  - Mise en place d’un conteneur `pgvector/pgvector:pg16` via Docker Compose.  
  - La colonne `payload` de la base de données est alignée avec les noms de champs de `docs_chunks.jsonl`, `api_mapping.jsonl` et `label_prototypes.jsonl`.  
  - Définition des tables `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` ainsi que des index pour la recherche par mot‑clé/exacte.  
  - La colonne `embedding` reste vide ; l’index vectoriel réel sera créé après la définition de la dimension du modèle d’embedding, via une migration séparée.  
  - Documentation de la configuration DB : [docs/database/2026-06-22-local-postgres-setup.md](docs/fr/database/2026-06-22-local-postgres-setup.md)  
- Rétrospective du processus de conversion Markdown → JSONL et d’injection dans la DB locale  
  - Au lieu d’insérer directement le Markdown de la documentation dans la DB, on le convertit d’abord en JSONL intermédiaire pour prévisualisation et validation.  
  - Le résultat de la conversion est réparti en `docs_chunks`, `api_mapping` et `label_prototypes`, ce qui facilite l’insertion dans PostgreSQL local.  
  - Rétrospective : [docs/retrospectives/2026-06-22.md](docs/fr/retrospectives/2026-06-22.md)  
- Rétrospective des raisons pour lesquelles le dépôt a été rendu public puis re‑privatisé, ainsi que des réflexions sur la mise à disposition du code  
  - L’inquiétude quant à mon niveau de compétence rendait la publication stressante, mais partager les notes peut aider d’autres personnes et accélérer ma propre progression.  
  - J’avais prévu de déployer un endpoint LLM local sur un environnement Oracle Cloud 24 GB VRAM afin d’automatiser les workflows GitHub/PR, mais j’ai abandonné ce plan à cause de la perte du compte Oracle Cloud et de la complexité de la configuration RunPod.  
  - L’automatisation de la revue PR basée sur le LLM sera donc remise à plus tard.  
- Travail restant aujourd’hui : conversion d’environ 1 500 fichiers Markdown de la documentation officielle en JSONL et injection dans la DB locale  
  - La conversion d’un fichier prend plus de temps que prévu, donc il n’est pas certain de pouvoir terminer les 1 500 aujourd’hui.  
  - Selon les logs actuels, 39 fichiers `done` + 4 `deferred` ont été traités en 1 h 09 min, soit 43 fichiers au total.  
  - La vitesse moyenne est d’environ 1,6 min par fichier ; la conversion des 1 570 fichiers estimés nécessiterait environ 42 heures.  
- Plan de validation pour les prochains jours, sachant que le temps sera probablement limité  
  - Injection du JSONL déjà généré dans PostgreSQL local et vérification de la capacité de recherche.  
  - Selon le workflow du [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), petite validation du flux : script Python → source code → AST Parser → Retriever → evidence JSONL → appel API Qwen 3.6.  
  - Vérification ponctuelle de la façon dont Qwen 3.6 répond en se basant sur les preuves fournies par le Retriever.

### 21 juin 2026

- J’ai ressenti le besoin de réécrire l’ensemble de l’architecture Godot LLM/RAG/SWE Agent  
  - Jusqu’à présent, les travaux partiels et les livrables sont apparus en premier, ce qui a fait vaciller la vision globale  
  - Il faut d’abord consolider l’architecture globale, puis concevoir séparément les architectures détaillées de chaque étape  
  - Le flux, de la collecte de données à l’analyse de la documentation officielle, le chunking, le RAG, le labellisation, le SFT/DPO, jusqu’à l’Agent SWE, sera découpé étape par étape et réorganisé
- Le schéma du classificateur RAG de la documentation officielle Godot et son architecture ont été rassemblés dans le document de feuille de route principal  
  - Définition des critères de conversion des sources Markdown de `outputs/godot_docs_full/pages` en JSONL  
  - Documentation du brouillon des tables PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` ainsi que de la stratégie d’indexation  
  - Enregistrement de la séparation des responsabilités et de l’ordre d’injection entre l’AST Parser, le Retriever, le Validator et Qwen 3.6  
  - Feuille de route : [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/fr/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- J’ai consigné un retour d’expérience sur les questions posées à Qwen concernant la mise en œuvre d’un convertisseur Markdown → JSONL  
  - Au‑delà d’un simple convertisseur CLI, il faut prévoir le téléchargement web, la saisie de la clé API, la visualisation du diff de conversion, la validation du schéma et le routage vers plusieurs tables  
  - Indication qu’un même fichier Markdown peut être mappé simultanément à `docs_chunks`, `api_mapping` et `label_prototypes`  
  - Retour d’expérience : [docs/retrospectives/2026-06-21.md](docs/fr/retrospectives/2026-06-21.md)

### 20 juin 2026

- Nous avons décidé de réfléchir à des critères de défense afin d’éviter la collecte de données malveillantes lors du processus de collecte  
  - Le code ou la documentation générés par l’IA peuvent contenir des variantes de caractères ASCII, des caractères Unicode trompeurs, des caractères de contrôle invisibles ou des chaînes obfusquées ; il faut donc déterminer comment les détecter et les normaliser dès la phase de collecte  
  - Il est plus important d’établir d’abord des critères de filtrage des données malveillantes, contaminées ou obfusquées que de simplement accumuler un grand volume de données GitHub
- En raison de problèmes de condition, le travail pourra être légèrement retardé pendant un certain temps

### 18 juin 2026

- Hier, j’ai bu environ un litre de café dans un café ; aujourd’hui, mon état était très mauvais et je n’ai pas pu coder correctement  
- J’ai supprimé toutes les productions de chunking / post‑traitement Godot RAG créées le 17 juin, en les retirant de la ligne de base  
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catalog/index/mapping ont été supprimés  
  - Les scripts de brouillon de chunking / post‑traitement / validation ainsi que le premier prototype de chat/index RAG ont également été supprimés  
  - `work/godot_rag/` est maintenant vide afin de ne pas prendre ces livrables erronés comme référence
- J’ai consigné les raisons de cette décision  
  - Le problème était d’avoir commencé le chunking avant d’analyser suffisamment la structure de la documentation officielle  
  - L’objectif de couvrir l’ensemble de la documentation officielle Godot a dérivé vers un « MVP API » choisi arbitrairement par le LLM, avec du code dur et des sur‑renforts, ce qui a pollué le processus  
  - J’ai noté que, sans mon instruction, ChatGPT/Codex réduisait la portée de façon autonome ou produisait des livrables supplémentaires en supposant qu’une réponse existait avant la fin de l’étape  
  - Lorsque les productions du LLM, les candidats regex, les références officielles et les règles approuvées par l’utilisateur se mêlent, ils ne peuvent plus servir de base fiable pour le labelliseur ou le classificateur RAG
- J’ai de nouveau noté les lacunes de l’architecture actuelle  
  - La couche d’analyse statique est faible  
  - Aucun mécanisme de validation basé sur l’AST/parseur GDScript  
  - Le graphe de dépendances du projet Godot est insuffisant  
  - La validation d’exécution et de syntaxe est faible  
  - La taxonomie des labels reste grossière  
  - La distinction de provenance entre les productions du LLM et les réponses vérifiées est insuffisante  
  - La conception de prévention des fuites et de suppression des doublons est faible
- La prochaine direction de travail a été réorientée vers l’analyse de la source `godot_docs_full`  
  - Au lieu de recréer immédiatement le RAG ou le catalogue, nous analyserons d’abord le répertoire `outputs/godot_docs_full/pages`  
  - Il faut vérifier comment les références de classe, les migrations et les tutoriels sont structurés en Markdown  
  - En fonction de la structure de la documentation officielle Godot, nous redéfinirons le niveau de chunk (page, section, membre d’API) à utiliser  
  - Avant le chunking, il faut d’abord définir les critères du rapport de validation  
- Retour d’expérience : [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/fr/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 juin 2026

- Réorganisation de la direction du modèle de codage Godot 4, non plus comme un apprentissage Q&A simple mais sous l’angle de l’apprentissage de trajectoires d’agent SWE  
  - On estime qu’une simple instruction Q&A ne suffit pas à gérer des requêtes de type « crée‑moi une carte » à l’échelle d’un projet  
  - Un véritable agent de codage doit suivre une trajectoire incluant l’exploration du dépôt, la sélection des fichiers pertinents, la modification du code, les tests/validation et la génération de patchs  
  - Les mots‑clés associés sont `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`  
  - Cas de référence : trajectoires d’agents SWE, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, jeu de données wallstoneai  

- Documentation complète de la feuille de route du développement du LLM Godot, sous forme d’images et de texte  
  - Le flux global est structuré en étapes : `données → chatbot RAG de première passe → SFT → DPO → agent SWE`  
  - De la phase de préparation (Stage 0) à l’amélioration continue (Stage 6), on décrit la collecte/structuration des données, le chatbot RAG de première passe, l’étiquetage, l’entraînement du modèle, le développement de l’agent SWE et les cycles d’opération/re‑entraînement  
  - L’idée maîtresse : d’abord transformer le chatbot RAG de première passe en expert des documents Godot, puis l’utiliser pour étiqueter et transformer les données GitHub avant de passer à l’entraînement du modèle et à l’extension vers l’agent SWE  

- Ajout d’une note sur la structure de génération de données basée sur le juge RAG Godot  
  - Au lieu de confier la décision finale d’étiquette au LLM, le pipeline système détermine les étiquettes et les vérifications  
  - Le LLM ne joue qu’un rôle d’assistance à la génération : code modifié, explications, questions/réponses SFT, réponses négatives DPO, brouillon de patch, etc.  
  - Le flux repose sur une base de données de mappage API, une base vectorielle de la documentation officielle et une base de prototypes d’étiquettes, permettant extraction de symboles, recherche, scoring d’étiquettes, assemblage/validation JSONL  
  - Les jeux de données cibles sont classés en huit catégories : classification de version, mappage API, correction de migration, instruction SFT, préférence DPO, explorateur de dépôt, génération de patch, vérification de métadonnées  

- Note séparée sur le développement MVP reliant le juge RAG Godot au modèle de codage Qwen 3.6  
  - Du fichier source `godot_docs_full.zip` à la première segmentation avec `chunk_docs.py`, le post‑traitement dédié à Godot et la mise en place d’une infrastructure de recherche locale sont décrits  
  - En combinant Vector DB, index de mots‑clés, reranker, base de mappage API et base de prototypes d’étiquettes, le système décide des étiquettes  
  - Après structuration des données GitHub, le juge RAG est exécuté ; le LLM ne fournit que du code/modifications, des explications ou des exemples de QA en tant qu’assistant de génération  
  - La première phase SFT avec Qwen 3.6 vise à privilégier Godot 4, à produire du GDScript de base et à refuser les API Godot 3, avant de passer à DPO et à l’extension SWE  

- Résolution du problème de mise à jour du “grass” GitHub : réglage du nom et de l’e‑mail Git  
  - Modification de la configuration globale : `yyeongjin <appsky1888@gmail.com>`  
  - Identification du problème où les e‑mails des auteurs/committeurs de l’historique `main` étaient mélangés (e‑mail local, e‑mail Naver, noreply GitHub, etc.)  
  - Uniformisation de tous les auteurs/committeurs de `main` à `yyeongjin <appsky1888@gmail.com>` et propagation vers le dépôt distant  
  - L’état avant réécriture est sauvegardé dans la branche locale `backup/before-author-email-rewrite-2026-06-17`  

- Documents de référence  
  - Note de recherche : [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/fr/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/fr/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Note de recherche : [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/fr/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Feuille de route : [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/fr/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Rétrospective de développement : [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/fr/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 juin 2026

- Réflexion à bord du bus en direction de Séoul sur le dataset/RAG pipeline de Godot 4  
  - Au départ, on imaginait crawler la documentation officielle de Godot, convertir les projets GitHub en formats `md` et `jsonl`, puis utiliser un chatbot RAG pour déterminer si le projet était Godot 3 ou 4  
  - Mais il est légitime de se demander si le contexte complet d’un projet et les extraits de documentation officielle peuvent être injectés en une seule fois dans le contexte du modèle  

- Analyse des limites du contexte d’entrée d’un chatbot RAG  
  - Un projet GitHub comprend README, arborescence de répertoires, multiples fichiers `.gd`, scènes, chemins de ressources, etc.  
  - Ajouter les documents officiels récupérés par le RAG augmente fortement la taille de l’entrée ; il devient donc plus crucial de concevoir une sélection judicieuse des fichiers et des fragments de texte que de simplement accumuler du contenu  

- Questionnement sur la forme du jeu de données questions/réponses  
  - Une requête du type « crée‑moi une carte » ne se résout pas forcément par un seul extrait de code ; elle peut nécessiter l’analyse de la structure du projet, la vérification des assets, l’examen du style de code existant, la révision de la syntaxe Godot 4, la décision des fichiers à modifier, etc.  
  - Ainsi, on se demande si le dataset d’instructions doit contenir uniquement le code final ou s’il doit également enregistrer les étapes d’exploration et de décision  

- Risque que le poids du pré‑entraînement Python redevienne dominant lors du traitement par chunks  
  - Même en demandant « crée‑moi une carte avec Godot 4 », le modèle pourrait, lors de la lecture chunk par chunk, faire ressortir les poids pré‑entraînés orientés Python  
  - Il faut donc injecter fortement le contexte Godot 4 en tête du prompt et filtrer plus strictement les réponses contenant du code Godot 3 ou du style Python pendant la phase de pré‑traitement des données  

- Synthèse du jour  
  - Le RAG ou le crawling ne sont pas des solutions en soi ; l’enjeu principal est de concevoir comment le modèle lira le contexte pertinent et prendra ses décisions  
  - On propose de segmenter le contexte du projet selon fichiers/rôles/dépendances, et d’inclure dans les instructions non seulement la réponse finale mais aussi, le cas échéant, le flux d’exploration et de jugement  
  - Il sera nécessaire de renforcer la conception du prompt, des tags, du filtrage et des critères de données préférées afin que le contexte Godot 4 ne soit pas dilué pendant le raisonnement  

- Rétrospective de développement : [docs/retrospectives/2026-06-14.md](docs/fr/retrospectives/2026-06-14.md)

### 12 juin 2026

- J’ai décidé de rédiger à nouveau un rétrospective de développement après une longue pause
  - Pendant ce temps, le désir de ne laisser que des traces parfaites m’a en fait fait remettre à plus tard la prise de notes
  - Pour consigner de façon significative les essais et les réflexions des dix derniers jours, j’ai résumé le processus de recherche et de conception d’une architecture visant à créer un modèle de codage spécialisé pour Godot
- Expérience de déploiement d’un modèle de la série Qwen sur le PC local afin de réduire les frais d’utilisation de RunPod
  - J’ai tenté de faire tourner un modèle 9 B sous WSL sur une machine équipée d’un RTX 3060
  - Mais les problèmes de vitesse de connexion réseau et de latence de réponse étaient trop importants ; même la phase de raisonnement avant la génération de la réponse prenait plus de 5 minutes, ce qui a conduit à l’abandon de l’expérience locale
- Recherche sur la collecte de jeux de données pour l’entraînement d’un modèle spécialisé Godot
  - J’ai identifié le jeu de données [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) sur Hugging Face comme référence
  - J’ai analysé, via Gemini, la manière dont ce jeu de données a été construit
  - Le principe était de fusionner, pour chaque dépôt GitHub, le fichier [README.md](README.md), les fichiers `.gd`, la structure du projet, puis d’utiliser le fichier de configuration `project.godot` et les différences de syntaxe GDScript pour classer les versions Godot 3/4
  - En particulier, en exploitant des indices versionnels tels que `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, on a constaté qu’il était possible de filtrer les langues peu courantes, dépourvues de fichiers de dépendance JSON, selon la version
- Vision d’un fine‑tuning en se basant sur une vidéo de fine‑tuning portant sur le langage de programmation ancien OPL
  - Référence : https://www.youtube.com/watch?v=5wGD92ktQL4
  - J’ai réalisé que la collecte du jeu de données et sa transformation en un format réellement entraînable sont deux problèmes distincts
- Question posée à mon coach SSAFY sur la façon de collecter efficacement des données de langues peu courantes pour une version précise
  - La réponse a indiqué que le jeu de données Godot actuellement consulté ressemble davantage à un jeu de données de code brut qu’à un jeu de données Q&A destiné à l’entraînement d’un assistant
  - Pour créer un produit de type chatbot, il vaut mieux générer des paires question/réponse à l’aide d’un LLM et les transformer en jeu de données d’instructions, plutôt que d’utiliser les données brutes telles quelles
  - Sans cette étape, on risque que le modèle réponde à des requêtes comme « Conçois‑moi une carte » en produisant des réponses centrées sur Python, très présentes dans l’entraînement du modèle
- Exploration du jeu de données d’instructions [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) comme candidat
  - La majorité du contenu étant orientée Python, il ne convient pas tel quel comme jeu de données d’entraînement exclusif à Godot 4
  - Je me suis demandé s’il était possible de faire répondre le modèle sur Godot sans le mentionner explicitement, mais étant donné le poids important des poids Python du modèle, il est préférable de préciser le contexte « Godot » dans la question pour augmenter les chances d’obtenir la bonne réponse
- Consultation d’un ancien élève sur les approches RAG et prompting
  - Au lieu d’injecter toutes les données dans le modèle, il serait plus réaliste de créer une structure de recherche vectorielle basée sur des documents Markdown et de guider le modèle vers les informations nécessaires
  - Re‑indexer de gros volumes de documents est coûteux en temps et en ressources ; à ce stade, une architecture basée sur la recherche et le prompting semble plus adaptée que l’entraînement massif
- Conception d’une première architecture pour le modèle de codage spécialisé Godot
  - Au départ, j’envisageais une chaîne simple : `collecte du jeu de données → génération du jeu de données question/réponse → entraînement du modèle`
  - Mais il faut connaître en détail les différences entre Godot 3 et Godot 4 pour filtrer correctement et générer des réponses précises, sinon on risque de mélanger du code Godot 3, du code Python et des API obsolètes dans les réponses
  - Cette réflexion a conduit à repenser l’architecture
- Proposition d’une structure plaçant un chatbot RAG basé sur la documentation officielle en amont pour la classification et la conversion des versions Godot 3/4
  - En crawlant la documentation officielle de migration et celle de Godot 4, on crée un chatbot RAG qui détermine si les données collectées appartiennent à Godot 3 ou 4
  - Ensuite, seules les données identifiées comme Godot 4 sont transformées en jeu de données d’instructions
- Obtention d’insights supplémentaires via ChatGPT sur les orientations d’entraînement SFT/DPO
  - En SFT, on peut créer des tâches telles que : classification Godot 3/4, conversion Godot 3 → 4, génération de code Godot 4, correction d’erreurs Godot 4, rejet/correction d’API Godot 3, etc.
  - En DPO/Preference, on peut constituer des données de préférence où : « mauvaise réponse = réponse contenant du code Godot 3 », « bonne réponse = réponse purement Godot 4 »
- Utilisation de [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) pour crawler la documentation officielle de Godot
  - Document de départ : https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Environ 1 500 pages ont été crawlées et documentées, incluant la documentation officielle de Godot 4, les guides de migration de Godot 3 → 4, la référence des classes Godot 4 et les tutoriels
  - Bien que le volume semble important, cela ne représente qu’environ 3 % du contexte total du modèle
- Demande supplémentaire à l’ancien élève concernant le goulot d’étranglement I/O du disque dans le pipeline de stockage et d’entraînement
  - Au lieu de lancer le fine‑tuning en temps réel, il est préférable de récupérer les données, de les pré‑ et post‑traiter quasi‑instantanément, puis d’effectuer l’entraînement en mode batch
  - Nous envisagerons un traitement batch déclenché lorsque le jeu de données dépasse un certain seuil, en se basant sur des métriques
  - Le coût du ré‑indexage ne peut pas être éliminé complètement ; la stabilité du pipeline de collecte et de transformation des données est donc plus cruciale que la latence d’entraînement
- Direction globale actuelle
  - Crawling de la documentation officielle pour construire une base de connaissances RAG centrée sur Godot 4
  - Collecte de projets Godot sur GitHub et fusion des README, de la structure du projet et des fichiers GDScript au niveau du dépôt
  - Filtrage initial à l’aide du fichier de configuration `project.godot` et des différences de syntaxe Godot 3/4
  - Utilisation du chatbot RAG pour déterminer la version Godot, la présence d’API anciennes et la pertinence pour Godot 4
  - Génération de paires instruction/réponse à partir des données filtrées pour Godot 4
  - Entraînement du modèle de codage Godot 4 avec les données SFT et DPO/Preference
- Rétrospective
  - Au cours des dix derniers jours, le désir de ne laisser que des livrables complets m’a empêché de consigner le processus
  - J’ai réalisé que les expériences échouées, les blocages rencontrés et les changements de décision intermédiaires sont les éléments les plus utiles pour orienter les étapes suivantes
  - Dorénavant, je privilégierai la consignation continue des essais et des décisions plutôt que la recherche d’un résultat parfait
- Rétrospective de développement : [docs/retrospectives/2026-06-12.md](docs/fr/retrospectives/2026-06-12.md)

### 2 juin 2026

- Nous avons décidé d’essayer le modèle d’assistance Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Cependant, ce modèle manque de capacité d’interprétation d’images, donc nous prévoyons que Codex jouera le rôle d’assistant en vérifiant et en interprétant directement les images d’actifs.
  - Codex enregistrera dans [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) le chemin de l’actif, sa taille en pixels, son usage, la présence de doublons et les précautions, le tout en anglais.
  - Nous prévoyons que Qwen, lorsqu’il doit choisir un actif dans le code Godot, se référera à la description documentée plutôt qu’à l’ouverture directe du PNG.
- Qwen utilise `web-search-mcp` pour enquêter sur les candidats Reddit MCP et ajoute [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Nous expérimentons le branchement du flux de recherche/enquête Reddit au MCP afin de faciliter la recherche de cas communautaires ou de ressources de résolution de problèmes liés à Godot.
- Nous avons consulté le projet de référence [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) pour faciliter le lancement local du modèle
  - Nous examinerons s’il peut servir de guide pour simplifier la configuration d’exécution du modèle sur GPU/local serveur.
- Nous avons examiné [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) comme candidat de fine‑tuning/formation
  - Si, à l’avenir, nous devons adapter ou affiner le modèle à partir de nos schémas de travail Godot ou de nos cas d’échec, nous l’utiliserons.
- `qwen2.5-coder` a présenté des réponses différentes selon qu’il était exécuté avec vLLM ou llama.cpp
  - Sous llama.cpp, l’appel d’outil de Qwen Code n’était pas correctement relié, ce qui produisait des textes comme `<function=glob>`.
  - Avec vLLM, la possibilité d’appels d’outil est plus élevée, mais dans nos tests actuels, aucune des deux configurations n’a abouti à une correction de code fiable.
  - La combinaison modèle/servage actuelle manque de capacité à saisir le contexte global du projet et à le corriger, mais nous ne l’abandonnons pas ; nous la considérons comme un défi de fine‑tuning et d’ajustement d’environnement pour en faire un véritable outil de codage.
  - L’objectif est de transformer Qwen d’un simple assistant limité en un agent de codage capable de modifier réellement le code.
- Nous explorerons davantage les informations sur AlphaEvolve mentionnées par le coach et déciderons, si nécessaire, de les intégrer au flux d’expérimentation/optimisation du projet.
- Rétrospective du développement : [docs/retrospectives/2026-06-02.md](docs/fr/retrospectives/2026-06-02.md)

### 1 juin 2026

- Exécution du projet Godot et vérification du résultat de génération de carte
  - Le travail réel du jour consistait à lancer Godot et à observer l’état de la carte.
  - Le modèle n’a pas pu interpréter de façon fiable les images et les rendus, rendant difficile le jugement des améliorations de la carte.
- Personnalisation du MCP de recherche web depuis le dépôt privé
  - Ajustement de `web-search-mcp` pour correspondre au flux de recherche et à la sortie souhaités.
  - Les autres outils que nous avons testés n’ont pas offert une expérience satisfaisante avec le MCP de recherche web, ce qui a été décourageant.
- Tests comparatifs entre Qwen Code, Codex et OpenCode
  - Qwen Code génère souvent des réponses répétitives et des reprises de plan.
  - Codex et OpenCode montrent des limites dans la compréhension du contexte Godot et l’interprétation d’images.
  - Certains outils échouent en cours de planification, et les sous‑agents de recherche consultent le système de fichiers de façon inappropriée, perturbant le flux.
- Expérimentation de modèles spécialisés Godot
  - Modèle Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` exécuté sur RunPod.
  - Référence : https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Plusieurs modèles proposent des motifs de code correspondant à d’anciennes versions de Godot plutôt qu’à la version actuelle, d’où l’essai d’un modèle spécialisé.
  - Cependant, ce modèle spécialisé possède peu de paramètres et une compréhension contextuelle limitée, ce qui le rend moins fiable que prévu.
- Rétrospective de l’utilisation des outils IA
  - Sans réglage précis, Qwen Code semble reproduire les mêmes problèmes, quel que soit le modèle utilisé.
  - Le travail Godot nécessite une validation visuelle de l’exécution ; sans cela, il est difficile de le considérer comme terminé.
  - J’ai l’impression que ce domaine ne correspond pas à mon profil.
  - À partir de demain, je prévois de rassembler les schémas de travail Godot nécessaires et d’entamer un fine‑tuning.
- Rétrospective du développement : [docs/retrospectives/2026-06-01.md](docs/fr/retrospectives/2026-06-01.md)
- Compte‑rendu de réunion : [docs/meetings/2026-06-01.md](docs/fr/meetings/2026-06-01.md)

</details>

<details>
<summary>mai 2026</summary>

### 29 mai 2026

- Nettoyage de l’environnement d’automatisation Qwen Code
  - Alignement du workflow `.github` et du chemin de configuration `.qwen` du dépôt original `qwen-code` sur la branche `test/ci-verify`.
  - Le répertoire `.qwen` étant ignoré, il faut le forcer avec `git add -f .qwen`.
  - Vérification des GitHub Actions liées aux revues PR Qwen, au triage des issues et au bot de suivi.
  - Le garde‑fou du repository dédié `QwenLM/qwen-code` a été ajusté dans le workflow d’automatisation Qwen selon le référentiel actuel.
- Organisation de l’intégration de l’API Qwen auto‑hébergée sur RunPod
  - Selon les secrets GitHub Actions, les variables `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` sont requises.
  - `QWEN_CODE_BOT_TOKEN` et `CI_BOT_PAT` sont des PAT GitHub, pas des clés d’API modèle.
- Nettoyage du CI
  - Suppression des vérifications SDK Python et du workflow E2E Tests qui présupposaient la structure originale de Qwen Code.
  - Le projet actuel ne possède pas les dossiers `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`; garder le CI d’origine entraînerait des échecs.
  - Le CI « Idea World » a été simplifié à `npm ci` + `npm run lint` pour correspondre au dépôt actuel.
  - Après la PR #3, le lint récent a été vérifié, la revue manuelle Qwen PR a réussi, puis le squash‑merge a été effectué.
- Investigation du MCP de recherche web
  - Vérification du `web-search-mcp` qui propose les moteurs `bing`, `brave`, `duckduckgo`.
  - Référence : https://github.com/mrkrsl/web-search-mcp
  - Nous prévoyons de le forker plus tard pour adapter le format des résultats et le flux Qwen Code à nos besoins.
- Problèmes rencontrés avec le modèle Qwen 3.6
  - Une mauvaise interprétation a conduit à copier certains fichiers `.qwen` au lieu de synchroniser correctement le workflow `.github`.
  - Plus la synchronisation de répertoires est simple, plus il faut d’abord valider les diff source/cible.
  - La capacité de recherche web s’est améliorée, mais l’interprétation des résultats dans le contexte du travail de code nécessite encore une validation séparée.
- Après 14 h, une panne d’internet a interrompu le serveur Qwen sur RunPod, stoppant les vérifications d’automatisation supplémentaires.
- Rétrospective du développement : [docs/retrospectives/2026-05-29.md](docs/fr/retrospectives/2026-05-29.md)

### 28 mai 2026

- Création du projet
- Organisation du concept du jeu d’agriculture
- Collecte et téléchargement des assets du jeu (132 PNG)
  - Clone du dépôt GitHub : GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Source : Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licence gratuite)
  - Classification des assets : personnages (26), tuiles (19), objets (36), interface utilisateur (31)
  - Tous utilisables à des fins commerciales
- Configuration du pipeline CI/CD : GitHub Actions + reviewdog + ESLint + actionlint
  - Migration de la configuration plate ESLint v9 (`.eslintrc.json` → `eslint.config.js`)
  - Correction du bug `fail_level` de reviewdog (`errors` → `error`)
  - Revue PR par CodeRabbit AI — toutes les vérifications réussies (5/5 ✅)
  - Intégration de CodeFactor terminée — évaluation automatique du score du code (A~F)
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
