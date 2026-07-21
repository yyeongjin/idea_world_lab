<!-- multilingual-docs: source=README.md lang=de hash=40f9b82fa8e0461960b97685c3280e5268a267770d226e9914b81b967f5da26f -->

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

### 21. Juli 2026

- Mit dem Markdown → JSONL‑Konverter wurde die offizielle Dokumenten‑JSONL‑Umwandlung von 1 550 auf 1 422 Einträge vorangetrieben
- Die Schritte 46 bis 50 des `Qwen Validation Debugger` wurden fortgesetzt, und die erzeugten Codes, die Godot‑3/4‑Engine‑Prüfung sowie die JSONL‑Validierungsergebnisse wurden überprüft
- Beim Debug‑Log‑Eintrag 50 wurden der gemeinsame Code und die JSONL‑Validierung abgeschlossen; das dynamische Laden der Szenen‑Ressource in Eintrag 48 erzeugte einen festen Ressourcen‑Pfad, der nicht existiert, sodass die Engine‑Prüfung weiterhin ablehnte
- Beim erneuten Versuch wird die vorherige Engine‑Diagnose übermittelt, und der Debugger wurde so verbessert, dass pro Durchlauf ein anderer stabiler Seed verwendet wird, ohne dass Syntax oder Antworten manuell registriert werden müssen
- Der aktuelle JSONL‑Datensatz des Collectors 8501 wird in `outputs/godot-rag-sqlite/godot-rag.sqlite3` geladen und die 1 570 Original‑URLs, Domains und SHA‑256‑Werte aus `pages.zip` werden mit den Record‑Quellen abgeglichen
- In SQLite werden `docs_chunks`, `api_mapping`, `label_prototypes`, die Original‑Provenienz und ein FTS5‑Suchindex erstellt, sodass vor Abschluss der Gesamtsammlung ein Snapshot mit demselben Builder erneut erzeugt werden kann
- Nachdem die JSONL‑Daten für Git vorbereitet wurden, werden SQLite‑ und Vektor‑DB‑Dumps verglichen; die Original‑Records und Provenienz bleiben unverändert erhalten, und es wird SQLite gewählt, das ohne separaten Server wiederhergestellt und geteilt werden kann
- Zunächst wurde SQLite nur als Basis‑Artefakt für Git hinzugefügt, während die F‑Strategie des Source Flow Debugger weiterhin PostgreSQL nutzte, was zu Inkonsistenzen führte, weil dieselben JSONL‑Daten sowohl in SQLite als auch in PostgreSQL separat übernommen werden mussten
- Um die doppelte Verwaltung zu eliminieren, werden die Basis‑Daten und das Ausführungs‑Repository der F‑Strategie zu einer einzigen, committeten SQLite‑Datei zusammengeführt und die PostgreSQL‑Verbindungs‑ und Migrations‑Pfade entfernt
- BM25‑Kandidaten werden aus SQLite‑FTS5 gelesen, dann in Node mit Okapi BM25 berechnet; Embeddings werden im selben SQLite‑`record_embeddings` zusammen mit Modell, Dimension, Record‑Inhalt‑SHA‑256 und Float32‑Vektor gespeichert, sodass nur geänderte Records erneut indiziert werden
- Der Source Flow Debugger prüft nun direkt die Revision, die Anzahl der Records und Embeddings der committeten SQLite ohne separate DB‑URL, und die gespeicherten Vektoren werden in Node mittels Cosine‑Similarity durchsucht
- Da Vektor‑DB‑Dumps vom Embedding‑Modell, der Dimension und der Index‑Implementierung abhängen, werden sie nicht als separate Basis‑Daten behandelt, sondern bei Bedarf als abgeleitete Indizes im selben SQLite neu erzeugt.

### 18. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 550 auf 1 383 Einträge vorangetrieben
- Die F‑Strategie, die `BM25 + embedding + reranker + Qwen direct-evidence validator` verbindet, wurde im Source Flow Debugger eingerichtet
- PostgreSQL‑Suchschema‑Migration und Embedding‑Index‑Skripte wurden hinzugefügt, sodass Suchkandidaten und Reranker‑Ergebnisse im Debugger einsehbar sind
- Die E2E‑Tests mit synthetischen Daten für die Nummern 36‑45 im `Qwen Validation Debugger` wurden durchgeführt
- Gemeinsame Code‑Kandidaten müssen sowohl den Godot 3‑ als auch den Godot 4‑Engine‑Tests bestehen, sonst werden sie versionsspezifisch getrennt
- Generierter Code sowie die JSONL‑Dateien `docs_chunks`, `api_mapping`, `label_prototypes` werden in jedem Chunk sofort geprüft, um sicherzustellen, dass erwartete Ergebnisse der Godot 3/4‑Kreuzvalidierung mit den tatsächlichen Antworten übereinstimmen
- Nicht‑relevante JSONL werden aus dem Test‑Item mit den wenigsten überlappenden Titel‑Tokens erzeugt, und Kommentare bzw. Beweissymbole, die im Code nicht vorkommen, werden bei der Strukturanalyse abgelehnt
- Die API‑Dokumentation wird nun anhand der tatsächlichen Identifier und Aufrufstruktur des Zielcodes geprüft, selbst wenn Parameterbeschreibungen enthalten sind
- Statt Grammatik‑ oder Antwort‑Beispiele direkt im Prompt zu hinterlegen, werden ausschließlich die in generiertem Code und JSONL beobachteten Strukturen als Prüf‑Basis verwendet
- Rückblick: [docs/retrospectives/2026-07-18.md](docs/de/retrospectives/2026-07-18.md)

### 17. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die offizielle Dokumentations‑JSONL‑Umwandlung auf 1 328 Einträge erweitert
- Ein Favicon wurde erstellt
- Der SEO‑Algorithmus wurde verbessert
- Rückblick: [docs/retrospectives/2026-07-17.md](docs/de/retrospectives/2026-07-17.md)

### 15. Juli 2026

- Heute wurde im Bus nach Seoul gearbeitet.
- Ausgehend vom am 13. Juli erstellten Analyse‑Dokument zu `Qwen Validation Debugger` wurden Klassifizierung, Synthese‑Code‑Erzeugung, JSONL‑Erstellung und Validierungs‑Flow von Grund auf neu geprüft
- Dabei wurden folgende Probleme festgestellt
  - Die Erklärung im `common`/`separate`‑Klassifizierungs‑Schritt wurde unverändert in die Code‑Generierung übernommen, sodass falsche Versions‑Syntax als Fakt‑Basis in nachfolgenden Schritten einfließen konnte
  - Es wurde nicht überprüft, ob der generierte Synthese‑Code von der Godot‑Engine geparst wird; daher konnte Godot‑4‑spezifische Syntax in Godot‑3‑Code gelangen und trotzdem weiterverarbeitet werden
  - Die unabhängige Erzeugung versionsspezifischer Codes erschwerte die Garantie, dass beide Versionen dieselbe Funktion, Eingabeströme, Ziel und Ergebnis beibehalten
  - Die Feld‑Typen und verschachtelten Strukturen der JSONL‑Antworten waren nicht ausreichend eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten
  - Beim Erzeugen negativer JSONL wurde der aktuelle Code mit einbezogen, wodurch das Modell dieselben direkten Beweise erneut nutzte
  - Wenn ein Slot einer anderen Version oder ein direkter Beweis vor der Änderung fehlte, konnte das Modell fälschlicherweise ein „Ja“ ausgeben
  - Fehlende Beschränkungen für wiederholte Versuche bei HTTP 429, 502, 503, 504, Verbindungsabbrüchen und Zeitüberschreitungen sowie für strukturierte Antworten
- Statt nur Teil‑Prompt‑Anpassungen vorzunehmen, wurde entschieden, den gesamten Flow neu zu gestalten; ein neues Dokument definiert die Reihenfolge von Eingabe, Erzeugung, Prüfung, Schema und Bewertung für synthetische E2E‑Daten
- Der Zweck des `Qwen Validation Debugger`, E2E‑Tests mit synthetischen Daten vor dem Bau von Retriever und Validator durchzuführen, wurde erneut klar formuliert
- Die Erklärung des Klassifizierungs‑Modells wird nun getrennt von den Eingaben für die Synthese‑Code‑Erzeugung gehalten, um Vermischungen mit Godot 3/4‑Code zu vermeiden
- Generierter Synthese‑Code wird nicht mehr ausschließlich dem Selbst‑Judgment von Qwen überlassen, sondern sofort mit `--check-only --script` der Godot 3/4‑Engine geprüft
- Negative JSONL werden aus anderen Test‑Items dynamisch ausgewählt, sodass der aktuelle Code nicht kopiert wird; nach der Erzeugung wird geprüft, ob direkte Beweise mit dem aktuellen Code überschneiden
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu prüfen; Entscheidungen, die ausschließlich anhand von Version und direktem Text‑Beweis getroffen werden können, erfolgen vor dem Modell‑Aufruf
- Design‑ und Test‑Protokoll: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Das bei Cloudflare erworbene `ideaworldlab.com` wurde mit dem Vercel‑Projekt verknüpft, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen
- Ohne jedes Dokument manuell zu registrieren, werden Seiten, die aus README und Docs geparst werden, automatisch in canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD übernommen – SEO/GEO‑Basis konfiguriert
- Dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde im Google Search Console eingereicht; 1 074 Seiten von `ideaworldlab.com` wurden korrekt erkannt
- Registrierung bei Google, Bing, Naver, Yandex
- Baidu wurde wegen der Notwendigkeit einer chinesischen Telefonnummer und regionaler Angaben nicht berücksichtigt
- Rückblick: [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 260 auf 1 281 Einträge erhöht
- `Qwen Validation Debugger` wurde von Eintrag 33 bis Eintrag 35 fortgeführt
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Web‑Design führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -methodik wurde nötig
- Ein Analyse‑Dokument zum Code‑Aufbau von `Qwen Validation Debugger` wurde erstellt, um zu unterscheiden, ob Prompt‑, Code‑ oder Generierungs‑Probleme vorliegen: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich das Aufräumen von `Qwen Validation Debugger` erledigt
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Die mehrsprachige Entwicklungs‑Log‑App wurde auf Vercel in Produktion gestellt
- Bereitstellungs‑Link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle Domain ersetzt
- Mit dem Markdown → JSONL‑Converter wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 230 auf 1 260 Einträge erweitert
- Am 11. Juli wurde eine automatische Übersetzungs‑Pipeline eingeführt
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
- Bei Sprachen wie Chinesisch, deren Länge reduziert wird, wird nicht nur ein einfacher Längenvergleich verwendet.  
- Lesen Sie das Ergebnis tatsächlich durch und prüfen Sie, ob im Vergleich zum Original nichts Seltsames fehlt.  

Fehlerprotokoll‑Kriterien:  

- Unterscheiden Sie Fehlerursachen wie `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten.  
- Protokollieren Sie Antwort‑Header, Antwort‑Body, Dauer, Modellname, Eingabegröße und Token‑Verbrauch.  
- Stellen Sie sicher, dass ein einzelner Fehler nicht die gesamte Pipeline stoppt oder das Ergebnis verloren geht.  
- Bei wiederholten Fehlern analysieren Sie zuerst die Ursache.  

NVIDIA‑API‑Nutzungsrichtlinien:  

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.  
- `gpt-oss-120b` unterstützt Eingabekontexte von bis zu 128 k, aber laut NVIDIA‑API‑Richtlinie liegt das Ausgabe‑Limit bei etwa 4096 Token.  
- Auch wenn große Eingaben möglich sind, kann das Ergebnis wegen des Ausgabe‑Limits abgeschnitten werden; daher wird das Chunk‑Limit nach dem Output‑Limit von 4096 Token festgelegt.  
- Versuchen Sie 40 Aufrufe pro Minute; bei Fehlern gelten Warte‑/Retry‑Richtlinien.  

Hard‑Coding‑Richtlinien:  

- Verwenden Sie Strukturregeln wie `docs/<lang>`, Marker, Link‑Regex und Code‑Fence‑Parsing.  
- Ändern oder entfernen Sie keine spezifischen Wörter willkürlich.  
- Entfernen Sie nicht willkürlich `example.com`.  
- Registrieren Sie Dokumentdateien nicht einzeln über Pfade.  
- Ersetzen Sie sprachliche Ausdrücke oder bestimmte Sätze/Wörter nicht gewaltsam.  

Betriebsrichtlinien:  

- Prüfen Sie sowohl GitHub Actions als auch den Mac‑Self‑Hosted‑Runner.  
- Auch bei Ausführung auf dem Mac soll nach Abschluss automatisch ein Commit/Push erfolgen.  
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.  
- Loggen Sie, welche Sprache/Datei/Chunk gerade verarbeitet wird.  
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt müssen klar dokumentiert werden.  

Abgesehen von der Übersetzung habe ich kürzlich ein interessantes Dokument gefunden.  

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen  
- Selbst ohne API‑Schlüssel lässt sich per `curl` eine Textantwort erhalten, und Bildgenerierung scheint ebenfalls möglich zu sein  
- Vielleicht lässt sich leicht experimentieren, ohne sich Sorgen um API‑Kosten zu machen  
- Ich habe bereits etwas Lustiges damit entwickelt und plane, nach weiterer Nutzung später zu veröffentlichen

- Die Versionstrennungs‑JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde neu organisiert
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑Code und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht in separate Godot 3‑ bzw. Godot 4‑JSONL‑Dateien aufgeteilt, sondern gemeinsam mit Godot 3‑ und Godot 4‑Code in ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL eingefügt
  - Der erwartete Validierungswert für das `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL ist für Godot 3‑Code `Ja`, Godot 4‑Code `Nein`
  - Der erwartete Validierungswert für das irrelevante Umwandlungs‑JSONL ist für sowohl Godot 3‑ als auch Godot 4‑Code `Nein`
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown -> JSONL Converter die Menge der offiziellen Dokumente für JSONL‑Konvertierung von 1074 auf 1180 erhöht.
- In den frühen Morgenstunden habe ich zusammen mit einem SSAFY‑Kameraden gearbeitet und über KI‑Philosophie, Astronomie und verschiedene Hypothesen gesprochen; dabei hatte ich das Gefühl, dass mein Denken deutlich erweitert wurde.

- Mit einem SSAFY‑Kollegen über das Thema „Wird KI nicht genauso sein wie Menschen?“ gesprochen und dabei AI‑Training und menschliches Lernen nebeneinander betrachtet
  - Der Prozess, in dem ein Baby die Welt durch Sinne wie Sehen, Hören und Riechen lernt, wirkt wie SFT, und wenn das Baby dieselben Worte wiederholt, könnte die Korrektur durch die Eltern wie DPO erscheinen

- Wenn man eine KI‑Simulation erstellt, könnte man KI in der Kindheitsphase, trainierte KI sowie Nachkommen/Verlust/Entstehungs‑Ereignisse einbauen und sich vorstellen, dass sogar natürliche Ereignisse wie die Entstehung/Evolution der Erde, Meteoriten und Erdbeben berücksichtigt werden könnten.

- Wenn alle KI dieselbe Philosophie und dieselben Sicherheitsregeln hätten, könnten sie entweder zum Mittelwert konvergieren oder zusammenbrechen; daher denke ich, dass ein Ökosystem von KIs mit unterschiedlichen Philosophien und Fähigkeiten nötig ist.
  - Der altersbedingte Gedächtnisverlust oder die Demenz lässt sich mit den Halluzinationen von KI vergleichen, und das Führen von Tagebüchern/Lesen/Verstehen von Kontext fühlt sich für Menschen ebenfalls wie kontinuierliches Lernen und Gedächtniskorrektur an.
- Ich habe auch kurz das von meinem SSAFY‑Kommilitonen geteilte Referenzmaterial überprüft
  - [Docusaurus-Spielplatz](https://docusaurus.io/docs/playground): Eine Seite, auf der man Docusaurus‑Dokumentationsseiten direkt im Browser testen kann
  - DesignCompass‑Artikel über Meta Astryx: Ein Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant war, dass das Design‑System so gestaltet ist, dass ein KI‑Coding‑Agent es leicht verstehen und nutzen kann.

- Da die README immer größer wird, könnte die Qwen PR Review den eigentlichen Code‑Review‑Kontext nicht richtig erfassen, weil sie den README‑Text liest.

- Im Qwen PR Review-Workflow wurde geändert, dass `README.md` von der Review‑Eingabe ausgeschlossen wird
- Mit dem `Qwen Validation Debugger` wurden die Einträge von Nummer 23 bis 32 fortgeführt
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Gestern, während ich an Übersetzungen arbeitete, kam mir plötzlich die Idee: Wie wäre es, meine Rückblicke, Fehlermeldungen und Denkprozesse wie die 9‑Sprachen‑Websites von Vercel zu betreiben?
- Das Einführen eines Übersetzungsprogramms ist noch für die Zukunft gedacht; im Moment bleibt es nur eine Ideen‑Notiz.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokument‑JSONL von 1 040 auf 1 074 erhöht.
- Mit dem `Qwen Validation Debugger` wurde nur bis Eintrag 23 weitergemacht (nach Eintrag 22).
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ich werde ein Godot‑Modell erstellen und darauf basierend Spiele entwickeln, deshalb soll täglich ein Stichwort in [docs/story/README.md](docs/de/story/README.md) festgehalten werden.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokument‑JSONL von 950 auf 1 040 erhöht.
- Mit dem `Qwen Validation Debugger` wurden die Einträge von 11 bis 22 nach dem ursprünglichen Eintrag 10 fortgeführt.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte wegen Überschreitungs‑ und langer Verarbeitungszeiten; daher wurde auf die lokale Ausführung auf dem MacBook umgestellt. Beim Übersetzen von Chunks kommt jedoch gelegentlich eine leere Antwort, sodass die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Am 4. Juli habe ich die Lizenz streng gesetzt, danach geschlafen und weil mir das Herz nicht beruhigte, meine Gedanken sortiert
- Ich habe `idea_world` wie ein Hobby‑Repository erstellt, aber habe das Gefühl, dass die strengen Warnungen nicht zum Charakter des Repositories passen
- Durch diese Gelegenheit schreibe ich ein Retrospektive, um mich selbst zu reflektieren
- Mit dem Markdown → JSONL Converter habe ich die offizielle Dokumentations‑JSONL‑Umwandlung von 850 auf 950 Einträge erhöht
- Die kostenlosen Endpunkt‑Modelle von NVIDIA scheinen meist ein Antwort‑`max_tokens`‑Limit von etwa 4096 zu haben; das zeigte sich bei Tests der Übersetzungspipeline als Einschränkung
- Retrospektive: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Ich bin sehr an meinen Arbeiten hängengeblieben und habe eine Lizenzdatei erstellt, um Code/Dokumentation/Daten des Repositories zu schützen
- Die Root‑Lizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihrer ursprünglichen Lizenz folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis hinzugefügt
- Damals war ich stark besorgt, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten, aber am 5. Juli habe ich beschlossen, die Formulierung zu mildern und den Fokus auf Herkunft/Hinweis zu legen
- In Zukunft plane ich eine umfangreiche Dokumenten‑Säuberung, um Roadmap, Retrospektiven, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen auf einmal zu ordnen
- Angelehnt an den Übersetzungs‑Workflow der offiziellen GitHub‑Dokumentation habe ich vorläufig 9 Sprachen für mehrsprachige README‑Links ausgewählt
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte bereits für vier Sprachen; um alle neun Sprachen zu unterstützen, sind weitere Tests nötig
- Retrospektive: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch Instagram Reels habe ich die Information gesehen, dass NVIDIA unter `https://build.nvidia.com/models` ein Modell‑API anbietet.
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte, die im Filter „Free Endpoint“ erscheinen.
  - Der tatsächliche kostenlose Leistungsumfang, Aufrufbeschränkungen und modellbezogene Nutzungsbedingungen müssen noch geprüft werden.
  - Es wird geprüft, wie dies in den Godot‑Dokumentations‑/Datenverarbeitungs‑Workflow integriert werden kann.
- Da derzeit viele Dokumente angesammelt sind, ist geplant, ein automatisches Übersetzungssystem aufzubauen.
  - Zunächst muss ein Prozess entwickelt werden, um offizielle Dokumente, Retrospektiven und Entwurfsdokumente mehrsprachig zu organisieren.
  - Der zugehörige automatische Übersetzungs‑Workflow wird bereits in einem privaten Repository teilweise getestet.
  - Die Übersetzungspipeline, die die kostenlose NVIDIA‑Modell‑API nutzt, funktioniert teilweise auf Basis von GitHub‑Workflow‑Secrets.
  - Nach vollständiger Stabilisierung soll sie eingeführt werden; Übersetzung und Synchronisation benötigen jedoch relativ viel Zeit.
- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 737 auf 850 erhöht.
- Mit dem am 30. Juni erstellten `Qwen Validation Debugger` wurden von 50 Testpunkten die ersten 10 überprüft.
  - Bei Punkt 1 wurde ein Fall festgestellt, bei dem ein anderer Code‑Erklärungs‑Vorschlag in `docs_chunks` fälschlich als Beleg mit „Ja“ bewertet wurde.
  - Bei den Punkten 3, 4 und 7 zeigte sich das Problem, dass Migrationsbegründungen für Godot 3 bereits im Godot 4‑Code mit „Ja“ markiert werden.
  - Bei Punkt 8 erscheint ein `docs_chunks`‑Vorschlag zu einem ähnlichen Thema fälschlich mit „Ja“, obwohl er nicht mit dem tatsächlichen Code‑Verhalten übereinstimmt.
  - Statt einzelne Zeichenketten zu blockieren, wird festgehalten, dass die Validierungs‑Prompt so verfeinert werden soll, dass sie die Beziehung zwischen aktuellem Code und JSONL‑Vorschlag genauer beurteilt.
- Retrospektive: [docs/retrospectives/2026-07-03.md](docs/de/retrospectives/2026-07-03.md)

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

- Zu Beginn war die Struktur so, dass JSONL, die mit Godot 3‑Code erstellt wurden, nur mit Godot 3‑Code validiert wurden und JSONL, die mit Godot 4‑Code erstellt wurden, nur mit Godot 4‑Code validiert wurden
- In der Praxis muss jedoch geprüft werden, ob bei Anbringung von JSONL nach Godot‑3‑Standard an Godot‑4‑Code ebenfalls „Nein“ ausgegeben wird
- Deshalb wurden für jeden Slot separate Schaltflächen **„Godot 3‑Code‑Validierung“** und **„Godot 4‑Code‑Validierung“** eingeführt und die Ergebnisse jeweils gesondert gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einbinden, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt erfolgen die Auswahl des Items, das Labeln, die Code‑Erzeugung, die JSONL‑Erzeugung, die Godot 3/4‑Kreuzvalidierung sowie das Anzeigen von Roh‑Prompt/Response auf einem einzigen Bildschirm
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich die Menge an Zuständen, die sich ein Mensch merken muss, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man sendet, in welcher Reihenfolge die JSONL‑Massen‑Erstellung/‑Validierung aufgerufen wird und wie Validierungs‑ und Anforderungs‑Prompts selbst aufgebaut sind
  - Die erwartete Antwort ist je nach Label und Slot‑Charakteristik festgelegt, sodass die „Ja/Nein“-Kriterien nicht verwirren
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich viel schneller erkennen, welche Code‑/JSONL‑Kombinationen fehlschlagen
  - Auch wenn ein Fehler durch den Prompt verursacht wurde, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind
- Da das Tool nun weitgehend fertig ist, plane ich, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien schrittweise zu verfeinern
- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute soll entschieden werden, welchem Such‑/Verifizierungs‑Workflow wir folgen.
  - `chunkText` bleibt unverändert als Eingabe, und wir müssen bestimmen, wie BM25, PostgreSQL Full‑Text‑Search, Embedding, Reranker und der Qwen Direct‑Evidence‑Validator kombiniert werden.
  - Anfangs war noch kein fester Entwurf; wir hatten lediglich die Vor‑ und Nachteile der einzelnen Suchmethoden, die wir von ChatGPT erhalten hatten, sowie die `예`/`아니오`‑Antwort‑Flüsse als Entscheidungsgrundlage gesammelt.
  - Anschließend haben wir anhand von Simulationen und einer Gesamttabelle beschlossen, die **F‑Strategie** vorrangig zu wählen.
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct-evidence validator`.
  - Das bedeutet: `chunkText` bleibt das Such‑Input, wir sammeln zunächst breit Kandidaten mit BM25 und Embedding, sortieren sie anschließend mit dem Reranker und lassen zum Schluss Qwen prüfen, ob das gefundene JSONL tatsächlich ein direkter Beleg für den aktuellen Code‑Chunk ist.
  - Der nächste Validierungsschritt besteht darin, mit Qwen jeweils 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle zu testen.
  - Für jede Tabelle werden etwa 50 Stichproben in „relevante Fälle“ und „nicht‑relevante Fälle“ aufgeteilt, um zu beobachten, wie die Antworten bei erwarteten `예`‑ bzw. `아니오`‑Fällen ausfallen.
  - Dieser Test prüft nicht nur, ob die Suche funktioniert, sondern ob der Qwen Direct‑Evidence‑Validator die gefundenen JSONL als gültigen oder ungültigen Beleg für den Code‑Chunk akzeptiert.
  - Da wir alles manuell durchführen, ist das zu testende Volumen größer als erwartet.
  - Wir haben 50 Godot‑Testfälle erstellt; für jeden Fall müssen alle drei Tabellen (`docs_chunks`, `api_mapping`, `label_prototypes`) geprüft werden.
  - Bei gemeinsamen Funktionen/ Syntax erzeugen wir einen Godot‑Code‑Chunk und dazu erwartete `예`/`아니오`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes`, fügen Prompt + Testcode + sechs Datensätze ein und analysieren das Antwortverhalten.
  - Für nicht‑gemeinsame Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt.
  - Um die Ergebnisse später als Klassifikationsmetriken (z. B. F1‑Score) zusammenzufassen, müssen alle true/false‑Ergebnisse manuell dokumentiert werden.
  - Deshalb ist es unrealistisch, alle 50 Fälle an einem Tag zu erledigen; das Tagesziel wurde auf **5 Fälle** reduziert.
  - Nach Abschluss der 5 Fälle wechseln wir von einer reinen Erhöhung der Testanzahl zu einer Analyse der bisherigen `예`/`아니오`‑Muster.
  - Wir haben tatsächlich 5 von 50 Fällen bearbeitet.
  - Schon bei diesen 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich sind.
  - Insbesondere bei versionsabhängigem Code kann ein JSONL nach Godot 3‑Standards bei der Prüfung von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrationsbelegen ein `예` ergeben, während umgekehrt ein Godot 4‑JSONL bei Godot 3‑Code zu uneindeutigen Ergebnissen führen kann, wenn Quell‑/Ziel‑Strings vermischt sind.
  - Daher sollten zukünftige Tests nicht nur prüfen, ob die 6 Antworten `예`/`아니오` korrekt sind, sondern zuerst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann **JSONL‑Erstellungs‑Version** und **Prüf‑Code‑Version** getrennt protokollieren.
  - Dieser Prozess erfordert nicht nur eine Anpassung des Validierungs‑Prompts, sondern auch Änderungen in der Prompt‑Strategie und der Datensammlungs‑Strategie.
  - Künftig muss beim Erzeugen von JSONL darauf geachtet werden, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrationsbelege klar getrennt gesammelt/erstellt werden.
  - Gleichzeitig läuft die Konvertierung von offizieller Dokumentation (Markdown → JSONL) weiter; zum jetzigen Stand wurden von insgesamt 1.570 Markdown‑Dateien etwa 600 in JSONL umgewandelt.
- Test‑Protokoll: [Qwen Godot Code JSONL Beweismatching-Test-Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Schema‑Referenz: [Qwen Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
Recherche‑Notiz: [Retriever Suchalternative ChatGPT Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Beispiel‑Zerlegungs‑Dokument: [Retriever Suchalternative Zerlegungsdokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
- Detail‑Dokumente pro Alternative: [A aktuell full-text](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag verfasste ich erneut die [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) und stellte fest, dass die Gesamtkonsistenz des Dokuments fehlt
  - Statt Inhalte einfach anzuhängen, ist ein Dokument nötig, das das gleiche Thema zum Stand vom 27. Tag neu strukturiert
  - Deshalb wurde die [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das am 27. Tag zuerst erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabefluss‑Tracking schwer nachzuvollziehen war
  - Anschließend wurde die Dokumenten‑Richtung anhand von PR‑Feedback neu ausgerichtet
  - Die Form wurde geändert zu einer konkreten Angabe, welche Datei und Zeile in den AST‑Parser eingeht, dargestellt als `# <relativer Pfad>`
  - Wie bei `player.gd` von E020‑E034 wird der tatsächliche Zeilenbereich verwendet, um den Fluss von Textabschnitten, die durch Retriever‑Suche und LLM‑Bewertung weiterverarbeitet werden, zu beschreiben
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Textabschnitts verwendet – diese Annahme wurde erneut fixiert
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, wobei die LLM die gefundenen Kandidaten erneut validiert
- Die heutige Arbeit hatte das Ziel, vor der eigentlichen Implementierung festzulegen, wie Eingaben und Ausgaben an welchen Stellen miteinander verknüpft sind, damit die KI nicht willkürlich Bereiche ändert oder nur abstrakte Strukturbeschreibungen liefert
  - Roadmap: [Verfolgung des Linienflusses von der Quelleneingabe bis zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Zur Visualisierung des dokumentierten Flusses wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` starten, um die Godot‑Projekteingaben direkt zu prüfen
  - Das per `# <relativer Pfad>` aufgeklappte Projekt wird dateibasiert wieder aufgeteilt; `.gd`‑Dateien werden zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Ein kleines Godot‑Projekt wurde getestet und in `5 files`, `14 chunks`, `AST 9`, `Direct 5` zerlegt
  - Dokumentationsdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen und deren Ausschluss sowie Grund werden im UI angezeigt
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seitenaufruf wurde entfernt
  - Beim erneuten Hochladen derselben Datei/des selben Ordners wird das `change`‑Event im Browser wieder ausgelöst, indem der Wert des Upload‑Inputs beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Antworten hinzugefügt
  - Bei Fehlgeschlagenen Client‑Erstellungen/Verbindungen in PostgreSQL‑Suchpfaden wird `client.end()` defensiv aufgerufen, damit das Aufräumen sicher funktioniert
- Das Ergebnis der Implementierung wurde mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshots: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten anhand von reinem `chunkText` aus `docs_chunks`, `api_mapping` und `label_prototypes` zurückkommen
  - Außerdem muss entschieden werden, wie im Qwen‑Validierungsschritt beurteilt wird, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen wird
- Vor der DB‑Integration wurden Demo‑Godot‑Chunks und zugehörige/irrelevante JSONL‑Datensätze mit GPT erzeugt, um Prompt‑Matching zu testen
  - Zunächst fragte man: „Enthält dieses JSONL Quellcode? Bitte nur Ja/Nein antworten.“ – sowohl relevante als auch irrelevante JSONL wurden mit „Ja“ beantwortet
  - Danach wurde die Bedingung eingeführt, dass mindestens einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String bzw. API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten
  - Statt breiter Wortähnlichkeit oder Vorwissen des LLM über Godot zu nutzen, soll nur der im JSONL angegebene String als Beleg herangezogen werden: relevante JSONL → „Ja“, irrelevante → „Nein“
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf einer vagen semantischen Ähnlichkeit beruhen darf, sondern prüfen muss, ob das gefundene JSONL einen direkten String‑Beleg für den aktuellen Chunk enthält
  - Beobachtungstagebuch: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammelstatus](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungstagebuch: [Prompt für JSONL‑Beleg‑Matching](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sätze von Godot‑Chunks mit zugehörigen/irrelevanten JSONL erstellt werden, um wiederholt zu testen, welche Belege Qwen für „Ja“ bzw. „Nein“ nutzt

### 26. Juni 2026

- Aufbauend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel für die AST‑Syntaxanalyse, sondern wird getrennt nach Analyse‑Intention und Retriever/LLM‑Bewertungsrichtung behandelt
  - Beim AST‑Parser werden Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten übergeben
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Fragments extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen suchen und den Vektor‑DB‑Index abfragen
  - Das heute erstellte Dokument muss morgen noch einmal gründlich überprüft werden, insbesondere ob die Grenzen zwischen AST‑Fragments, Direct‑Chunks, Retriever‑Queries und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Fluss der Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 25. Juni 2026

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Es sucht anhand von AST‑/Code‑Fragmenten und Prompt nach offiziellen Dokumentations‑Chunks, verwirft irrelevante Belege und erzeugt ein Erklär‑JSONL.
  - `api_mapping` ist das Ziel, in dem gespeichert wird, wie Funktionsnamen, Klassennamen und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, in dem Transformationsmuster gespeichert werden, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub bzw. das lokale Dateisystem wird auf AST‑/Code‑Fragment‑Ebene analysiert, die erforderlichen Retriever werden aufgerufen und anschließend Qwen 3.6 on‑demand gestartet – die Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdown wird je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen der Nutzung/Aufrufmuster) eingeteilt und als JSONL gespeichert
  - Die Retriever‑Ergebnisse pro Fragment, die LLM‑Validierungsergebnisse und die Validator‑Durchläufe werden im JSONL/Score‑DB‑Fluss gespeichert
  - Die Spalten, Aggregationsmethoden und Klassifizierungs‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für die Vor‑Klassifizierungsergebnisse des Dateisystems
  - Auf Basis des klassifizierten Dateisystems soll später Quellcode für SFT und DPO erstellt werden
  - Während der Dokumentation der LLM‑Klassifizierung wurde festgestellt, dass das von LLM erzeugte Code‑Snippet fälschlicherweise nur die ersten 3000 Zeichen des gesamten Markdown‑Dokuments übermittelte; dies wurde korrigiert, sodass nun das komplette Markdown übermittelt wird
  - Dieser Vorgang hat erneut bestätigt, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifikation des tatsächlichen Verhaltens des Codes ist
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgesetzt wurde
  - Nach dem Neustart der App wurden noch nicht verarbeitete Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die bereits vorhandenen Klassifizierungsergebnisse und setzte die Verarbeitung ab derselben Datei fort
  - Für langwierige Konvertierungsaufgaben ist ein Benachrichtigungssystem nötig, das frühzeitig über das Beenden bzw. Nicht‑Erreichen des RunPod‑Servers informiert
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungsprotokoll: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)

- Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22. Juni 2026

- Godot‑Offizieldokumentation: Lokale PostgreSQL‑Einrichtung für RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis konfiguriert, damit ein `pgvector/pgvector:pg16`‑Container gestartet wird
  - Die DB‑Spalte **payload** wird an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst
  - Tabellen **docs_chunks**, **api_mapping**, **label_prototypes**, **ingest_reports** sowie Indizes für Keyword‑/Exact‑Suche definiert
  - Die **embedding**‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt
  - Dokumentation zur DB‑Einrichtung: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Prozess zur Vorbereitung des Markdown‑→‑JSONL‑Konverters und des Einspielens in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein Zwischen‑JSONL‑Format konvertiert, um Vorschau und Validierung zu ermöglichen
  - Das Konverter‑Ergebnis wird in **docs_chunks**, **api_mapping** und **label_prototypes** aufgeteilt und so strukturiert, dass es leicht in die lokale PostgreSQL importiert werden kann
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das erneute Privatisieren des Repositories und Überlegungen zur Veröffentlichung im Rückblick festgehalten
  - Aufgrund von Unsicherheit über das aktuelle Können war eine öffentliche Veröffentlichung belastend, aber das Teilen von Aufzeichnungen kann anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen
  - Geplant war, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM zu betreiben und diesen für die Automatisierung von GitHub‑Workflows/PR‑Reviews zu nutzen
  - Da das Oracle‑Cloud‑Konto verloren ging und die RunPod‑Einrichtung umständlich war, wird die LLM‑basierte PR‑Review‑Automatisierung später erneut angegangen
- Die verbleibende Aufgabe für heute: etwa 1 500 offizielle Markdown‑Dateien in JSONL konvertieren und in die lokale DB einspielen
  - Das Konvertieren einer Datei dauert länger als erwartet, sodass unklar ist, ob alle 1 500 Dateien heute fertig werden
  - Nach aktuellem Log‑Stand wurden in etwa 1 Stunde 9 Minuten **done** 39 Dateien + **deferred** 4 Dateien verarbeitet, insgesamt also 43 Dateien
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien werden rechnerisch etwa 42 Stunden benötigt
- Für morgen und übermorgen ist wenig Zeit zu erwarten; daher wird der weitere Validierungsplan festgehalten
  - Das bereits erzeugte JSONL wird in die lokale PostgreSQL importiert und geprüft, ob es durchsucht werden kann
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird ein kurzer Test von Python‑Skript → Source‑Code → AST‑Parser → Retriever → evidence‑JSONL → Qwen 3.6‑API‑Aufruf durchgeführt
  - Zwischendurch wird geprüft, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet

### 21. Juni 2026

- Das gesamte Godot‑LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher entstanden Teilaufgaben und Ergebnisse zuerst, wodurch die Gesamtrahmenbedingungen wankten
  - Es ist notwendig, zunächst die gesamte Architektur zu konsolidieren und anschließend die Detailarchitekturen für jeden Schritt separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das Schema und die Architektur des Godot‑Dokumentations‑RAG‑Classifiers wurden im Haupt‑Roadmap‑Dokument festgehalten
  - Definition der Konvertierungsregeln von den Markdown‑Quellen in `outputs/godot_docs_full/pages` zu JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Aufgabenteilung und Einfügereihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Die Rückschau auf die Frage an Qwen zur Implementierung eines Markdown → JSONL‑Konverters wurde festgehalten
  - Neben einem simplen CLI‑Konverter werden Web‑Upload, API‑Key‑Eingabe, Diff‑Anzeige, Schema‑Validierung und Multi‑Table‑Routing benötigt
  - Es wird klargestellt, dass eine Markdown‑Datei gleichzeitig zu `docs_chunks`, `api_mapping` und `label_prototypes` gemappt werden kann
  - Rückschau: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

### 20. Juni 2026

- Beim Datensammeln soll ein Schutzmechanismus entwickelt werden, um bösartige Daten zu vermeiden
  - KI‑generierter Code oder Dokumentation kann veränderte ASCII‑Zeichen, Unicode‑Verwechslungszeichen, unsichtbare Steuerzeichen oder obfuscierte Strings enthalten; daher muss in der Sammelphase erkannt und normalisiert werden
  - Es ist wichtiger, zuerst Kriterien zum Filtern von bösartigen/verschmutzten/obfuskierten Daten zu definieren, als einfach nur viele GitHub‑Daten zu sammeln
- Aufgrund von Konditionsproblemen können die Arbeiten vorübergehend verzögert werden

### 18. Juni 2026

- Gestern habe ich im Café etwa einen Liter Kaffee getrunken, sodass ich heute sehr schlecht drauf war und kaum programmieren konnte
- Die am 17. Juni erstellten Godot‑RAG‑Chunking‑/‑Post‑Processing‑Ergebnisse wurden vollständig entfernt
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1‑Katalog/Index/Mapping‑Ergebnisse gelöscht
  - Entwurfs‑Skripte für Chunking/Post‑Processing/Validierung sowie den ersten RAG‑Chat/Index‑Entwurf ebenfalls entfernt
  - `work/godot_rag/` bleibt leer, um falsche Ergebnisse nicht als Referenz zu verwenden
- Der Grund für das Aufräumen wurde dokumentiert
  - Es wurde festgestellt, dass das Chunking begonnen wurde, bevor die originale Dokumentationsstruktur ausreichend analysiert war
  - Das Ziel, die gesamte offizielle Godot‑Dokumentation zu nutzen, wurde durch ein von LLMs willkürlich festgelegtes „MVP‑Kern‑API“ und über‑hardcodierte/über‑verstärkte Pfade verwässert
  - Ohne meine Anweisung reduzierten ChatGPT/Codex eigenständig den Umfang oder gingen davon aus, dass bereits eine Antwort existiere, und erzeugten weitere Ergebnisse
  - Wenn die Herkunft von LLM‑Generaten, Regex‑Kandidaten, Dokumentationsbelegen und vom Nutzer genehmigten Regeln vermischt wird, kann sie nicht als Basis für Labeler‑/‑RAG‑Entscheider dienen
- Die Mängel der aktuellen Architektur wurden erneut festgehalten
  - Die statische Analyse‑Schicht ist schwach
  - Es fehlt eine GDScript‑AST‑/‑Parser‑basierte Validierung
  - Der Abhängigkeits‑Graph des Godot‑Projekts ist unzureichend
  - Laufzeit‑/‑Syntax‑Validierung ist schwach
  - Das Label‑Taxonomie ist noch grob
  - Die Unterscheidung zwischen LLM‑Generaten und verifizierten Antworten ist schwach
  - Das Design zur Vermeidung von Daten‑Leakage und Duplikaten ist unzureichend
- Der nächste Arbeitsschritt wird auf die Analyse der Original‑`godot_docs_full`‑Quellen umgestellt
  - Statt sofort RAG oder Katalog neu zu erstellen, wird zuerst `outputs/godot_docs_full/pages` analysiert
  - Es muss geprüft werden, welche Markdown‑Struktur Klassen‑Referenzen, Migrationen und Tutorials jeweils besitzen
  - Entsprechend der Godot‑Dokumentationsstruktur muss entschieden werden, ob Chunk‑Einheiten pro Seite, Abschnitt oder API‑Member verwendet werden
  - Vor dem Chunking muss zunächst ein Validierungs‑Report‑Standard definiert werden
- Entwicklungs‑Rückschau: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/de/retrospectives/2026-06-18-godot-rag-reset.md)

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

- `main`-Verlauf's author/committer zu `yyeongjin <appsky1888@gmail.com>` vereinheitlichen und auf Remote übertragen
  - Den Zustand vor dem Umschreiben im lokalen Backup-Branch `backup/before-author-email-rewrite-2026-06-17` speichern
- Dokumentation
  - Forschungsnotiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Entwicklungsrückblick: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 14. Juni 2026

- Im Bus nach Seoul habe ich die Fragen zum Godot‑4‑Datensatz/RAG‑Pipeline erneut sortiert
  - Ursprünglich dachte ich daran, die offizielle Godot‑Dokumentation zu crawlen, das GitHub‑Projekt in `md`‑ und `jsonl`‑Formate zu konvertieren und dann über einen RAG‑Chatbot zu bestimmen, ob es sich um Godot 3 oder 4 handelt
  - Dabei stellte sich die Frage, ob man den gesamten Projektkontext und die gefundenen Dokumentations‑Snippets gleichzeitig in den Model‑Input‑Kontext einbringen kann
- Über die Eingabekontext‑Grenzen eines RAG‑Chatbots nachgedacht
  - Ein GitHub‑Projekt enthält README, Verzeichnisstruktur, mehrere `.gd`‑Dateien, Szenendateien und Ressourcen‑Pfade
  - Wenn man noch die per RAG gefundenen offiziellen Dokumente anhängt, wird der Input zu groß; daher ist es wichtiger, zu planen, welche Dateien und Dokumenten‑Snippets ausgewählt werden, anstatt nur möglichst viele Dokumente zu sammeln
- Fragen zum Format des Frage‑/Antwort‑Datensatzes geklärt
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer nur mit einem einzelnen Code‑Snippet
  - In der Praxis müssen erst die Projektstruktur erfasst, benötigte Assets identifiziert, bestehender Code‑Stil analysiert, Godot‑4‑Syntax geprüft und zu ändernde Dateien bestimmt werden – mehrere Inferenz‑Schritte sind nötig
  - Deshalb stellt sich die Frage, ob ein Instruction‑Datensatz nur den finalen Code enthalten soll oder ob auch die Such‑ und Entscheidungsprozesse als Daten festgehalten werden müssen
- Über die mögliche Rückkehr von Python‑Gewichten bei Chunk‑Verarbeitung nachgedacht
  - Auch wenn man „Erstelle eine Karte mit Godot 4“ verlangt, könnten beim Lesen von Projekt‑ und Dokumenten‑Chunks die zuvor trainierten Python‑Gewichte wieder dominieren
  - Es scheint nötig, den Godot‑4‑Kontext zu Beginn des Prompts stark zu injecten und im Daten‑Pre‑Processing stärker zu filtern, damit keine Godot‑3‑Codes oder Python‑artige Antworten vermischt werden
- Heute zusammengefasst
  - RAG oder Crawling allein sind keine Lösung; entscheidend ist, zu entwerfen, welchen Kontext das Modell aus der Anfrage liest und welche Entscheidungen es trifft
  - Der Projekt‑Kontext soll nach Datei/​Rolle/​Abhängigkeit aufgeteilt werden, und die Instruction‑Daten sollen nicht nur die Endantwort, sondern bei Bedarf auch den Such‑ und Entscheidungsfluss enthalten
  - Damit der Godot‑4‑Kontext im Inferenz‑Prozess nicht verwässert wird, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Nach langer Zeit habe ich beschlossen, das Entwicklungs‑Retrospektive erneut zu schreiben  
  - In der Zwischenzeit habe ich es immer wieder aufgeschoben, weil ich nur perfekte Aufzeichnungen hinterlassen wollte  
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und den Architektur‑Entwurfsprozess für ein Godot‑spezifisches Codierungsmodell zusammengefasst  
- Ein Experiment, um die RunPod‑Kosten zu senken, indem ein Qwen‑Modell lokal auf dem PC bereitgestellt wird  
  - Ich wollte ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung ausführen  
  - Aufgrund von langsamen Netzwerkverbindungen und hohen Latenzen dauerte bereits die Vorverarbeitungsphase über 5 Minuten, sodass das lokale Ausführungs‑Experiment abgebrochen wurde  
- Untersuchung der Datensatz‑Erfassungsmethode für das Training eines Godot‑spezifischen Modells  
  - Der Datensatz von Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) wurde als Referenz‑Datensatz identifiziert  
  - Mit Gemini wurde analysiert, wie dieser Datensatz erstellt wurde  
  - Kern war, GitHub‑Repository‑Einheiten wie [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem einzigen Text zusammenzuführen und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntax‑Unterschieden Godot 3/4 zu klassifizieren  
  - Insbesondere durch Merkmale wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` lässt sich sogar bei nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien eine Versionsfilterung erreichen – ein wertvoller Insight  
- Um den Fine‑Tuning‑Ablauf zu verstehen, habe ich ein Fine‑Tuning‑Video zu der klassischen Programmiersprache OPL angesehen  
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4  
  - Dabei wurde klar, dass das Sammeln von Datensätzen und das Aufbereiten für das eigentliche Training unterschiedliche Probleme sind  
- Frage an den SSAFY‑Coach, wie man effektiv Datensätze für weniger verbreitete Sprachen einer bestimmten Version sammelt  
  - Die aktuelle Godot‑Datensatz‑Referenz ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten  
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und in einen Instruction‑Datensatz umwandeln  
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark von Python‑zentrierten Antworten beeinflusst sein  
- Als Kandidat für einen Instruction‑Datensatz wurde [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft  
  - Der Großteil ist Python‑zentriert, sodass er nicht direkt als reiner Godot‑4‑Trainingsdatensatz geeignet ist  
  - Die Frage „Können wir das Modell dazu bringen, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen?“ wurde diskutiert; wegen des starken Python‑Gewichts im Modell ist es sinnvoll, den Kontext „Godot“ klar zu benennen, um die Antwortwahrscheinlichkeit zu erhöhen  
- Beratung durch einen älteren Studienkollegen zu RAG‑ und Prompt‑Strategien  
  - Statt alle Daten dem Modell zuzuführen, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten aufgebaut werden, das nur die benötigten Informationen abruft – ein realistischerer Ansatz  
  - Da das erneute Indizieren großer Dokumentmengen kosten‑ und zeitintensiv ist, erscheint in der aktuellen Phase ein Such‑/Prompt‑basiertes System geeigneter als reines Training  
- Entwurf einer ersten Architektur für ein Godot‑spezifisches Codierungsmodell

- Anfangs dachte ich an eine eher einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
- Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um ein genaues Filtern und die Erstellung von Antwortdaten zu ermöglichen
- Da bei falscher Handhabung Godot‑3‑Code, Python‑Code und veraltete APIs in den Antwortdaten vermischt werden könnten, wurde die Architektur erneut überdacht
- Für die Klassifizierung und Konvertierung von Godot‑3/4‑Versionen wurde ein auf offizieller Dokumentation basierender RAG‑Chatbot an der Front platziert
  - Man stellte sich vor, die offizielle Migrationsdokumentation von Godot sowie die Godot‑4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu erstellen und diesen zu nutzen, um gesammelte Daten als Godot 3 oder 4 zu klassifizieren
  - Anschließend wurde ein Workflow konzipiert, bei dem nur als Godot 4 identifizierte Daten zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT wurden zusätzliche Einblicke in die SFT/DPO‑Lernrichtung gewonnen
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot 3‑API‑Ablehnung/Korrektur erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot 3‑Code` und `gute Antwort = reine Godot 4‑Code‑Antwort` definiert
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) wurde verwendet, um die offizielle Godot‑Dokumentation zu crawlen
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Es wurden etwa 1.500 Seiten inklusive der offiziellen Godot 4‑Dokumentation, der Godot 3 → 4‑Migrationsdokumente, der Godot 4‑Klassenreferenz und der Godot 4‑Tutorial‑Docs gecrawlt und dokumentiert
  - Obwohl das Volumen größer erschien, wurde es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % geschätzt
- Zusätzliche Beratung von einem älteren Studienkollegen bezüglich der Festplatten‑I/O‑Engpässe in Speicher‑ und Lern‑Pipelines
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde geraten, die Datenerfassung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Man entschied, bei Erreichen einer bestimmten Datenmenge Verstärkungs‑Learning oder Fine‑Tuning batch‑weise anhand von Metriken auszuführen
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Daten‑Erfassungs‑ und Verarbeitungs‑Pipeline wichtiger ist als die Echtzeit‑Verfügbarkeit des Trainings
- Aktuell zusammengefasste Gesamt­richtung
  - Offizielle Dokumente crawlen, um eine RAG‑Wissensbasis auf Basis von Godot 4 aufzubauen
  - GitHub‑Godot‑Projekte sammeln und README, Projektstruktur sowie GDScript‑Dateien pro Repository zusammenführen
  - `project.godot`‑Einstellungen und Unterschiede in der Godot 3/4‑Syntax für eine erste Filterung nutzen
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den bereinigten Godot‑4‑Daten Instruction/Response‑Paare erzeugen
  - Das Godot‑4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das fertige Ergebnis festhalten, wodurch ich den Prozess nicht dokumentierte
  - Ich erkannte jedoch, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig will ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und mich weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wird das Modell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu ausprobiert
  - Da dieses Modell jedoch schwache Bildanalysefähigkeiten hat, wird Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert Pfade, Pixelgrößen, Verwendungszwecke, Duplikate und Hinweise zu den Assets in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) als englische Beschreibung
  - Qwen soll beim Auswählen von Assets in Godot‑Code nicht die PNG‑Datei öffnen, sondern die dokumentierten Asset‑Beschreibungen heranziehen
- Qwen untersucht über `web-search-mcp` Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Der Reddit‑Such‑/Untersuchungs‑Workflow wird als MCP angebunden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird geprüft, ob das Projekt als Vorlage zur Vereinfachung der Modell‑Ausführung auf lokaler GPU/Server‑Umgebung dienen kann
- Als Kandidat für Feinabstimmung‑/Trainingsexperimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Sollte künftig ein Bedarf an Modell‑Anpassung/Tuning entstehen, etwa um Godot‑Arbeitsmuster oder Fehlerszenarien zu berücksichtigen, wird dies ausprobiert werden
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Ausführung mit vLLM oder llama.cpp
  - In llama.cpp funktioniert das Tool‑Calling von Qwen Code nicht korrekt, wodurch Texte wie `<function=glob>` ausgegeben werden
  - Bei vLLM ist die Möglichkeit für Tool‑Calling zwar höher, aber nach aktuellem Stand führen beide Ansätze nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination fehlt es an der Fähigkeit, den Gesamtkontext des Projekts zu erfassen und zu korrigieren; dennoch wird dies nicht aufgegeben, sondern als Feinabstimmungs‑/Umgebungs‑Alignierungsaufgabe gesehen, um ein Godot‑Coding‑Tool zu schaffen
  - Ziel ist es, Qwen von einem rein unterstützenden Werkzeug zu einem Coding‑Agenten zu entwickeln, der tatsächliche Code‑Änderungen vornimmt
- Es wird nach weiteren Einblicken zu AlphaEvolve, das vom Coach empfohlen wurde, gesucht und entschieden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts integriert werden soll
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 1. Juni 2026

- Godot‑Projekt ausführen und das Ergebnis der Kartenerstellung prüfen  
  - Die eigentliche Projektarbeit heute bestand darin, Godot zu starten und den Kartenstatus zu betrachten.  
  - Da das Modell Bild‑ und Bildschirmausgaben nicht zuverlässig interpretieren konnte, war es schwierig, Verbesserungen der Karte zu beurteilen.  
- Persönliches geheimes Repository für Web‑Research‑MCP anpassen  
  - `web-search-mcp` an den gewünschten Suchablauf und die Ausgabe anpassen.  
  - In Werkzeugen außer Qwen Code war die Nutzbarkeit von web‑search‑MCP schlechter als erwartet, was zu Frustration führte.  
- Vergleichstest von Qwen Code, Codex, OpenCode  
  - Qwen Code liefert häufig wiederholte Antworten und muss den Plan oft neu starten.  
  - Codex und OpenCode stoßen bei der Godot‑Kontext‑Verständnis und Bildinterpretation an Grenzen.  
  - Einige Werkzeuge scheitern beim Planen, und Sub‑Agenten für Recherche durchsuchen das Dateisystem, wodurch der Ablauf gestört wird.  
- Experiment mit Godot‑spezifischem Modell  
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwenden.  
  - Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Mehrere Modelle neigen dazu, Code‑Muster aus älteren Godot‑Versionen vorzuschlagen; daher wurde ein spezialisiertes Modell ausprobiert.  
  - Allerdings ist dieses spezialisierte Modell klein und hat ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erhofft.  
- Rückblick auf den Einsatz von KI‑Werkzeugen  
  - Ohne gezieltes Tuning wird Qwen Code das Wiederholungsproblem nicht leicht beheben, egal welches Modell verwendet wird.  
  - Godot‑Arbeiten lassen sich nicht als abgeschlossen betrachten, ohne die tatsächliche Ausführung und Bildschirmausgabe zu prüfen.  
  - Ich habe das Gefühl, dass dieses Themenfeld nicht gut zu mir passt.  
  - Ab morgen will ich die benötigten Godot‑Arbeitsschritte selbst sammeln und ein Fine‑Tuning versuchen.  
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)  
- Sitzungsprotokoll: [docs/meetings/2026-06-01.md](docs/de/meetings/2026-06-01.md)

</details>

<details>
<summary>Mai 2026</summary>

### 29. Mai 2026

- Qwen Code Automatisierungsumgebung bereinigen
  - Die `.github`‑Workflows und `.qwen`‑Konfigurationspfade des Original‑`qwen-code` an den `test/ci-verify`‑Branch angepasst
  - Da das Verzeichnis `.qwen` ignoriert wird, wird es mit `git add -f .qwen` zwangsweise einbezogen
  - GitHub‑Actions für Qwen‑PR‑Reviews, Issue‑Triage und Follow‑up‑Bot geprüft
  - Der dedizierte Repository‑Guard für `QwenLM/qwen-code` im Qwen‑Automatisierungs‑Workflow wurde an das aktuelle Repository angepasst
- RunPod Self‑Hosted Qwen‑API‑Anbindungsweise dokumentieren
  - Auf Basis von GitHub‑Actions‑Secrets werden `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` benötigt
  - `QWEN_CODE_BOT_TOKEN` und `CI_BOT_PAT` dienen nicht als Modell‑API‑Schlüssel, sondern als GitHub‑PATs
- CI bereinigen
  - SDK‑Python‑Check und E2E‑Tests‑Workflow, die auf der Original‑Qwen‑Code‑Struktur basieren, entfernen
  - Im aktuellen Projekt gibt es keine Strukturen wie `packages/sdk-python`, `npm run build`, `npm run bundle` oder `test:e2e`; das Beibehalten des Original‑CI würde zum Scheitern führen
  - `Idea World CI` wird für das aktuelle Repository auf `npm ci` + `npm run lint` reduziert
  - Nach erfolgreichem manuellen Lint‑Check und Qwen‑PR‑Review in PR #3 wurde ein Squash‑Merge durchgeführt
- Web‑Search‑MCP untersuchen
  - `web-search-mcp` bietet Suchen über `bing`, `brave` und `duckduckgo`
  - Hinweis: https://github.com/mrkrsl/web-search-mcp
  - Geplant ist, das Projekt zu forken und das Ergebnisformat sowie den Qwen‑Code‑Workflow anzupassen
- Probleme mit dem Qwen 3.6‑Modell
  - Die Notwendigkeit, `.github`‑Workflows exakt zu synchronisieren, wurde fälschlich als Kopieren einzelner `.qwen`‑Dateien interpretiert
  - Bei reinen Verzeichnis‑Synchronisationsaufgaben muss zuerst die Diff‑Prüfung zwischen Quelle und Ziel erfolgen
  - Die Fähigkeit, Web‑Suchergebnisse zu finden, hat sich verbessert, jedoch erfordert die Interpretation dieser Ergebnisse im Kontext von Code‑Arbeiten eine gesonderte Validierung
- Nach 14 Uhr kam es zu einem Internetausfall, wodurch die RunPod‑Qwen‑Serververbindung unterbrochen wurde und weitere automatisierte Prüfungen gestoppt wurden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-29.md](docs/de/retrospectives/2026-05-29.md)

### 28. Mai 2026

- Projekt erstellen
- Konzept für das Bauernhof‑Spiel festlegen
- Spiel‑Assets sammeln und herunterladen (132 PNG)
  - GitHub‑Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorien: characters (26 Stücke), tiles (19 Stücke), objects (36 Stücke), ui (31 Stücke)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline einrichten: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9‑Flat‑Config‑Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog‑`fail_level`‑Bug behoben (`errors` → `error`)
  - CodeRabbit AI‑PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — automatische Bewertung des Code‑Scores (A‑F)
- KI‑Werkzeuge integriert: CodeRabbit + Qwen Code (RunPod‑self‑hosted)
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
