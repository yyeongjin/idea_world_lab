<!-- multilingual-docs: source=README.md lang=de hash=922eb1c9f8975c4bd3e384d0199da658054730beedb01acd172bfccd8c55a592 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Ein persönliches Labor, in dem ich Experimente mit Godot, Datensammlung und Werkzeugerstellung durchführe und dokumentiere, um `idea_world` zu erstellen.

## Ziel des Repositories

Anfangs begann es als ein Repository zum Erstellen von Spielen. Ich wollte Szenen, die ich im echten Leben erleben wollte, wie eine Bauernhof‑Simulation, im Spiel umsetzen.

Jetzt hat sich das zu einem breiteren Vorhaben entwickelt, Godot besser zu verstehen und Werkzeuge zu erstellen, die Godot‑Code erklären, reparieren und umwandeln. Letztlich möchte ich basierend auf diesen Erfahrungen und Werkzeugen auch das von mir gewünschte `idea_world` erschaffen.

Deshalb ist dieses Repository eher ein `idea_world_lab`. Es ist kein Ort, an dem Ideen einfach vorbeiziehen, sondern ein Arbeitsbereich, in dem Experimente, Rückblicke, Architektur, Datensammlung, Vorbereitung des Modelltrainings und die Richtung der Spielentwicklung, die für die Erstellung von `idea_world` nötig sind, festgehalten werden.

Es ist jedoch kein Repository, das wie ein fertiges Produkt aussehen soll. Es beinhaltet gescheiterte Experimente und unsichere Entscheidungen und dient dazu, festzuhalten, wie ich gedacht und korrigiert habe.

## Projektart

Dieses Projekt soll nicht einfach nur ein RAG‑Beispiel sein, das die Godot‑Dokumentation kopiert. Es sammelt Material auf Basis der offiziellen Dokumentation, bewahrt den Originaltext, trennt Tabellenfunktionen, ordnet Belege zu, fügt einen Validator hinzu und dokumentiert den Produktionsablauf, bei dem Fehler mit einem Debugger überprüft werden.

Die offiziellen Godot‑Dokumente und externen Assets im Repository folgen ihrer jeweiligen Lizenz und werden gesondert gekennzeichnet. Alle anderen Rückblicke, Diagramme, Screenshots, Validierungsabläufe, Erklärungsreihenfolgen und Aufzeichnungen zur Tool‑Entwicklung sind eigens erstellte Arbeiten.

Dieses Projekt will das abstrakte RAG‑Konzept nicht monopolisieren. Es soll im Open‑Source‑Ökosystem lernen und teilen, dabei aber die Quellen und den Kontext meiner eigenen Fehlversuche und Design‑Abläufe klar dokumentieren.

Lizenz‑ und Quellenangaben für externe Materialien finden Sie in [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Das ursprünglich geplante Spiel

Das erste Spiel, das mir einfiel, war eine Bauernhof‑Simulation. Ich wollte die Ruhe, die ich in Stardew Valley erlebt habe, das gemächliche Leben auf dem Bauernhof und ein Leben, das in der Realität schwer umsetzbar ist, im Spiel nachbilden.

Jetzt arbeite ich zunächst an einem Godot‑Modell und Werkzeugen, um das Spiel besser zu realisieren, anstatt das Spiel selbst zu produzieren. Der Fokus hat sich nicht verloren, sondern zu einer grundlegenden Vorarbeit für die Spielentwicklung ausgeweitet.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL  
- Dokumentation der Migrationsgründe von Godot 3 → Godot 4  
- Entwurf von Datensätzen für Godot‑Code‑Erklärungen/-Umwandlungen  
- Experimente mit Retriever‑, Validator‑ und LLM‑Aufrufabläufen  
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

### 10. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1180 auf 1230 Einträge erhöht
- Die mehrsprachige Übersetzungspipeline verzögerte stärker als erwartet, sodass die Stabilisierung länger dauern kann
- In einem privaten Repository wurde die Synchronisationspipeline für mehrsprachige Dokumente getestet; dabei gelten folgende Kriterien, die ich festgelegt habe

Dokumentstruktur‑Kriterien:
- Koreanische Dokumente dienen als Referenzdokumente
- Mehrsprachige Dokumente liegen im Format `docs/<lang>/...` ab
- Unterverzeichnisse, die bisher direkt unter `docs/` lagen, werden als koreanische Referenzdokumente betrachtet und nach `docs/ko/...` verschoben
- Sprachcodes sind keine willkürlichen Kürzel wie `jp` oder `ch`, sondern standardisierte Codes wie `ja`, `zh`, `pt-BR`
- Die Root‑`README.md` bleibt ein Root‑Dokument
- Übersetzte README‑Versionen werden ebenfalls relativ zur Root behandelt
- Änderungen an `README.md` dürfen nicht fälschlicherweise als Änderungen innerhalb von `docs/` interpretiert werden
- Existierende Sprachordner wie `docs/en`, `docs/ja` dürfen nicht zu verschachtelten Pfaden wie `docs/ko/en` führen
- Beim Testen von Archiven werden nur `README` und `docs` entpackt und übernommen

Link‑ und Pfad‑Kriterien:
- Links in README und in den Docs werden an die Zielsprache angepasst; z. B. wird ein Link `docs/ko/...` in der koreanischen README zu `docs/en/...` in der englischen README
- Relative Pfade zwischen Dokumenten innerhalb von `docs` werden ebenfalls an die Zielsprache angepasst
- Bildpfade, Unterverzeichnis‑Links und relative Pfade dürfen beim Übersetzungs‑/Synchronisationsprozess nicht kaputt gehen
- Die Sprachlinks im README sollen so gestaltet sein, dass Nutzer das Gefühl haben, zur jeweiligen Sprachversion zu wechseln

Automatisierte Synchronisations‑Kriterien:
- Wird eine Datei in `docs/ko` hinzugefügt, wird in allen anderen Sprachen die entsprechende Datei erzeugt
- Wird eine Datei in `docs/ko` gelöscht, wird sie in allen anderen Sprachen ebenfalls gelöscht
- Wird eine bestimmte Datei in `docs/ko` geändert, wird nur die entsprechende Datei in den anderen Sprachen neu erzeugt
- Der gesamte Inhalt wird nicht jedes Mal von Grund auf neu übersetzt
- Erfolgreich übersetzte Sprachen/Dateien werden nicht erneut übersetzt
- Bei einem Fehlschlag werden bereits erzeugte Ergebnisse nicht gelöscht
- Nur die fehlgeschlagenen Ziel‑Dateien werden entfernt und beim nächsten Lauf erneut erzeugt
- Sprachordner, die bereits durch Dateianzahl‑Vergleich oder einfache Versionsdatei korrekt sind, werden übersprungen
- Versionsdateien verwenden ein einfaches Format wie `v1` oder eine Zahl, nicht komplexe JSON/Hashes

Übersetzungs‑Kriterien:
- Übersetzungen werden mit der echten API getestet
- Mock‑Erfolge werden nicht verwendet
- Die Chunk‑Größe wird anhand der offiziellen Kontext‑/Ausgabebegrenzungen des Modells festgelegt
- Es ist wichtiger, die Ausgabe so zu kürzen, dass sie `max_tokens` nicht überschreitet, als den Eingabekontext zu reduzieren
- Jeder übersetzte Chunk wird sofort geprüft
- Fehlgeschlagene Bereiche werden nach der sofortigen Prüfung in eine Queue gestellt
- Nur die in der Queue befindlichen Fehlbereiche erhalten einen erhöhten Depth, werden feiner aufgeteilt und erneut übersetzt/überprüft
- Ein Ansatz, bei dem alle Chunks erst am Ende zusammengefügt und dann einmal geprüft werden, wird vermieden

Prüf‑Kriterien:
- Es wird geprüft, ob koreanischer Text unverändert im Ergebnis bleibt
- Es wird geprüft, ob Leerzeichen erhalten bleiben
- Die Markdown‑Struktur muss erhalten bleiben
- Code‑Fences, Links, Bilder und Überschriften müssen erhalten bleiben
- Bei Sprachen wie Chinesisch, bei denen die Länge reduziert wird, reicht ein reiner Längenvergleich nicht aus
- Das Ergebnis wird tatsächlich gelesen, um sicherzustellen, dass keine merkwürdigen Abweichungen vom Original bestehen

Fehler‑Log‑Kriterien:
- Fehlerursachen wie `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten werden unterschieden
- Antwort‑Header, Antwort‑Body, Laufzeit, Modellname, Eingabe‑Größe und Token‑Verbrauch werden geloggt
- Ein einzelner Fehler darf die gesamte Pipeline nicht stoppen oder Ergebnisse löschen
- Bei wiederholten Fehlern wird zuerst die Ursache analysiert

NVIDIA‑API‑Nutzungs‑Kriterien:
- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet
- `gpt-oss-120b` unterstützt Eingabekontexte bis zu 128 k, aber die Ausgabe ist laut NVIDIA‑Richtlinie auf etwa 4096 Token begrenzt
- Auch wenn große Eingaben möglich sind, kann die Ausgabe wegen des Limits abgeschnitten werden; daher wird das Chunk‑Limit auf 4096 Token Output ausgerichtet
- Es werden bis zu 40 Aufrufe pro Minute versucht; bei Fehlern gelten Warte‑/Retry‑Strategien

Hard‑Coding‑Kriterien:
- Strukturelle Regeln wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parsing werden verwendet
- Einzelne Wörter werden willkürlich geändert oder entfernt
- `example.com` wird nicht willkürlich entfernt
- Dokumente werden nicht einzeln per Pfad registriert
- Sprachliche Ausdrücke oder bestimmte Sätze/Wörter werden nicht erzwungen ausgetauscht

Betriebs‑Kriterien:
- Sowohl GitHub Actions als auch selbstgehostete Mac‑Runner werden berücksichtigt
- Auch bei Ausführung auf einem Mac erfolgt nach Abschluss ein automatischer Commit/Push
- Der Fortschritt soll, wie bei GitHub Actions, sichtbar sein
- Es soll per Log ersichtlich sein, welche Sprache/Datei/Chunk gerade verarbeitet wird
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt werden klar dokumentiert

Abgesehen von der Übersetzung habe ich kürzlich ein interessantes Dokument gefunden:

- Das Dokument [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) wurde geprüft
- Auch ohne API‑Key liefert ein `curl`‑Aufruf Text‑Antworten, und Bildgenerierung scheint möglich
- Man könnte es leicht ausprobieren, ohne sich um API‑Kosten Sorgen zu machen
- Ich habe bereits ein kleines Projekt damit gestartet und plane, nach intensiver Nutzung später öffentlich zu machen

- Die Versions‑Aufteilung des `Qwen Validation Debugger` wurde im JSONL‑Slot‑Format neu strukturiert
  - `docs_chunks` bleibt ein Erklärungs‑Slot für Code, daher werden separate Slots für Godot 3‑ und Godot 4‑Code beibehalten
  - Statt separater JSONL‑Dateien für `api_mapping` und `label_prototypes` für Godot 3 bzw. Godot 4 wird ein gemeinsames JSONL erzeugt, das sowohl Godot 3‑ als auch Godot 4‑Code enthält und als Transformations‑Basis `3 → 4` dient
  - Die erwarteten Validierungswerte für das Transformations‑JSONL `3 → 4` sind: Godot 3‑Code **ja**, Godot 4‑Code **nein**
  - Für das neutrale Transformations‑JSONL sind die erwarteten Validierungswerte für beide Codes **nein**
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentation von 1 074 auf 1 180 JSONL‑Einträge erweitert.
- In den frühen Morgenstunden mit einem SSAFY‑Kameraden zusammengearbeitet, über KI‑Philosophie, Astronomie und diverse Hypothesen diskutiert – das hat meinen Horizont deutlich erweitert.
- Gespräch mit dem SSAFY‑Kameraden zum Thema „Wird KI nicht doch dem Menschen gleichen?“:
  - Der Lernprozess eines Babys über Sehen, Hören, Riechen usw. wirkt wie SFT, und das wiederholte Korrigieren der Eltern könnte man als DPO interpretieren.
  - Man könnte sich eine KI‑Simulation vorstellen mit Kind‑KI, trainierter KI, Nachkommen/​Aussterben/​Geburt‑Ereignissen sowie natürlichen Ereignissen wie Erd‑Entstehung, Evolution, Meteoriteneinschlag, Erdbeben usw.
  - Wenn alle KIs dieselbe Philosophie und dieselben Sicherheitsregeln hätten, würden sie entweder zum Mittelwert konvergieren oder zusammenbrechen – ein Ökosystem mit unterschiedlichen Philosophien und Fähigkeiten wäre nötig.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz lässt sich mit KI‑Halluzinationen vergleichen; Tagebuch‑/​Lese‑/​Kontext‑Erfassung fühlt sich für Menschen ebenfalls wie fortlaufendes Lernen und Gedächtniskorrektur an.
- Kurz die vom SSAFY‑Kameraden geteilten Referenzen geprüft:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Seite, um Docusaurus‑Dokumentationssites direkt im Browser zu testen.
  - DesignCompass‑Artikel zu Meta Astryx: Interessant, weil das von Meta veröffentlichte Design‑System auf React + StyleX basiert und speziell für KI‑Coding‑Agents konzipiert ist.
- Da das README immer größer wird, könnte die Qwen‑PR‑Review den eigentlichen Code‑Review‑Kontext verlieren, weil sie das README liest.
- Im Qwen‑PR‑Review‑Workflow wurde `README.md` von der Review‑Eingabe ausgeschlossen.
- Mit dem **Qwen Validation Debugger** von Eintrag 23 bis 32 weitergearbeitet.
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Beim Übersetzen gestern kam die Idee, meine bisherigen Rückblicke, Fehlversuche und Denkprozesse wie die neun Vercel‑Sprachseiten zu betreiben.
- Noch nicht umgesetzt – erst nach Einführung eines Übersetzungsprogramms, jetzt nur als Ideennotiz festgehalten.
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentation von 1 040 auf 1 074 JSONL‑Einträge erweitert.
- Mit dem **Qwen Validation Debugger** von Eintrag 22 bis 23 weitergearbeitet.
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ein Godot‑Modell erstellen und darauf basierend Spiele bauen – tägliche Stichworte werden in [docs/story/README.md](docs/de/story/README.md) festgehalten.
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentation von 950 auf 1 040 JSONL‑Einträge erweitert.
- Mit dem **Qwen Validation Debugger** von Eintrag 11 bis 22 (nach 10) weitergearbeitet.
- Der GitHub‑Workflow für das Übersetzungssystem scheiterte an Limits und langer Laufzeit; stattdessen lokale Ausführung auf dem MacBook. Beim Chunk‑basierten Übersetzen treten gelegentlich leere Antworten auf, daher vorübergehend pausiert.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nach einer strengen Lizenzsetzung am 4. Juli war ich unruhig und habe meine Gedanken sortiert.
- Das Repository **idea_world** wie ein Hobby‑Speicherort gestaltet, aber die harte Warnung passte nicht zum Charakter des Repos.
- Deshalb habe ich einen Rückblick geschrieben, um mich selbst zu reflektieren.
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentation von 850 auf 950 JSONL‑Einträge erweitert.
- Viele NVIDIA‑kostenlose Endpunkt‑Modelle haben ein `max_tokens`‑Limit von etwa 4096, was in der Übersetzungspipeline zu Einschränkungen führt.
- Rückblick: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Weil ich stark an meinen Arbeiten hänge, habe ich eine Lizenzdatei erstellt, um Code, Dokumentation und Daten zu schützen.
- Die Root‑Lizenz gilt für meine Originalarbeiten; Godot‑Dokumentation und externe Assets behalten ihre jeweiligen Original‑Lizenzen, die in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt sind.
- Anfangs befürchtete ich, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten; am 5. Juli habe ich die Formulierung abgeschwächt und den Fokus auf Herkunft und Hinweis gelegt.
- Demnächst folgt eine umfangreiche Konsolidierung von Roadmap, Rückblicken, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen.
- Anhand des offiziellen GitHub‑Dokumentations‑Übersetzungs‑Workflows habe ich temporär README‑Links für 9 Sprachen vorbereitet:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Der am 3. Juli getestete Übersetzungs‑Pipeline funktionierte bereits für vier Sprachen; für alle neun Sprachen sind weitere Tests nötig.
- Rückblick: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Auf Instagram‑Reels sah ich, dass NVIDIA unter `https://build.nvidia.com/models` Modell‑APIs anbietet:
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte im Filter **Free Endpoint**.
  - Der genaue Umfang, Aufruf‑Limits und modell‑spezifische Bedingungen müssen noch geprüft werden.
  - Ich werde prüfen, wie das in den Godot‑Dokumentations‑ und Daten‑Workflow integriert werden kann.
- Da bereits viele Dokumente entstanden sind, plane ich ein automatisches Übersetzungssystem:
  - Zuerst muss ein Workflow entwickelt werden, der offizielle Dokumente, Rückblicke und Design‑Docs mehrsprachig aufbereitet.
  - Der zugehörige automatische Übersetzungs‑Workflow wird bereits in einem privaten Repo getestet.
  - Die Übersetzungspipeline, die die kostenlosen NVIDIA‑Modelle nutzt, funktioniert teilweise über GitHub‑Workflow‑Secrets.
  - Sobald sie stabil ist, wird sie eingeführt; Übersetzung und Synchronisation benötigen jedoch recht viel Zeit.
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentation von 737 auf 850 JSONL‑Einträge erweitert.
- Mit dem am 30. Juni erstellten **Qwen Validation Debugger** 10 von 50 Test‑Items geprüft:
  - Bei Item 1 wurde ein alternatives Code‑Erklärungskandidat in `docs_chunks` fälschlich als **Ja** bewertet.
  - Bei Items 3, 4 und 7 führte ein Godot‑3‑Migrations‑Begründungs‑Kandidat bereits bei Godot‑4‑Code zu einer falschen **Ja**‑Bewertung.
  - Bei Item 8 wurde ein thematisch ähnlicher `docs_chunks`‑Kandidat, der nicht zum tatsächlichen Code passte, ebenfalls fälschlich als **Ja** markiert.
  - Statt einzelne Zeichenketten zu blockieren, wird das Validierungs‑Prompt so angepasst, dass die Beziehung zwischen aktuellem Code und JSONL‑Kandidat genauer beurteilt wird.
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

- Anfangs wurde JSONL, das mit Godot 3‑Code erstellt wurde, nur mit Godot 3‑Code geprüft, und JSONL, das mit Godot 4‑Code erstellt wurde, nur mit Godot 4‑Code geprüft.
- Aber in der Praxis muss überprüft werden, ob bei Anfügen von JSONL nach Godot‑3‑Standard an Godot‑4‑Code ebenfalls `Nein` ausgegeben werden sollte.
- Deshalb wurden für jeden Slot separate Schaltflächen `Godot 3 코드 검증`, `Godot 4 코드 검증` eingeführt und die Ergebnisse jeweils gespeichert.
- Nach der Erstellung des Werkzeugs hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal Code und JSONL anfordern, sie wieder in den Prompt einfügen, prüfen und die erwartete Antwort im Kopf vergleichen.
  - Jetzt erfolgen Auswahl von Elementen, Beschriftung, Code‑Erstellung, JSONL‑Erstellung, Godot 3/4‑Kreuzvalidierung und die Ansicht von Roh‑Prompt/Antwort auf einem einzigen Bildschirm.
  - Wichtiger als einfach schnell viel zu produzieren ist, dass man nicht mehr verwirrt ist, nach welchen Kriterien etwas erstellt und mit welchem Code es validiert wurde.

- Beim Wiederholen von 50 Testeinträgen reduziert sich der Zustand, den sich eine Person merken muss, sodass Fehlermuster schneller gefunden werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welche Prompt-Anfragen gesendet werden, in welcher Reihenfolge JSONL‑Massen‑Erstellung/‑Validierung aufgerufen wird und wie Validierungs‑Prompt und Anfrage‑Prompt selbst aufgebaut sind
  - Die erwartete Antwort wird je nach Labeling und Slot‑Charakteristik festgelegt, sodass die `Ja`/`Nein`‑Kriterien nicht verwirren.

- Da die Antwortergebnisse sofort pro Slot angezeigt werden, kann man viel schneller erkennen, welche Code‑ und JSONL‑Kombinationen fehlgeschlagen sind
  - Selbst wenn ein Fall wegen des Prompts fehlgeschlagen ist, bleibt der verwendete Prompt auf dem Bildschirm, sodass das nachträgliche Anpassen des Prompts einfacher wird
- Da das Tool bereits zu einem gewissen Grad fertiggestellt ist, plane ich, das Tempo etwas zu drosseln und statt die Menge gewaltsam zu erhöhen, die Validierungskriterien langsam zu verfeinern.

- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)

- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute ist das Ziel, zu entscheiden, welchem Such‑/Verifizierungs‑Ansatz wir folgen wollen
  - `chunkText` bleibt unverändert als Eingabe, und wir müssen entscheiden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden können
  - Anfangs war es noch kein festes Design, sondern wir hatten lediglich die Vor‑ und Nachteile der einzelnen Suchmethoden, die wir über ChatGPT erhalten hatten, sowie die `Ja`/`Nein`‑Antwortflüsse als Entscheidungsgrundlage gesammelt
  - Anschließend haben wir anhand von Simulationen für jede Alternative und einer zusammenfassenden Vergleichstabelle beschlossen, die F‑Strategie vorrangig zu übernehmen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Das heißt, wir lassen `chunkText` unverändert als Sucheingabe, sammeln zunächst breit Kandidaten mit BM25 und Embedding, sortieren sie anschließend mit dem Reranker und prüfen zum Schluss, ob das von Qwen gefundene JSONL tatsächlich ein direkter Beweis für das aktuelle Code‑Chunk ist
  - Der nächste Validierungsschritt besteht darin, mit Qwen jeweils 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle zu testen
  - In jeder Tabelle werden etwa 50 Stichproben in passende und nicht passende Fälle aufgeteilt, um zu prüfen, wie die Antworten bei Fällen, bei denen `Ja` erwartet wird, und bei Fällen, bei denen `Nein` erwartet wird, ausfallen
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen direkten Beweis für das Code‑Chunk akzeptiert oder verwirft
  - Da wir alles manuell durchführen, ist das zu testende Volumen deutlich größer als zunächst angenommen
  - Wir haben 50 Godot‑Testfälle erstellt, und für jeden Fall müssen die drei Tabellen `docs_chunks`, `api_mapping` und `label_prototypes` geprüft werden
  - Bei einer gemeinsamen Funktion/ Syntax erstellen wir ein Godot‑Code‑Chunk und erzeugen erwartete `Ja`‑/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes`; anschließend fügen wir Prompt + Testcode + sechs Datensätze ein, um das Antwortmuster zu beobachten
  - Ist es keine gemeinsame Funktion, müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikationsmetriken wie den F1‑Score zusammenzufassen, müssen die wahren/falschen Ergebnisse aller Fälle manuell dokumentiert werden
  - Daher haben wir entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag abzuschließen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten.

- Nachdem wir fünf Einträge ausgefüllt haben, haben wir beschlossen, nicht einfach die Testanzahl zu erhöhen, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster zu analysieren  
- Tatsächlich wurden von 50 Einträgen fünf durchgeführt  
- Auch bei nur fünf Durchläufen zeigte sich bei JSONL, die nach Godot 3‑Standards erstellt wurden, im Vergleich zu JSONL nach Godot 4‑Standards ein unterschiedlicher Antwortfluss  
- Insbesondere bei Code mit Versionsunterschieden kann es vorkommen, dass bei Prüfung von Godot‑4‑Code mit einer Godot‑3‑JSONL wegen gemeinsamer Zeichenketten oder Migrationsbegründungen ein `Ja` erscheint, und umgekehrt kann das Ergebnis bei Prüfung von Godot‑3‑Code mit einer Godot‑4‑JSONL unklar werden, wenn Quell‑/Ziel‑Zeichenketten vermischt sind  
- Daher sollten wir ab den nächsten Tests nicht nur prüfen, ob die sechs Antworten `Ja/Nein` entsprechen, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann die `JSONL‑Erstellungs‑Versionsbasis` und die `zu prüfende Code‑Version` trennen, um die Rohantworten zu protokollieren  
- In diesem Prozess wird deutlich, dass nicht nur die Validierungs‑Prompt angepasst werden muss, sondern auch die Prompt‑Strategie und die Datensatz‑Erfassungs‑Strategie geändert werden sollten  
- Künftig sollten wir beim Erstellen von JSONL die Sammlung/Erstellungs‑Kriterien stärker differenzieren, sodass gemeinsame Syntax, Godot‑3‑spezifische Begründungen, Godot‑4‑spezifische Begründungen und bidirektionale Migrationsbegründungen nicht vermischt werden  
- Gleichzeitig wird die offizielle Dokument‑Markdown → JSONL‑Umwandlung fortgesetzt; zum heutigen Stand wurden von insgesamt 1.570 Markdown‑Dateien etwa 600 in JSONL konvertiert  
- Test‑Aufzeichnungs‑Dokument: [Qwen Godot Code JSONL Begründungs‑Matching‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)  
- Schemainformation: [Qwen Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)  
- Recherche‑Notiz: [Retriever‑Such‑Alternative ChatGPT‑Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)  
- Beispiel‑Zerlegungs‑Dokument: [Retriever‑Such‑Alternative Zerlegungs‑Dokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)  
- Detaillierte Dokumente pro Alternative: [A aktuelle Volltext‑Suche](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B nur BM25](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C nur Einbettungen](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + Einbettungen](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen‑Abfrage‑Profil](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F Reranker + Validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)

- Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag habe ich das bereits verfasste [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) erneut gelesen und festgestellt, dass dem Dokument insgesamt die Konsistenz fehlt
  - Statt den Inhalt einfach zu erweitern, halte ich ein Dokument für nötig, das das gleiche Thema zum Stichtag 27. Tag erneut strukturiert
  - Deshalb habe ich das neue Dokument [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) erstellt
- Das ursprünglich am 27. Tag erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass es schwer nachzuvollziehen war, wie die Eingaben tatsächlich fließen
  - Auf Basis des PR‑Feedbacks wurde die Dokumentationsrichtung neu ausgerichtet
  - Die Formulierung wurde geändert, sodass bei Eingaben, die mit `# <relativer Pfad>` aufgeklappt werden, konkret angegeben wird, welche Datei und welche Zeile in den AST‑Parser gelangen
  - Wie bei `player.gd` von E020‑E034 wird der tatsächliche Zeilenbereich verwendet, um den Fluss zu beschreiben, bei dem ein Teil des Textes über die Retriever‑Suche zur LLM‑Entscheidung führt
  - Dateipfade dienen nur der Nachverfolgung; bei der Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Textabschnitts verwendet – diese Annahme wurde erneut festgeschrieben
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, wobei die LLM die gefundenen Kandidaten erneut verifiziert
- Die heutige Arbeit hatte zum Ziel, vor der eigentlichen Implementierung festzulegen, dass die KI nicht willkürlich Bereiche ändert oder nur abstrakte Strukturbeschreibungen liefert, sondern dass Eingabe und Ausgabe an den jeweiligen Punkten klar dokumentiert sind
  - Roadmap: [Verfolgung des Linienflusses von der Quelleneingabe bis zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Ablauf zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal wird es unter `http://127.0.0.1:8010/` ausgeführt, um die Godot‑Projekteingaben direkt zu inspizieren
  - Die mit `# <relativer Pfad>` aufgeklappten Projekteingaben werden dateibasiert wieder aufgeteilt; `.gd`‑Dateien werden zu AST‑Chunks, `.godot`‑ und `.tscn`‑Dateien zu Direct‑Chunks
  - Bei einem kleinen Godot‑Projekt wurden `5 files`, `14 chunks`, `AST 9` und `Direct 5` erzeugt
  - Dokumentationsdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen, und der Ausschluss sowie dessen Grund werden im UI angezeigt
- UI für das Debugging pro Chunk wurde hinzugefügt
  - Unter jedem Chunk wurden die Buttons `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Die Retriever‑Eingabe zeigt nur `{ "chunkText": "…" }` an, wobei Dateipfad, Zeilennummer und Prompt weggelassen werden
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Beim praktischen Einsatz des Web‑Debuggers wurden gefundene Probleme behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seitenaufruf wurde entfernt
  - Auch nach erneutem Hochladen derselben Datei/des selben Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Wert des Upload‑Inputs beim Klick geleert wird
  - Um zu verhindern, dass altes JS im Entwicklungsmodus erhalten bleibt, wurde bei statischen Datei‑Antworten `cache-control: no-store` hinzugefügt
  - Bei einem Fehlschlag beim Erzeugen/Verbinden des PostgreSQL‑Clients wird nun sichergestellt, dass das Aufräumen sicher funktioniert, indem `client.end()` defensiv aufgerufen wird.

- Tatsächliche Implementierungsergebnisse werden zusammen mit Screenshots in einem separaten Dokument festgehalten  
  - Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Screenshot: [Source Flow Debugger Godot Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)  
- Nach aktuellem Stand gilt die Chunk‑weise Zerlegung als weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird  
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping`, `label_prototypes` zurückkommen, wenn nur `chunkText` verwendet wird  
  - Es muss geklärt werden, wie im Qwen‑Validierungsschritt beurteilt wird, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen werden soll  
- Bevor die DB‑Suche integriert wird, wurde ein Demo‑Set von Godot‑Chunks und zugehörigen bzw. nicht zugehörigen JSONL mit GPT erstellt, um Prompt‑Matching‑Experimente durchzuführen  
  - Zunächst wurde gefragt: „Enthält dieses JSONL Code, der zur Quelle gehört? Bitte nur Ja/Nein antworten.“ – dabei wurden sowohl zugehörige als auch nicht zugehörige JSONL mit „Ja“ beantwortet  
  - Anschließend wurde die Bedingung eingeführt, dass einer der Werte `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String bzw. API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten  
  - Statt breiter Wortähnlichkeit oder des Vorwissens des LLM über Godot soll ausschließlich der im JSONL angegebene Text als Grundlage dienen; zugehörige JSONL erhalten „Ja“, nicht zugehörige „Nein“  
  - Durch dieses Experiment wurde die Richtlinie abgeleitet, dass die Qwen‑Validierung nach der DB‑Suche zuerst prüft, ob im gefundenen JSONL ein direkter Textbezug zum aktuellen Chunk existiert, und nicht nur eine „plausible semantische Ähnlichkeit“  
  - Beobachtungstagebuch: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammelstatus](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Beobachtungstagebuch: [Beobachtungen zum JSONL‑Beweis‑Matching‑Prompt](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)  
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen bzw. nicht zugehörigen JSONL erstellt werden, um wiederholt zu testen, welche Begründungen Qwen für „Ja“ bzw. „Nein“ liefert.

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Ablauf beschrieben, bei dem Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntaxanalyse, sondern wird nach Analyseabsicht und Retriever/LLM‑Entscheidungsrichtung getrennt
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp, Original‑Hash und ähnliche Quell‑Metadaten
  - Der Retriever muss die Vektor‑DB anhand von APIs, Symbolen, Identifiern und Prompt‑Absichten durchsuchen, die aus Code‑Fragments extrahiert wurden, nicht anhand von Dateipfaden
  - Das heute erstellte Dokument muss morgen erneut überprüft werden. Insbesondere muss geprüft werden, ob die Grenzen von AST‑Fragmenten, Direct‑Chunk, Retriever‑Query und Trace‑Metadata im Dokument konsistent bleiben
  - Roadmap: [Fluss, bei dem Quellcode‑Eingaben an die AST‑Analyse übergeben werden](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 2026 Juni 25

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst  
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Anhand von AST‑/Code‑Fragmenten und Prompt wird nach offiziellen Dokumentations‑Chunks gesucht, nicht relevante Belege werden verworfen und ein Erklär‑JSONL erzeugt.  
  - `api_mapping` speichert, wie Funktions‑, Klassen‑ und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.  
  - `label_prototypes` speichert Transformationsmuster für Fälle, in denen nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster geändert wurden.  
- Struktur zur Analyse von GitHub‑Projekten oder lokalen Dateisystemen auf AST‑/Code‑Fragment‑Ebene, Aufruf des benötigten Retrievers und on‑demand Aufruf von Qwen 3.6 wurde festgelegt  
  - Offizielle Dokumentations‑Markdown wird je nach Inhalt entweder als `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen in Nutzung/Aufrufmuster) klassifiziert und als JSONL gespeichert.  
  - Ergebnisse der Retriever‑Suche, LLM‑Validierung und Validator‑Durchlauf werden als JSONL/Score‑DB‑Fluss gespeichert.  
  - Spalten, Aggregationsmethoden und Klassifikations‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für Vor‑Klassifikations‑Ergebnisse des Dateisystems.  
  - Auf Basis des klassifizierten Dateisystems soll später ein Quellcode‑Set für SFT‑ und DPO‑Design erstellt werden.  
  - Während der Dokumentation der LLM‑Klassifikations‑Methode wurde ein Problem entdeckt: Das LLM lieferte nur die ersten 3000 Zeichen statt des gesamten Markdown‑Texts. Dies wurde korrigiert, sodass nun das komplette Markdown übermittelt wird.  
  - Dieser Vorgang bestätigte erneut, dass Dokumentation nicht nur reine Aufzeichnung, sondern ein Prüfprozess des tatsächlichen Code‑Verhaltens ist.  
  - Beim Markdown‑→ JSONL‑Konvertieren stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App blieb der vorherige Fortschritt erhalten.  
  - Nach dem Neustart wurden noch nicht verarbeitete Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die vorhandenen Klassifikationsergebnisse und setzte die Verarbeitung beim gleichen File fort.  
  - Für langwierige Konvertierungen ist ein Frühwarn‑Alarm nötig, der über Server‑Abschaltung bzw. fehlende Antworten informiert.  
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Beobachtungs‑Logbuch: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 Juni 22

- Lokale PostgreSQL‑Einrichtung für den Godot‑Dokumentations‑RAG‑Klassifikator hinzugefügt  
  - Docker‑Compose‑Setup, das einen `pgvector/pgvector:pg16`‑Container startet, wurde dokumentiert.  
  - Die DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst.  
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Keyword‑/Exact‑Such‑Indizes wurden definiert.  
  - Die Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen per Migration erstellt.  
  - DB‑Setup‑Dokumentation: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)  
- Rückblick auf den Prozess des Markdown‑→ JSONL‑Konverters und der lokalen DB‑Injektion  
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein JSONL‑Zwischenergebnis konvertiert, um Vorschau und Validierung zu ermöglichen.  
  - Die Aufteilung in `docs_chunks`, `api_mapping` und `label_prototypes` erleichtert das Einspielen in das lokale PostgreSQL‑Schema.  
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)  
- Gründe für das kurzzeitige Öffnen und erneute Schließen des Repositorys sowie Überlegungen zur Veröffentlichung wurden reflektiert  
  - Trotz Unsicherheit über das eigene Können war das Teilen von Aufzeichnungen als Sprungbrett für andere und zur Beschleunigung des eigenen Lernfortschritts sinnvoll.  
  - Ein Plan, ein lokales LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung (24 GB VRAM) zu betreiben und GitHub‑Workflows/PR‑Reviews zu automatisieren, wurde ebenfalls skizziert.  
  - Aufgrund des Verlusts des Oracle‑Cloud‑Accounts und des Aufwands bei RunPod‑Setups wird die LLM‑basierte PR‑Review‑Automatisierung vorerst verschoben.  
- Die verbleibende Arbeit für heute konzentriert sich auf die Konvertierung von ca. 1 500 offiziellen Markdown‑Dateien in JSONL und das Einspielen in die lokale DB  
  - Das Konvertieren einer Datei dauert länger als erwartet, sodass nicht sicher ist, ob alle 1 500 heute fertig werden.  
  - Bisher wurden laut Log 39 Dateien als `done` und 4 als `deferred` verarbeitet – insgesamt 43 Dateien in etwa 1 Stunde 9 Minuten.  
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für alle 1 570 Dateien werden rechnerisch rund 42 Stunden benötigt.  
- Für morgen und übermorgen ist wenig Zeit eingeplant; ein Plan für die anschließende Validierung wurde erstellt  
  - Bereits erzeugte JSONL‑Dateien werden in das lokale PostgreSQL importiert und auf Abfragbarkeit geprüft.  
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird ein kleiner Test von source‑code → AST‑Parser → Retriever → evidence‑JSONL → Qwen 3.6‑API‑Aufruf in Python durchgeführt.  
  - Zwischendurch wird beobachtet, wie Qwen 3.6 basierend auf den Retriever‑Belegen reagiert.

### 21. Juni 2026

- Es wurde das Bedürfnis verspürt, die gesamte Godot‑LLM/RAG/SWE‑Agent‑Architektur neu zu schreiben
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrichtung wankte
  - Es wurde beschlossen, zunächst die gesamte Architektur einmalig zu überarbeiten und anschließend die Detailarchitekturen für die einzelnen Schritte separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent soll schrittweise getrennt und neu strukturiert werden
- Das Schema und die Architektur des Godot‑Dokumentations‑RAG‑Classifiers wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Es wurde ein Standard definiert, um die Markdown‑Quelltexte aus `outputs/godot_docs_full/pages` in JSONL zu konvertieren
  - Der Entwurf der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie die Index‑Strategie wurden dokumentiert
  - AST‑Parser, Retriever, Validator und die Verantwortlichkeits‑ und Injektionsreihenfolge von Qwen 3.6 wurden festgehalten
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Die Rückfrage an Qwen zur Implementierungsrichtung eines Markdown → JSONL‑Konverters wurde als Retrospektive festgehalten
  - Über einen reinen CLI‑Konverter hinaus werden Web‑Upload, API‑Key‑Eingabe, Konvertierungs‑Diff‑Anzeige, Schema‑Validierung und Multi‑Table‑Routing benötigt
  - Es wurde klargestellt, dass eine Markdown‑Datei gleichzeitig auf `docs_chunks`, `api_mapping` und `label_prototypes` abgebildet werden kann
  - Retrospektive: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

### 20. Juni 2026

- Beim Datensammelprozess soll ein Schutzstandard entwickelt werden, um das Sammeln von schädlichen Daten zu verhindern
  - Da von KI erzeugter Code oder Dokumentation ASCII‑Veränderungen, Unicode‑Verwechslungszeichen, unsichtbare Steuerzeichen oder obfuskierte Zeichenketten enthalten kann, muss überlegt werden, wie diese bereits in der Sammelphase erkannt und normalisiert werden können
  - Es wurde festgehalten, dass es wichtiger ist, zuerst Kriterien zum Filtern von schädlichen/verunreinigten/obfuskierten Daten zu definieren, anstatt lediglich große Mengen an GitHub‑Daten zu sammeln
- Aufgrund von Konditionsproblemen können die Arbeiten vorübergehend etwas verzögert werden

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

- `main`-Verlauf des author/committer auf `yyeongjin <appsky1888@gmail.com>` vereinheitlichen und auf das Remote übertragen  
- Der Zustand vor dem Umschreiben wird im lokalen Backup‑Branch `backup/before-author-email-rewrite-2026-06-17` gesichert  
- Dokumentation  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Fahrplan: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 14. Juni 2026

- Im Bus nach Seoul habe ich meine Fragen zur Godot‑4‑Datensatz‑/RAG‑Pipeline erneut sortiert
  - Ursprünglich dachte ich daran, die offizielle Godot‑Dokumentation zu crawlen, das GitHub‑Projekt in `md`‑ und `jsonl`‑Formate zu konvertieren und dann über einen RAG‑Chatbot zu bestimmen, ob es sich um Godot 3 oder 4 handelt
  - Dabei stellte sich die Frage, ob man den gesamten Projekt‑Kontext und die gefundenen Dokumentations‑Snippets gleichzeitig in den Model‑Eingabekontext einbringen kann
- Überlegungen zu den Eingabekontext‑Grenzen beim Bau eines RAG‑Chatbots
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, mehrere `.gd`‑Dateien, Szenendateien und Ressourc‑Pfade
  - Wenn man noch die per RAG gefundenen offiziellen Dokumente anhängt, wächst die Eingabe stark; daher ist es wichtiger, zu planen, welche Dateien und Dokumentausschnitte ausgewählt werden, als einfach nur viele Dokumente zu sammeln
- Fragen zur Form des Frage‑/Antwort‑Datensatzes
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer nur mit einem einzelnen Code‑Snippet
  - In der Praxis müssen erst die Projektstruktur erfasst, benötigte Assets identifiziert, der vorhandene Code‑Stil analysiert, die Godot‑4‑Syntax geprüft und die zu ändernden Dateien bestimmt werden – mehrere Schlussfolgerungs‑Schritte sind nötig
  - Deshalb stellt sich die Frage, ob ein Instruction‑Datensatz nur den finalen Code enthalten sollte oder ob auch die Such‑ und Entscheidungsprozesse als Daten festgehalten werden müssen
- Bedenken, dass bei der Chunk‑Verarbeitung Python‑Gewichte wieder stärker hervortreten könnten
  - Selbst wenn man „Erstelle eine Karte mit Godot 4“ verlangt, könnte das Modell beim Lesen von Projekt‑ und Dokument‑Chunks wieder stark auf vortrainierte Python‑Gewichte zurückgreifen
  - Es scheint nötig, den Godot‑4‑Kontext zu Beginn des Prompts stark zu betonen und im Daten‑Pre‑Processing sicherzustellen, dass Godot‑3‑Code oder Python‑artige Antworten nicht mehr vorkommen, indem man rigoroser filtert
- Zusammenfassung des Tages
  - RAG oder Crawling allein sind keine Lösung; entscheidend ist, zu entwerfen, welchen Kontext das Modell aus der eigentlichen Anfrage liest und welche Entscheidungen es trifft
  - Der Projekt‑Kontext soll nach Datei‑/Rollen‑/Abhängigkeits‑Kriterien aufgeteilt werden, und die Instruction‑Daten sollen nicht nur die Endantwort, sondern bei Bedarf auch den Such‑ und Entscheidungsablauf enthalten
  - Damit der Godot‑4‑Kontext im Inferenz‑Prozess nicht verwässert wird, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Ich habe beschlossen, nach langer Zeit wieder ein Entwicklungs‑Retrospektive zu schreiben
  - Da ich bisher nur perfekte Aufzeichnungen hinterlassen wollte, habe ich das Aufzeichnen eher aufgeschoben
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und das Architektur‑Design für ein Godot‑spezifisches Coding‑Modell zusammengefasst
- Experiment, um die RunPod‑Kosten zu senken, indem ein Qwen‑Modell auf dem lokalen PC bereitgestellt wird
  - Ich wollte ein 9 B‑Modell unter WSL auf einer RTX‑3060‑Umgebung ausführen
  - Allerdings waren Netzwerkgeschwindigkeit und Latenz problematisch, und bereits die Vorverarbeitung dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Untersuchung der Datensatz‑Erfassungsmethode für das Training eines Godot‑spezifischen Modells
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face wurde als Referenz‑Datensatz identifiziert
  - Mit Gemini wurde analysiert, wie dieses Dataset erstellt wurde
  - Kern war, dass pro GitHub‑Repository die [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem Text zusammengeführt werden; anhand der `project.godot`‑Konfigurationsdatei und der GDScript‑Syntax‑Unterschiede wird zwischen Godot 3/4 unterschieden
  - Insbesondere durch Hinweise wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` lässt sich sogar bei Sprachen ohne JSON‑Abhängigkeitsdateien eine Versionsfilterung durchführen
- Um den Fine‑Tuning‑Ablauf zu verstehen, habe ich ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL angesehen
  - Quelle: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde deutlich, dass das Sammeln von Daten und das Aufbereiten für das Training getrennte Aufgaben sind
- Frage an den SSAFY‑Coach, wie man Daten von weniger verbreiteten Sprachen einer bestimmten Version effektiv sammelt
  - Die aktuelle Godot‑Datensammlung ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training eines Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und zu einem Instruction‑Datensatz verarbeiten
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Erstelle eine Karte“ wahrscheinlich stark auf Python‑zentrierte Antworten zurückgreifen, die es häufig gelernt hat
- Prüfung des Instruction‑Datensatz‑Kandidaten [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - Der Großteil ist Python‑zentriert, sodass er nicht direkt als reiner Godot‑4‑Trainingsdatensatz geeignet ist
  - Die Frage „Können wir das Modell dazu bringen, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen?“ wurde verworfen, weil das vorhandene Python‑Gewicht des Modells groß ist; ein klarer Godot‑Kontext erhöht die Wahrscheinlichkeit einer korrekten Antwort
- Beratung durch einen älteren Studienkollegen zu RAG‑ und Prompt‑Strategien
  - Statt alle Daten ins Modell zu injizieren, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten aufgebaut werden, das nur die benötigten Informationen abruft
  - Da das erneute Indizieren großer Dokumentmengen kosten- und zeitintensiv ist, erscheint ein Such‑/Prompt‑basiertes System in der aktuellen Phase geeigneter als reines Training
- Entwurf einer ersten Architektur für ein Godot‑spezifisches Coding‑Modell
  - Zunächst dachte ich an einen simplen Ablauf: `Datensatz‑Erfassung → Frage‑Antwort‑Datensatz → Modell‑Training`
  - Es stellte sich jedoch heraus, dass man die Unterschiede zwischen Godot 3 und 4 gut kennen muss, um korrekte Filterung und Antwortgenerierung zu gewährleisten
  - Ohne Vorsicht könnten Godot 3‑Code, Python‑Code und veraltete APIs in den Trainingsdaten vermischt werden, also wurde die Architektur überarbeitet
- Architektur, bei der ein offizielles‑Dokument‑basiertes RAG‑Chat‑Bot‑Frontend die Klassifizierung und Konvertierung von Godot 3/4 übernimmt
  - Durch Crawlen der offiziellen Godot‑Migrations‑ und Godot‑4‑Dokumentation wird ein RAG‑Chat‑Bot erstellt, der entscheidet, ob gesammelte Daten zu Godot 3 oder 4 gehören
  - Nur als Godot 4 klassifizierte Daten werden anschließend zu Instruction‑Datensätzen verarbeitet
- Zusätzliche Einblicke von ChatGPT zu SFT/DPO‑Trainingsstrategien
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3→4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot 3‑API‑Korrektur definiert werden
  - Für DPO/Preference kann man Präferenzdaten erstellen, bei denen `schlechte Antwort = Antwort mit gemischtem Godot 3‑Code` und `gute Antwort = reine Godot 4‑Code‑Antwort` ist
- Crawlen der offiziellen Godot‑Dokumentation mit [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai)
  - Startseite: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Insgesamt etwa 1 500 Seiten, darunter Godot 4‑Dokumentation, Godot 3→4‑Migrations‑Guide, Godot 4‑Klassenreferenz und Tutorials, wurden erfasst und dokumentiert
  - Obwohl das nach viel aussieht, entspricht es nur etwa 3 % des Gesamtkontexts eines Modells
- Weitere Beratung zum Disk‑I/O‑Flaschenhals von Daten‑Speicher‑ und Trainings‑Pipelines
  - Statt Fine‑Tuning in Echtzeit zu betreiben, sollte man Datenakquise und Vor‑/Nachverarbeitung fast in Echtzeit erledigen und das eigentliche Training batchweise durchführen
  - Sobald ein Datensatz einen Schwellenwert überschreitet, kann Reinforcement‑Learning oder Fine‑Tuning als batch‑basiertes, metrisch gesteuertes Verfahren ausgelöst werden
  - Da das Re‑Indexieren strukturell nicht vollständig eliminiert werden kann, ist die Stabilität der Daten‑ und Verarbeitungs‑Pipeline wichtiger als Echtzeit‑Training
- Aktuell zusammengefasste Gesamtstrategie
  - Offizielle Dokumentation crawlen und eine Godot 4‑zentrierte RAG‑Wissensbasis aufbauen
  - GitHub‑Godot‑Projekte sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - Erste Filterung mittels `project.godot`‑Einstellungen und Godot 3/4‑Syntax‑Unterschieden
  - Mit dem RAG‑Chat‑Bot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den gefilterten Godot 4‑Daten Instruction/Response‑Paare erzeugen
  - Das Godot 4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten 10 Tagen habe ich versucht, nur fertige Ergebnisse zu hinterlassen, und dadurch den Prozess nicht dokumentiert
  - Fehlgeschlagene Experimente, Blockaden und geänderte Entscheidungen sind jedoch entscheidend, um die nächste Richtung zu bestimmen
  - Künftig will ich nicht nur perfekte Resultate festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und weiterentwickeln
- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wird [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu ausprobiert
  - Da dieses Modell jedoch schwache Bildinterpretationsfähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Qwen soll beim Schreiben von Godot‑Code nicht die PNG‑Datei selbst öffnen, sondern die dokumentierten Asset‑Beschreibungen heranziehen
- Qwen untersucht über `web-search-mcp` Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Ziel: Den Reddit‑Such‑/Untersuchungs‑Workflow als MCP anzubinden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird geprüft, ob das Projekt beim Vereinfachen der Modell‑Ausführung auf lokaler GPU/Server‑Umgebung nützlich sein kann
- Für Fine‑Tuning‑/Training‑Experimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Bei Bedarf, wenn sich Godot‑Arbeitsmuster oder Fehlerszenarien ansammeln, könnte das Modell angepasst bzw. getuned werden
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Ausführung mit vLLM oder llama.cpp
  - In llama.cpp funktioniert das Tool‑Calling von Qwen Code nicht korrekt, wodurch Texte wie `<function=glob>` ausgegeben werden
  - Bei vLLM ist Tool‑Calling theoretisch wahrscheinlicher, aber in den bisherigen Tests führten beide Varianten nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination konnte den Gesamtkontext des Projekts nicht erfassen und reparieren; wir sehen dies jedoch nicht als Aufgabe aufgegeben, sondern als Fine‑Tuning‑ bzw. Umgebung‑Optimierungsprojekt, um ein Godot‑Coding‑Tool zu bauen
  - Ziel ist, Qwen von einem eingeschränkten Hilfsmittel zu einem echten Coding‑Agenten zu entwickeln, der eigenständig Code‑Änderungen vornimmt
- Der Coach hat AlphaEvolve erwähnt; wir werden weitere Einblicke dazu recherchieren und entscheiden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts aufgenommen wird
- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 1. Juni 2026

- Godot‑Projekt ausführen und das Ergebnis der Kartenerstellung prüfen  
  - Heute bestand die eigentliche Projektarbeit darin, Godot zu starten und den Kartenstatus zu betrachten  
  - Da das Modell Bild‑ und Bildschirminhalte nicht zuverlässig interpretieren konnte, war die Beurteilung von Kartenverbesserungen schwierig  
- Web‑Research‑MCP im privaten Geheim-Repository anpassen  
  - `web-search-mcp` an den gewünschten Suchablauf und die Ausgabe anpassen  
  - In Werkzeugen außer Qwen Code war die Nutzbarkeit von web‑search‑MCP schlechter als erwartet, was zu Frustration führte  
- Vergleichstests von Qwen Code, Codex, OpenCode  
  - Qwen Code liefert häufig wiederholte Antworten und muss den Plan oft neu starten  
  - Codex und OpenCode stoßen bei der Godot‑Kontext‑Verständnis und Bildinterpretation an Grenzen  
  - Einige Werkzeuge scheitern beim Planen, und Sub‑Agenten für Recherche durchsuchen das Dateisystem, wodurch der Ablauf gestört wird  
- Experimente mit einem Godot‑spezifischen Modell  
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwenden  
  - Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Mehrere Modelle neigen dazu, Code‑Muster aus älteren Godot‑Versionen vorzuschlagen, daher wurde ein spezialisiertes Modell ausprobiert  
  - Dieses spezialisierte Modell hat jedoch wenige Parameter und ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erwartet  
- Rückblick auf die Nutzung von KI‑Werkzeugen  
  - Ohne gezieltes Tuning wird Qwen Code das Wiederholungsproblem nicht leicht beheben, egal welches Modell verwendet wird  
  - Godot‑Arbeiten lassen sich nur schwer als abgeschlossen betrachten, wenn keine Laufzeit‑Bildschirm‑Validierung erfolgt  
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

### 28. Mai 2026

- Projekt erstellt
- Konzept für das Bauernhof-Spiel zusammengestellt
- Spiel-Assets gesammelt und Download abgeschlossen (132 PNGs)
  - GitHub-Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset-Kategorien: characters (26), tiles (19), objects (36), ui (31)
  - Alle kommerziell nutzbar
- CI/CD-Pipeline eingerichtet: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 Flat Config Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` Bug behoben (`errors` → `error`)
  - CodeRabbit KI PR-Review — Alle Checks bestanden (5/5 ✅)
  - CodeFactor-Integration abgeschlossen — Code-Bewertung (A~F) automatisiert
- KI-Tools integriert: CodeRabbit + Qwen Code (RunPod self-hosted)
- LLM: Entwicklung mit Qwen 3.6 35B (RunPod)
- Entwicklungsrückblick: [docs/retrospectives/2026-05-28.md](docs/de/retrospectives/2026-05-28.md)

</details>

## Asset-Struktur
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
