<!-- multilingual-docs: source=README.md lang=de hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[Koreanisch](README.md) | [English](README.en.md) | [Japanisch](README.ja.md) | [Chinesisch](README.zh.md) | [Portugiesisch (BR)](README.pt-BR.md) | [Spanisch](README.es.md) | [Französisch](README.fr.md) | [Deutsch](README.de.md) | [Russisch](README.ru.md)

> Ein persönliches Labor, das Godot, Datensammlung und Werkzeugherstellung experimentell nutzt und dokumentiert, um `idea_world` zu erstellen.

## Repository-Richtung

Am Anfang begann es als ein Repository zum Erstellen von Spielen. Ich wollte Szenen, die ich im echten Leben ausprobieren wollte – wie eine Bauernhof‑Simulation – innerhalb eines Spiels umsetzen.

Jetzt hat sich das Ziel erweitert: Ich möchte Godot besser verstehen und Werkzeuge entwickeln, die Godot‑Code erklären, reparieren und umwandeln. Auf Basis dieser Erfahrungen und Werkzeuge will ich schließlich auch mein gewünschtes `idea_world` bauen.

Deshalb ist dieses Repository eher ein `idea_world_lab`. Es ist kein Ort, an dem Ideen einfach nur vorbeigeschoben werden, sondern ein Arbeitsbereich, in dem Experimente, Rückblicke, Architekturen, Datensammlungen, Vorbereitungen für das Modell‑Training und die Richtung der Spielentwicklung festgehalten werden, die nötig sind, um `idea_world` zu realisieren.

Es soll jedoch nicht wie ein fertiges Produkt wirken. Es ist ein Raum, in dem gescheiterte Experimente und wankende Entscheidungen dokumentiert werden, um zu zeigen, wie ich gedacht und korrigiert habe.

## Projektart

Dieses Projekt soll nicht einfach nur ein RAG-Beispiel sein, das die Godot-Dokumentation kopiert. Es dokumentiert einen Produktionsablauf, bei dem auf Basis der offiziellen Dokumentation Daten gesammelt, der Originaltext erhalten, die Tabellenfunktion getrennt, Belege zugeordnet, ein Verifizierer hinzugefügt und Fehler mit einem Debugger überprüft werden.

Die offiziellen Godot-Dokumente und externen Assets im Repository folgen der jeweiligen Originallizenz und werden gesondert gekennzeichnet. Alle anderen Rückblicke, Diagramme, Screenshots, Verifizierungsabläufe, Erklärungsreihenfolgen und Aufzeichnungen zur Werkzeuggestaltung sind von mir selbst erstellte Arbeiten.

Dieses Projekt zielt nicht darauf ab, das abstrakte RAG-Konzept zu monopolisieren. Es soll im Open‑Source‑Ökosystem gelernt und geteilt werden, wobei die Quellen und der Kontext meiner eigenen Fehlversuche und Designabläufe klar dokumentiert bleiben.

Lizenzen und externe Quellen werden separat in [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt.

## Das ursprüngliche Spiel, das ich erstellen wollte

Das erste Spiel, das mir einfiel, war eine Bauernhof‑Simulation. Ich wollte die Ruhe, die ich in Stardew Valley gespürt habe, das Gefühl, friedlich auf einem Bauernhof zu leben, und ein Leben, das in der Realität schwer umzusetzen ist, im Spiel verwirklichen.

Jetzt arbeite ich zunächst an einem Godot‑Modell und Werkzeugen, um das Spiel besser zu machen, bevor ich das eigentliche Spiel entwickle. Der Weg ist nicht verloren, sondern hat sich zu einer Grundlagenerstellung für das Spiel ausgeweitet.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL
- Dokumentation der Migration von Godot 3 → Godot 4
- Entwurf eines Datensatzes für Godot‑Code‑Erklärungen/‑Umwandlungen
- Experimente mit Retriever, Validator und LLM‑Aufrufabläufen
- Werkzeuge und Modelle entwickeln, die später wieder mit der Spielentwicklung verknüpft werden können

## Entwicklungs‑/Automatisierungsablauf

- **LLM**: Experimente auf Basis von Qwen 3.6 35B. Validierung des Workflows für Godot‑Dokumentklassifizierung, Code‑Erklärung und Migration‑Datengenerierung
- **AI PR Review**: Neben der CodeRabbit‑GitHub‑App wird ein angepasster Workflow von qwen‑code verwendet, um Kommentare im PR zu hinterlassen
- **AI PR Review API**: Zunächst wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter‑Free‑Tier mit openai/gpt‑oss‑120b:free
- **Static CI**: GitHub Actions + ESLint
- **Code‑Score**: Automatische Bewertung mit CodeFactor A~F
- **Assets**: Prüfung kostenloser/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw.

## Entwicklungstagebuch

<details open>
<summary>August 2026</summary>

### 1. August 2026

- Der Plan zur automatischen Generierung von Tags für Suchmaschinen wurde verworfen und die zufällige Tag‑Anzeige aus Dateinamen und Kategorien entfernt
- Der eigentliche Text bleibt unverändert, während Keywords mit geringem Suchwert aus dem Index und der Sitemap ausgeschlossen werden
- Im Source Flow Debugger wurden 6 Godot‑Dateien in 146 Chunks aufgeteilt und die Provenienz sowie der Originaltext der SQLite‑JSONL‑Suchergebnisse verglichen
- Nur 891 URLs mit Suchwert bleiben in der Sitemap; Story‑Beiträge und nach Datum gruppierte Seiten werden mit `noindex, follow` gekennzeichnet und aus der Sitemap entfernt
- Rückblick: [docs/ko/retrospectives/2026-08-01.md](docs/de/retrospectives/2026-08-01.md)

</details>

<details>
<summary>Juli 2026</summary>

### 30. Juli 2026

- In den letzten zwei Monaten habe ich nur Daten gesammelt und Chunk‑Suche beobachtet, was zu einem extremen Gefühl der Selbstzweifel über den Fortschritt führte; außerdem habe ich fast ausschließlich Daten gesammelt, sodass ich diese Woche hauptsächlich AWS MLA Udemy‑Videos angeschaut habe.
- Am 24. habe ich die zunächst leere Startseite der Website in eine nach Datum sortierte Entwicklungstagebuch‑Liste umgewandelt und die mobile Monatsanzeige so angepasst, dass sie nicht seitlich ausgedehnt, sondern zusammenklappbar ist.
- Vom 28. bis 29. habe ich die reale `hexagonal_map`‑Datei in 134 Chunks aufgeteilt, SQLite‑JSONL‑Suche getestet und einen Bericht über die BM25‑Ergebnisse im Vergleich zu den SQLite‑Originalen erstellt.
- Heute betrachte ich weiterhin die SQLite‑Suchergebnisse basierend auf den gesammelten Daten und Quell‑Chunks und prüfe, ob die gefundenen JSONL‑Einträge mit den SQLite‑Originalen übereinstimmen.
- Rückblick: [docs/retrospectives/2026-07-30.md](docs/de/retrospectives/2026-07-30.md)

### 23. Juli 2026

- Die Archiv‑Datums‑Einträge werden nicht mehr wie die Haupt‑Startseite im Suchergebnis angezeigt; stattdessen wird die Domain‑Wurzel zu einer festen Seite, die die README‑Einführung anzeigt.
- Strukturierte Daten, Canonical‑Tag, hreflang‑Angaben pro Sprache und das Favicon der Domain‑Wurzel wurden bereinigt, sodass Herkunft und Identität der Seite in den Suchergebnissen klarer erkennbar sind.
- Datums‑Archive werden aus dem Such‑Index und der Sitemap ausgeschlossen; einzelne Beiträge erhalten automatisch generierte Metadaten aus Titel, Kategorie und Inhalts‑Zusammenfassung.
- Ein Prüf‑Script für Such‑Metadaten wurde hinzugefügt, das alle einzelnen Beiträge in neun Sprachen sowie die Sitemap prüft, ohne die Dokument‑Pfade manuell zu registrieren.
- Das Vercel‑Produktions‑Deployment wurde vom selbst‑gehosteten Mac‑Übersetzungs‑Workflow getrennt und läuft nun in GitHub‑Actions.
- Der `main`‑Branch, bei dem nur Code geändert wurde, wird sofort bereitgestellt; bei Änderungen an README oder Docs wird nach Abschluss der mehrsprachigen Übersetzungs‑Pipeline der aktuelle `main` automatisch gebaut und bereitgestellt.
- Die SHA‑256‑Hashes von 1 570 commit‑basierten Markdown‑Dateien, die SQLite‑Datenbank und drei Tabellen mit FTS5‑Zeilen wurden erneut abgeglichen; aus den Datensätzen generierte Abfragen prüfen die tatsächliche JSONL‑Suche.
- Die dynamischen Stichproben `docs_chunks` (60 Einträge), `api_mapping` (60 Einträge) und `label_prototypes` (2 Einträge) wurden erneut mit BM25‑Platz 1 gefunden; ein falsch deklarierter SHA‑256‑Eintrag in `api_mapping` wird nun aus den Suchkandidaten ausgeschlossen.
- Aus dem MIT‑Lizen­z‑Repository `godotengine/godot-demo-projects` (Commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0`) wurde das Projekt `2d/hexagonal_map` entnommen und im Source‑Flow‑Debugger‑GUI in 6 reale Dateien, aufgeteilt in 134 Chunks, in SQLite‑JSONL‑Suche geprüft.
- In den Projekt‑Chunks wurde überprüft, ob „Manually editing project.godot“, die 2D‑Bewegung und `CharacterBody2D` sowie `TileMapLayer` in den Szenen‑Chunks in den oberen Ergebnissen erscheinen.
- Die Struktur‑Tabellen geben nur dann Ergebnisse zurück, wenn sie nicht nur negative Muster oder zerlegte allgemeine Wörter enthalten, sondern wenn ein direkter Bezug zu `source_api`, `target_api` oder einem Prototyp‑Beweis aus dem Original‑Chunk besteht.
- Der Qwen‑Endpunkt ist vorübergehend deaktiviert; in diesem Durchlauf wurden nur SQLite‑Suchergebnisse geprüft. Die erneute Bewertung der Qwen‑Version erfolgt nach Wiederaufnahme des Endpunkts.
- Da `record_embeddings` derzeit 0 Einträge enthält, wurde nur die SQLite‑Lexikal‑/BM25‑Suche verifiziert. Der komplette F‑Strategie‑End‑zu‑End‑Test mit Embedding, Reranker und Qwen‑Validator muss nach der eigentlichen Index‑Erstellung nachgeholt werden.
- Rückblick: [docs/retrospectives/2026-07-23.md](docs/de/retrospectives/2026-07-23.md)

### 21. Juli 2026

- Mit dem Markdown → JSONL‑Konverter wurden 1 422 von 1 550 offiziellen Dokumenten in JSONL konvertiert.
- Die Schritte 46‑50 des `Qwen Validation Debugger` wurden fortgesetzt und erzeugter Code, Godot 3/4‑Engine‑Prüfungen sowie JSONL‑Validierungsergebnisse wurden überprüft.
- Das Debug‑Log für Schritt 50 enthält den Abschluss des gemeinsamen Codes und der JSONL‑Validierung; bei Schritt 48 scheitert das dynamische Laden von Szenen‑Ressourcen, weil ein fester Pfad ohne vorhandenes Modell erzeugt wird und die Engine‑Prüfung ihn ablehnt.
- Beim erneuten Versuch wird die vorherige Engine‑Diagnose übergeben, und der Debugger verwendet für jede Generierungsrunde einen stabilen Seed, ohne dass Syntax oder Antworten manuell registriert werden.
- Der aktuelle JSONL‑Datensatz des Collectors 8501 wird nach `outputs/godot-rag-sqlite/godot-rag.sqlite3` geladen und die 1 570 Original‑URLs, Domains und SHA‑256‑Hashes aus `pages.zip` werden abgeglichen.
- In SQLite werden `docs_chunks`, `api_mapping`, `label_prototypes`, die Provenienz der Originaldokumente und ein FTS5‑Such‑Index eingerichtet, sodass vor Abschluss der Gesamtsammlung Snapshots mit demselben Builder erstellt werden können.
- Der gesammelte JSONL‑Datensatz wird in ein Git‑kompatibles Format überführt; SQLite‑ und Vektor‑DB‑Dumps werden verglichen, wobei die Original‑Records und Provenienz unverändert bleiben und ein re‑erzeugbarer, teil‑serverloser SQLite‑Dump gewählt wird.
- Anfangs wurde SQLite nur als Artefakt für Git‑Uploads hinzugefügt, während die F‑Strategie des Source‑Flow‑Debuggers weiterhin PostgreSQL nutzte; das führte zu Inkonsistenzen, weil dieselben JSONL‑Daten separat in SQLite und PostgreSQL gespiegelt werden mussten.
- Zur Vermeidung doppelter Verwaltung wird die F‑Strategie‑Basisdatenbank auf die commit‑basierte SQLite reduziert und PostgreSQL‑Verbindungs‑ und Migrations‑Konfigurationen entfernt.
- BM25‑Kandidaten werden aus SQLite‑FTS5 gelesen, in Node mit Okapi‑BM25 berechnet; Embeddings werden zusammen mit Modell, Dimension, Record‑SHA‑256 und Float32‑Vektor in `record_embeddings` derselben SQLite gespeichert, sodass nur geänderte Records neu indiziert werden.
- Der Source‑Flow‑Debugger prüft nun direkt die Revision, Record‑Anzahl und Embedding‑Anzahl der commit‑basierten SQLite, und die gespeicherten Vektoren werden in Node mittels Cosine‑Similarity durchsucht.
- Vektor‑DB‑Dumps werden nicht als eigenständige Referenzdaten behandelt, da sie vom Embedding‑Modell, den Dimensionen und der Index‑Implementierung abhängen; bei Bedarf werden sie als abgeleitete Indizes im selben SQLite neu erzeugt.

### 18. Juli 2026

- Mit dem Markdown → JSONL‑Konverter wurden 1 383 von 1 550 offiziellen Dokumenten in JSONL konvertiert.
- Die F‑Strategie `BM25 + embedding + reranker + Qwen direct‑evidence validator` wurde im Source‑Flow‑Debugger integriert.
- PostgreSQL‑Such‑Schema‑Migrationen und Embedding‑Index‑Skripte wurden hinzugefügt, sodass Such‑Kandidaten und Reranker‑Ergebnisse im Debugger einsehbar sind.
- Die Schritte 36‑45 des `Qwen Validation Debugger` wurden für synthetische Daten‑E2E‑Tests durchgeführt.
- Gemeinsame Code‑Kandidaten müssen sämtliche Godot 3/4‑Engine‑Prüfungen bestehen, sonst werden sie versionsspezifisch getrennt.
- Generierter Code sowie die JSONL‑Dateien `docs_chunks`, `api_mapping` und `label_prototypes` werden in jedem Chunk sofort geprüft; die erwarteten Ergebnisse der Godot 3/4‑Cross‑Validation werden mit den tatsächlichen Antworten abgeglichen.
- Nicht‑relevante JSONL‑Einträge werden aus Test‑Items mit minimaler Titel‑Token‑Überschneidung erzeugt, und fehlende Erklärungs‑Kommentare sowie Beweis‑Symbole werden in der Strukturanalyse abgelehnt.
- Auch wenn API‑Parameterbeschreibungen vorhanden sind, erfolgt die Prüfung ausschließlich anhand der tatsächlichen Code‑Identifier und Aufruf‑Strukturen.
- Syntax‑ oder Antwort‑Angaben werden nicht manuell in den Prompt eingetragen; stattdessen dienen nur die beobachteten Strukturen von generiertem Code und JSONL als Prüf‑Basis.
- Rückblick: [docs/retrospectives/2026-07-18.md](docs/de/retrospectives/2026-07-18.md)

### 17. Juli 2026

- Mit dem Markdown → JSONL‑Konverter wurden bis zu 1 328 offizielle Dokumente konvertiert.
- Ein Favicon wurde erstellt.
- Der SEO‑Algorithmus wurde verbessert.
- Rückblick: [docs/retrospectives/2026-07-17.md](docs/de/retrospectives/2026-07-17.md)

### 15. Juli 2026

- Heute habe ich die Arbeit im Bus nach Seoul fortgesetzt.
- Auf Basis des am 13. Juli erstellten Analyse‑Dokuments zum `Qwen Validation Debugger` habe ich die Klassifizierung, die Synthese‑Code‑Erstellung, die JSONL‑Erzeugung und den Validierungs‑Flow von Grund auf erneut überprüft.
- Bei der Analyse sind folgende Probleme aufgefallen:
  - Die Beschreibung der `common`/`separate`‑Klassifizierungsphase wurde unverändert in die Code‑Generierungseingabe übernommen, sodass fehlerhafte Versionssyntax als Grundlage für nachfolgende Generierungsschritte einfließen konnte.
  - Es wurde nicht geprüft, ob der erzeugte Synthese‑Code vom Godot‑Engine‑Parser akzeptiert wird; daher konnten Godot‑4‑exklusive Syntax in Godot‑3‑Code gelangen und trotzdem zum nächsten Schritt übergehen.
  - Es war schwierig sicherzustellen, dass separat erzeugte Versionen denselben Funktionsumfang, Eingabefluss, Ziel und Ergebnis beibehalten.
  - Die Feldtypen und verschachtelten Strukturen der JSONL‑Antworten wurden nicht streng genug eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten.
  - Beim Erzeugen von negativem JSONL könnte der aktuelle Code mit einbezogen werden, wodurch das Modell die eigenen Code‑Belege erneut nutzt.
  - Wenn Slots unterschiedliche Versionen haben oder keine direkten Belege vorliegen, kann das Modell fälschlicherweise ein positives `Ja` ausgeben.
  - Es fehlten differenzierte Wiederholungs‑ und Struktur‑Antwort‑Beschränkungen für HTTP 429, 502, 503, 504, Verbindungsabbrüche und Zeitüberschreitungen.
- Anstatt nur Teil‑Prompt‑Anpassungen vorzunehmen, habe ich beschlossen, den gesamten Ablauf neu zu strukturieren und ein Dokument erstellt, das Eingabe, Erzeugung, Prüfung, Schema und Bewertung für synthetische E2E‑Daten definiert.
- Die Zielsetzung des `Qwen Validation Debugger` – E2E‑Tests mit synthetischen Daten vor dem Bau von Retriever und Validator zu prüfen – wurde erneut zusammengefasst.
- Die Beschreibung des Klassifizierungsmodells wurde getrennt, sodass sie nicht mehr mit der Godot 3/4‑Code‑Erzeugung vermischt wird.
- Der erzeugte Synthese‑Code wird nicht mehr ausschließlich dem Selbst‑Judgement von Qwen überlassen, sondern sofort mit `--check-only --script` der jeweiligen Godot 3/4‑Engine geprüft.
- Negatives JSONL wird nun dynamisch aus anderen Test‑Items generiert, ohne den aktuellen Code zu kopieren, und nach der Erzeugung wird geprüft, ob direkte Belege mit dem aktuellen Code überschneiden.
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu validieren; Entscheidungen, die allein anhand von Version und direkter Text‑Begründung getroffen werden können, erfolgen vor dem Modellaufruf.
- Design‑ und Test‑Protokoll: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Die bei Cloudflare erworbene Domain `ideaworldlab.com` wurde mit dem Vercel‑Projekt verknüpft, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen.
- Ohne jedes Dokument manuell zu registrieren, werden Seiten, die aus README und Docs geparst werden, automatisch in canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD übernommen – SEO/GEO‑Basis ist eingerichtet.
- Dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde in der Google Search Console eingereicht; 1 074 Seiten von `ideaworldlab.com` werden korrekt erkannt.
- Registrierung bei Google, Bing, Naver und Yandex abgeschlossen.
- Baidu wurde wegen der erforderlichen chinesischen Telefonnummer und regionalen Angaben nicht berücksichtigt.
- Rückblick: [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 260 auf 1 281 erhöht.
- Der `Qwen Validation Debugger` wurde von Eintrag 33 bis Eintrag 35 fortgeführt.
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Web‑Design führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -weise wurde nötig.
- Zur Unterscheidung, ob das Problem im Prompt, im Code oder in der Generierung liegt, wurde ein Analyse‑Dokument zur Code‑Struktur erstellt: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich der `Qwen Validation Debugger` zusammengefasst.
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Das mehrsprachige Entwicklungs‑Log‑App wurde auf Vercel in Produktion gestellt.
- Deploy‑Link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle benutzerdefinierte Domain ersetzt.
- Mit dem Markdown → JSONL Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 230 auf 1 260 erhöht.
- Am 11. Juli wurde eine automatische Übersetzungs‑Pipeline eingeführt.
- Rückblick: [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)

### 10. Juli 2026

- Markdown → JSONL‑Converter wurde verwendet, um die offizielle Dokumentation von 1 180 auf 1 230 JSONL‑Einträge zu erweitern.  
- Die mehrsprachige Übersetzungspipeline verzögert sich stärker als erwartet; es wurde festgestellt, dass die Stabilisierung länger dauern kann.  
- In einem privaten Repository wurde die Synchronisationspipeline für mehrsprachige Dokumente getestet; dabei gelten die folgenden Kriterien, die ich festgelegt habe.

**Kriterien für die Dokumentenstruktur**

- Das koreanische Dokument dient als Referenzdokument.  
- Mehrsprachige Dokumente liegen im Format `docs/<lang>/…`.  
- Unterverzeichnisse, die bisher direkt unter `docs/` lagen, werden als koreanische Referenzdokumente betrachtet und nach `docs/ko/...` verschoben.  
- Sprachcodes sind keine willkürlichen Kürzel wie `jp` oder `ch`, sondern standardisierte Codes wie `ja`, `zh`, `pt-BR`.  
- Die `README.md` im Root bleibt das Root‑Dokument.  
- Übersetzungen der README werden ebenfalls relativ zum Root behandelt.  
- Änderungen an `README.md` dürfen nicht fälschlicherweise als Änderungen an Dateien innerhalb `docs/` interpretiert werden.  
- Bereits vorhandene Sprachordner wie `docs/en`, `docs/ja` dürfen nicht zu verschachtelten Pfaden wie `docs/ko/en` führen.  
- Beim Testen von komprimierten Archiven werden nur `README` und `docs` entpackt und übernommen.

**Richtlinien für Links und Pfade**

- README‑ und interne Links in docs werden an die Zielsprache angepasst. Zum Beispiel wird ein Link `docs/ko/...` in einem koreanischen README in einem englischen README zu `docs/en/...` geändert.  
- Relative Pfade, die Dokumente innerhalb von docs verbinden, werden ebenfalls an die Zielsprache angepasst.  
- Bildpfade, Unterverzeichnis‑Links und relative Pfade dürfen beim Übersetzungs‑/Synchronisationsprozess nicht beschädigt werden.  
- Die Sprach‑Links im README sollten so gestaltet sein, dass der Benutzer das Gefühl hat, zur jeweiligen Sprachversion des Dokuments zu wechseln.

Automatisches Synchronisationskriterium:

- Wenn in `docs/ko` eine Datei hinzugefügt wird, wird in den anderen Sprachen eine entsprechende Datei erzeugt.  
- Wenn in `docs/ko` eine Datei gelöscht wird, wird die entsprechende Datei in den anderen Sprachen ebenfalls gelöscht.  
- Wenn eine bestimmte Datei in `docs/ko` geändert wird, wird nur die entsprechende Datei in den anderen Sprachen erneut erzeugt.  
- Es wird nicht jedes Mal alles von Anfang an übersetzt.  
- Bereits erfolgreich übersetzte Sprachen/Dateien werden nicht erneut übersetzt.  
- Auch bei einem Fehlschlag werden die bereits erfolgreichen Ergebnisse nicht gelöscht.  
- Nur die fehlgeschlagenen Ziel‑Dateien werden entfernt und beim nächsten Durchlauf erneut erzeugt.  
- Der Vergleich der Dateianzahl oder einfacher Versionsdateien lässt bereits passende Sprachordner überspringen.  
- Versionsdateien verwenden ein einfaches Format wie `v1` oder eine Zahl, anstatt komplexer JSON/Hashes.

Übersetzungs‑Verarbeitungs‑Kriterium:

- Die Übersetzung wird mit der echten API getestet.
- Mock-Erfolgsbehandlung wird nicht verwendet.
- Die Chunk-Größe wird anhand der offiziellen Kontext-/Ausgabelimits des Modells festgelegt.
- Es ist wichtiger, die tatsächliche Übersetzungsausgabe so zu kürzen, dass sie `max_tokens` nicht überschreitet, als den Eingabekontext.
- Der Chunk wird sofort nach der Übersetzung geprüft.
- Fehlgeschlagene Bereiche nach der Übersetzungsprüfung werden in eine Warteschlange gestellt.
- Nur die fehlgeschlagenen Bereiche in der Warteschlange werden mit erhöhter Tiefe weiter aufgeteilt und erneut übersetzt/überprüft.
- Eine Struktur, bei der nach dem Zusammenführen aller Chunks nur einmal am Ende geprüft wird, wird vermieden.

Prüfkriterien:

- Überprüfen Sie, ob im Übersetzungsergebnis Koreanisch unverändert bleibt.  
- Überprüfen Sie, ob Leerzeichen entfernt wurden.  
- Überprüfen Sie, ob die Markdown‑Struktur erhalten bleibt.  
- Überprüfen Sie, ob Code‑Fences, Links, Bilder und Überschriften erhalten bleiben.  
- Sprachen, die wie Chinesisch kürzer werden, werden nicht nur anhand der Länge beurteilt.  
- Lesen Sie das Ergebnis tatsächlich durch und prüfen Sie, ob es im Vergleich zum Original keinen seltsamen Inhalt gibt.  

Fehlerprotokoll‑Kriterien:  

- `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten werden als Fehlursachen unterschieden.  
- Antwort‑Header, Antwort‑Body, Laufzeit, Modellname, Eingabegröße und Token‑Verbrauch werden im Log festgehalten.  
- Ein einzelner Fehler darf nicht die gesamte Pipeline stoppen oder das Ergebnis verschwinden lassen.  
- Bei wiederholten Fehlern wird zuerst die Ursache analysiert.  

NVIDIA‑API‑Nutzungsrichtlinien:  

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.  
- `gpt-oss-120b` unterstützt Eingabekontexte von bis zu 128 k, aber laut NVIDIA‑API‑Richtlinie liegt die Ausgabelimit bei etwa 4096 Token.  
- Auch wenn große Eingaben möglich sind, kann das Ergebnis wegen des Ausgabelimits abgeschnitten werden; daher wird das Chunk‑Limit nach den 4096 Token‑Ausgabelimit festgelegt.  
- Es werden bis zu 40 Aufrufe pro Minute versucht; bei Fehlern gelten Warte‑/Retry‑Strategien.  

Hard‑Coding‑Richtlinien:  

- Strukturelle Regeln wie `docs/<lang>`, Marker, Link‑Regex und Code‑Fence‑Parsing werden verwendet.  
- Einzelne Wörter werden nicht willkürlich geändert oder entfernt.  
- `example.com` wird nicht willkürlich entfernt.  
- Dokumentdateien werden nicht einzeln über Pfade registriert.  
- Sprachliche Ausdrücke oder bestimmte Sätze/Wörter werden nicht erzwungen umgeändert.  

Betriebsrichtlinien:  

- Sowohl GitHub Actions als auch Mac‑Self‑Hosted‑Runner werden geprüft.  
- Auch auf dem Mac soll nach Abschluss ein automatischer Commit/Push erfolgen.  
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.  
- Es soll im Log ersichtlich sein, welche Sprache/Datei/Chunk gerade verarbeitet wird.  
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt werden klar dokumentiert.  

Abgesehen von der Übersetzung habe ich kürzlich ein interessantes Dokument gefunden.  

- [Pollinations API‑DOKUMENTATION.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen  
- Man kann mit `curl` ohne API‑Schlüssel Textantworten erhalten, und es scheint auch Bildgenerierung zu unterstützen  
- Vielleicht lässt sich das leicht experimentell nutzen, ohne sich Sorgen um Kosten für einen API‑Schlüssel zu machen  
- Ich habe bereits etwas Spaßiges damit entwickelt und plane, nach weiterer Nutzung es später zu veröffentlichen

- Die Versions‑Trennungs‑JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde neu organisiert
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑Code und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht in separate JSONL‑Dateien für ausschließlich Godot 3 bzw. Godot 4 aufgeteilt, sondern gemeinsam mit Godot‑3‑ und Godot‑4‑Code in ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL eingefügt
  - Die erwarteten Validierungswerte für das `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL sind für Godot‑3‑Code `Ja`, für Godot‑4‑Code `Nein`
  - Die erwarteten Validierungswerte für das irrelevante Umwandlungs‑JSONL sind für sowohl Godot‑3‑ als auch Godot‑4‑Code `Nein`
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 1 074 auf 1 180 Einträge konvertiert.
- In den frühen Morgenstunden mit einem SSAFY‑Kameraden zusammengearbeitet, über KI‑Philosophie, Astronomie und diverse Hypothesen diskutiert und dabei das Denken deutlich erweitert gefühlt.
- Im Gespräch mit dem SSAFY‑Kameraden über das Thema „Wird KI nicht dem Menschen gleichen?“ KI‑Lernen und menschliches Lernen nebeneinander betrachtet:
  - Der Prozess, in dem ein Baby die Welt über Sinne wie Sehen, Hören und Riechen erlernt, wirkt wie **SFT**, und das wiederholte Korrigieren der Eltern ähnelt **DPO**.
  - Bei einer KI‑Simulation könnte man Kindheits‑KI, trainierte KI, Nachkommen/​Aussterben/​Geburts‑Events einbauen und sogar natürliche Ereignisse wie Erdentstehung, Evolution, Meteoriten‑ oder Erdbeben‑Ereignisse berücksichtigen.
  - Wenn alle KIs dieselbe Philosophie und dieselben Sicherheitsregeln besitzen, könnten sie entweder zum Mittelwert konvergieren oder zusammenbrechen; ein Ökosystem mit unterschiedlichen Philosophien und Fähigkeiten erscheint sinnvoll.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz lässt sich mit KI‑Halluzinationen vergleichen, und das Führen von Tagebüchern, Lesen und Kontext‑Erfassung fühlt sich für Menschen ebenfalls wie fortlaufendes Lernen und Gedächtniskorrektur an.
- Kurz die vom SSAFY‑Kameraden geteilten Referenzen geprüft:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Seite, um Docusaurus‑Dokumentationssites direkt im Browser zu testen.
  - DesignCompass‑Artikel zu **Meta Astryx**: Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant, weil es für KI‑Coding‑Agents so gestaltet ist, dass es leicht zu verstehen und zu nutzen ist.
- Da das **README** immer größer wird, könnte das **Qwen PR Review** die eigentlichen Code‑Review‑Kontexte übersehen, weil es das README‑Hauptdokument liest.
- Im **Qwen PR Review**‑Workflow wurde `README.md` aus den Review‑Eingaben ausgeschlossen.
- Mit dem **Qwen Validation Debugger** von Eintrag 23 bis 32 weitergearbeitet.
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Beim Übersetzen gestern kam mir die Idee, meine bisherigen Rückblicke, Fehlversuche und Denkprozesse wie die neunsprachige Vercel‑Site zu betreiben.
- Das bleibt zunächst ein Gedankennotiz; eine Umsetzung wird erst nach Einführung eines Übersetzungsprogramms erwogen.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 1 040 auf 1 074 Einträge konvertiert.
- Mit dem **Qwen Validation Debugger** von Eintrag 22 bis 23 weitergearbeitet.
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ein Godot‑Modell wird erstellt; darauf basierend sollen Spiele entstehen. Tägliche Schlüsselwörter werden in [docs/story/README.md](docs/de/story/README.md) festgehalten.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 950 auf 1 040 Einträge konvertiert.
- Mit dem **Qwen Validation Debugger** von Eintrag 11 bis 22 (nach Eintrag 10) weitergearbeitet.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte an Kontingent‑ und Laufzeit‑Beschränkungen; deshalb wurde auf lokale Ausführung auf dem MacBook umgestellt. Beim Chunk‑basierten Übersetzen treten gelegentlich leere Antworten auf, sodass die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nachdem am 4. Juli eine strenge Lizenz gesetzt wurde, fühlte ich mich nach dem Schlafen unruhig und habe meine Gedanken sortiert.
- Das Repository **`idea_world`** wurde wie ein Hobby‑Speicher angelegt, aber die strengen Warnungen passen nicht zum Charakter des Repos.
- Als Anlass zur Selbstreflexion habe ich einen Rückblick geschrieben.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 850 auf 950 Einträge konvertiert.
- Die meisten kostenlosen NVIDIA‑Endpunkt‑Modelle haben ein `max_tokens`‑Limit von etwa 4 096, was bei Tests der Übersetzungspipeline zu Einschränkungen führte.
- Rückblick: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Weil ich stark an meinen Arbeiten hänge, habe ich eine Lizenzdatei erstellt, um Code, Dokumentation und Daten im Repository zu schützen.
- Die Root‑Lizenz gilt für meine Originalarbeiten; für Godot‑Dokumentation und externe Assets wird jeweils die ursprüngliche Lizenz beibehalten, siehe [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Anfangs befürchtete ich, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten; am 5. Juli habe ich beschlossen, die Formulierungen zu mildern und den Fokus auf Quellen‑ und Hinweisangaben zu legen.
- Demnächst folgt eine umfangreiche Konsolidierung von Roadmap, Rückblicken, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen.
- Angelehnt an den offiziellen GitHub‑Dokumentations‑Übersetzungs‑Flow habe ich vorläufig neun Sprach‑Links für das README vorbereitet:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte für vier Sprachen; für alle neun Sprachen sind weitere Tests nötig.
- Rückblick: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch einen Instagram‑Reel habe ich erfahren, dass NVIDIA Modelle über die API unter `https://build.nvidia.com/models` bereitstellt:
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte im Filter **Free Endpoint**.
  - Der genaue Leistungsumfang, Aufruf‑Limits und modell‑spezifische Nutzungsbedingungen müssen noch geprüft werden.
  - Ich werde untersuchen, wie diese in den Godot‑Dokumentations‑ und Daten‑Workflow integriert werden können.
- Da derzeit viele Dokumente entstanden sind, plane ich den Aufbau eines automatischen Übersetzungssystems:
  - Zuerst muss ein Workflow entwickelt werden, der offizielle Dokumente, Rückblicke und Design‑Dossiers mehrsprachig aufbereitet.
  - Ein entsprechender privater Repo‑Test läuft bereits.
  - Die Übersetzungspipeline, die die kostenlosen NVIDIA‑Modelle nutzt, funktioniert teilweise über GitHub‑Workflow‑Secrets.
  - Sobald sie stabil ist, wird sie eingeführt; Übersetzung und Synchronisation benötigen jedoch beträchtliche Zeit.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 737 auf 850 Einträge konvertiert.
- Mit dem am 30. Juni erstellten **Qwen Validation Debugger** wurden von 50 Test‑Items die ersten 10 validiert:
  - Bei Item 1 wurde ein alternatives Code‑Erklärung‑Snippet aus `docs_chunks` fälschlicherweise als **„Ja“** bewertet.
  - Bei den Items 3, 4 und 7 führte ein Migrations‑Bezug zu Godot 3 dazu, dass bereits für Godot 4‑Code ein **„Ja“** zurückgegeben wurde.
  - Bei Item 8 wurde ein `docs_chunks`‑Vorschlag zu einem ähnlichen Thema trotz abweichender Code‑Funktion als **„Ja“** eingestuft.
  - Statt einzelne Zeichenketten zu blockieren, wird das Validierungs‑Prompt verfeinert, damit die Beziehung zwischen aktuellem Code und JSONL‑Vorschlag genauer beurteilt wird.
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

- Zu Beginn war die Struktur so, dass JSONL, die mit Godot 3‑Code erstellt wurden, nur mit Godot 3‑Code geprüft wurden und JSONL, die mit Godot 4‑Code erstellt wurden, nur mit Godot 4‑Code geprüft wurden
  - In der Praxis muss jedoch überprüft werden, ob bei Anbringung von Godot 3‑JSONL an Godot 4‑Code ebenfalls „Nein“ ausgegeben wird
  - Deshalb wurden für jeden Slot separate Schaltflächen „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt erfolgen die Auswahl des Items, das Labeln, die Code‑Erstellung, die JSONL‑Erstellung, die Godot 3/4‑Kreuzvalidierung sowie die Ansicht von Roh‑Prompt/Response auf einem einzigen Bildschirm
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, dass man nicht mehr verwirrt ist, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich der zu merkende Zustand für den Menschen, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welche Prompt‑Anfragen gesendet werden, in welcher Reihenfolge die JSONL‑Massen‑Erstellung/Validierung aufgerufen wird und wie die Validierungs‑ und Anfrage‑Prompts selbst aufgebaut sind
  - Die erwartete Antwort wird je nach Label und Slot‑Charakteristik festgelegt, sodass die „Ja“/„Nein“‑Kriterien nicht verwirrend sind
  - Da die Antwort sofort pro Slot angezeigt wird, lässt sich viel schneller erkennen, welche Code‑ und JSONL‑Kombinationen fehlschlagen
  - Auch wenn ein Fall wegen des Prompts fehlschlägt, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind
- Da das Tool nun weitgehend fertig ist, plane ich, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien schrittweise zu verfeinern
- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute soll entschieden werden, welchem Such‑/Verifizierungs‑Ansatz gefolgt wird
  - `chunkText` bleibt unverändert als Eingabe, und es muss entschieden werden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden
  - Anfangs war es noch kein festes Design, sondern lediglich eine Sammlung von Vor‑ und Nachteilen der jeweiligen Suchmethoden, die über ChatGPT erhalten wurden, sowie von `Ja`/`Nein`‑Antwort‑Flows als Entscheidungsgrundlage
  - Anschließend wurde anhand von Simulationen und einer Gesamttabelle beschlossen, die F‑Strategie vorrangig zu wählen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Das heißt, `chunkText` wird als Such‑Input verwendet, BM25 und Embedding sammeln breit Kandidaten, der Reranker sortiert neu, und zum Schluss prüft Qwen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Test wird mit Qwen durchgeführt, indem je 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle getestet werden
  - In jeder Tabelle werden etwa 50 Stichproben in „relevante Fälle“ und „nicht‑relevante Fälle“ aufgeteilt, um zu sehen, wie sich die Antworten „Ja“ bzw. „Nein“ unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen Beleg für den Code‑Chunk akzeptiert oder verwirft
  - Da alles manuell erfolgt, ist der tatsächliche Testaufwand größer als erwartet
  - Es wurden 50 Godot‑Testfälle erstellt, und für jeden Fall müssen die drei Tabellen `docs_chunks`, `api_mapping` und `label_prototypes` geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax wird ein Godot‑Code‑Chunk erstellt und die erwarteten `Ja`‑/`Nein`‑Daten für die drei Tabellen erzeugt; anschließend werden Prompt, Testcode und 6 Datenpunkte eingesetzt, um das Antwortverhalten zu analysieren
  - Bei nicht‑gemeinsamen Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikations‑Metrik (z. B. F1‑Score) zusammenzufassen, müssen alle wahren/falschen Ergebnisse manuell dokumentiert werden
  - Daher wurde entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag zu erledigen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen soll nicht einfach die Testanzahl erhöht, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster analysiert werden
  - Tatsächlich wurden 5 von 50 Fällen bearbeitet
  - Auch bei nur 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3 bzw. Godot 4 erstellt wurden, unterschiedlich sind
  - Insbesondere bei versionsabhängigem Code kann ein JSONL, das nach Godot 3 erstellt wurde, beim Prüfen von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrations‑Belegen ein „Ja“ ergeben, und umgekehrt kann ein Godot 4‑JSONL beim Prüfen von Godot 3‑Code bei gemischten source/target‑Strings zu uneindeutigen Ergebnissen führen
  - Deshalb soll ab dem nächsten Test nicht nur geprüft werden, ob die 6 Antworten „Ja/Nein“ passen, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschieden unterscheiden und dann **„JSONL‑Erstellungs‑Version“** und **„Prüf‑Code‑Version“** getrennt protokollieren
  - Dabei wird klar, dass nicht nur die Prompt‑Formulierung, sondern auch die Prompt‑Strategie und die Datensammel‑Strategie angepasst werden müssen
  - Künftig sollte beim Erstellen von JSONL darauf geachtet werden, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrations‑Belege getrennt gesammelt/erstellt werden
  - Gleichzeitig läuft die Konvertierung von offizieller Dokumentation Markdown → JSONL weiter; bis heute wurden von insgesamt 1 570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
  - Test‑Protokoll: [Qwen Godot‑Code‑JSONL‑Beleg‑Matching‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schemas zur Referenz: [Qwen‑Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Recherche‑Notizen: [Retriever‑Such‑Alternative‑ChatGPT‑Notizen](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Beispiel‑Analyse‑Dokument: [Retriever‑Such‑Alternative‑Analyse‑Dokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detail‑Dokumente pro Alternative: [A aktuelle Volltextsuche](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B nur BM25](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C nur Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen‑Abfrage‑Profil](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F Reranker + Validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag erstellte ich erneut den [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) und stellte fest, dass die Gesamtkonsistenz des Dokuments fehlt
  - Statt Inhalte einfach anzuhängen, ist ein Dokument nötig, das das gleiche Thema zum Stand vom 27. Tag neu strukturiert
  - Deshalb habe ich das [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das am 27. Tag zuerst erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabeverfahren schwer nachzuvollziehen war
  - Anschließend wurde die Dokumentenrichtung anhand von PR‑Feedback neu ausgerichtet
  - Die Form wurde geändert, sodass in den mit `# <relativer Pfad>` aufgeklappten Eingaben konkret angegeben wird, welche Datei und welche Zeile in den AST‑Parser gelangt
  - Wie bei `player.gd` von E020‑E034 wird anhand tatsächlicher Zeilenbereiche beschrieben, welcher Teil des Textes über die Retriever‑Suche und die LLM‑Bewertung weiterverarbeitet wird
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Text‑Ausschnitts verwendet – diese Regel wurde erneut fixiert
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, wobei die LLM die Suchergebnisse erneut verifiziert
- Die heutige Arbeit hatte das Ziel, vor der eigentlichen Implementierung festzulegen, wie Eingaben und Ausgaben an welchen Stellen miteinander verknüpft werden, damit die KI nicht willkürlich Bereiche ändert oder abstrakte Strukturbeschreibungen liefert
  - Roadmap: [Linien‑Tracking‑Flow von Quell‑Eingabe zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Flow zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` ausführen, um die Godot‑Projekteingaben direkt zu inspizieren
  - Die mit `# <relativer Pfad>` aufgeklappten Projekteingaben werden dateiweise wieder aufgeteilt; `.gd` wird zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Ein kleines Godot‑Projekt liefert `5 Dateien`, `14 Chunks`, `AST 9`, `Direct 5`
  - Dokumentdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen und der Ausschluss samt Grund wird angezeigt
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden die Buttons **docs_chunks‑Suche**, **api_mapping‑Suche**, **label_prototypes‑Suche** und **Validate JSONL** platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt **prompt + chunkText + retrieved JSONL** verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seiten‑Load wurde entfernt
  - Beim erneuten Hochladen derselben Datei/Ordners wird das `change`‑Event des Browsers erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Responses hinzugefügt
  - Beim PostgreSQL‑Suchpfad wird ein möglicher Fehler beim Erzeugen/Verbinden des Clients durch ein geschütztes `client.end()` abgefangen, sodass das Aufräumen sicher abläuft
- Das Ergebnis der Implementierung wurde mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungs‑Log: [Source Flow Debugger Implementierungs‑Log](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping` und `label_prototypes` allein anhand von `chunkText` zurückkommen
  - In der Qwen‑Validierungsphase muss entschieden werden, ob das gefundene JSONL zum aktuellen Chunk passt und ggf. verworfen wird
- Vor der DB‑Suche wurden mit GPT Demo‑Godot‑Chunks und zugehörige bzw. nicht zugehörige JSONL erzeugt, um Prompt‑Matching‑Experimente durchzuführen
  - Zunächst fragte man: „Enthält dieses JSONL Code, ja/nein?“ – sowohl relevante als auch irrelevante JSONL wurden mit „ja“ beantwortet
  - Danach wurde eingeschränkt, dass einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „ja“ zu erhalten
  - Durch die Beschränkung auf reine String‑Übereinstimmung im JSONL (keine weite Wortähnlichkeit oder Vorwissen des LLM) wurden relevante JSONL mit „ja“ und irrelevante mit „nein“ klassifiziert
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf „plausible semantische Ähnlichkeit“, sondern darauf prüfen muss, ob das gefundene JSONL einen direkten String‑Bezug zum aktuellen Chunk enthält
  - Beobachtungs‑Log: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammelstatus](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungs‑Log: [JSONL‑Beleg‑Matching‑Prompt‑Beobachtung](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen bzw. nicht zugehörigen JSONL erstellt werden, um wiederholt zu testen, welche Begründungen Qwen für „ja“ bzw. „nein“ liefert

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntaxanalyse, sondern wird getrennt nach Analyse‑Intention und Retriever/LLM‑Bewertungsrichtung behandelt
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Ausschnitten extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen suchen und die Vektor‑DB abfragen
  - Das heute erstellte Dokument muss morgen erneut überprüft werden. Insbesondere muss geprüft werden, ob die Grenzen zwischen AST‑Chunks, Direct‑Chunks, Retriever‑Query und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Fluss von Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 2026 Juni 25

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Auf Basis von AST‑/Code‑Fragments und Prompt werden offizielle Dokumentations‑Chunks durchsucht, irrelevante Belege verworfen und anschließend ein Erklär‑JSONL erzeugt.
  - `api_mapping` ist das Ziel, in dem gespeichert wird, wie Funktions‑, Klassen‑ und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, das Umwandlungsmuster speichert, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub bzw. das lokale Dateisystem wird auf AST‑/Code‑Fragment‑Ebene analysiert, danach wird der benötigte Retriever aufgerufen und Qwen 3.6 on‑demand gestartet – die Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdowns werden je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symbol‑Änderungen) oder `label_prototypes` (Änderungen in Nutzung/Aufrufmuster) eingeteilt und als JSONL gespeichert.
  - Die Retriever‑Suchergebnisse, LLM‑Validierungsergebnisse und Validator‑Durchläufe werden als JSONL/Score‑DB‑Fluss gespeichert.
  - Spalten, Aggregationsmethoden und Klassifikations‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Zwischenspeicher für Ergebnisse vor der Dateisystem‑Klassifizierung.
  - Auf Basis des klassifizierten Dateisystems soll später Quellcode für SFT und DPO entworfen werden.
  - Während der Dokumentation der LLM‑Klassifizierung stellte sich heraus, dass das LLM nur die ersten 3000 Zeichen des gesamten Markdown‑Texts übermittelte, obwohl die Anforderung die komplette Übermittlung vorsah – dies wurde korrigiert.
  - Dieser Vorgang bestätigte erneut, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifizierung des tatsächlichen Code‑Verhaltens ist.
  - Beim Markdown → JSONL‑Konvertieren stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgesetzt wurde.
  - Nach dem Neustart der App wurden noch nicht verarbeitete Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die bestehenden Klassifizierungsergebnisse und setzte die Verarbeitung ab derselben Datei fort.
  - Für langwierige Konvertierungsaufgaben ist ein Frühwarn‑Alarm nötig, der über das bevorstehende Herunterfahren bzw. Nicht‑Erreichen einer Antwort des RunPod‑Servers informiert.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungsprotokoll: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 Juni 22

- Lokale PostgreSQL‑Einrichtung für den Godot‑Dokumentations‑RAG‑Klassifikator wurde hinzugefügt
  - Mit Docker‑Compose wird ein `pgvector/pgvector:pg16`‑Container bereitgestellt.
  - Die DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst.
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Keyword‑/Exact‑Suchindizes werden definiert.
  - Die Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt.
  - DB‑Einrichtungsdokument: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Der Prozess des Markdown → JSONL‑Konverters und der Vorbereitung zum Einspielen in die lokale DB wurde im Rückblick festgehalten
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein JSONL‑Zwischenergebnis konvertiert, um Vorschau und Validierung zu ermöglichen.
  - Die Konvertierung teilt die Ergebnisse in `docs_chunks`, `api_mapping` und `label_prototypes` auf und strukturiert sie so, dass sie leicht in die lokale PostgreSQL importiert werden können.
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Der Grund, warum das Repository zunächst öffentlich und dann wieder privat gestellt wurde, sowie die Überlegungen zur Veröffentlichung, wurden im Rückblick zusammengefasst
  - Aufgrund von Unsicherheit über das eigene Können war eine öffentliche Veröffentlichung belastend, aber das Teilen von Aufzeichnungen kann anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen.
  - Es wurde auch ein Plan dokumentiert, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM zu betreiben, um GitHub‑Workflows/PR‑Reviews zu automatisieren.
  - Wegen Verlust des Oracle‑Cloud‑Accounts und des umständlichen RunPod‑Setups wird die LLM‑basierte PR‑Review‑Automatisierung vorerst verschoben.
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu laden
  - Das Konvertieren einer Datei dauert länger als erwartet, sodass noch unklar ist, ob alle 1 500 heute fertig werden.
  - Nach aktuellem Log‑Stand wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien, also insgesamt 43 Dateien verarbeitet.
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch etwa 42 Stunden benötigt.
- Für morgen und übermorgen ist wenig Zeit zu erwarten; daher wird der weitere Validierungsplan festgehalten
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL importiert und geprüft, ob sie durchsuchbar sind.
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird ein kurzer Test von Python‑Skript → Source‑Code → AST‑Parser → Retriever → Evidence‑JSONL → Qwen 3.6‑API‑Aufruf durchgeführt.
  - Zwischendurch wird beobachtet, wie Qwen 3.6 basierend auf den Retriever‑Belegen reagiert.

### 21. Juni 2026

- Das gesamte Godot LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrahmenbedingungen wankten
  - Es wird entschieden, zuerst die gesamte Architektur einmal zu konsolidieren und anschließend die einzelnen Schritt‑Architekturen separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das RAG‑Klassifikator‑Schema und die Architektur der offiziellen Godot‑Dokumentation wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Definition der Kriterien zur Umwandlung der Markdown‑Quelltexte aus `outputs/godot_docs_full/pages` in JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Verantwortlichkeits‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)

- Aufzeichnung einer Rückschau auf die Frage an Qwen bezüglich der Implementierungsrichtung eines Markdown → JSONL Konverters
  - Zusammengefasst, dass über einen einfachen CLI-Konverter hinaus Web‑Upload, API‑Schlüssel‑Eingabe, Überprüfung von Konvertierungs‑Diffs, Schema‑Validierung und Multi‑Tabellen‑Routing erforderlich sind
  - Es wird angegeben, dass eine Markdown‑Datei gleichzeitig auf `docs_chunks`, `api_mapping`, `label_prototypes` abgebildet werden kann
  - Rückschau: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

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

### 2026 Juni 17

- Die Ausrichtung des Godot 4‑Coding‑Modells wurde von reinem Q&A‑Lernen zu einem **SWE‑Agent‑Trajectory‑Training** umstrukturiert  
  - Es wurde festgestellt, dass kleine Instruction‑Q&A‑Sets nicht ausreichen, um Projekt‑Anfragen wie „Erstelle eine Karte“ zu bearbeiten  
  - Ein echter Coding‑Agent benötigt eine komplette Trajektorie: Repository‑Durchsuchung → Auswahl relevanter Dateien → Code‑Änderungen → Test/Validierung → Patch‑Erstellung  
  - Als Schlüsselbegriffe wurden `Long-context repository-level software engineering agent training` und `SWE-agent trajectory training` notiert  
  - Als Referenzbeispiele wurden SWE‑Agent‑Trajektorien, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai‑Datensatz zusammengefasst  

- Der gesamte Roadmap für die Entwicklung eines Godot‑LLM wurde in Bild‑ und Textform festgehalten  
  - Der Gesamtfluss wurde in die Phasen `Daten → 1. RAG‑Chatbot → SFT → DPO → SWE‑Agent` unterteilt  
  - Von **Stage 0** (Vorbereitung) bis **Stage 6** (kontinuierliche Verbesserung) wurden Datenakquise/‑strukturierung, 1. RAG‑Chatbot, Daten‑Labeling, Modell‑Training, SWE‑Agent‑Entwicklung sowie Betrieb/‑Retraining beschrieben  
  - Der Kern besteht darin, zuerst einen 1. RAG‑Chatbot als Godot‑Dokumentations‑Experten zu bauen, diesen zum Labeln/Verarbeiten von GitHub‑Daten zu nutzen und anschließend das Modell sowie den SWE‑Agent zu erweitern  

- Ergänzende Notiz zur Daten‑Generierung auf Basis eines Godot‑RAG‑Judgers  
  - Die endgültige Label‑Entscheidung wird nicht dem LLM überlassen, sondern vom System‑Pipeline‑Mechanismus getroffen  
  - Das LLM übernimmt ausschließlich unterstützende Generierungsaufgaben wie korrigierten Code, Erklärungen, SFT‑Fragen/‑Antworten, DPO‑Negative‑Beispiele oder Patch‑Entwürfe  
  - Der Ablauf umfasst: API‑Mapping‑DB, offizielle Dokumentations‑Vektor‑DB, Label‑Prototype‑DB → Symbol‑Extraktion → Suche → Label‑Scoring → JSONL‑Zusammenstellung/‑Validierung  
  - Die zu erzeugenden Datensätze wurden in acht Kategorien eingeteilt: Version‑Classification, API‑Mapping, Migration‑Fix, Instruction‑SFT, DPO‑Preference, Repo‑Explorer, Patch‑Generation, Metadata‑Verification  

- Separate Notiz zum MVP‑Entwicklungsfluss vom Godot‑RAG‑Judger zum Qwen 3.6‑Coding‑Modell  
  - Vom Aufbereiten der Original‑Dokumente `godot_docs_full.zip` über das Chunking mit `chunk_docs.py`, godot‑spezifische Nachbearbeitung bis zum Aufbau einer lokalen Such‑Infrastruktur wurde der gesamte Prozess dokumentiert  
  - Durch Kombination von Vector‑DB, Keyword‑Index, Reranker, API‑Mapping‑DB und Label‑Prototype‑DB wird das Label vom System entschieden  
  - Nach Strukturierung der GitHub‑Daten wird der RAG‑Judger ausgeführt, das LLM übernimmt nur noch unterstützende Rollen (korrigierter Code, Erklärungen, QA‑Beispiele)  
  - Im ersten Qwen 3.6‑SFT‑Durchlauf liegt der Fokus auf Godot 4‑Priorität, GDScript‑Grundausgabe und Ablehnung von Godot 3‑APIs; anschließend folgen DPO‑ und SWE‑Erweiterungen  

- Lösung des Git‑Hub‑Contributions‑Grafik‑Problems durch Anpassung von Git‑Author/Email  
  - Globale Git‑Konfiguration auf `yyeongjin <appsky1888@gmail.com>` geändert  
  - Es wurde festgestellt, dass im bisherigen `main`‑Verlauf Author‑/Committer‑E‑Mails aus localhost, Naver und GitHub‑noreply gemischt waren  
  - Author und Committer des `main`‑Verlaufs wurden einheitlich auf `yyeongjin <appsky1888@gmail.com>` gesetzt und remote gepusht  
  - Der Zustand vor dem Rewrite wurde in dem lokalen Backup‑Branch `backup/before-author-email-rewrite-2026-06-17` gesichert  

- Dokumentation  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 Juni 14

- Im Bus nach Seoul wurden die offenen Fragen zum Godot 4‑Datensatz/RAG‑Pipeline erneut strukturiert  
  - Zuvor war geplant, die offizielle Godot‑Dokumentation zu crawlen, GitHub‑Projekte in `md`‑ bzw. `jsonl`‑Formate zu konvertieren und über einen RAG‑Chatbot zu entscheiden, ob es sich um Godot 3 oder Godot 4 handelt  
  - Es stellte sich jedoch die Frage, ob der gesamte Projekt‑Kontext plus die gefundenen Dokumenten‑Snippets gleichzeitig in das Modell‑Eingabekontext passen  

- Überlegungen zu den Eingabekontext‑Grenzen eines RAG‑Chatbots  
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, zahlreiche `.gd`‑Dateien, Szenen‑Dateien und Ressourcen‑Pfade  
  - Werden zusätzlich noch per RAG gefundene offizielle Dokumente angehängt, wächst das Eingabevolumen stark; daher ist die Auswahl relevanter Dateien und Dokumenten‑Snippets wichtiger als das bloße Sammeln von Material  

- Fragen zur Form des Frage‑Antwort‑Datensatzes  
  - Anfragen wie „Erstelle eine Karte“ enden nicht zwangsläufig mit einem einzigen Code‑Snippet  
  - Vielmehr sind mehrere Inferenz‑Schritte nötig: Projektstruktur erfassen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot 4‑Syntax prüfen, zu ändernde Dateien bestimmen usw.  
  - Daraus ergibt sich die Diskussion, ob ein Instruction‑Datensatz nur den finalen Code enthalten sollte oder ob auch Such‑ und Entscheidungsprozesse dokumentiert werden müssen  

- Mögliche Rückkehr zu stärker gewichteten Python‑Tokens bei Chunk‑Verarbeitung  
  - Selbst bei der Anfrage „Godot 4, erstelle eine Karte“ könnte das Modell während des Chunk‑basierten Lesens wieder auf vortrainierte Python‑Gewichte zurückgreifen  
  - Deshalb muss Godot 4‑Kontext bereits zu Beginn des Prompts stark hervorgehoben und im Daten‑Pre‑Processing rigoros gefiltert werden, um Vermischungen mit Godot 3‑Code oder Python‑Antworten zu vermeiden  

- Zusammenfassung des Tages  
  - RAG oder Crawling allein lösen das Problem nicht; entscheidend ist, zu entwerfen, welche Kontext‑Informationen das Modell liest und wie es daraus Schlüsse zieht  
  - Der Projekt‑Kontext soll nach Datei‑/Rollen‑/Abhängigkeits‑Kriterien segmentiert werden; das Instruction‑Dataset kann neben der finalen Antwort auch, falls nötig, den Such‑ und Entscheidungsablauf enthalten  
  - Um zu verhindern, dass Godot 4‑Kontext im Inferenz‑Prozess verwässert wird, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker auf Godot 4 ausgerichtet werden  

- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Nach langer Zeit beschlossen, das Entwickler‑Retrospektive erneut zu schreiben
  - In der Zwischenzeit habe ich mich zu sehr darauf konzentriert, nur perfekte Aufzeichnungen zu hinterlassen, und habe dadurch das Schreiben immer wieder aufgeschoben
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll festzuhalten, habe ich die Recherche und den Architektur‑Entwurfsprozess für ein Godot‑spezifisches Codierungsmodell dokumentiert
- Ein Experiment durchgeführt, um die RunPod‑Kosten zu senken, indem ein Qwen‑Modell auf dem lokalen PC bereitgestellt wird
  - Versucht, ein 9B‑Modell unter WSL auf einer RTX 3060‑Umgebung zu betreiben
  - Allerdings waren Netzwerk‑Durchsatz und Latenz problematisch; bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Untersuchung der Datensatzerfassungsmethode für das Training eines Godot‑spezifischen Modells
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) auf Hugging Face als Referenz‑Datensatz geprüft
  - Mit Gemini analysiert, wie dieses Dataset erstellt wurde
  - Kern war, GitHub‑Repository‑Einheiten – [README.md](README.md), `.gd`‑Dateien, Projektstruktur – zu einem einzigen Text zusammenzuführen und anhand von `project.godot`‑Konfigurationsdateien sowie GDScript‑Syntax‑Unterschieden Godot 3/4 zu klassifizieren
  - Insbesondere zeigte sich, dass Version‑spezifische Hinweise wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` es ermöglichen, selbst bei nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien eine Versionsfilterung vorzunehmen
- Um den Fine‑Tuning‑Ablauf zu verstehen, ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL angesehen
  - Quelle: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde klar, dass das Sammeln von Datasets und das Aufbereiten für das eigentliche Training getrennte Aufgaben sind
- Den Coach von SSAFY nach effektiven Methoden gefragt, um Daten von weniger verbreiteten Sprachen einer bestimmten Version zu sammeln
  - Die aktuelle Godot‑Datensammlung ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und in ein Instruction‑Dataset umwandeln
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark python‑zentrierte Antworten liefern, die es bereits gut gelernt hat
- Als Kandidat für ein Instruction‑Dataset wurde [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da es überwiegend Python‑basiert ist, ist es nicht direkt für reines Godot‑4‑Training geeignet
  - Die Frage, ob man das Modell dazu bringen kann, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen, blieb offen; jedoch erhöht das klare Einbringen des Kontexts „Godot“ die Wahrscheinlichkeit einer korrekten Antwort, weil das Ausgangs‑Modell stark auf Python gewichtet ist
- Einen Senior‑Studenten zu RAG‑ und Prompt‑Strategien befragt
  - Statt alle Daten dem Modell zuzuführen, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten aufgebaut werden, das gezielt die benötigten Informationen abruft – ein pragmatischer Ansatz
  - Da das erneute Indizieren großer Dokumentmengen kosten- und zeitintensiv ist, erscheint in der aktuellen Phase ein Such‑/Prompt‑basiertes System geeigneter als reines Training
- Erste Architektur für ein Godot‑spezifisches Codierungsmodell entworfen

- Anfangs dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei falscher Handhabung Godot‑3‑Code, Python‑Code und veraltete APIs in den Antwortdaten vermischt werden könnten, wurde die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot‑3/4‑Versionen wurde ein RAG‑Chatbot auf Basis offizieller Dokumentation an der Front platziert
  - Man stellte sich vor, die offiziellen Godot‑Migrationsdokumente und die Godot‑4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu erstellen und diesen zu nutzen, um gesammelte Daten als Godot 3 oder 4 zu klassifizieren
  - Anschließend wurde ein Workflow entworfen, bei dem nur als Godot 4 erkannte Daten zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT wurden zusätzliche Einblicke in SFT/DPO‑Lernansätze gewonnen
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot‑3‑API‑Ablehnung/Korrektur erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot 3‑Code` und `gute Antwort = reine Godot 4‑Code‑Antwort` definiert
- Mit [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) wurde das Crawlen der offiziellen Godot‑Dokumentation durchgeführt
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Es wurden etwa 1 500 Seiten inklusive der offiziellen Godot 4‑Dokumentation, der Godot 3 → 4‑Migrationsdokumente, der Godot 4‑Klassenreferenz und der Godot‑4‑Tutorials gecrawlt und dokumentiert
  - Obwohl das Volumen größer erschien, wurde es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % geschätzt
- Zur Disk‑I/O‑Flaschenhals‑Problematik in Speicher‑ und Lern‑Pipelines wurde ein Senior‑Kollege um Rat gefragt
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde empfohlen, Datenerfassung und Vor‑/Nachverarbeitung fast in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Man entschied, bei Erreichen einer bestimmten Datenmenge Reinforcement‑Learning oder Fine‑Tuning batch‑weise nach Metriken auszuführen
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Daten‑Erfassungs‑ und Verarbeitungs‑Pipeline wichtiger ist als Echtzeit‑Training
- Aktuell zusammengefasste Gesamtstrategie
  - Offizielle Dokumente crawlen, um eine RAG‑Wissensbasis für Godot 4 aufzubauen
  - GitHub‑Godot‑Projekte sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - `project.godot`‑Einstellungen und Godot‑3/4‑Syntaxunterschiede für die erste Filterung nutzen
  - Mit dem RAG‑Chatbot Godot‑3/4‑Status, Nutzung veralteter APIs und Godot 4‑Kompatibilität zusätzlich bestimmen
  - Aus den bereinigten Godot‑4‑Daten Instruction/Response‑Paare erzeugen
  - Godot‑4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur die fertigen Ergebnisse festhalten, wodurch ich den Prozess nicht dokumentierte
  - Doch gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen sind genau die Aufzeichnungen, die für die nächste Richtung wichtig sind
  - Künftig will ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wurde beschlossen, [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu zu testen
  - Da dieses Modell jedoch schwache Bildinterpretationsfähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Geplant ist, dass Qwen beim Auswählen von Assets während des Godot‑Codings die dokumentierten Asset‑Beschreibungen statt das direkte Öffnen von PNGs heranzieht
- Qwen untersucht über `web-search-mcp` Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Experimentiert wird damit, den Reddit‑Such‑/Untersuchungs‑Workflow an MCP anzuhängen, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird geprüft, ob es als Vorlage zur Vereinfachung der Modell‑Ausführung in lokalen GPU‑/Server‑Umgebungen dienen kann
- Als Kandidat für Feinabstimmungs‑/Trainingsexperimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Falls künftig Godot‑Arbeitsmuster oder Fehlerszenarien gesammelt werden und eine Modell‑Anpassung/Feinabstimmung nötig wird, soll dies ausprobiert werden
- `qwen2.5-coder` zeigte je nach Ausführungsumgebung (vLLM oder llama.cpp) unterschiedliche Reaktionen
  - In llama.cpp wird das Tool‑Calling von Qwen Code nicht korrekt verbunden, was dazu führt, dass Texte wie `<function=glob>` ausgegeben werden
  - Bei vLLM ist die Möglichkeit für Tool‑Calling aufgrund der Ausführungsweise höher, doch nach aktuellem Stand führen beide nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination fehlt es an der Fähigkeit, den Gesamtkontext des Projekts zu erfassen und zu korrigieren; wir sehen dies jedoch nicht als Aufgabe, sondern als Feinabstimmungs‑/Umgebungs‑Alignmentsprojekt, um daraus ein Godot‑Coding‑Tool zu machen
  - Ziel ist, Qwen nicht nur als begrenztes Hilfsmittel, sondern als Coding‑Agenten zu entwickeln, der echte Code‑Änderungen vornimmt
- Wir werden weitere Einblicke zu AlphaEvolve, das uns vom Coach genannt wurde, recherchieren und entscheiden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts integriert werden soll
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 1. Juni 2026

- Godot‑Projekt ausführen und das Ergebnis der Kartenerstellung überprüfen
  - Die heutige eigentliche Projektarbeit bestand darin, Godot zu starten und den Kartenstatus zu betrachten
  - Da das Modell Bild‑ und Bildschirmergebnisse nicht zuverlässig interpretieren konnte, war es schwierig, Verbesserungen der Karte zu beurteilen
- Persönliches privates Repository für Web‑Research‑MCP anpassen
  - `web-search-mcp` an den gewünschten Suchablauf und die Ausgabe anpassen
  - In Werkzeugen außer Qwen Code war die Nutzbarkeit von web‑search‑MCP schlechter als erwartet, was zu Frustration führte
- Vergleichstests von Qwen Code, Codex, OpenCode
  - Qwen Code liefert häufig wiederholte Antworten und wiederholte Planungsversuche
  - Codex und OpenCode stoßen bei der Godot‑Kontext‑Verständnis und Bildinterpretation an Grenzen
  - Einige Werkzeuge scheitern beim Erstellen von Plänen, und Sub‑Agenten für Recherche durchsuchen das Dateisystem, wodurch der Ablauf gestört wird
- Godot‑spezifische Modell‑Experimente
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwenden

- Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Mehrere Modelle neigen dazu, Code‑Muster aus älteren Godot‑Versionen vorzuschlagen, daher wurde ein spezialisiertes Modell ausprobiert
  - Allerdings ist das spezialisierte Modell klein und hat ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erwartet
- Rückblick auf die Nutzung von KI‑Werkzeugen
  - Ohne gezieltes Tuning von Qwen Code wird das Wiederholungsproblem bei jedem Modell kaum behoben werden können
  - Godot‑Arbeiten lassen sich nur schwer als abgeschlossen betrachten, wenn keine Laufzeit‑Screenshots zur Validierung vorliegen
  - Ich habe das Gefühl, dass dieses Feld nicht gut zu mir passt
  - Ab morgen sollte ich die benötigten Godot‑Arbeitspatterns selbst sammeln und ein Fine‑Tuning versuchen
- Entwicklungsrückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)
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
- Konzept für das Bauernhof‑Spiel festlegen
- Spiel‑Assets sammeln und herunterladen (132 PNG)
  - GitHub‑Repo klonen: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quelle: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorien: characters (26 Stücke), tiles (19 Stücke), objects (36 Stücke), ui (31 Stücke)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline einrichten: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9‑Flat‑Config‑Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog‑`fail_level`‑Bug behoben (`errors` → `error`)
  - CodeRabbit AI‑PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — automatische Bewertung der Code‑Note (A‑F)
- KI‑Tools integrieren: CodeRabbit + Qwen Code (RunPod self‑hosted)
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
