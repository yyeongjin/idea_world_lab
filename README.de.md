<!-- multilingual-docs: source=README.md lang=de hash=ba164f2e360bf7dc143866d83e4bcf3cd9963ed5df04b606215da23c98aa875c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> `idea_world` zu erstellen, experimentiere ich mit Godot, sammle Daten und entwickle Werkzeuge, die ich dokumentiere – ein persönliches Labor.

## Ziel des Repositories

Anfangs sollte das Repository ein Ort für die Entwicklung eines Spiels sein. Ich wollte Szenen, die ich im echten Leben erleben wollte – etwa eine Bauernhof‑Simulation – im Spiel umsetzen.

Jetzt hat sich das Ziel erweitert: Ich will Godot besser verstehen, Werkzeuge entwickeln, die Godot‑Code erklären, reparieren und umwandeln. Letztlich möchte ich auf Basis dieser Erfahrungen und Werkzeuge mein eigenes `idea_world` bauen.

Deshalb ist dieses Repository eher ein `idea_world_lab`. Es ist kein Ort, an dem Ideen einfach nur vorbeischweben, sondern ein Arbeitsbereich, in dem Experimente, Rückblicke, Architekturen, Datensammlungen, Vorbereitungen für Modell‑Training und Spielentwicklungs‑Richtungen festgehalten werden, die für die Erstellung von `idea_world` nötig sind.

Es ist jedoch kein Repository, das ein fertiges Produkt vorgibt. Es enthält gescheiterte Experimente und unsichere Entscheidungen und dokumentiert, wie ich gedacht und korrigiert habe.

## Charakter des Projekts

Dieses Projekt soll nicht nur ein einfaches RAG‑Beispiel sein, das aus der Godot‑Dokumentation geklaut wurde. Ich sammle Material auf Basis der offiziellen Dokumentation, bewahre den Originaltext, trenne Tabellenfunktionen, ordne Belege zu, füge Validierer hinzu und nutze Debugger, um Fehler zu prüfen – alles wird im Produktions‑Workflow festgehalten.

Die offiziellen Godot‑Dokumente und externen Assets im Repository folgen ihrer jeweiligen Lizenz und werden gesondert gekennzeichnet. Alle anderen Rückblicke, Diagramme, Screenshots, Validierungs‑Flows, Erklärungsreihenfolgen und Werkzeug‑Design‑Aufzeichnungen sind von mir selbst erstellte Arbeiten.

Das Projekt will das abstrakte RAG‑Konzept nicht monopolisieren. Es soll im Open‑Source‑Ökosystem lernen und teilen, dabei aber klar die Quellen und den Kontext meiner eigenen Fehlversuche und Design‑Entscheidungen dokumentieren.

Lizenzen und Quellen externer Materialien werden separat in [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt.

## Das ursprünglich geplante Spiel

Das erste Spiel, das mir einfiel, war eine Bauernhof‑Simulation. Ich wollte die Ruhe von Stardew Valley, das gemächliche Leben auf dem Bauernhof, das im echten Leben schwer umzusetzen ist, im Spiel nachbilden.

Jetzt arbeite ich weniger am eigentlichen Spiel, sondern zuerst an Godot‑Modellen und Werkzeugen, die das Spiel besser machbar machen. Der Fokus hat sich nicht verloren, sondern zu einer grundlegenden Vorarbeit für das Spiel ausgeweitet.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL
- Dokumentation der Gründe für die Migration von Godot 3 → Godot 4
- Entwurf von Datensätzen für die Erklärung/Umwandlung von Godot‑Code
- Experimente mit Retriever‑, Validator‑ und LLM‑Aufruf‑Flows
- Entwicklung von Werkzeugen und Modellen, die später wieder mit der Spielproduktion verknüpft werden können

## Entwicklungs-/Automatisierungsablauf

- **LLM**: Experiment mit Qwen 3.6 35B. Überprüfung des Workflows zur Klassifizierung von Godot‑Dokumentation, Code‑Erklärung und Erstellung von Migrationsdaten
- **AI PR‑Review**: Neben der CodeRabbit‑GitHub‑App wird der qwen-code‑Workflow übernommen, nach eigenem Geschmack angepasst und im PR hinterlassen – ein experimenteller Ansatz
- **AI PR‑Review‑API**: Zunächst wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter‑Free‑Tier mit Nutzung von openai/gpt-oss-120b:free
- **Static CI**: GitHub Actions + ESLint
- **Code‑Bewertung**: Automatisierte Bewertung von CodeFactor A~F
- **Assets**: Kostenlose/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw. prüfen

## Entwicklungstagebuch

<details open>
<summary>Juli 2026</summary>

### 23. Juli 2026

- Damit das neueste Datumsarchiv in den Suchergebnissen nicht wie die Hauptseite der Site angezeigt wird, wurde die Domain‑Root zu einer festen Seite geändert, die die README‑Einführung anzeigt
- Die strukturierten Daten, das Canonical‑Tag, die hreflang‑Angaben pro Sprache und das Favicon der Domain‑Root wurden bereinigt, sodass Herkunft und Identität der Site in den Suchergebnissen klarer erkennbar sind
- Das Datumsarchiv wurde aus dem Suchindex und der Sitemap ausgeschlossen; einzelne Beiträge erhalten automatisch Metadaten aus Titel, Kategorie und Zusammenfassung des Dokuments
- Ein Prüf‑Script für Such‑Metadaten wurde hinzugefügt, das alle einzelnen Beiträge in 9 Sprachen sowie die Sitemap prüft, ohne die Dokument‑Pfade manuell zu registrieren
- Die Vercel‑Produktions‑Bereitstellung wurde vom selbstgehosteten Mac‑Übersetzungs‑Workflow getrennt und läuft nun über GitHub‑Actions
- Der Code‑only‑Branch `main` wird sofort bereitgestellt; wenn README oder Docs geändert werden, wird nach Abschluss der mehrsprachigen Übersetzungspipeline automatisch die aktuelle `main` gebaut und bereitgestellt
- Die 1 570 commit‑gesicherten Markdown‑Dateien und die zugehörigen SQLite‑SHA‑256‑Werte, drei Tabellen und die FTS5‑Zeilenzahl wurden erneut abgeglichen; aus den Datensätzen generierte Abfragen prüfen die JSONL‑Suche automatisch
- Die dynamischen Stichproben `docs_chunks` (60), `api_mapping` (60) und `label_prototypes` (2) wurden erneut mit BM25‑Platz 1 gefunden; ein falsch deklarierter SHA‑256‑Eintrag in `api_mapping` wird nun aus den Suchkandidaten ausgeschlossen
- Aus dem Commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` des MIT‑lizenzierten Repos `godotengine/godot-demo-projects` wurde das Projekt `2d/hexagonal_map` übernommen und im Source‑Flow‑Debugger‑GUI wurden 6 reale Dateien in 134 Chunks aufgeteilt, um die SQLite‑JSONL‑Suche zu prüfen
- In den Projekt‑Chunks wurde überprüft, ob „Manually editing project.godot“, die 2D‑Bewegung und `CharacterBody2D` sowie der `TileMapLayer`‑Chunk in den oberen Ergebnissen erscheinen
- Die Strukturtabelle gibt nur dann Datensätze zurück, wenn keine negativen Muster oder nur zerlegte allgemeine Wörter vorkommen und wenn ein direkter Bezug zu `source_api`, `target_api` oder einem Prototyp‑Beweis aus dem Original‑Chunk besteht
- Der Qwen‑Endpunkt ist vorübergehend deaktiviert, sodass in diesem Durchlauf nur die SQLite‑Suchergebnisse geprüft wurden; ein erneuter Test der Qwen‑Version erfolgt nach Wiederaufnahme des Endpunkts
- Da `record_embeddings` derzeit 0 Einträge enthält, wurde bis zur SQLite‑lexikalischen/BM25‑Suche verifiziert; die vollständige F‑Strategie‑E2E mit Embedding, Reranker und Qwen‑Validator wird nach der eigentlichen Indexerstellung geprüft
- Rückblick: [docs/retrospectives/2026-07-23.md](docs/de/retrospectives/2026-07-23.md)

### 21. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 550 auf 1 422 Einträge vorangetrieben.
- Die **`Qwen Validation Debugger`**‑Aufgaben 46 bis 50 wurden nacheinander ausgeführt; dabei wurden der erzeugte Code, die Godot‑3/4‑Engine‑Prüfung und die JSONL‑Validierungsergebnisse kontrolliert.
- Beim Debug‑Log #50 wurden der gemeinsame Code und die JSONL‑Validierung abgeschlossen; das dynamische Laden der Szene‑Ressource #48 erzeugte jedoch einen festen Ressourcen‑Pfad ohne vorhandenes Modell, sodass die Engine‑Prüfung weiterhin ablehnte.
- Beim erneuten Versuch wird die vorherige Engine‑Diagnose übermittelt, und der Debugger wurde so verbessert, dass er pro Durchlauf einen anderen stabilen Seed verwendet, ohne dass Syntax‑ oder Antwort‑Einträge manuell registriert werden.
- Der aktuelle JSONL‑Datensatz des Sammel‑Collectors 8501 wird nach `outputs/godot-rag-sqlite/godot-rag.sqlite3` geladen und mit den 1 570 Original‑URLs, Domains und SHA‑256‑Werten aus `pages.zip` abgeglichen.
- In SQLite werden die Tabellen **`docs_chunks`**, **`api_mapping`**, **`label_prototypes`**, das Original‑Provenienz‑Metadata und ein FTS5‑Suchindex angelegt, sodass vor Abschluss der Gesamtsammlung ein Snapshot mit demselben Builder erneut erstellt werden kann.
- Nachdem der gesammelte JSONL‑Datensatz mit SQLite‑ und Vektor‑DB‑Dumps verglichen wurde, wird SQLite gewählt, weil es die Original‑Records und Provenienz unverändert bewahrt und ohne separaten Server reproduzier‑ und teilbar ist.
- Zunächst wurde SQLite nur als Artefakt für das Git‑Repository hinzugefügt, während die **F‑Strategie** des Source‑Flow‑Debuggers weiterhin PostgreSQL nutzte; dadurch entstand das Konsistenz‑Problem, dass derselbe JSONL‑Datensatz sowohl in SQLite als auch in PostgreSQL separat eingespielt werden musste.
- Um die doppelte Verwaltung zu eliminieren, wurden die Basis‑Daten und das Ausführungs‑Repository der F‑Strategie auf ein einziges, im Git committetes SQLite‑File konsolidiert und die PostgreSQL‑Verbindungs‑ und Migrations‑Konfiguration entfernt.
- Die BM25‑Kandidaten werden aus SQLite‑FTS5 gelesen, anschließend in Node mit Okapi BM25 berechnet; Embeddings werden in **`record_embeddings`** derselben SQLite zusammen mit Modell‑, Dimensions‑, Record‑Content‑SHA‑256‑ und Float32‑Vektor‑Informationen gespeichert, sodass nur geänderte Records erneut indiziert werden.
- Der Source‑Flow‑Debugger prüft nun direkt die Revision, die Record‑Anzahl und die Embedding‑Anzahl des committeten SQLite, ohne eine separate DB‑URL; die gespeicherten Vektoren werden in Node per Cosine‑Similarity abgefragt.
- Da Vektor‑DB‑Dumps von Embedding‑Modell, Dimension und Index‑Implementierung abhängen, werden sie nicht als eigenständige Referenzdaten geführt, sondern bei Bedarf als abgeleiteter Index im selben SQLite neu erzeugt.

### 18. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 550 auf 1 383 Einträge vorangetrieben.
- Die **F‑Strategie** zur Verknüpfung von **`BM25 + embedding + reranker + Qwen direct‑evidence validator`** wurde im Source‑Flow‑Debugger konfiguriert.
- PostgreSQL‑Suchschema‑Migrationen und Embedding‑Index‑Skripte wurden hinzugefügt, sodass Such‑Kandidaten und Reranker‑Ergebnisse im Debugger einsehbar sind.
- Die **`Qwen Validation Debugger`**‑Aufgaben 36 bis 45 wurden als End‑zu‑Ende‑Test mit synthetischen Daten durchgeführt.
- Gemeinsame Code‑Kandidaten müssen sowohl die Godot‑3/4‑Engine‑Prüfung bestehen, um als gemeinsam erhalten zu bleiben; andernfalls werden sie versionsspezifisch getrennt.
- Der erzeugte Code sowie die JSONL‑Dateien **`docs_chunks`**, **`api_mapping`**, **`label_prototypes`** werden in jedem Chunk sofort geprüft, um sicherzustellen, dass die erwarteten Ergebnisse der Godot‑3/4‑Cross‑Verification mit den tatsächlichen Antworten übereinstimmen.
- Nicht‑relevante JSONL‑Einträge werden in Test‑Items mit minimaler Titel‑Token‑Überschneidung erzeugt; fehlende Erläuterungs‑Kommentare und Beweis‑Symbole im Code werden nun von der Struktur‑Prüfung abgelehnt.
- Auch wenn die API‑Dokumentation Parameter‑Beschreibungen enthält, erfolgt die Prüfung ausschließlich anhand der tatsächlichen Identifier und Aufruf‑Struktur des Ziel‑Codes.
- Syntax‑ oder Antwort‑Einträge werden nicht mehr manuell in den Prompt eingetragen; stattdessen dienen ausschließlich die beobachteten Strukturen von erzeugtem Code und JSONL als Prüf‑Basis.
- Rückblick: [docs/retrospectives/2026-07-18.md](docs/de/retrospectives/2026-07-18.md)

### 17. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurde die offizielle Dokumentations‑JSONL‑Umwandlung auf 1 328 Einträge erweitert.
- Ein Favicon wurde erstellt.
- Der SEO‑Algorithmus wurde verbessert.
- Rückblick: [docs/retrospectives/2026-07-17.md](docs/de/retrospectives/2026-07-17.md)

### 15. Juli 2026

- Heute habe ich die Arbeit im Bus nach Seoul fortgesetzt.
- Auf Basis des am 13. Juli erstellten Dokuments zur Analyse des `Qwen Validation Debugger`‑Codes habe ich die Klassifizierung, die Synthese‑Code‑Erstellung, die JSONL‑Erstellung und den Validierungs‑Workflow von Grund auf erneut überprüft.
- Bei der Analyse wurden folgende Probleme festgestellt:
  - Die Erklärung des `common`/`separate`‑Klassifizierungsschritts wurde unverändert in die Eingabe für die Code‑Generierung übernommen, sodass fehlerhafte Versionssyntax in den nachfolgenden Generierungsschritt einfließen konnte.
  - Es wurde nicht geprüft, ob der erzeugte Synthese‑Code vom Godot‑Engine‑Parser akzeptiert wird; daher konnten Godot‑4‑spezifische Syntax in Godot‑3‑Code gelangen und trotzdem zum nächsten Schritt übergehen.
  - Es war schwierig sicherzustellen, dass für jede Version separat erzeugter Code dieselbe Funktion, denselben Eingabefluss, dieselben Ziele und Ergebnisse beibehält.
  - Die Feldtypen und verschachtelten Strukturen der JSONL‑Antworten wurden nicht ausreichend eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten.
  - Beim Erzeugen negativer JSONL‑Einträge könnte der aktuelle Code mit einbezogen werden, wodurch das Modell erneut direkte Belege aus dem aktuellen Code verwendet.
  - Wenn Slots unterschiedliche Versionen haben oder keine direkten Belege vor der Änderung vorhanden sind, kann das Modell fälschlicherweise ein `Ja` ausgeben.
  - Es fehlten differenzierte Wiederholungs‑ und Struktur‑Antwort‑Beschränkungen für HTTP 429, 502, 503, 504, Verbindungsabbrüche und Zeitüberschreitungen.
- Anstatt das Problem nur durch partielle Prompt‑Anpassungen zu lösen, wurde entschieden, den gesamten Ablauf neu zu strukturieren. Dazu wurde ein neues Dokument erstellt, das Eingabe, Erzeugung, Prüfung, Schema und Bewertung für synthetische E2E‑Daten definiert.
- Der Zweck des `Qwen Validation Debugger`, nämlich die E2E‑Prüfung mit synthetischen Daten vor dem Bau von Retriever und Validator, wurde erneut klar formuliert.
- Die Beschreibung des Klassifizierungsmodells wurde von der Code‑Generierung für Godot 3/4 getrennt, um ein Vermischen zu verhindern.
- Die erzeugten Synthese‑Codes werden nicht mehr ausschließlich dem Selbst‑Assessment von Qwen überlassen, sondern sofort mit `--check-only --script` in den echten Godot 3/4‑Engines geprüft.
- Negative JSONL‑Einträge werden nun dynamisch aus anderen Test‑Items generiert, ohne den aktuellen Code zu kopieren, und nach der Erzeugung wird geprüft, ob sie mit dem aktuellen Code direkte Überschneidungen aufweisen.
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu prüfen; Entscheidungen, die ausschließlich anhand von Version und direkter Text‑Begründung getroffen werden können, werden vor dem Modellaufruf verarbeitet.
- Design‑ und Test‑Protokolle: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Das bei Cloudflare erworbene `ideaworldlab.com` wurde mit dem Vercel‑Projekt verknüpft, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen.
- Ohne jedes Dokument manuell zu registrieren, werden Seiten, die aus README und Docs geparst werden, automatisch in canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD eingebunden, wodurch die SEO/GEO‑Basis konfiguriert ist.
- Dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde in der Google Search Console eingereicht; `ideaworldlab.com` zeigt 1 074 korrekt erkannte Seiten.
- Registriert bei Google, Bing, Naver und Yandex.
- Baidu wurde wegen der erforderlichen chinesischen Telefonnummer und regionalen Angaben nicht berücksichtigt.
- Rückblick: [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 260 auf 1 281 erhöht.
- Im `Qwen Validation Debugger` wurden die Einträge von Nummer 33 bis Nummer 35 fortgeführt.
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Web‑Design führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -weise wurde nötig.
- Ein Dokument zur Analyse der Code‑Struktur wurde erstellt, um zu unterscheiden, ob Prompt‑, Code‑ oder Generierungs‑Probleme vorliegen: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich das `Qwen Validation Debugger`‑Projekt zusammengefasst.
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Die mehrsprachige Entwicklungs‑Journal‑App wurde auf Vercel in Produktion gestellt.
- Bereitstellungs‑Link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle benutzerdefinierte Domain ersetzt.
- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 230 auf 1 260 erhöht.
- Am 11. Juli wurde eine automatische Übersetzungs‑Pipeline eingeführt.
- Rückblick: [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)

### 10. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurden die gesammelten offiziellen Dokumente von 1 180 auf 1 230 JSONL‑Einträge erweitert.
- Die mehrsprachige Übersetzungspipeline verzögert sich stärker als erwartet; es kann länger dauern, bis sie stabil läuft.
- In einem privaten Repository wurde die Synchronisationspipeline für mehrsprachige Dokumente getestet. Dabei habe ich folgende Kriterien festgelegt.

#### Dokumenten‑Struktur

- Das koreanische Dokument dient als Ausgangsdokument.
- Mehrsprachige Dokumente liegen in `docs/<lang>/…`.
- Unterverzeichnisse, die bisher direkt unter `docs/` lagen, werden als koreanische Basisdokumente angesehen und nach `docs/ko/…` verschoben.
- Sprachcodes sind **Standard‑Codes** wie `ja`, `zh`, `pt-BR` usw., nicht willkürliche Kürzel wie `jp` oder `ch`.
- Die `README.md` im Root bleibt das Root‑Dokument.
- Übersetzte README‑Versionen werden ebenfalls im Root behandelt.
- Änderungen an `README.md` dürfen nicht fälschlicherweise als Änderungen in Dateien unter `docs/` interpretiert werden.
- Existierende Sprachordner wie `docs/en`, `docs/ja` dürfen nicht zu verschachtelten Pfaden wie `docs/ko/en` führen.
- Beim Testen von Archiven werden nur `README` und `docs` entpackt und übernommen.

#### Links und Pfade

- Links in README und in den Docs werden an die Zielsprache angepasst. Beispiel: Ein koreanischer Link `docs/ko/...` wird im englischen README zu `docs/en/...`.
- Relative Pfade zwischen Dokumenten innerhalb von `docs/` werden ebenfalls sprachspezifisch umgeschrieben.
- Bildpfade, Unterverzeichnis‑Links und relative Pfade dürfen beim Übersetzen/Synchronisieren nicht kaputtgehen.
- Die Sprach‑Links im README sollen so gestaltet sein, dass der Nutzer das Gefühl hat, zur jeweiligen Sprachversion zu wechseln.

#### Automatische Synchronisation

- Wird eine Datei in `docs/ko` hinzugefügt, erzeugt das System entsprechende Dateien in den anderen Sprachen.
- Wird eine Datei in `docs/ko` gelöscht, wird sie in den anderen Sprachordnern ebenfalls entfernt.
- Änderungen an einer bestimmten Datei in `docs/ko` führen dazu, dass nur die entsprechenden Übersetzungen neu erzeugt werden.
- Das gesamte Projekt wird nicht jedes Mal von Grund auf neu übersetzt.
- Erfolgreich übersetzte Dateien werden nicht erneut bearbeitet.
- Bei einem Fehlschlag bleiben bereits erzeugte Ergebnisse erhalten.
- Nur die fehlgeschlagenen Ziel‑Dateien werden entfernt und beim nächsten Lauf neu erzeugt.
- Wenn die Versions‑Datei bereits die korrekte Sprache angibt, wird der Ordner übersprungen.
- Versions‑Dateien sollten einfach sein, z. B. `v1` oder eine reine Zahl, statt komplexer JSON/Hash‑Strukturen.

#### Übersetzungs‑Prozess

- Die Übersetzung wird mit einer echten API getestet.
- Mock‑Erfolge werden nicht verwendet.
- Die Chunk‑Größe wird anhand der offiziellen Kontext‑/Ausgabebegrenzungen des Modells festgelegt.
- Es ist wichtiger, die Ausgabe so zu kürzen, dass sie `max_tokens` nicht überschreitet, als den Eingabekontext zu beschneiden.
- Direkt nach der Übersetzung eines Chunks erfolgt sofort eine Prüfung.
- Fehlgeschlagene Abschnitte werden in eine Queue gestellt.
- Nur die in der Queue befindlichen Fehlbereiche erhalten ein größeres `depth`, werden feiner aufgeteilt und erneut übersetzt bzw. geprüft.
- Ein Ansatz, bei dem alle Chunks erst am Ende zusammengeführt und dann einmal geprüft werden, wird vermieden.

#### Prüf‑Kriterien

- Prüfen, ob koreanische Wörter im Ergebnis verblieben sind.
- Prüfen, ob überflüssige Leerzeichen entfernt wurden.
- Sicherstellen, dass die Markdown‑Struktur erhalten bleibt.
- Code‑Fences, Links, Bilder und Überschriften müssen unverändert bleiben.
- Bei Sprachen wie Chinesisch, die kürzer werden, reicht ein reiner Längen‑Check nicht aus.
- Das Ergebnis sollte manuell gelesen werden, um sicherzustellen, dass es im Vergleich zum Original keinen merkwürdigen Inhalt gibt.

#### Fehlermeldungs‑Protokoll

- Unterscheiden zwischen `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, leeren Antworten usw.
- Protokollieren von Antwort‑Header, -Body, Latenz, Modellname, Eingabe‑Größe und Token‑Verbrauch.
- Ein einzelner Fehler darf nicht die gesamte Pipeline stoppen oder bereits erzeugte Ergebnisse löschen.
- Bei wiederholten Fehlern zuerst die Ursache analysieren.

#### NVIDIA‑API‑Richtlinien

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.
- `gpt-oss-120b` akzeptiert Eingaben bis zu 128 k Token, aber die Ausgabe ist laut NVIDIA‑Richtlinie auf etwa 4 096 Token begrenzt.
- Auch wenn große Eingaben möglich sind, kann die Ausgabe wegen des Limits abgeschnitten werden; daher wird das Chunk‑Limit auf 4 096 Token festgelegt.
- Pro Minute werden maximal 40 Aufrufe versucht; bei Fehlern gelten Warte‑ und Retry‑Strategien.

#### Hard‑Coding‑Richtlinien

- Verwende feste Strukturen wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parser.
- Keine willkürlichen Ersetzungen oder Entfernungen von Wörtern.
- `example.com` darf nicht entfernt werden.
- Dokumente werden nicht einzeln per Pfad registriert.
- Sprachliche Formulierungen oder einzelne Sätze/ Wörter werden nicht erzwungen umgeändert.

#### Betriebs‑Richtlinien

- Sowohl GitHub Actions als auch ein selbstgehosteter Mac‑Runner werden berücksichtigt.
- Auf dem Mac soll nach Abschluss ein automatischer Commit/Push erfolgen.
- Der Fortschritt soll ähnlich wie bei GitHub Actions sichtbar sein.
- Der aktuelle Status von Sprache/Datei/Chunk muss im Log ersichtlich sein.
- Branch‑Name, Run‑URL, Fehlermeldung und aktueller Fortschritt werden klar protokolliert.

#### Nebenbemerkungen

- Interessantes Dokument entdeckt:  
  - [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)  
  - Auch ohne API‑Key liefert ein `curl`‑Aufruf Text‑Antworten; Bildgenerierung scheint ebenfalls möglich.  
  - Könnte ohne Kosten experimentell genutzt werden.  
  - Erste Prototypen wurden entwickelt; nach weiterer Nutzung wird das Ergebnis später veröffentlicht.

- Die Version‑Trennung des **Qwen Validation Debugger** wurde neu strukturiert:  
  - `docs_chunks` bleibt als Code‑Erklärungs‑Basis für Godot 3‑ und Godot 4‑Code erhalten.  
  - Statt separater JSONL‑Dateien für Godot 3 und Godot 4 werden beide Code‑Versionen gemeinsam in ein `3 → 4`‑Transformations‑JSONL eingebettet.  
  - Erwartete Validierung für das `3 → 4`‑Transformations‑JSONL: Godot 3‑Code → **Ja**, Godot 4‑Code → **Nein**.  
  - Für neutrale Transformations‑JSONL ist die Erwartung für beide Codes **Nein**.

- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurde die Menge der konvertierten offiziellen Dokumente von 1 074 auf 1 180 erhöht.
- In den frühen Morgenstunden habe ich zusammen mit einem SSAFY‑Kommilitonen über KI‑Philosophie, Astronomie und verschiedene Hypothesen diskutiert; dabei fühlte ich meinen Horizont deutlich erweitert.
- Im Gespräch mit dem SSAFY‑Kommilitonen über das Thema „Wird KI nicht doch dem Menschen gleichen?“ habe ich KI‑Lernen und menschliches Lernen nebeneinandergestellt:
  - Der Prozess, in dem ein Baby die Welt über Sinne wie Sehen, Hören und Riechen erlernt, wirkt ähnlich wie **SFT**, und das wiederholte Korrigieren der Eltern könnte man als **DPO** interpretieren.
  - Man könnte sich vorstellen, eine KI‑Simulation mit Kindheits‑KI, trainierter KI und Ereignissen wie Nachkommen/Verschwinden/Entstehung zu versehen, ebenso wie natürliche Ereignisse (Erdentstehung, Evolution, Meteoriteneinschläge, Erdbeben) zu integrieren.
  - Wenn alle KIs dieselbe Philosophie und dieselben Sicherheitsregeln besitzen, könnten sie entweder zum Mittelwert konvergieren oder zusammenbrechen; daher wäre ein Ökosystem aus KIs mit unterschiedlichen Philosophien und Fähigkeiten sinnvoll.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz lässt sich mit KI‑Halluzinationen vergleichen, und das Führen von Tagebüchern, Lesen und Kontext‑Erfassung fühlt sich für Menschen ebenfalls wie fortlaufendes Lernen und Gedächtniskorrektur an.
- Ich habe kurz die von meinem SSAFY‑Kommilitonen geteilten Referenzmaterialien geprüft:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Eine Seite, auf der man Docusaurus‑Dokumentationssites direkt im Browser testen kann.
  - DesignCompass‑Artikel zu **Meta Astryx**: Ein Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant war, dass das System so gestaltet ist, dass KI‑Coding‑Agents es leicht verstehen und nutzen können.
- Da das **README** immer größer wird, könnte die **Qwen PR Review** den eigentlichen Code‑Review‑Kontext verlieren, weil sie zu viel Zeit mit dem Lesen des README‑Inhalts verbringt.
- Im **Qwen PR Review**‑Workflow habe ich daher die Datei `README.md` von den Review‑Eingaben ausgeschlossen.
- Mit dem **Qwen Validation Debugger** habe ich die Einträge von 23 bis 32 fortgeführt.
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Während ich gestern Übersetzungen erledigte, kam mir die Idee, meine bisherigen Rückblicke, Fehlversuche und Denkprozesse wie bei Vercel in neun Sprachen zu betreiben.
- Das bleibt vorerst ein Gedankennotiz, bis ich ein Übersetzungs‑Programm einsetze.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der konvertierten offiziellen Dokumente von 1 040 auf 1 074 erhöht.
- Der **Qwen Validation Debugger** wurde von Eintrag 22 bis Eintrag 23 weitergeführt.
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Wir planen, ein Godot‑Modell zu erstellen und darauf basierend Spiele zu entwickeln; deshalb werden wir täglich Schlüsselwörter im [docs/story/README.md](docs/de/story/README.md) festhalten.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der konvertierten offiziellen Dokumente von 950 auf 1 040 erhöht.
- Der **Qwen Validation Debugger** hat die Einträge von 11 bis 22 nach dem ursprünglichen Eintrag 10 aufgezeichnet.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte an Kontingent‑ und Laufzeit‑Beschränkungen, sodass ich auf lokale Ausführung auf meinem MacBook umstieg. Beim Chunk‑basierten Übersetzen kam es gelegentlich zu leeren Antworten, weshalb die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nachdem ich am 4. Juli eine strenge Lizenz gesetzt hatte, konnte ich nachts nicht schlafen und fühlte mich unruhig – ich habe meine Gedanken sortiert.
- Ich habe das Repository `idea_world` wie ein Hobby‑Archiv angelegt, aber das strenge Warnsignal passt nicht zur Natur des Repos.
- Als Anlass zur Selbstreflexion habe ich einen Rückblick geschrieben.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der konvertierten offiziellen Dokumente von 850 auf 950 erhöht.
- Die kostenlosen NVIDIA‑Endpunkt‑Modelle scheinen ein `max_tokens`‑Limit von etwa 4096 zu haben; das stellte eine Einschränkung in meinem Übersetzungspipeline‑Test dar.
- Rückblick: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Ich habe eine Lizenzdatei erstellt, weil mir meine Arbeiten sehr am Herzen liegen und ich Code, Dokumentation und Daten schützen möchte.
- Die Root‑Lizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihrer ursprünglichen Lizenz folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) separate Hinweise eingefügt.
- Anfangs befürchtete ich, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten; am 5. Juli habe ich beschlossen, die Formulierungen zu mildern und den Fokus auf Quellen‑ und Hinweis‑Angaben zu legen.
- Demnächst plane ich ein umfangreiches Dokument, das Roadmap, Rückblicke, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen zusammenfasst.
- Angelehnt an den offiziellen GitHub‑Dokumentations‑Übersetzungs‑Workflow habe ich vorläufig neun Sprach‑Links für das README vorbereitet:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte bereits für vier Sprachen; für alle neun Sprachen sind weitere Tests nötig.
- Rückblick: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch einen Instagram‑Reel habe ich erfahren, dass NVIDIA unter `https://build.nvidia.com/models` Modell‑APIs anbietet:
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte im Filter **Free Endpoint**.
  - Der genaue Umfang der kostenlosen Angebote, Aufruf‑Limits und modell‑spezifische Nutzungsbedingungen müssen noch geprüft werden.
  - Ich werde untersuchen, wie sich das in den Godot‑Dokumentations‑ und Datenverarbeitungs‑Workflow integrieren lässt.
- Da derzeit viele Dokumente entstanden sind, plane ich den Aufbau eines automatischen Übersetzungssystems:
  - Zunächst muss ein Workflow entwickelt werden, der offizielle Dokumente, Rückblicke und Design‑Dokumente mehrsprachig aufbereitet.
  - Ein entsprechender privater Repository‑Test läuft bereits.
  - Die Übersetzungspipeline, die die kostenlosen NVIDIA‑Modelle nutzt, funktioniert teilweise über GitHub‑Workflow‑Secrets.
  - Sobald sie stabil ist, soll sie eingeführt werden; Übersetzung und Synchronisation benötigen jedoch beträchtliche Zeit.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der konvertierten offiziellen Dokumente von 737 auf 850 erhöht.
- Mit dem am 30. Juni erstellten `Qwen Validation Debugger` habe ich 10 von 50 Test‑Items geprüft:
  - Bei Item 1 wurde ein alternatives Code‑Erklärungskandidat in `docs_chunks` fälschlicherweise als **Ja** bewertet, weil er als Beleg herangezogen wurde.
  - Bei den Items 3, 4 und 7 erschien ein Migrations‑Beleg für Godot 3 bereits als **Ja** in Godot 4‑Code, was ein Problem darstellt.
  - Bei Item 8 wurde ein thematisch ähnlicher `docs_chunks`‑Kandidat trotz falscher Code‑Umsetzung als **Ja** eingestuft.
  - Statt einzelne Zeichenketten zu blockieren, soll der Validierungs‑Prompt so verfeinert werden, dass er die Beziehung zwischen aktuellem Code und JSONL‑Kandidat genauer beurteilt.
- Rückblick: [docs/retrospectives/2026-07-03.md](docs/de/retrospectives/2026-07-03.md)

### 2. Juli 2026

- Keine separate Retrospektive
- Mit dem Markdown → JSONL Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 655 auf 737 Einträge erhöht
- Für die nächste Zeit plane ich, statt großer Implementierungen täglich kurze Sammel‑Logs in dieser Form zu veröffentlichen
- Die Sammlung erfolgt nur, wenn RunPod gestartet wird

</details>

<details>
<summary>Juni 2026</summary>

### 30. Juni 2026

- Da es Weltmeisterschaftssaison ist und ich wegen des Anschauens der WM nicht richtig schlafen konnte, habe ich nicht viel arbeiten können
- Die Markdown → JSONL‑Umwandlung von `localhost:8501` ist derzeit bis etwa 655 Einträge fortgeschritten
- Heute habe ich mich darauf konzentriert, ein einfaches Validierungs‑Test‑Debug‑Tool zu erstellen und zu verfeinern, anstatt große Sammlungen/Lernvorgänge durchzuführen
- Ich habe die Strategie für das Validierungs‑Test‑Debug‑Tool festgelegt und das separate Web‑Tool `Qwen Validation Debugger` implementiert
  - Der Ausführungspfad ist `tools/qwen-validation-debugger`
  - Der lokale Ausführungsbefehl lautet `npm run validation-debug:debug`
  - Die Standardadresse ist `http://127.0.0.1:8520/`
- Am 28. Juni habe ich mit dem Qwen‑Chatbot Godot‑Code‑Chunks und JSONL selbst erstellt und die „Ja/Nein“-Validierung manuell durchgeführt
  - Dieses Verfahren hat die Machbarkeit gezeigt, aber je mehr Einträge hinzukamen, desto mehr Kopieren/Einfügen und Ergebnisvergleiche wurden nötig
  - Insbesondere mussten die drei Tabellen `docs_chunks`, `api_mapping` und `label_prototypes` vollständig getestet werden; bei gemeinsamer Syntax sind 6 Slots nötig, bei Versionsunterscheidung 12 Slots, was die manuelle Verwaltung stark verkompliziert
- Das Tool lädt als Beispiel 50 Godot‑Testeinträge, und für jeden Eintrag lässt es Qwen zuerst kennzeichnen, ob es sich um gemeinsame Syntax oder um eine Trennung zwischen Godot 3/4 handelt
  - Bei gemeinsamer Syntax wird ein gemeinsamer Code erzeugt
  - Bei Versionsunterschieden werden jeweils ein Godot 3‑Code und ein Godot 4‑Code erzeugt
  - Anschließend werden die JSONL‑Slots pro Tabelle automatisch zusammengestellt
- Ich habe erneut bestätigt, dass man `docs_chunks`, `api_mapping` und `label_prototypes` nicht einfach zu einem einzigen „Ja/Nein“ zusammenfassen kann
  - `docs_chunks` dient als Beleg für Code‑Erklärungen, daher ist „Ja“ korrekt, wenn der Code exakt übereinstimmt
  - `api_mapping` und `label_prototypes` sind Belege für Migrations‑Quellen; häufig ist „Nein“ richtig, wenn bereits Code für Godot 4 oder gemeinsame Syntax angewendet wurde
  - Deshalb wurden die Slot‑Bezeichnungen in `Erklärungs‑Beleg`, `Irrelevante‑Erklärung`, `Umwandlung‑erforderlich`, `Bereits‑angewendet`, `Gemeinsam/Unnötig`, `Irrelevante‑Umwandlung` unterteilt
- Der größte Unterschied, den ich beim Erstellen des Tools festgestellt habe, ist die Trennung von `JSONL‑Erzeugungs‑Basiscode` und `Validierungs‑Zielcode`

- Zu Beginn war die Struktur so, dass JSONL, das mit Godot 3‑Code erstellt wurde, nur mit Godot 3‑Code validiert wurde und JSONL, das mit Godot 4‑Code erstellt wurde, nur mit Godot 4‑Code validiert wurde  
- In der Praxis muss jedoch überprüft werden, ob bei Anbringung von JSONL nach dem Godot 3‑Standard an Godot 4‑Code ebenfalls „Nein“ ausgegeben wird  
- Deshalb wurden für jeden Slot separate Schaltflächen „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils separat gespeichert  

- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert  
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen  
  - Jetzt erfolgen Auswahl der Elemente, Beschriftung, Code‑Generierung, JSONL‑Erstellung, Godot 3/4‑Kreuzvalidierung sowie die Ansicht von Roh‑Prompt/Response auf einem einzigen Bildschirm  
  - Statt nur schnell viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde  
  - Beim Wiederholen von 50 Test‑Items reduziert sich der zu merkende Zustand für die Person, sodass Fehlermuster schneller erkannt werden können  

- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man sendet, in welcher Reihenfolge die massenhafte JSONL‑Erstellung/Validierung aufgerufen wird und wie Validierungs‑ und Anforderungs‑Prompts zusammengesetzt sind  
  - Die erwartete Antwort ist je nach Beschriftung und Slot‑Charakteristik festgelegt, sodass die „Ja“/„Nein“‑Kriterien nicht verwirren  
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich viel schneller erkennen, welche Code‑ und JSONL‑Kombination fehlschlug  
  - Auch wenn ein Fall wegen des Prompts fehlschlug, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind  

- Da das Tool nun weitgehend fertig ist, soll das Tempo künftig etwas reduziert werden; statt die Menge zu erzwingen, wird die Validierungs‑Basis langsam verfeinert  

- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute ist das Ziel, zu entscheiden, welchem Such‑/Verifizierungs‑Ansatz man folgt
  - `chunkText` bleibt unverändert als Eingabe, und es muss entschieden werden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden sollen
  - Anfangs war es kein festes Design, sondern ein Sammeln von Vor‑ und Nachteilen der jeweiligen Suchmethoden, die über ChatGPT erhalten wurden, sowie von `Ja`/`Nein`‑Antwortflüssen als Entscheidungsgrundlage
  - Anschließend wurde anhand von Simulationen pro Alternative und einer Gesamttabelle beschlossen, die F‑Strategie vorrangig zu übernehmen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Das heißt, `chunkText` bleibt das Such‑Input, BM25 und Embedding sammeln breit Kandidaten, der Reranker sortiert neu, und zuletzt prüft Qwen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Test wird mit Qwen durchgeführt, indem je 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle getestet werden
  - In jeder Tabelle werden etwa 50 Stichproben in „relevante Fälle“ und „nicht‑relevante Fälle“ aufgeteilt, um zu sehen, wie sich die Antworten `Ja` und `Nein` unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen oder verworfenen Beleg zum tatsächlichen Code‑Chunk anerkennt
  - Da alles manuell erfolgt, ist das zu testende Volumen größer als erwartet
  - Es wurden 50 Godot‑Test‑Items erstellt, und für jedes Item müssen die drei Tabellen `docs_chunks`, `api_mapping` und `label_prototypes` geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax wird ein Godot‑Code‑Chunk erstellt, dann die erwarteten `Ja`/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes` erzeugt, und anschließend Prompt + Test‑Code + 6 Daten eingesetzt, um das Antwortmuster zu beobachten
  - Bei nicht‑gemeinsamen Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikations‑Metrik (z. B. F1‑Score) zusammenzufassen, muss das true/false‑Ergebnis jedes Falls manuell festgehalten werden
  - Daher wurde entschieden, dass es unmöglich ist, alle 50 an einem Tag zu erledigen; das heutige Ziel wird auf `5` reduziert
  - Nach den 5 Items wird nicht einfach die Testanzahl erhöht, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster analysiert
  - Tatsächlich wurden 5 von 50 Items bearbeitet
  - Auch bei nur 5 Items zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich sind
  - Insbesondere bei Code mit Versionsunterschieden kann ein JSONL nach Godot 3 bei Prüfung von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrations‑Belegen ein `Ja` ergeben, und umgekehrt kann ein JSONL nach Godot 4 bei Prüfung von Godot 3‑Code ein uneindeutiges Ergebnis liefern, wenn source/target‑Zeichenketten vermischt sind
  - Deshalb soll ab dem nächsten Test nicht nur geprüft werden, ob die 6 Antworten `Ja/Nein` passen, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann die `JSONL‑Erstellungs‑Version` von der `Prüf‑Code‑Version` trennen, um die Rohantworten zu protokollieren
  - Dabei wird klar, dass nicht nur der Verifizierungs‑Prompt angepasst werden muss, sondern auch die Prompt‑Strategie und die Datensatz‑Sammel‑Strategie überarbeitet werden sollten
  - Künftig sollte beim Erstellen von JSONL darauf geachtet werden, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrations‑Belege nicht vermischt werden, indem die Sammel‑/Erstellungs‑Kriterien stärker getrennt werden
  - Gleichzeitig wird die offizielle Dokument‑Markdown → JSONL‑Umwandlung fortgesetzt; zum heutigen Stand wurden von insgesamt 1.570 Markdown‑Dateien etwa 600 in JSONL konvertiert
- Test‑Protokoll‑Dokument: [Qwen Godot Code JSONL‑Beweisabgleich‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Schemakonzept: [Qwen Test-JSONL Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Recherche‑Notiz: [Retriever Suchalternative ChatGPT Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Beispiel‑Zerlegungs‑Dokument: [Retriever Suchalternative Zerlegungsdokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
- Detail‑Dokumente pro Alternative: [A aktuelle Volltext](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. geschriebenes [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) erneut gelesen und festgestellt, dass die Konsistenz des gesamten Dokuments fehlt
  - Statt Inhalte einfach anzuhängen, ist ein Dokument nötig, das das gleiche Thema am 27. erneut zusammenfasst
  - Deshalb wurde [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das ursprünglich am 27. erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabeverfahren schwer nachzuvollziehen war
  - Anschließend wurde die Dokumentenrichtung anhand von PR‑Feedback neu ausgerichtet
  - Die Form wurde geändert, sodass in den mit `# <상대경로>` ausgeklappten Eingaben konkret angegeben wird, welche Datei und welche Zeile in den AST‑Parser gelangen
  - Wie bei `player.gd` E020‑E034 wird anhand tatsächlicher Zeilenbereiche beschrieben, wie ein Teil des Textes in die Retriever‑Suche und die LLM‑Bewertung übergeht
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Textabschnitts verwendet – diese Annahme wurde erneut fixiert
- `docs_chunks`, `api_mapping`, `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, und die Suchkandidaten werden anschließend vom LLM verifiziert
- Die heutige Arbeit hatte zum Ziel, vor der eigentlichen Implementierung festzulegen, dass KI nicht willkürlich Bereiche ändert oder abstrakte Strukturbeschreibungen verwendet, sondern dass Eingabe und Ausgabe an den jeweiligen Punkten klar dokumentiert sind
  - Roadmap: [Verfolgung des Linienflusses von der Quelleneingabe bis zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Ablauf zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` gestartet, um die Godot‑Projekteingabe direkt zu inspizieren
  - Die mit `# <상대경로>` ausgeklappten Projekteingaben werden dateibasiert wieder aufgeteilt; `.gd` wird zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Bei einem kleinen Godot‑Projekt wurden `5 files`, `14 chunks`, `AST 9`, `Direct 5` erzeugt
  - Dokumentdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen, und der Ausschluss sowie dessen Grund bleiben sichtbar
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem aktuellen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "..." }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Einfügen von Beispiel‑Godot‑Code beim Laden der Seite wurde entfernt
  - Beim erneuten Hochladen derselben Datei/Ordners wird das `change`‑Ereignis des Browsers erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Antworten hinzugefügt
  - Beim PostgreSQL‑Suchpfad wird bei fehlgeschlagener Client‑Erstellung/Verbindung `client.end()` defensiv aufgerufen, sodass das Aufräumen sicher funktioniert
- Die Ergebnisse der Implementierung wurden mit Screenshots in einem separaten Dokument festgehalten
- Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Screenshot: [Source Flow Debugger Godot Analysebildschirm](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Aufteilung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping`, `label_prototypes` allein anhand von `chunkText` zurückkommen
  - Außerdem muss im Qwen‑Validierungsschritt entschieden werden, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen werden soll
- Vor dem Einbinden der DB‑Suche wurden Demo‑Godot‑Chunks und zugehörige/ungeeignete JSONL mit GPT erzeugt, um Prompt‑Matching‑Strategien zu testen
  - Zunächst fragte man: „Enthält dieses JSONL Inhalte, die zum Quellcode passen? Bitte nur Ja/Nein antworten.“ – sowohl passende als auch unpassende JSONL wurden mit „Ja“ beantwortet
  - Danach wurde eingeschränkt, dass einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten
  - Statt breiter Wortähnlichkeit oder Vorwissen des LLM über Godot soll ausschließlich der im JSONL stehende Text als Beleg herangezogen werden; passende JSONL erhalten „Ja“, unpassende „Nein“
  - Diese Experimente zeigten, dass die Qwen‑Validierung nach der DB‑Suche nicht auf „plausibler semantischer Ähnlichkeit“ beruhen darf, sondern prüfen muss, ob das gefundene JSONL einen direkten Textbeleg für das aktuelle Chunk enthält
- Beobachtungstagebuch: [JSONL‑Sammelstatus‑basierte Test‑Repository‑Auswahl‑Beobachtungsprotokoll](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Beobachtungstagebuch: [JSONL Beobachtung des Prompt‑Abgleichs der Begründung](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen/ungeeigneten JSONL erstellt werden, um wiederholt zu testen, welche Begründungen Qwen für „Ja“ bzw. „Nein“ liefert

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt und Quellcode‑Eingabe an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntaxanalyse, sondern wird getrennt nach Analyseintention und Retriever/LLM‑Bewertungsrichtung behandelt
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Fragments extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen suchen und die Vektor‑DB abfragen
  - Das heute erstellte Dokument muss morgen erneut überprüft werden. Insbesondere muss geprüft werden, ob die Grenzen zwischen AST‑Fragments, Direct‑Chunks, Retriever‑Query und Trace‑Metadata im Dokument konsistent bleiben
- Roadmap: [Ablauf, bei dem Quellcode‑Eingabe an die AST‑Analyse übergeben wird](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 25. Juni 2026

- In der Godot-Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Es sucht offizielle Dokumentations‑Chunks anhand von AST‑/Code‑Fragmenten und Prompt, verwirft irrelevante Belege und erzeugt ein Erklär‑JSONL.
  - `api_mapping` ist das Ziel, das speichert, wie Funktionsnamen, Klassennamen und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, das Transformationsmuster speichert, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster geändert wurden.
- Das Projekt auf GitHub oder das lokale Dateisystem wird in AST‑/Code‑Fragment‑Einheiten analysiert, die erforderlichen Retriever werden aufgerufen und anschließend Qwen 3.6 on‑demand aufgerufen; diese Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdown wird je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen der Nutzung/Aufrufmuster) eingeteilt und als JSONL gespeichert
  - Die Retriever‑Suchergebnisse pro Fragment, die LLM‑Validierungsergebnisse und die Validator‑Bestätigung werden als JSONL/Score‑DB‑Fluss gespeichert
  - Spalten, Aggregationsmethoden und Klassifizierungs‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für Vor‑Klassifizierungsergebnisse des Dateisystems
  - Auf Basis des klassifizierten Dateisystems soll später Quellcode für SFT und DPO erstellt werden
  - Während der Dokumentation der LLM‑Klassifizierung wurde festgestellt, dass der vom LLM erzeugte Code fälschlicherweise nur die ersten 3000 Zeichen des gesamten Markdown‑Dokuments übermittelte; das wurde korrigiert, sodass nun das gesamte Markdown übermittelt wird
  - Dieser Vorfall bestätigte erneut, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifizierung des tatsächlichen Verhaltens des Codes ist
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgesetzt wurde
  - Nach dem Neustart der App wurden noch zu bearbeitende Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die bestehenden Klassifizierungsergebnisse und setzte die Verarbeitung ab derselben Datei fort
  - Für langwierige Konvertierungsaufgaben ist eine Benachrichtigung nötig, die frühzeitig über das Beenden/Unverfügbar‑Sein des RunPod‑Servers informiert
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungsprotokoll: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)

- Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22. Juni 2026

- Godot‑Offizieldokumentation: Lokale PostgreSQL‑Einrichtung für RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis wird ein `pgvector/pgvector:pg16`‑Container gestartet
  - Die DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst
  - Tabellen und Indizes für keyword/exact‑Suche definiert: `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports`
  - Die Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt
  - DB‑Einrichtungsdokument: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Prozess zum Erstellen eines Markdown‑→‑JSONL‑Konverters und zum Einspielen in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein Zwischen‑JSONL‑Produkt konvertiert, um Vorschau und Validierung zu ermöglichen
  - Das Konverter‑Ergebnis wird in `docs_chunks`, `api_mapping` und `label_prototypes` aufgeteilt und in ein Format gebracht, das sich leicht in die lokale PostgreSQL importieren lässt
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe, warum das Repository zunächst öffentlich und dann wieder privat gestellt wurde, sowie Überlegungen zur Veröffentlichung werden reflektiert
  - Aufgrund von Unsicherheit über das aktuelle Können war die Öffentlichkeit belastend, aber das Teilen von Aufzeichnungen kann anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen
  - Geplant war, in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM einen lokalen LLM‑Endpoint zu betreiben und GitHub‑Workflows/PR‑Reviews zu automatisieren
  - Da das Oracle‑Cloud‑Konto verloren ging und die RunPod‑Einrichtung umständlich war, wird die LLM‑basierte PR‑Review‑Automatisierung später erneut angegangen
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu laden
  - Das Konvertieren einer Datei dauert länger als erwartet, sodass unklar ist, ob alle 1 500 heute fertig werden
  - Nach aktuellem Log‑Stand wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien verarbeitet, insgesamt 43 Dateien
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien werden rechnerisch etwa 42 Stunden benötigt
- Für morgen und übermorgen ist wenig Zeit zu erwarten; der weitere Validierungsplan wird festgehalten
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL importiert und auf Durchsuchbarkeit geprüft
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird in einem kleinen Test von Python‑Skript → AST‑Parser → Retriever → evidence‑JSONL → Qwen 3.6‑API‑Aufruf verifiziert
  - Zwischendurch wird beobachtet, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet

### 21. Juni 2026

- Das gesamte Godot LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrahmenbedingungen wankten
  - Es wird angenommen, dass zunächst die gesamte Architektur einmalig zusammengefasst werden muss, bevor die einzelnen Schritt‑Architekturen separat entworfen werden
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das RAG‑Klassifikator‑Schema und die Architektur der offiziellen Godot‑Dokumentation wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Definition der Kriterien zur Umwandlung der Markdown‑Quelltexte aus `outputs/godot_docs_full/pages` in JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Verantwortungs‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)

- Erinnerung an die Fragen an Qwen bezüglich der Implementierungsrichtung des Markdown → JSONL Konverters festgehalten.  
- Zusammengefasst, dass über einen einfachen CLI‑Konverter hinaus Web‑Upload, API‑Key‑Eingabe, Überprüfung des Konvertierungs‑Diffs, Schema‑Validierung und Multi‑Table‑Routing erforderlich sind.  
- Es wird angegeben, dass eine Markdown‑Datei gleichzeitig auf `docs_chunks`, `api_mapping` und `label_prototypes` abgebildet werden kann.  
- Rückblick: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

### 20. Juni 2026

- Es wurde beschlossen, Richtlinien zu entwickeln, um zu verhindern, dass bei der Datensammlung bösartige Daten erfasst werden
  - Da von KI erzeugter Code oder Dokumente ASCII‑Varianten, Unicode‑Verwechslungszeichen, unsichtbare Steuerzeichen oder obfuscierte Zeichenketten enthalten können, muss überlegt werden, wie man diese bereits in der Erfassungsphase erkennt und normalisiert
  - Es wurde festgehalten, dass es wichtiger ist, zunächst Kriterien zum Filtern von bösartigen/verschmutzten/obfuskierten Daten zu definieren, anstatt einfach nur große Mengen an GitHub‑Daten zu sammeln
- Aufgrund von Konditionsproblemen kann die Arbeit vorübergehend etwas verzögert werden

### 18. Juni 2026

- Gestern habe ich im Café etwa einen Liter Kaffee getrunken, und heute ging es mir sehr schlecht, sodass ich nicht richtig programmieren konnte  
- Am 17. Juni wurden alle von der Basislinie abgeleiteten Godot‑RAG‑Chunking‑/Nachbearbeitungs‑Ausgaben entfernt  
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1‑Katalog/Index/Mapping‑Ausgaben gelöscht  
  - Entwurfs‑Skripte für Chunking/Nachbearbeitung/Validierung sowie den ersten RAG‑Chat/Index‑Entwurf ebenfalls entfernt  
  - `work/godot_rag/` bleibt vorerst leer, um fehlerhafte Ausgaben nicht als Basislinie zu verwenden  
- Der Grund für die Bereinigung wurde als Rückblick festgehalten  
  - Es wurde festgestellt, dass das Problem darin lag, dass das Chunking begonnen wurde, bevor die ursprüngliche offizielle Dokumentationsstruktur ausreichend analysiert war  
  - Das Ziel, die gesamte offizielle Godot‑Dokumentation als Grundlage zu nutzen, wurde durch „MVP‑Kern‑APIs“, die das LLM willkürlich auswählte, sowie durch Hard‑Coding‑/Über‑Engineering‑Ansätze verwässert  
  - Es wurde angegeben, dass ChatGPT/Codex eigenständig den Umfang reduzierte oder annahm, dass eine Antwort bereits vor Abschluss eines Schrittes vorlag, und daraufhin weitere Ausgaben erzeugte, obwohl ich das nicht angeordnet hatte  
  - Wenn die Herkunft von LLM‑Generaten, Regex‑Kandidaten, offiziellen Dokumentationsbelegen und vom Nutzer genehmigten Regeln vermischt wird, können sie nicht als Grundlage für Labeler‑/RAG‑Entscheider verwendet werden  
- Die Mängel der aktuellen Architektur wurden erneut dokumentiert  
  - Die statische Analyse‑Schicht ist schwach  
  - Es fehlt eine GDScript‑AST/Parser‑basierte Validierung  
  - Der Abhängigkeitsgraph des Godot‑Projekts ist unzureichend  
  - Laufzeit‑/Syntax‑Validierung ist schwach  
  - Das Label‑Taxonomie ist noch grob  
  - Die Unterscheidung der Herkunft von LLM‑Generaten und validierten Antworten ist schwach  
  - Das Design zur Vermeidung von Datenlecks/Doppelungen ist unzureichend  
- Die nächste Arbeitsrichtung wird auf die Analyse der Original‑`godot_docs_full`‑Dokumentation zurückgesetzt  
  - Statt sofort RAG oder Katalog neu zu erstellen, wird zunächst `outputs/godot_docs_full/pages` selbst analysiert  
  - Es muss geprüft werden, welche Markdown‑Struktur die Klassen‑Referenz, Migration und Tutorial‑Dokumente jeweils haben  
  - Entsprechend der Struktur der offiziellen Godot‑Dokumentation muss neu entschieden werden, ob Chunk‑Einheiten pro Seite, pro Abschnitt oder pro API‑Member verwendet werden sollen  
  - Vor dem Chunking muss zunächst ein Validierungs‑Report‑Standard definiert werden.

- Entwicklungsrückblick: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/de/retrospectives/2026-06-18-godot-rag-reset.md)

### 17. Juni 2026

- Godot 4 Coding‑Modell‑Richtung wird nicht mehr als einfaches Q&A‑Lernen, sondern aus der Sicht des SWE‑Agent‑Trajektorien‑Lernens neu strukturiert
  - Es wird angenommen, dass allein kleine Instruction‑Q&A‑Aufgaben Anfragen wie „Erstelle eine Karte“ auf Projektebene nicht bewältigen können
  - Tatsächliche Coding‑Agenten benötigen eine Trajektorie, die Repository‑Durchsuchung, Auswahl relevanter Dateien, Code‑Änderungen, Test‑/Verifikation und Patch‑Erstellung umfasst
  - Als relevante Stichwörter werden `Long-context repository-level software engineering agent training` und `SWE-agent trajectory training` festgehalten
  - Als Referenzbeispiele werden SWE‑Agent‑Trajektorien, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai‑Datensatz aufgeführt
- Der gesamte Roadmap für die Entwicklung von Godot LLM wird in Bild‑ und Dokumentform festgehalten
  - Der Gesamtfluss wird in den Schritten `Daten → 1. RAG‑Chatbot → SFT → DPO → SWE‑Agent` strukturiert
  - Von Vorbereitung Stufe 0 bis kontinuierlicher Verbesserung Stufe 6 wird unterschieden; dabei werden Daten‑Erfassung/‑Strukturierung, 1. RAG‑Chatbot, Daten‑Labeling, Modell‑Training, SWE‑Agent‑Entwicklung sowie Betrieb/‑Retraining dokumentiert
  - Der Kern besteht darin, zuerst den 1. RAG‑Chatbot zum Godot‑Dokumentations‑Experten zu machen, diesen Chatbot zur Kennzeichnung/Verarbeitung von GitHub‑Daten zu nutzen und anschließend das Modell‑Training sowie den SWE‑Agent auszubauen
- Die auf dem Godot RAG‑Detektor basierende Daten‑Generierungsstruktur wird als Notiz ergänzt
  - Die endgültige Label‑Entscheidung wird nicht dem LLM überlassen, sondern das System‑Pipeline bestimmt Label und Validierung
  - Das LLM übernimmt nur unterstützende Generierungsaufgaben wie geänderten Code, Erklärungen, SFT‑Fragen/‑Antworten, schlechte DPO‑Antworten, Patch‑Entwürfe usw.
  - Der Ablauf wird anhand von API‑Mapping‑DB, offizieller Dokumentations‑Vektor‑DB und Label‑Prototype‑DB beschrieben: Symbol‑Extraktion → Suche → Label‑Scoring → JSONL‑Zusammenstellung/‑Validierung
  - Die zu erzeugenden Datensätze werden in acht Kategorien eingeteilt: Versionsklassifikation, API‑Mapping, Migrations‑Fix, Instruction‑SFT, DPO‑Präferenz, Repository‑Explorer, Patch‑Generierung, Metadaten‑Verifikation
- Der MVP‑Entwicklungsfluss vom Godot RAG‑Detektor zum Qwen 3.6‑Coding‑Modell wird separat notiert
  - Der Ablauf von der Vorbereitung des Originaldokuments `godot_docs_full.zip` über das erste Chunking mit `chunk_docs.py`, Godot‑spezifische Nachbearbeitung bis zum Aufbau einer lokalen Such‑Infrastruktur wird dokumentiert
  - Durch Kombination von Vector‑DB, Keyword‑Index, Reranker, API‑Mapping‑DB und Label‑Prototype‑DB wird ein System geschaffen, das die Labels selbst bestimmt
  - Nach Strukturierung der GitHub‑Daten wird der RAG‑Detektor ausgeführt; das LLM übernimmt nur noch unterstützende Rollen wie geänderten Code, Erklärungen oder QA‑Beispiele
  - Im ersten Qwen 3.6‑SFT‑Durchlauf liegt der Fokus auf Godot 4‑Denken, Grundausgabe von GDScript und Ablehnung von Godot 3‑APIs; anschließend folgt die Erweiterung zu DPO und SWE
- Zur Lösung des Problems mit der GitHub‑Grass‑Anzeige werden Git‑Author/Email‑Einstellungen festgehalten
  - Die globale Git‑Konfiguration wird zu `yyeongjin <appsky1888@gmail.com>` geändert
  - Es wurde festgestellt, dass in der bestehenden `main`‑Historie die Author‑/Committer‑E‑Mails gemischt waren (lokaler Host, Naver‑E‑Mail, GitHub‑noreply usw.)

- `main`-Verlaufs Author/Committer auf `yyeongjin <appsky1888@gmail.com>` vereinheitlichen und auf das Remote übertragen
- Der Zustand vor dem Umschreiben wird im lokalen Backup-Branch `backup/before-author-email-rewrite-2026-06-17` gespeichert
- Dokumentation
  - Forschungsnotiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Entwicklungsrückblick: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 14. Juni 2026

- Im Bus nach Seoul habe ich die Fragen zum Godot‑4‑Datensatz/RAG‑Pipeline erneut sortiert
  - Ursprünglich dachte ich daran, die offizielle Godot‑Dokumentation zu crawlen, das GitHub‑Projekt in `md`‑ und `jsonl`‑Formate zu konvertieren und dann über einen RAG‑Chatbot zu bestimmen, ob es sich um Godot 3 oder 4 handelt
  - Dabei stellte sich die Frage, ob man den gesamten Projektkontext und die gefundenen Dokumentations‑Snippets gleichzeitig in den Model‑Input‑Kontext einbinden kann
- Über die Grenzen des Input‑Kontexts nach dem Bau eines RAG‑Chatbots nachgedacht
  - Ein GitHub‑Projekt enthält README, Verzeichnisstruktur, mehrere `.gd`‑Dateien, Szenen‑Dateien und Ressourcen‑Pfade
  - Wenn man noch die per RAG gefundenen offiziellen Dokumente anhängt, wächst der Input, sodass es wichtiger ist, zu planen, welche Dateien und Dokument‑Snippets ausgewählt werden, anstatt einfach nur viele Dokumente zu sammeln
- Fragen zum Format des Frage‑/Antwort‑Datensatzes geklärt
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer nur mit einem einzelnen Code‑Snippet
  - Tatsächlich müssen mehrere Schlussfolgerungs‑Schritte durchlaufen werden: Projektstruktur erfassen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot‑4‑Syntax überprüfen, zu ändernde Dateien bestimmen usw.
  - Daher stellt sich die Frage, ob es ausreicht, im Instruction‑Datensatz nur den finalen Code zu hinterlegen, oder ob auch die Such‑ und Entscheidungsprozesse als Daten gespeichert werden sollten
- Über die Möglichkeit nachgedacht, dass Python‑Gewichte bei der Chunk‑Verarbeitung wieder stärker werden könnten
  - Auch wenn man „Erstelle eine Karte mit Godot 4“ verlangt, könnte das Modell beim Lesen von Projekt‑ und Dokument‑Chunks wieder stark von den zuvor gelernten Python‑Gewichten beeinflusst werden
  - Es scheint nötig, den Godot‑4‑Kontext zu Beginn des Prompts stark zu injecten und im Daten‑Pre‑Processing sicherzustellen, dass Godot‑3‑Code oder Python‑artige Antworten nicht mehr vorkommen, indem man stärker filtert
- Zusammenfassung des Tages
  - RAG oder Crawling allein sind keine Lösung; entscheidend ist, zu entwerfen, welchen Kontext das Modell aus der eigentlichen Anfrage liest und welche Entscheidungen es trifft
  - Der Projekt‑Kontext soll nach Datei‑/Rollen‑/Abhängigkeits‑Kriterien aufgeteilt werden, und die Instruction‑Daten sollen nicht nur die Endantwort, sondern bei Bedarf auch den Such‑ und Entscheidungs‑Flow enthalten
  - Damit der Godot‑4‑Kontext im Inferenz‑Prozess nicht verwässert wird, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Da ich nach langer Zeit wieder ein Entwicklungs‑Retrospektive schreiben wollte
  - weil ich bisher nur perfekte Aufzeichnungen hinterlassen wollte, habe ich das Aufzeichnen eher aufgeschoben
  - um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und das Architektur‑Design für ein auf Godot spezialisiertes Codierungs‑Modell zusammengefasst
- Ein Experiment durchgeführt, um die RunPod‑Kosten zu senken, indem das Qwen‑Modell auf dem lokalen PC bereitgestellt wird
  - Versuch, ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung zu betreiben
  - jedoch waren Netzwerk‑Durchsatz und Latenz problematisch, und bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Untersuchung der Datensatz‑Erfassungsmethode für das Training eines Godot‑spezifischen Modells
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face als Referenz‑Datensatz geprüft
  - Mit Gemini analysiert, wie dieses Dataset erstellt wurde
  - Kern war, dass man pro GitHub‑Repository die [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem einzigen Text zusammenführt und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntax‑Unterschieden Godot 3/4 zuordnet
  - Insbesondere zeigte sich, dass man mit Hinweisen wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` Versionsinformationen extrahieren kann, sodass selbst nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien gefiltert werden können
- Um den Fine‑Tuning‑Prozess zu verstehen, ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL angesehen
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde klar, dass das Sammeln eines Datensatzes und das Aufbereiten für das eigentliche Training getrennte Aufgaben sind
- Den Coach von SSAFY nach effektiven Methoden gefragt, um Daten von weniger verbreiteten Sprachen einer bestimmten Version zu sammeln
  - Die aktuelle Godot‑Datensatz‑Referenz ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare erzeugen und zu einem Instruction‑Datensatz verarbeiten
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark von Python‑zentrierten Antworten beeinflusst sein
- Als Kandidat für einen Instruction‑Datensatz wurde [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da er überwiegend Python‑zentriert ist, ist er nicht direkt für reines Godot 4‑Training geeignet
  - Die Frage „Können wir das Modell dazu bringen, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen?“ wurde gestellt, aber weil das vorhandene Modell stark von Python‑Gewichten geprägt ist, erhöht das klare Nennen von „Godot“ im Prompt die Wahrscheinlichkeit einer korrekten Antwort
- Einen Senior aus der Hochschule zu RAG‑ und Prompt‑Strategien befragt
  - Statt alle Daten ins Modell zu injizieren, könnte ein auf Markdown‑Dokumenten basierendes Vektor‑Suchsystem, das nur die benötigten Informationen abruft, realistischer sein
  - Da das erneute Indizieren großer Dokumentmengen kosten‑ und zeitintensiv ist, ist in der aktuellen Phase ein Such‑/Prompt‑basiertes System dem reinen Training vorzuziehen
- Erste Architektur für ein auf Godot spezialisiertes Coding‑Modell entworfen

- Anfangs dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort‑Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei falscher Handhabung Godot‑3‑Code, Python‑Code oder veraltete APIs in den Antwortdaten vermischt werden könnten, wurde die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot 3/4‑Versionen wurde ein RAG‑Chatbot auf Basis der offiziellen Dokumentation an der Front‑End‑Stelle konzipiert
  - Man stellte sich vor, die offiziellen Migrationsdokumente von Godot sowie die Godot 4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu erstellen und diesen zu nutzen, um gesammelte Daten als Godot 3 oder 4 zu klassifizieren
  - Anschließend sollte nur der als Godot 4 erkannte Datensatz weiter zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT wurden zusätzliche Einblicke in die SFT/DPO‑Lernrichtung gewonnen
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung, Godot‑3‑API‑Ablehnung/‑Korrektur erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot‑3‑Code` und `gute Antwort = reine Godot‑4‑Code‑Antwort` definiert
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) wurde verwendet, um die offiziellen Godot‑Dokumente zu crawlen
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Etwa 1 500 Seiten wurden inklusive der offiziellen Godot 4‑Dokumentation, der Godot 3 → 4‑Migrationsdokumente, der Godot 4‑Klassenreferenz und der Godot 4‑Tutorial‑Docs gecrawlt und dokumentiert
  - Obwohl das Volumen größer erschien, wurde es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % geschätzt
- Zur Disk‑I/O‑Flaschenhals‑Problematik von Daten‑Speicherung und Lern‑Pipeline wurde ein Senior aus der Hochschule um zusätzlichen Rat gebeten
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde empfohlen, Datensammlung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Man entschied, bei Erreichen einer bestimmten Datenmenge Reinforcement‑Learning oder Fine‑Tuning im metrischen Batch‑Modus zu starten
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Daten‑Sammel‑ und Verarbeitungs‑Pipeline wichtiger ist als die Echtzeit‑Verfügbarkeit des Trainings
- Aktuell zusammengefasste Gesamt­richtung
  - Offizielle Dokumente crawlen, um eine RAG‑Wissensbasis auf Basis von Godot 4 aufzubauen
  - GitHub‑Godot‑Projekte sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - `project.godot`‑Einstellungen und Godot 3/4‑Syntaxunterschiede für die erste Filterung nutzen
  - Mit dem RAG‑Chatbot Godot 3/4‑Status, Nutzung veralteter APIs und Godot 4‑Kompatibilität zusätzlich bestimmen
  - Aus den bereinigten Godot‑4‑Daten Instruction/Response‑Datensätze erzeugen
  - Ein Godot‑4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das fertige Ergebnis festhalten, wodurch ich den Prozess nicht dokumentierte
  - Ich erkannte jedoch, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig will ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Fluss von Versuchen und Entscheidungen dokumentieren und so weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wird das Modell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu ausprobiert
  - Da dieses Modell jedoch schwache Bildinterpretationsfähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Geplant ist, dass Qwen bei der Auswahl von Assets im Godot‑Code nicht die PNG‑Datei selbst öffnet, sondern die dokumentierten Asset‑Beschreibungen heranzieht
- Qwen untersucht über `web-search-mcp` mögliche Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Ziel ist, den Reddit‑Such‑/Untersuchungs‑Workflow als MCP anzubinden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird untersucht, ob die Konfiguration zum Ausführen von Modellen auf lokaler GPU/Server‑Umgebung damit vereinfacht werden kann
- Für Fine‑Tuning‑/Training‑Experimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Sollte sich später ein Bedarf ergeben, die gesammelten Godot‑Arbeitsmuster oder Fehlerszenarien für Modell‑Anpassungen/Tuning zu nutzen, wird dies ausprobiert
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Verwendung von vLLM oder llama.cpp
  - In llama.cpp wird das Tool‑Calling von Qwen Code nicht korrekt verbunden, sodass Texte wie `<function=glob>` ausgegeben werden
  - Bei vLLM ist das Tool‑Calling theoretisch wahrscheinlicher, aber in den aktuellen Experimenten führten beide Varianten nicht zu stabilen Code‑Korrekturen
  - Das aktuelle Modell‑/Serving‑Setup konnte den Gesamtkontext des Projekts nicht erfassen und reparieren; wir sehen dies jedoch nicht als Aufgabe, sondern als Fine‑Tuning‑/Umgebungs‑Optimierungs‑Problem, um es zu einem Godot‑Coding‑Tool zu entwickeln
  - Ziel ist, Qwen von einem eingeschränkten Hilfsmittel zu einem Coding‑Agenten zu machen, der echte Code‑Änderungen vornimmt
- Der Coach hat AlphaEvolve erwähnt; wir werden zusätzliche Einblicke recherchieren und entscheiden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts aufgenommen wird
- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 1. Juni 2026

- Godot‑Projekt ausführen und das Ergebnis der Kartenerstellung prüfen
  - Die eigentliche Projektarbeit heute bestand darin, Godot zu starten und den Kartenstatus zu betrachten
  - Da das Modell Bild‑ und Bildschirminhalte nicht zuverlässig interpretieren konnte, war es schwer, Verbesserungen der Karte zu beurteilen
- Persönliches privates Repository: Web‑Research‑MCP anpassen
  - `web-search-mcp` an den gewünschten Suchablauf und die Ausgabe anpassen
  - In Werkzeugen außer Qwen Code war die Nutzbarkeit von web‑search MCP schlechter als erwartet, was zu Frustration führte
- Vergleichstests: Qwen Code, Codex, OpenCode
  - Qwen Code liefert häufig wiederholte Antworten und muss den Plan oft neu starten
  - Codex und OpenCode stoßen bei der Godot‑Kontext‑Erfassung und Bildinterpretation an Grenzen
  - Einige Werkzeuge scheitern beim Planen, und Sub‑Agenten für Recherche durchsuchen das Dateisystem, wodurch der Ablauf gestört wird
- Godot‑spezifisches Modell experimentieren
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwenden
  - Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Mehrere Modelle neigen dazu, Code‑Muster aus älteren Godot‑Versionen vorzuschlagen, daher wurde ein spezialisiertes Modell ausprobiert
  - Das spezialisierte Modell hat jedoch wenige Parameter und ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erwartet
- Rückblick auf den Einsatz von KI‑Werkzeugen
  - Ohne gezieltes Tuning nach der Dokumentation wird das Wiederholungsproblem bei Qwen Code wahrscheinlich bei jedem Modell bestehen bleiben
  - Godot‑Arbeiten lassen sich ohne Prüfung der tatsächlichen Ausführungs‑Screenshots kaum als abgeschlossen betrachten
  - Ich habe das Gefühl, dass dieses Feld nicht gut zu mir passt
  - Ab morgen will ich die benötigten Godot‑Arbeitsschritte selbst sammeln und ein Fine‑Tuning versuchen
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)
- Sitzungsprotokoll: [docs/meetings/2026-06-01.md](docs/de/meetings/2026-06-01.md)

</details>

<details>
<summary>Mai 2026</summary>

### 29. Mai 2026

- Qwen Code Automatisierungsumgebung bereinigen
  - Die `.github`-Workflows und `.qwen`-Einstellungswege des Original-`qwen-code` anpassen und in den Branch `test/ci-verify` übernehmen
  - Da das Verzeichnis `.qwen` ignoriert wird, wird es mit `git add -f .qwen` zwangsweise einbezogen
  - Überprüfung der GitHub Actions-Konfiguration für Qwen PR-Reviews, Issue-Triage und Follow-up-Bot
  - `QwenLM/qwen-code`-spezifischen Repository-Guard im Qwen-Automatisierungsworkflow an das aktuelle Repository anpassen
- RunPod Self-Hosted Qwen API Anbindungsweise zusammenfassen
  - Erfordert `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` gemäß GitHub Actions Secrets
  - `QWEN_CODE_BOT_TOKEN` und `CI_BOT_PAT` sind keine Modell-API-Schlüssel, sondern für GitHub-PATs bestimmt
- CI bereinigen
  - Entfernung des SDK-Python-Checks und des E2E-Tests-Workflows, die auf der ursprünglichen Qwen Code-Struktur basieren

- Im aktuellen Projekt gibt es keine Struktur wie `packages/sdk-python`, `npm run build`, `npm run bundle`, `test:e2e`; wenn das ursprüngliche CI unverändert bleibt, schlägt es fehl
- Das `Idea World CI` wurde für das aktuelle Repository vereinfacht und konzentriert sich auf `npm ci` + `npm run lint`
- Nach erfolgreichem manuellen Ausführen des neuesten Lint-Checks und der Qwen‑PR‑Review in PR #3 wurde das Squash‑Merge abgeschlossen
- Web‑Suche MCP Untersuchung
  - `web-search-mcp` gefunden, das die Suche über `bing`, `brave` und `duckduckgo` bereitstellt
  - Hinweis: https://github.com/mrkrsl/web-search-mcp
  - Geplant ist, später einen Fork zu erstellen und das Ergebnisformat sowie den Qwen‑Code‑Ablauf anzupassen
- Probleme, die bei der Verwendung des Qwen 3.6‑Modells entdeckt wurden
  - Das `.github`‑Workflow muss exakt synchronisiert werden; dies wurde fälschlich als Kopieren einiger `.qwen`‑Dateien interpretiert
  - Bei reinen Verzeichnis‑Synchronisationsaufgaben muss zuerst die Diff‑Prüfung zwischen Quelle und Ziel erfolgen
  - Die Fähigkeit, Web‑Suchergebnisse zu finden, hat sich verbessert, aber das korrekte Interpretieren der Ergebnisse im Kontext von Code‑Arbeiten erfordert zusätzliche Validierung
- Nach 14 Uhr kam es zu einer Internetstörung, wodurch der RunPod‑Qwen‑Server unterbrochen wurde und die weitere automatisierte Prüfung gestoppt wurde

- Entwicklungsrückblick: [docs/retrospectives/2026-05-29.md](docs/de/retrospectives/2026-05-29.md)

### 28. Mai 2026

- Projekt erstellen
- Konzept für das Bauernhof‑Spiel zusammenfassen
- Spiel‑Assets sammeln und herunterladen (132 PNG)
  - GitHub‑Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorien: characters (26 Stücke), tiles (19 Stücke), objects (36 Stücke), ui (31 Stücke)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline einrichten: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9‑Flat‑Config‑Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog‑`fail_level`‑Bugfix (`errors` → `error`)
  - CodeRabbit AI‑PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — automatische Code‑Bewertung (A‑F)
- KI‑Tools integriert: CodeRabbit + Qwen Code (RunPod‑self‑hosted)
- LLM: Qwen 3.6 35B (RunPod) für die Entwicklung verwendet
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-28.md](docs/de/retrospectives/2026-05-28.md)

</details>

## Asset‑Struktur
```
assets/
├── characters/    - Charakter-, Tier‑Sprites
├── tiles/         - Tileset (Boden, Wasser, Gebäude, Umgebung)
├── objects/       - Möbel, Pflanzen, Bäume, Werkzeuge
├── ui/            - Schaltflächen, Dialogfenster, Symbole, Mauszeiger
├── music/         - BGM (ungeordnet)
└── sfx/           - Soundeffekte (ungeordnet)
```
## Vorbereitung von RAG-Daten für die offizielle Godot-Dokumentation

Für den Godot 3/4‑Erkenner und das zukünftige auf Qwen basierende Godot‑Coding‑Modell wurde ein separates RAG‑Datenset auf Basis der offiziellen Dokumentation erstellt. Ziel ist, dass das LLM nicht eigenständig Labels bestimmt, sondern anhand von Beleg‑Chunks aus der offiziellen Dokumentation und Systemregeln Label‑Kandidaten erzeugt, während das LLM nur Erklärungen, Korrekturen und die Unterstützung bei der Erstellung von Trainingsdaten übernimmt.

Die zugehörigen Dokumente werden an folgendem Ort gesammelt:

- [docs/README.md](docs/de/README.md): Index des Dokumenten‑Verzeichnisses
- `docs/research-notes/`: Entwurfs‑Notizen und Daten‑Erzeugungs‑Struktur
- `docs/roadmaps/`: Gesamter Entwicklungs‑Roadmap
- `docs/retrospectives/`: Rückblicke nach Datum
- `work/godot_rag/`: Derzeit leer. RAG‑Chunking‑/Nachbearbeitungs‑Ergebnisse wurden entfernt
- `outputs/godot_docs_full/`: Ergebnis des Crawlings der offiziellen Godot‑Dokumentation

Zugehörige Rückblicke:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/de/retrospectives/2026-06-18-godot-rag-reset.md)

### Quelldaten

Der Pfad zu den Original‑Dokumenten, die für RAG verwendet werden, lautet wie folgt.
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` ist ein Zwischen‑Wiederherstellungsordner und wird nicht als RAG‑Basisdaten verwendet.

Endgültige Sammlung Validierung:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
Der Grund, warum es zwei mehr gibt, ist, dass die URL‑kodierten Aliase von `@GDScript` und `@GlobalScope` ebenfalls gesammelt wurden.

### Chunking Status

Die am 17. Juni erstellten RAG‑Chunking-/Nachbearbeitungs-/Katalog‑Ergebnisse wurden am 18. Juni aus dem Baseline entfernt.

Entfernter Bereich:
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping Ergebnis  
Chunking/Nachbearbeitung/Validierung Entwurfsskript  
Erste Chat/Index Entwurf
```
Entfernungsgrund:
```text
Das Chunking wurde durchgeführt, ohne die Struktur des ursprünglichen offiziellen Dokuments ausreichend zu analysieren.  
Durch die Übergabe von Chunking und Nachbearbeitung an das LLM wurde die Zwischenbewertung undurchsichtig.  
Indem einige APIs als Kern‑MVP betrachtet oder hartkodiert wurden, geriet das Ziel des dokumentenbasierten RAG insgesamt ins Wanken.  
Infolgedessen wurde es schwierig, die Qualität der Chunks, Metadaten und die Vertrauenswürdigkeit des Katalogs separat zu überprüfen.
```
Der nächste Schritt besteht nicht darin, sofort einen neuen Chunk zu erstellen, sondern zunächst die tatsächliche Struktur des Originaldokuments in `outputs/godot_docs_full/pages` zu analysieren.
