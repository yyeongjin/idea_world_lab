<!-- multilingual-docs: source=README.md lang=de hash=2b1c7d23e7b326b028dcfd7308c19be14218e9008cf821e80df87b254b1016b5 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Ein persönliches Labor, in dem ich Experimente mit Godot, Datensammlung und Werkzeugerstellung durchführe und dokumentiere, um `idea_world` zu erstellen.

## Ziel des Repositories

Anfangs begann es als ein Repository zum Erstellen von Spielen. Ich wollte Szenen, die ich im echten Leben erleben wollte, wie eine Bauernhof‑Simulation, im Spiel umsetzen.

Jetzt hat sich das zu einem breiteren Vorhaben entwickelt, Godot besser zu verstehen und Werkzeuge zu erstellen, die Godot‑Code erklären, reparieren und umwandeln. Letztlich möchte ich basierend auf diesen Erfahrungen und Werkzeugen auch das von mir gewünschte `idea_world` erschaffen.

Deshalb ist dieses Repository eher ein `idea_world_lab`. Es ist kein Ort, an dem Ideen einfach vorbeiziehen, sondern ein Arbeitsbereich, in dem Experimente, Rückblicke, Architektur, Datensammlung, Vorbereitung des Modelltrainings und die Richtung der Spielentwicklung, die für die Erstellung von `idea_world` nötig sind, festgehalten werden.

Es ist jedoch kein Repository, das wie ein fertiges Produkt aussehen soll. Es beinhaltet gescheiterte Experimente und unsichere Entscheidungen und dient dazu, festzuhalten, wie ich gedacht und korrigiert habe.

## Projektart

Dieses Projekt soll nicht nur ein einfaches RAG‑Beispiel sein, das die Godot‑Dokumentation kopiert. Es dokumentiert einen Produktionsablauf, bei dem Material auf Basis der offiziellen Dokumentation gesammelt, der Originaltext erhalten, Tabellenfunktionen getrennt, Belege zugeordnet, ein Validator angehängt und mit einem Debugger Fehler überprüft werden.

Die offiziellen Godot‑Dokumente und externen Assets im Repository folgen der jeweiligen Lizenz und werden gesondert gekennzeichnet. Alle anderen Rückblicke, Diagramme, Screenshots, Validierungsabläufe, Erklärungsreihenfolgen und Design‑Aufzeichnungen sind selbst erstellte Arbeiten.

Dieses Projekt will das abstrakte RAG‑Konzept nicht monopolisieren. Es soll im Open‑Source‑Ökosystem gelernt und geteilt werden, wobei die Quellen und der Kontext der eigenen Fehlermeldungen und Design‑Abläufe klar angegeben werden.

Lizenz‑ und Quellenangaben externer Materialien finden Sie separat in [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Das ursprünglich geplante Spiel

Das erste Spiel, das mir einfiel, war eine Bauernhof‑Simulation. Ich wollte die Ruhe, die ich in Stardew Valley empfand, das gemächliche Leben auf dem Bauernhof und ein Leben, das in der Realität schwer umzusetzen ist, im Spiel nachbilden.

Jetzt arbeite ich zuerst an einem Godot‑Modell und Werkzeugen, die das Erstellen dieses Spiels erleichtern, bevor ich das eigentliche Spiel entwickle. Der Fokus hat sich nicht verloren, sondern erweitert sich zu einer Basisarbeit für die Spielentwicklung.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL  
- Dokumentation der Gründe für die Migration von Godot 3 → Godot 4  
- Entwurf eines Datensatzes für Code‑Erklärungen/‑Umwandlungen in Godot  
- Experimente mit Retriever‑, Validator‑ und LLM‑Aufrufabläufen  
- Werkzeuge und Modelle entwickeln, die später wieder mit der Spielproduktion verknüpft werden können  

## Entwicklungs‑/Automatisierungsablauf

- **LLM**: Experimente auf Basis von Qwen 3.6 35B. Validierung von Godot‑Dokumentklassifizierung, Code‑Erklärung und Migrationsdatengenerierung  
- **AI‑PR‑Review**: Neben dem CodeRabbit‑GitHub‑App‑Workflow wird der qwen‑code‑Workflow angepasst und in PRs integriert  
- **AI‑PR‑Review‑API**: Anfangs wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter‑Free‑Tier mit openai/gpt‑oss‑120b:free  
- **Static CI**: GitHub Actions + ESLint  
- **Code‑Score**: Automatische Bewertung mit CodeFactor A~F  
- **Assets**: Prüfung kostenloser/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw.  

## Entwicklungstagebuch

<details open>
<summary>Juli 2026</summary>

### 30. Juli 2026

- In den letzten zwei Monaten habe ich nur die Datensammlung und Chunk‑Suche beobachtet und fühle mich wegen des mangelnden Fortschritts extrem selbstkritisch; außerdem habe ich diese Woche hauptsächlich AWS MLA Udemy‑Videos geschaut.
- Am 24. habe ich die zunächst leere Startseite der Website in eine nach Datum sortierte Entwicklungstagebuch‑Liste umgewandelt und die mobile Monatsanzeige so angepasst, dass sie nicht seitlich ausgedehnt, sondern eingeklappt wird.
- Vom 28. bis 29. habe ich die reale `hexagonal_map`‑Datei in 134 Chunks aufgeteilt, die SQLite‑JSONL‑Suche getestet und einen Bericht über die BM25‑Ergebnisse im Vergleich zu den SQLite‑Originalen erstellt.
- Heute betrachte ich weiterhin die SQLite‑Suchergebnisse basierend auf den gesammelten Daten und Quell‑Chunks und prüfe, ob die gefundenen JSONL‑Einträge mit den SQLite‑Originalen übereinstimmen.
- Rückblick: [docs/retrospectives/2026-07-30.md](docs/de/retrospectives/2026-07-30.md)

### 23. Juli 2026

- Die Suchergebnisse zeigen das neueste Datums‑Archiv nicht mehr wie die Hauptseite an; stattdessen wird die Domain‑Wurzel zu einer festen Seite, die die README‑Einführung anzeigt.
- Die strukturierte Daten, das canonical‑Tag, hreflang‑Angaben pro Sprache und das Favicon der Domain‑Wurzel wurden bereinigt, sodass Herkunft und Identität der Seite in den Suchergebnissen klarer erkennbar sind.
- Das Datums‑Archiv wird aus dem Suchindex und der Sitemap ausgeschlossen; für einzelne Artikel werden Titel, Kategorien und Zusammenfassungen aus dem Dokument automatisch als Metadaten erzeugt.
- Ein Prüf‑Script für Such‑Metadaten wurde hinzugefügt, das alle einzelnen Artikel in 9 Sprachen sowie die Sitemap prüft, ohne die Dokument‑Pfade manuell zu registrieren.
- Der Vercel‑Produktions‑Deploy wurde vom selbstgehosteten Mac‑Übersetzungs‑Workflow getrennt und läuft nun in GitHub‑Actions.
- Der rein code‑geänderte `main`‑Branch wird sofort bereitgestellt; wenn README oder Docs geändert werden, baut und deployt die mehrsprachige Übersetzungspipeline nach Abschluss automatisch den neuesten `main`.
- Die SHA‑256‑Hashes von 1 570 Markdown‑Quell‑Dateien, drei Tabellen und die FTS5‑Zeilenzahlen wurden erneut mit den im Commit enthaltenen SQLite‑Daten abgeglichen; automatisch generierte Abfragen prüfen das eigentliche JSONL‑Suchverhalten.
- Die dynamischen Stichproben `docs_chunks` (60 Einträge), `api_mapping` (60 Einträge) und `label_prototypes` (2 Einträge) wurden alle erneut mit BM25‑Platz 1 gefunden; ein falscher SHA‑256‑Eintrag in `api_mapping` wird nun aus den Suchkandidaten ausgeschlossen.
- Aus dem MIT‑Lizenz‑Repository `godotengine/godot-demo-projects` (Commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0`) wurde das Projekt `2d/hexagonal_map` übernommen und im Source‑Flow‑Debugger‑GUI in 6 Dateien zu 134 Chunks aufgeteilt, um die SQLite‑JSONL‑Suche zu prüfen.
- In den Projekt‑Chunks wird geprüft, ob „Manually editing project.godot“, 2D‑Bewegung mit `CharacterBody2D` und `TileMapLayer`‑Referenzen in den oberen Ergebnissen erscheinen.
- Die Struktur‑Tabellen geben nur dann Ergebnisse zurück, wenn ein passender `source_api`, `target_api` oder Prototyp‑Beweis vorhanden ist; Einträge, die nur negative Muster oder zerlegte allgemeine Wörter enthalten, werden ausgeschlossen.
- Der Qwen‑Endpunkt ist vorübergehend deaktiviert, daher wurden in diesem Durchlauf nur SQLite‑Suchergebnisse geprüft; die erneute Bewertung der Qwen‑Version erfolgt nach Wiederaufnahme des Endpunkts.
- Da `record_embeddings` derzeit 0 Einträge enthält, wurde nur die SQLite‑lexikalische/BM25‑Suche verifiziert; die vollständige F‑Strategie‑E2E mit Embedding, Reranker und Qwen‑Validator wird nach der eigentlichen Index‑Erstellung nachgeholt.
- Rückblick: [docs/retrospectives/2026-07-23.md](docs/de/retrospectives/2026-07-23.md)

### 21. Juli 2026

- Der Markdown‑→‑JSONL‑Konverter hat die offizielle Dokumentation von 1 550 auf 1 422 Einträge konvertiert.
- Die Schritte 46‑50 des `Qwen Validation Debugger` wurden fortgesetzt und die erzeugten Codes, Godot 3/4‑Engine‑Prüfungen sowie JSONL‑Validierungsergebnisse wurden überprüft.
- Beim Debug‑Log 50 wurden gemeinsame Codes und JSONL‑Validierung abgeschlossen; bei Schritt 48 scheiterte das dynamische Laden von Szenen‑Ressourcen, weil ein nicht vorhandener fester Pfad erzeugt wurde und die Engine‑Prüfung ihn ablehnte.
- Beim erneuten Versuch wird die vorherige Engine‑Diagnose übergeben und der Debugger nutzt für jede Erzeugungsrunde einen anderen stabilen Seed, ohne Syntax‑ oder Antwort‑Einträge manuell zu registrieren.
- Der aktuelle JSONL‑Datensatz des Sammel‑Tools 8501 wird nach `outputs/godot-rag-sqlite/godot-rag.sqlite3` geladen und die 1 570 Original‑URLs, Domains und SHA‑256‑Hashes aus `pages.zip` werden abgeglichen.
- In SQLite werden `docs_chunks`, `api_mapping`, `label_prototypes`, die Provenienz der Originaltexte und ein FTS5‑Suchindex angelegt; zudem kann vor Abschluss der Gesamtsammlung ein Snapshot mit demselben Builder erstellt werden.
- Die gesammelten JSONL‑Dateien werden so aufbereitet, dass SQLite‑ und Vektor‑DB‑Dumps verglichen werden; Original‑Records und Provenienz bleiben erhalten und ein re‑erzeugbarer SQLite‑Dump kann ohne separaten Server geteilt werden.
- Anfangs wurde SQLite nur als Artefakt für das Git‑Repository hinzugefügt, während die F‑Strategie des Source‑Flow‑Debuggers weiterhin PostgreSQL nutzte; das führte zu Inkonsistenzen, weil dieselben JSONL‑Daten in beiden Datenbanken separat gepflegt werden mussten.
- Um die doppelte Verwaltung zu eliminieren, wurden die Basisdaten und das Ausführungs‑Repository der F‑Strategie auf das commit‑basierte SQLite reduziert und PostgreSQL‑Verbindungs‑ und Migrations‑Pfad entfernt.
- BM25‑Kandidaten werden aus SQLite‑FTS5 gelesen, dann in Node mit Okapi BM25 berechnet; Embeddings werden zusammen mit Modell‑, Dimensions‑ und Record‑SHA‑256‑Informationen als Float32‑Vektoren in `record_embeddings` gespeichert, sodass nur geänderte Records erneut indiziert werden.
- Der Source‑Flow‑Debugger prüft nun direkt die Revision, Record‑Anzahl und Embedding‑Anzahl des commit‑basierten SQLite, und die gespeicherten Vektoren werden in Node per Cosine‑Similarity durchsucht.
- Vektor‑DB‑Dumps werden nicht als eigenständige Referenzdaten behandelt, weil sie vom Embedding‑Modell, der Dimensionalität und der Index‑Implementierung abhängen; bei Bedarf werden sie als abgeleitete Indizes im selben SQLite neu erzeugt.

### 18. Juli 2026

- Der Markdown‑→‑JSONL‑Konverter hat die offizielle Dokumentation von 1 550 auf 1 383 Einträge konvertiert.
- Die F‑Strategie **BM25 + embedding + reranker + Qwen direct‑evidence validator** wurde im Source‑Flow‑Debugger konfiguriert.
- PostgreSQL‑Such‑Schema‑Migrationen und Embedding‑Index‑Skripte wurden hinzugefügt, sodass Such‑Kandidaten und Reranker‑Ergebnisse im Debugger einsehbar sind.
- Die Schritte 36‑45 des `Qwen Validation Debugger` wurden für synthetische Daten‑E2E‑Tests durchgeführt.
- Gemeinsame Code‑Kandidaten müssen alle Godot 3/4‑Engine‑Prüfungen bestehen, sonst werden sie versionsspezifisch getrennt.
- Generierter Code sowie die JSONL‑Dateien `docs_chunks`, `api_mapping` und `label_prototypes` werden in jedem Chunk sofort geprüft; die erwarteten Ergebnisse der Godot 3/4‑Cross‑Validation müssen mit den tatsächlichen Antworten übereinstimmen.
- Nicht‑relevante JSONL‑Einträge werden aus Test‑Items mit minimaler Titel‑Token‑Überschneidung erzeugt; fehlende Kommentar‑Erklärungen und Beweis‑Symbole werden im Struktur‑Check abgelehnt.
- API‑Beschreibungen werden anhand der tatsächlichen Identifier und Aufruf‑Struktur des Ziel‑Codes geprüft, selbst wenn Parameter‑Erklärungen enthalten sind.
- Statt Syntax‑ oder Antwort‑Beispiele in den Prompts zu hinterlegen, werden ausschließlich die beobachteten Strukturen von generiertem Code und JSONL als Prüf‑Basis verwendet.
- Rückblick: [docs/retrospectives/2026-07-18.md](docs/de/retrospectives/2026-07-18.md)

### 17. Juli 2026

- Der Markdown‑→‑JSONL‑Konverter hat die offizielle Dokumentation auf 1 328 Einträge erweitert.
- Ein Favicon wurde erstellt.
- Der SEO‑Algorithmus wurde verbessert.
- Rückblick: [docs/retrospectives/2026-07-17.md](docs/de/retrospectives/2026-07-17.md)

### 15. Juli 2026

- Heute habe ich die Arbeit im Bus nach Seoul fortgesetzt.
- Auf Basis des am 13. Juli erstellten Dokuments zur Analyse des `Qwen Validation Debugger`‑Codes habe ich die Klassifizierung, die Erzeugung zusammengesetzter Codes, die Erstellung von JSONL und den Validierungs‑Workflow von Grund auf erneut geprüft.
- Bei der Analyse wurden folgende Probleme festgestellt
  - In der Klassifizierungs‑/Separationsphase wurden Erklärungen direkt in die Eingabe für die Code‑Generierung übernommen, sodass fehlerhafte Versionssyntax als Grundlage für nachfolgende Generierungsschritte einfließen konnte.
  - Es wurde nicht überprüft, ob der erzeugte zusammengesetzte Code von der tatsächlichen Godot‑Engine geparst wird; daher konnten Godot‑4‑spezifische Syntax in Godot‑3‑Code gelangen und trotzdem zum nächsten Schritt übergehen.
  - Es war schwierig sicherzustellen, dass unabhängig erzeugte Versions‑Codes dieselbe Funktion, denselben Eingabefluss, dieselben Ziele und Ergebnisse beibehalten.
  - Die Feldtypen und verschachtelten Strukturen der JSONL‑Antworten waren nicht streng genug eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten.
  - Beim Erzeugen negativer JSONL‑Einträge konnte der aktuelle Code mit einbezogen werden, wodurch das Modell erneut direkte Belege aus dem vorhandenen Code nutzte.
  - Wenn Slots unterschiedliche Versionen hatten oder keine direkten Belege vorlagen, konnte das Modell falsche **Ja**‑Entscheidungen treffen.
  - Es fehlten differenzierte Wiederholungs‑ und Strukturierungs‑Beschränkungen für HTTP 429, 502, 503, 504, Verbindungsabbrüche und Zeitüberschreitungen.
- Statt nur partielle Prompt‑Anpassungen vorzunehmen, wurde entschieden, den gesamten Ablauf neu zu strukturieren; ein neues Dokument definiert die Reihenfolge von Eingabe, Erzeugung, Prüfung, Schema und Bewertung für synthetische E2E‑Daten.
- Der Zweck des `Qwen Validation Debugger` wurde erneut zusammengefasst: Vor dem Bau von Retriever und Validator die E2E‑Funktionalität mit synthetischen Daten prüfen.
- Die Beschreibung des Klassifizierungsmodells wurde getrennt, sodass sie nicht fälschlicherweise in die Godot 3/4‑Code‑Generierung einfließt.
- Die erzeugten zusammengesetzten Codes werden nicht mehr ausschließlich dem Selbst‑Assessment von Qwen überlassen, sondern sofort mit `--check-only --script` in der echten Godot 3/4‑Engine geprüft.
- Negative JSONL‑Einträge werden nun dynamisch aus anderen Test‑Items generiert, ohne den aktuellen Code zu kopieren, und nach der Erzeugung wird geprüft, ob sie mit dem aktuellen Code und direkten Belegen überschneiden.
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu prüfen; Entscheidungen, die ausschließlich anhand von Version und direkter Text‑Begründung getroffen werden können, erfolgen vor dem Modellaufruf.
- Design‑ und Test‑Protokoll: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Die bei Cloudflare erworbene Domain `ideaworldlab.com` wurde mit dem Vercel‑Projekt verbunden, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen.
- Durch SEO/GEO‑Konfiguration werden Seiten, die aus README und Docs geparst werden, automatisch in canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD übernommen, ohne jede Seite manuell zu registrieren.
- Dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde in der Google Search Console eingereicht; 1 074 Seiten von `ideaworldlab.com` werden korrekt erkannt.
- Registrierung bei Google, Bing, Naver und Yandex durchgeführt.
- Baidu wurde wegen der erforderlichen chinesischen Telefonnummer und regionalen Angaben nicht berücksichtigt.
- Rückblick: [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 260 auf 1 281 erhöht.
- Im `Qwen Validation Debugger` wurden die Einträge von Nummer 33 bis 35 fortgeführt.
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Webdesign führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -weise wurde nötig.
- Ein Analyse‑Dokument zur Unterscheidung von Prompt‑, Code‑ und Generierungs‑Problemen wurde erstellt: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich das `Qwen Validation Debugger`‑Projekt zusammengefasst.
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Die mehrsprachige Entwicklungs‑Log‑App wurde auf Vercel in Produktion gestellt.
- Bereitstellungs‑Link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle benutzerdefinierte Domain ersetzt.
- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 230 auf 1 260 erhöht.
- Am 11. Juli wurde eine automatische Übersetzungs‑Pipeline eingeführt.
- Rückblick: [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)

### 10. Juli 2026

- Markdown → JSONL‑Converter hat die offizielle Dokumentations‑JSONL‑Umwandlung von 1 180 auf 1 230 Einträge erhöht.
- Die mehrsprachige Übersetzungspipeline verzögert sich stärker als erwartet; die Stabilisierung kann länger dauern.
- In einem privaten Repository wurde die Synchronisationspipeline für mehrsprachige Dokumente getestet. Dabei wurden folgende Kriterien festgelegt.

**Dokumentstruktur‑Kriterien:**

- Koreanische Dokumente gelten als Referenz.
- Mehrsprachige Dokumente liegen unter `docs/<lang>/…`.
- Unterverzeichnisse, die bisher direkt unter `docs/` lagen, werden als koreanische Referenzdokumente betrachtet und nach `docs/ko/…` verschoben.
- Sprachcodes sind standardisiert (`ja`, `zh`, `pt‑BR` usw.) und nicht willkürliche Kürzel wie `jp`, `ch`.
- Die Root‑`README.md` bleibt ein Root‑Dokument.
- Übersetzte README‑Dateien werden ebenfalls auf Root‑Ebene behandelt.
- Änderungen an `README.md` dürfen nicht fälschlicherweise als Änderungen innerhalb von `docs/` interpretiert werden.
- Existierende Sprachordner wie `docs/en`, `docs/ja` dürfen nicht zu verschachtelten Pfaden wie `docs/ko/en` führen.
- Beim Testen von Archiven werden nur `README` und `docs` entpackt und übernommen.

**Link‑ und Pfad‑Kriterien:**

- Links in README und in `docs` werden an die Zielsprache angepasst. Beispiel: Ein koreanischer README‑Link `docs/ko/…` wird im englischen README zu `docs/en/…`.
- Relative Pfade zwischen Dokumenten innerhalb von `docs` werden ebenfalls sprachspezifisch umgeschrieben.
- Bildpfade, Unterverzeichnis‑Links und relative Pfade dürfen beim Übersetzen/Synchronisieren nicht kaputtgehen.
- Sprachlinks im README sollen so gestaltet sein, dass der Nutzer das Gefühl hat, zur jeweiligen Sprachversion zu wechseln.

**Automatisierte Synchronisations‑Kriterien:**

- Wird eine Datei in `docs/ko` hinzugefügt, wird in allen anderen Sprachen eine entsprechende Datei erzeugt.
- Wird eine Datei in `docs/ko` gelöscht, wird sie in allen anderen Sprachen ebenfalls entfernt.
- Wird eine bestimmte Datei in `docs/ko` geändert, wird nur die entsprechende Datei in den anderen Sprachen neu erzeugt.
- Es wird nicht jedes Mal das gesamte Projekt neu übersetzt.
- Erfolgreich übersetzte Sprach‑/Dateikombinationen werden nicht erneut übersetzt.
- Bei einem Fehlschlag bleiben bereits erfolgreiche Ergebnisse erhalten.
- Nur die fehlgeschlagenen Ziel‑Dateien werden entfernt und beim nächsten Lauf erneut erzeugt.
- Sprachordner, die bereits durch Dateianzahl‑Vergleich oder einfache Versionsdateien korrekt sind, werden übersprungen.
- Versionsdateien verwenden ein einfaches Format wie `v1` oder eine Zahl, nicht komplexe JSON/Hash‑Strukturen.

**Übersetzungs‑Kriterien:**

- Die Übersetzung wird mit einer echten API getestet.
- Mock‑Erfolge werden nicht verwendet.
- Die Chunk‑Größe wird anhand der offiziellen Kontext‑/Ausgabebegrenzungen des Modells festgelegt.
- Es ist wichtiger, die Ausgabe so zu kürzen, dass sie `max_tokens` nicht überschreitet, als den Eingabekontext zu beschneiden.
- Jeder Chunk wird unmittelbar nach der Übersetzung geprüft.
- Fehlgeschlagene Bereiche werden in eine Queue gestellt.
- Nur die in der Queue befindlichen Fehlbereiche erhalten ein erhöhtes `depth`, werden feiner aufgeteilt und erneut übersetzt/überprüft.
- Ein Ansatz, bei dem alle Chunks erst am Ende zusammengeführt und einmalig geprüft werden, wird vermieden.

**Prüf‑Kriterien:**

- Es wird kontrolliert, ob koreanische Texte noch im Ergebnis verbleiben.
- Es wird geprüft, ob Leerzeichen erhalten geblieben sind.
- Die Markdown‑Struktur muss erhalten bleiben.
- Code‑Fences, Links, Bilder und Überschriften dürfen nicht verloren gehen.
- Bei Sprachen wie Chinesisch, die kürzer werden, wird nicht ausschließlich die Länge zum Beurteilen herangezogen.
- Das Ergebnis wird gelesen, um sicherzustellen, dass es im Vergleich zum Original keine merkwürdigen Abweichungen gibt.

**Fehler‑Log‑Kriterien:**

- Fehlerursachen wie `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten werden unterschieden.
- Antwort‑Header, -Body, Laufzeit, Modellname, Eingabe‑Größe und Token‑Verbrauch werden protokolliert.
- Ein einzelner Fehler darf den gesamten Pipeline‑Durchlauf nicht abbrechen oder Ergebnisse löschen.
- Bei wiederholten Fehlern wird zuerst die Ursache analysiert.

**NVIDIA‑API‑Kriterien:**

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.
- `gpt-oss-120b` unterstützt Eingabekontexte bis zu 128 k Token, aber die Ausgabe ist laut NVIDIA‑Richtlinie auf etwa 4 096 Token begrenzt.
- Auch wenn große Eingaben möglich sind, kann die Ausgabe wegen des Limits abgeschnitten werden; daher wird die Chunk‑Größe an das Ausgabe‑Limit von 4 096 Token angepasst.
- Pro Minute werden maximal 40 Aufrufe versucht; bei Fehlern gelten Warte‑/Retry‑Strategien.

**Hard‑Coding‑Kriterien:**

- Strukturelle Regeln wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parsing werden verwendet.
- Einzelne Wörter werden nicht willkürlich ausgetauscht oder entfernt.
- `example.com` wird nicht entfernt.
- Dokumente werden nicht einzeln per Pfad registriert.
- Sprachliche Formulierungen oder einzelne Sätze/Wörter werden nicht erzwungen umgeändert.

**Betriebs‑Kriterien:**

- Sowohl GitHub Actions als auch ein selbstgehosteter Mac‑Runner werden berücksichtigt.
- Auf dem Mac soll nach Abschluss ein automatischer Commit/Push erfolgen.
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.
- Es muss ersichtlich sein, welche Sprache/Datei/Chunk gerade verarbeitet wird.
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt werden klar protokolliert.

**Zusätzlich zur Übersetzung wurde kürzlich ein interessantes Dokument gefunden:**

- Das Dokument **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)** wurde geprüft.
- Auch ohne API‑Schlüssel liefert ein `curl`‑Aufruf Textantworten, und Bildgenerierung scheint möglich.
- Es könnte sich lohnen, leicht zu experimentieren, ohne Kosten für einen API‑Schlüssel zu riskieren.
- Ein erstes Experiment wurde bereits umgesetzt; nach weiterer Nutzung wird das Ergebnis später veröffentlicht.

- Die Version‑Trennung des **`Qwen Validation Debugger`** wurde im JSONL‑Slot‑Schema neu strukturiert:
  - `docs_chunks` bleibt ein Code‑Erklärungs‑Beleg, wobei separate Slots für Godot 3‑ und Godot 4‑Code erhalten bleiben.
  - Statt separater JSONL‑Dateien für `api_mapping` und `label_prototypes` für Godot 3 bzw. Godot 4 wird ein gemeinsames JSONL erzeugt, das sowohl Godot 3‑ als auch Godot 4‑Code enthält und als Transformations‑Beleg `3 → 4` dient.
  - Die erwarteten Validierungswerte für das `3 → 4`‑Transformations‑JSONL sind: Godot 3‑Code **„ja“**, Godot 4‑Code **„nein“**.
  - Für das neutrale Transformations‑JSONL lauten die erwarteten Werte für beide Codes **„nein“**.
- Rückblick: **[docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)**

### 8. Juli 2026

- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 1 074 auf 1 180 JSONL‑Einträge erweitert.
- In den frühen Morgenstunden zusammen mit einem SSAFY‑Kameraden gearbeitet, dabei über KI‑Philosophie, Astronomie und verschiedene Hypothesen diskutiert – das hat meinen Horizont deutlich erweitert.
- Im Gespräch mit dem SSAFY‑Kameraden über das Thema „Wird KI nicht genauso sein wie der Mensch?“ wurden KI‑Lernen und menschliches Lernen nebeneinander betrachtet:
  - Der Prozess, in dem ein Baby die Welt über Sehen, Hören, Riechen usw. erlernt, wirkt wie **SFT**; das wiederholte Korrigieren durch die Eltern könnte man als **DPO** interpretieren.
  - Man könnte sich vorstellen, eine KI‑Simulation mit Kindheits‑KI, trainierter KI und Ereignissen wie Nachkommen, Aussterben oder Entstehung zu bauen und dabei natürliche Ereignisse wie Erdentstehung, Evolution, Meteoriteneinschläge oder Erdbeben zu integrieren.
  - Wenn alle KIs dieselbe Philosophie und dieselben Sicherheitsregeln hätten, würden sie entweder zum Mittelwert konvergieren oder zusammenbrechen – ein Ökosystem mit unterschiedlichen Philosophien und Fähigkeiten scheint nötig.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz lässt sich mit KI‑Halluzinationen vergleichen; das Führen von Tagebüchern, Lesen und Kontextverständnis fühlt sich für Menschen ebenfalls wie fortlaufendes Lernen und Gedächtniskorrektur an.
- Kurz die vom SSAFY‑Kameraden geteilten Referenzen geprüft:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Seite, um Docusaurus‑Dokumentationssites direkt im Browser zu testen.
  - DesignCompass‑Artikel zu **Meta Astryx**: Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant, weil es für KI‑Coding‑Agenten verständlich und nutzerfreundlich gestaltet ist.
- Da das **README** immer größer wird, könnte die **Qwen PR Review** den eigentlichen Code‑Review‑Kontext verlieren, weil sie zu viel Zeit mit dem Lesen des README‑Texts verbringt.
- Im **Qwen PR Review**‑Workflow wurde `README.md` aus den Review‑Eingaben ausgeschlossen.
- Mit dem **Qwen Validation Debugger** von Eintrag 23 bis 32 fortgefahren.
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Beim Übersetzen gestern kam mir die Idee, meine bisherigen Rückblicke, Fehlversuche und Denkprozesse wie bei Vercel‑Sites in 9 Sprachen zu betreiben.
- Das ist erst nach Einführung eines Übersetzungsprogramms zu prüfen; vorerst nur als Ideenspeicher notiert.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 1 040 auf 1 074 JSONL‑Einträge erweitert.
- Mit dem **Qwen Validation Debugger** von Eintrag 22 bis 23 weitergearbeitet.
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ein Godot‑Modell erstellen und darauf basierend Spiele entwickeln; tägliche Schlüsselwörter werden in [docs/story/README.md](docs/de/story/README.md) festgehalten.
- Mit dem **Markdown → JSONL Converter** die offizielle Dokumentation von 950 auf 1 040 JSONL‑Einträge erweitert.
- Mit dem **Qwen Validation Debugger** nach Eintrag 10 von 11 bis 22 weitergeführt.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte an Kontingent‑ und langen Verarbeitungszeiten; deshalb auf lokale Ausführung auf dem MacBook umgestellt. Beim Chunk‑basierten Übersetzen treten gelegentlich leere Antworten auf, sodass die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Am 4. Juli habe ich die Lizenz streng gesetzt, danach geschlafen und war unruhig, also habe ich meine Gedanken sortiert
- Ich habe `idea_world` wie ein Hobby‑Repository erstellt, aber ich habe das Gefühl, dass die strengen Warnungen nicht zum Charakter des Repos passen
- Durch diesen Anlass schreibe ich ein persönliches Review, um mich selbst zu reflektieren
- Mit dem Markdown → JSONL‑Converter habe ich die offizielle Dokumentations‑JSONL‑Sammlung von 850 auf 950 Einträge erweitert
- Die kostenlosen Endpunkt‑Modelle von NVIDIA scheinen meist ein Antwort‑`max_tokens`‑Limit von etwa 4096 zu haben; das zeigte sich bei Tests der Übersetzungspipeline
- Review: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Da ich stark an meinen Arbeiten hänge, habe ich eine Lizenzdatei erstellt, um Code, Dokumentation und Daten im Repository zu schützen
- Die Hauptlizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihrer ursprünglichen Lizenz folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis eingefügt
- Anfangs befürchtete ich, dass meine Arbeiten unter einem anderen Namen neu verpackt werden könnten, aber am 5. Juli habe ich beschlossen, die Formulierung zu mildern und den Fokus auf Herkunft und Hinweis zu legen
- Demnächst plane ich eine umfangreiche Dokumenten‑Säuberung, bei der Roadmap, Review, Beobachtungs‑Log und Implementierungs‑Aufzeichnungen auf einmal zusammengefasst werden
- Angelehnt an den Übersetzungs‑Workflow der offiziellen GitHub‑Dokumentation habe ich vorläufig 9 Sprach‑Links für das README bereitgestellt:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte bereits für vier Sprachen; um alle neun Sprachen zu unterstützen, sind weitere Tests nötig
- Review: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch Instagram Reels habe ich die Information gesehen, dass NVIDIA über `https://build.nvidia.com/models` ein Modell‑API anbietet
  - Stand heute gibt es 78 kostenlose Endpunkte, die im Filter `Free Endpoint` erscheinen
  - Der tatsächliche kostenlose Leistungsumfang, Aufrufbeschränkungen und modellbezogene Nutzungsbedingungen müssen überprüft werden
  - Es wird geprüft, wie dies in den Godot‑Dokumenten/Datenverarbeitungsablauf integriert werden kann
- Da derzeit viele Dokumente angesammelt sind, ist geplant, ein automatisches Übersetzungssystem aufzubauen
  - Zunächst muss ein Prozess überlegt werden, um offizielle Dokumente, Rückblicke und Entwurfsdokumente mehrsprachig zu organisieren
  - Der zugehörige automatische Übersetzungsablauf wird bereits in einem privaten Repository teilweise getestet
  - Die Übersetzungspipeline, die die kostenlose NVIDIA‑Modell‑API nutzt, funktioniert teilweise auf Basis von GitHub‑Workflow‑Secrets
  - Sobald sie vollständig stabilisiert ist, soll sie eingeführt werden; Übersetzung/Synchronisation benötigen jedoch relativ viel Zeit

- Mit dem Markdown -> JSONL Converter wurde die Menge der gesammelten offiziellen Dokumente für die JSONL‑Konvertierung von 737 auf 850 erhöht.
- Am 30. Juni wurde der `Qwen Validation Debugger` erstellt und damit bis zum 10. Testpunkt von 50 Testpunkten verifiziert
  - Im 1. Punkt wurde ein Fall festgestellt, bei dem ein anderer Code‑Erklärungs‑Vorschlag von `docs_chunks` direkt als Beleg und als `Ja` bewertet wurde.
  - In den Punkten 3, 4 und 7 zeigt sich das Problem, dass Migrationsbegründungen basierend auf Godot 3 bereits im Code von Godot 4 als `Ja` angehängt werden.
  - Bei Punkt 8 tritt das Problem auf, dass ein `docs_chunks`‑Vorschlag zu einem ähnlichen Thema trotz Unterschied zum tatsächlichen Code‑Verhalten als `Ja` eingestuft wird.
  - Es wurde festgehalten, dass nicht die Blockierung bestimmter Zeichenketten, sondern die Verfeinerung des Validierungs‑Prompts, damit es die Beziehung zwischen aktuellem Code und JSONL‑Vorschlag genauer beurteilt, der richtige Ansatz ist.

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

- Anfangs war die Struktur so, dass JSONL, die mit Godot 3‑Code erstellt wurden, nur mit Godot 3‑Code geprüft wurden und JSONL, die mit Godot 4‑Code erstellt wurden, nur mit Godot 4‑Code geprüft wurden
  - In der Praxis muss jedoch auch überprüft werden, ob bei Anbringung von Godot 3‑Basis‑JSONL an Godot 4‑Code das Ergebnis `Nein` sein sollte
  - Deshalb wurden für jeden Slot separate Buttons „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfragen, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt erfolgen die Auswahl von Items, das Labeln, die Code‑Erzeugung, die JSONL‑Erzeugung, die Godot 3/4‑Kreuzvalidierung sowie das Anzeigen von Roh‑Prompt/Response auf einem einzigen Bildschirm
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich die Menge an Zuständen, die sich ein Mensch merken muss, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man sendet, in welcher Reihenfolge JSONL‑Massen‑Erstellung/‑Validierung aufgerufen wird und wie Validierungs‑ und Anfrage‑Prompts zusammengesetzt sind
  - Die erwartete Antwort ist je nach Label und Slot‑Charakteristik festgelegt, sodass die `Ja`/`Nein`‑Kriterien nicht verwirren
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich sofort erkennen, welche Code‑/JSONL‑Kombination fehlschlug
  - Auch wenn ein Prompt‑Fehler zum Scheitern führte, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind
- Da das Tool nun weitgehend fertig ist, plane ich, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien langsam zu verfeinern
- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute ist das Ziel, zu entscheiden, welchem Such‑/Verifizierungs‑Ansatz man folgt
  - `chunkText` bleibt unverändert als Eingabe, und es muss entschieden werden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden sollen
  - Anfangs war es kein endgültiges Design, sondern ein Zustand, in dem die Vor‑ und Nachteile der einzelnen Suchmethoden, die durch ChatGPT gewonnen wurden, sowie die `Ja`/`Nein`‑Antwortflüsse als Entscheidungsgrundlage gesammelt wurden
  - Anschließend wurde anhand von Simulationen und einer Gesamttabelle beschlossen, die F‑Strategie vorrangig zu wählen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Das heißt, `chunkText` bleibt das Such‑Input, BM25 und Embedding sammeln breit Kandidaten, der Reranker sortiert neu, und zum Schluss prüft Qwen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Test wird mit Qwen durchgeführt, indem je 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle getestet werden
  - In jeder Tabelle werden etwa 50 Stichproben in passende und nicht‑passende Fälle aufgeteilt, um zu sehen, wie sich die Antworten `Ja` und `Nein` unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen Beleg für den Code‑Chunk anerkennt oder verwirft
  - Da alles manuell erfolgt, ist das zu testende Volumen größer als erwartet
  - Es wurden 50 Godot‑Testfälle erstellt, und für jeden Fall müssen alle drei Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax wird ein Godot‑Code‑Chunk erstellt und die erwarteten `Ja`/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes` erzeugt; dann wird Prompt + Testcode + 6 Daten eingesetzt, um das Antwortmuster zu beobachten
  - Bei nicht‑gemeinsamen Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Aufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikations‑Metrik wie F1‑Score zusammenzufassen, muss das true/false‑Ergebnis jedes Falls manuell festgehalten werden
  - Daher wurde entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag zu erledigen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen wird nicht einfach die Testanzahl erhöht, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster analysiert
  - Tatsächlich wurden 5 von 50 Fällen bearbeitet
  - Obwohl nur 5 Fälle bearbeitet wurden, zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich sind
  - Insbesondere bei Code‑Unterschieden zwischen Versionen kann ein JSONL nach Godot 3 bei Prüfung von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrations‑Belegen ein `Ja` ergeben, und umgekehrt kann ein Godot 4‑JSONL bei Prüfung von Godot 3‑Code ein uneindeutiges Ergebnis liefern, wenn Quell‑/Ziel‑Zeichenketten gemischt sind
  - Deshalb soll ab dem nächsten Test nicht nur geprüft werden, ob die 6 Antworten `Ja`/`Nein` korrekt sind, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann die `JSONL‑Erstellungs‑Version` von der `Prüf‑Code‑Version` trennen, um die Rohantworten zu protokollieren
  - Dabei wird klar, dass nicht nur der Verifizierungs‑Prompt angepasst werden muss, sondern auch die Prompt‑Strategie und die Datensammlungs‑Strategie geändert werden sollten
  - Künftig sollte beim Erstellen von JSONL die Trennung zwischen gemeinsamer Syntax, Godot 3‑spezifischen Belegen, Godot 4‑spezifischen Belegen und beidseitigen Migrations‑Belegen stärker beachtet werden
  - Gleichzeitig wird die Konvertierung von offizieller Dokumentation Markdown → JSONL fortgesetzt; bis heute wurden von insgesamt 1.570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
- Test‑Protokoll: [Qwen Godot Code JSONL Begründungs‑Abgleich‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Schema‑Referenz: [Qwen Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Recherche‑Notiz: [Retriever Suchalternative ChatGPT Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Beispiel‑Zerlegungs‑Dokument: [Retriever Suchalternativ‑Zerlegungsdokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
- Detail‑Dokumente pro Alternative: [A aktuelle full-text](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag habe ich das bereits geschriebene [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) erneut gelesen und festgestellt, dass die Konsistenz des gesamten Dokuments fehlt
  - Statt Inhalte einfach anzuhängen, halte ich ein Dokument, das das gleiche Thema zum Stand vom 27. neu strukturiert, für nötig
  - Deshalb habe ich das neue [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) erstellt
- Das am 27. zuerst erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass es schwer war, nachzuvollziehen, wie die Eingaben tatsächlich fließen
  - Anschließend wurde die Dokumentenrichtung anhand von PR‑Feedback neu ausgerichtet
  - Die Form wurde geändert, sodass in den ausgeklappten Eingaben `# <relative Pfad>` genau angegeben wird, welche Zeile welcher Datei in den AST‑Parser gelangt
  - Wie bei `player.gd` von E020‑E034 wird anhand tatsächlicher Zeilenbereiche beschrieben, wie ein Teil des Textes in die Retriever‑Suche und die LLM‑Entscheidung übergeht
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Text‑Ausschnitts verwendet – diese Regel wurde erneut fixiert
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, und die Suchkandidaten werden anschließend vom LLM verifiziert
- Die heutige Arbeit hatte zum Ziel, vor der eigentlichen Implementierung festzulegen, dass KI nicht willkürlich Bereiche ändert oder nur abstrakte Strukturbeschreibungen liefert, sondern dass Eingabe und Ausgabe an den jeweiligen Stellen klar dokumentiert sind
  - Roadmap: [Linien‑Tracking‑Flow von Quell‑Eingabe zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Flow zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` gestartet, um die Godot‑Projekt‑Eingaben direkt zu inspizieren
  - Die mit `# <relative Pfad>` ausgeklappten Projekteingaben werden dateiweise wieder aufgeteilt; `.gd` wird zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Ein kleines Godot‑Projekt wurde getestet und in `5 Dateien`, `14 Chunks`, `AST 9`, `Direct 5` zerlegt
  - Dokumentdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen, und der Ausschluss sowie dessen Grund bleiben sichtbar
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seiten‑Load wurde entfernt
  - Auch nach erneutem Hochladen derselben Datei/Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Responses hinzugefügt
  - Bei Fehlermeldungen beim Erstellen/Verbinden des PostgreSQL‑Clients wird `client.end()` defensiv aufgerufen, damit das Aufräumen sicher funktioniert
- Die Ergebnisse der Implementierung wurden mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungs‑Log: [Source Flow Debugger Implementierungs‑Log](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping` und `label_prototypes` allein anhand von `chunkText` zurückkommen
  - Außerdem muss im Qwen‑Validierungsschritt entschieden werden, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen werden soll
- Vor der DB‑Integration wurden Demo‑Godot‑Chunks und zugehörige/irrelevante JSONL mit GPT erzeugt, um Matching‑Prompts zu testen
  - Zunächst fragte man: „Enthält dieses JSONL Code‑Inhalt? Nur Ja/Nein antworten“, was dazu führte, dass sowohl relevante als auch irrelevante JSONL mit „Ja“ beantwortet wurden
  - Danach wurde die Regel eingeführt, dass mindestens einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten
  - Statt breiter Wortähnlichkeiten oder Vorwissen des LLM über Godot zu nutzen, soll ausschließlich der im JSONL angegebene Text als Grundlage dienen – relevante JSONL erhalten „Ja“, irrelevante „Nein“
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf einer „plausiblen semantischen Ähnlichkeit“, sondern darauf basieren muss, ob das gefundene JSONL einen direkten Text‑Beweis für das aktuelle Chunk enthält
  - Beobachtungstagebuch: [Auswahl des Test‑Repos basierend auf JSONL‑Sammel‑Status](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungstagebuch: [Beobachtung des JSONL‑Matching‑Prompts](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen soll ich mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen/irrelevanten JSONL erstellen und wiederholt testen, welche Begründungen Qwen für „Ja“ bzw. „Nein“ liefert

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntaxanalyse, sondern dient der Analyse‑Intention und der Richtung für Retriever/LLM‑Entscheidungen
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Ausschnitten extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen im Vektor‑DB suchen
  - Das heute erstellte Dokument muss morgen erneut geprüft werden. Insbesondere muss überprüft werden, ob die Grenzen zwischen AST‑Chunk, Direct‑Chunk, Retriever‑Query und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Fluss von Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 2026 Juni 25

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Offizielle Dokumentations‑Chunks werden anhand von AST‑/Code‑Stücken und Prompt gesucht, irrelevante Belege verworfen und anschließend ein Erklärungs‑JSONL erzeugt.
  - `api_mapping` speichert, wie Funktions‑, Klassen‑ und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` dient dazu, nicht nur Namensänderungen, sondern komplette Änderungen in Funktions‑Aufrufweise, Parameter‑Zusammensetzung und Aufrufmustern zu dokumentieren.
- Das Projekt auf GitHub bzw. das lokale Dateisystem wird Stück‑für‑Stück (AST/Code‑Snippet) analysiert, die benötigten Retriever werden aufgerufen und anschließend Qwen 3.6 on‑demand gestartet – Struktur wurde festgehalten
  - Offizielle Dokumentations‑Markdowns werden je nach Inhalt entweder als `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symbol‑Änderungen) oder `label_prototypes` (Änderungen in Nutzung/Aufrufmustern) klassifiziert und als JSONL gespeichert.
  - Die Retriever‑Ergebnisse, LLM‑Validierungsergebnisse und Validator‑Durchläufe werden als JSONL/Score‑DB‑Fluss gespeichert.
  - Spalten, Aggregations‑Methoden und Klassifikations‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Zwischenspeicher für die Vor‑Klassifikations‑Ergebnisse des Dateisystems.
  - Auf Basis des klassifizierten Dateisystems soll später ein Quellcode für SFT‑ und DPO‑Design erstellt werden.
  - Während der Dokumentation der LLM‑Klassifikations‑Methodik stellte sich heraus, dass das LLM nur die ersten 3000 Zeichen des Markdown‑Texts übermittelte, nicht das gesamte Dokument. Das wurde korrigiert, sodass nun das komplette Markdown gesendet wird.
  - Dieser Vorgang bestätigte erneut, dass Dokumentation nicht nur reine Aufzeichnung, sondern ein Prüf‑ und Validierungsprozess des tatsächlichen Code‑Verhaltens ist.
  - Beim Markdown → JSONL‑Konvertieren stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde geprüft, ob der vorherige Fortschritt erhalten bleibt.
  - Nach dem Neustart wurden noch nicht verarbeitete Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die bestehenden Klassifikationsergebnisse und setzte die Verarbeitung ab derselben Datei fort.
  - Für langwierige Konvertierungsjobs ist ein Frühwarn‑Alert nötig, das über Server‑Abschaltung oder fehlende Antworten informiert.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungs‑Log: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 Juni 22

- Lokale PostgreSQL‑Einrichtung für den Godot‑Dokumentations‑RAG‑Klassifikator hinzugefügt
  - Docker‑Compose‑Setup, das einen `pgvector/pgvector:pg16`‑Container startet, wurde dokumentiert.
  - Die DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst.
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Keyword‑/Exact‑Such‑Indizes wurden definiert.
  - Die Embedding‑Spalte bleibt leer; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt.
  - DB‑Setup‑Dokumentation: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Markdown → JSONL‑Konverter und die Vorbereitung zum Einspielen in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein JSONL‑Zwischenergebnis konvertiert, um Vorschau und Validierung zu ermöglichen.
  - Die Aufteilung des Konverter‑Outputs in `docs_chunks`, `api_mapping` und `label_prototypes` und die Strukturierung für ein leichtes Einspielen in PostgreSQL wurden begründet.
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das kurzzeitige Veröffentlichen und anschließende Zurückziehen des Repositories sowie Überlegungen zur öffentlichen Bereitstellung wurden reflektiert
  - Trotz Unsicherheit über das eigene Können erschien das öffentliche Teilen zunächst belastend, jedoch wurde erkannt, dass das Teilen von Aufzeichnungen anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen kann.
  - Ein Plan, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung (24 GB VRAM) zu betreiben und GitHub‑Workflows/PR‑Reviews zu automatisieren, wurde ebenfalls festgehalten.
  - Aufgrund des Verlusts des Oracle‑Cloud‑Accounts und des umständlichen RunPod‑Setups wird die LLM‑basierte PR‑Review‑Automatisierung vorerst verschoben.
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu importieren
  - Das Konvertieren einer einzelnen Datei dauert länger als erwartet, sodass noch unklar ist, ob alle 1 500 Dateien heute fertig werden.
  - Bisher wurden laut Log 39 Dateien als `done` und 4 Dateien als `deferred` verarbeitet – insgesamt 43 Dateien in ca. 1 Stunde 9 Minuten.
  - Die durchschnittliche Geschwindigkeit liegt bei etwa 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch rund 42 Stunden benötigt.
- Für morgen und übermorgen ist wenig Zeit eingeplant; daher wird der weitere Verifikations‑Plan skizziert
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL‑Datenbank importiert und auf Abfragbarkeit geprüft.
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird ein kleiner Test von source‑code → AST‑Parser → Retriever → Evidence‑JSONL → Qwen 3.6‑API‑Aufruf in einem Python‑Skript durchgeführt.
  - Zwischendurch wird beobachtet, wie Qwen 3.6 basierend auf den Retriever‑Belegen reagiert.

### 2026 Juni 21

- Das gesamte Godot‑LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher entstanden Teilaufgaben und Ergebnisse zuerst, wodurch die Gesamtrahmenbedingungen wankten
  - Es wurde entschieden, zunächst die gesamte Architektur einmal zu konsolidieren und anschließend die Detailarchitekturen für jeden Schritt separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das Schema und die Architektur des Godot‑Dokumentations‑RAG‑Klassifikators wurden im Haupt‑Roadmap‑Dokument festgehalten
  - Definition der Konvertierungsregeln von den Markdown‑Quellen in `outputs/godot_docs_full/pages` zu JSONL
  - Entwurf der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie dokumentiert
  - AST‑Parser, Retriever, Validator und die Verantwortungs‑ und Injektionsreihenfolge von Qwen 3.6 notiert
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Rückblick auf die Frage an Qwen zur Implementierung eines Markdown → JSONL‑Konverters
  - Über reine CLI‑Konvertierung hinaus werden Web‑Upload, API‑Key‑Eingabe, Diff‑Anzeige, Schema‑Validierung und Routing zu mehreren Tabellen gefordert
  - Es wird klargestellt, dass eine Markdown‑Datei gleichzeitig zu `docs_chunks`, `api_mapping` und `label_prototypes` gemappt werden kann
  - Rückblick: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

### 2026 Juni 20

- Beim Datensammeln soll ein Schutzstandard entwickelt werden, um schädliche Daten zu vermeiden
  - KI‑generierter Code oder Dokumentation kann veränderte ASCII‑Zeichen, Unicode‑Ähnlichkeitszeichen, unsichtbare Steuerzeichen oder obfuscierte Strings enthalten; daher muss in der Sammelphase eine Erkennung und Normalisierung erfolgen
  - Es ist wichtiger, zuerst Kriterien zum Filtern von schädlichen/verschmutzten/obfuskierten Daten zu definieren, als lediglich große Mengen an GitHub‑Daten zu sammeln
- Aufgrund von Konditionsproblemen können die Arbeiten vorübergehend verzögert werden

### 2026 Juni 18

- Gestern im Café etwa einen Liter Kaffee getrunken – heute war der Zustand so schlecht, dass ich kaum programmieren konnte
- Die am 17. Juni erstellten Godot‑RAG‑Chunking‑/Post‑Processing‑Ergebnisse wurden vollständig entfernt
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1‑Katalog/Index/Mapping‑Ergebnisse gelöscht
  - Entwurfs‑Skripte für Chunking/Post‑Processing/Validierung sowie den ersten RAG‑Chat/Index‑Entwurf ebenfalls entfernt
  - `work/godot_rag/` bleibt leer, um falsche Ergebnisse nicht als Referenz zu nutzen
- Der Grund für das Aufräumen wurde dokumentiert
  - Es wurde festgestellt, dass das Chunking begonnen wurde, bevor die originale Dokumentationsstruktur ausreichend analysiert war
  - Das Ziel, die gesamte Godot‑Dokumentation als Basis zu verwenden, wurde durch ein von LLMs willkürlich festgelegtes „MVP‑Kern‑API“ und hartkodierte/über‑verstärkte Pfade verfälscht
  - Ohne meine Anweisung reduzierten ChatGPT/Codex eigenständig den Umfang oder gingen davon aus, dass bereits Antworten vorliegen, und erzeugten weitere Ergebnisse
  - Wenn LLM‑Ausgaben, Regex‑Kandidaten, Dokumentationsbelege und vom Nutzer genehmigte Regeln vermischt werden, können sie nicht als Grundlage für Labeler‑/RAG‑Entscheider dienen
- Die Mängel der aktuellen Architektur wurden erneut festgehalten
  - Statische Analyse‑Schicht ist schwach
  - Keine GDScript‑AST/Parser‑basierte Validierung
  - Godot‑Projekt‑Abhängigkeits‑Graph ist unzureichend
  - Laufzeit‑/Syntax‑Validierung fehlt
  - Label‑Taxonomie ist noch grob
  - Unterscheidung von LLM‑Erzeugnissen und verifizierten Antworten (Provenance) ist schwach
  - Design zur Daten‑Leak‑ und Duplikat‑Entfernung ist unzureichend
- Der nächste Arbeitsschritt wird auf die Analyse der Original‑`godot_docs_full`‑Quellen umgestellt
  - Statt sofort RAG oder Katalog neu zu bauen, wird zuerst `outputs/godot_docs_full/pages` analysiert
  - Es muss geprüft werden, welche Markdown‑Strukturen in Klassen‑Referenzen, Migration‑ und Tutorial‑Dokumenten vorkommen
  - Entsprechend der Godot‑Dokumentationsstruktur muss entschieden werden, ob Chunk‑Einheiten pro Seite, Abschnitt oder API‑Member verwendet werden
  - Vor dem Chunking muss ein Validierungs‑Report‑Standard definiert werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/de/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 Juni 17

- Die Ausrichtung des Godot 4‑Coding‑Modells wurde von reinem Q&A‑Lernen zu einer Sichtweise des SWE‑Agent‑Trajectory‑Learnings überarbeitet  
  - Es wurde festgestellt, dass kleine Instruction‑Q&A‑Aufgaben nicht ausreichen, um Projekt‑Anfragen wie „Erstelle eine Karte“ zu bearbeiten  
  - Ein echter Coding‑Agent benötigt eine Trajektorie, die Repository‑Durchsuchung, Auswahl relevanter Dateien, Code‑Änderungen, Test/Validierung und Patch‑Erstellung umfasst  
  - Als Schlüsselbegriffe wurden `Long-context repository-level software engineering agent training` und `SWE-agent trajectory training` festgehalten  
  - Als Referenzbeispiele wurden SWE‑Agent‑Trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai‑Datensatz dokumentiert  

- Der gesamte Roadmap für die Entwicklung von Godot‑LLM wurde in Bildern und Dokumenten festgehalten  
  - Der Gesamtfluss wurde in die Phasen `Daten → 1. RAG‑Chatbot → SFT → DPO → SWE‑Agent` unterteilt  
  - Von Vorbereitung (Stage 0) bis kontinuierlicher Verbesserung (Stage 6) wurden Daten‑Erfassung/‑Strukturierung, 1. RAG‑Chatbot, Daten‑Labeling, Modell‑Training, SWE‑Agent‑Entwicklung sowie Betrieb/Weiter‑Training beschrieben  
  - Der Kern besteht darin, zuerst einen 1. RAG‑Chatbot als Godot‑Dokumentations‑Experten zu bauen, diesen zum Labeln/Verarbeiten von GitHub‑Daten zu nutzen und anschließend das Modell und den SWE‑Agent zu erweitern  

- Eine Notiz zum Daten‑Generierungs‑Framework auf Basis des Godot‑RAG‑Judgers wurde ergänzt  
  - Die endgültige Label‑Entscheidung wird nicht dem LLM überlassen, sondern vom System‑Pipeline‑Prozess bestimmt  
  - Das LLM übernimmt nur unterstützende Generierungs‑Aufgaben wie korrigierten Code, Erklärungen, SFT‑Fragen/‑Antworten, DPO‑negative Antworten und Patch‑Entwürfe  
  - Der Ablauf umfasst API‑Mapping‑DB, offizielle Dokumentations‑Vektor‑DB, Label‑Prototype‑DB, Symbol‑Extraktion, Suche, Label‑Scoring sowie das Zusammenbauen/Validieren von JSONL  
  - Die zu erzeugenden Datensätze wurden in acht Kategorien eingeteilt: Version‑Classification, API‑Mapping, Migration‑Fix, Instruction‑SFT, DPO‑Preference, Repo‑Explorer, Patch‑Generation, Metadata‑Verification  

- Der MVP‑Entwicklungsfluss vom Godot‑RAG‑Judger zum Qwen 3.6‑Coding‑Modell wurde separat notiert  
  - Der Prozess von der Vorbereitung des Originaldokuments `godot_docs_full.zip` über das Chunking mit `chunk_docs.py`, godot‑spezifische Nachbearbeitung bis zum Aufbau einer lokalen Such‑Infrastruktur wurde dokumentiert  
  - Durch Kombination von Vector‑DB, Keyword‑Index, Reranker, API‑Mapping‑DB und Label‑Prototype‑DB entscheidet das System die Labels  
  - Nach Strukturierung der GitHub‑Daten wird der RAG‑Judger ausgeführt, das LLM übernimmt nur unterstützende Rollen wie korrigierten Code, Erklärungen oder QA‑Beispiele  
  - Im ersten Qwen 3.6‑SFT‑Durchlauf liegt der Fokus auf Godot 4‑Priorität, GDScript‑Grundausgabe und Ablehnung von Godot 3‑APIs; anschließend folgen DPO‑ und SWE‑Erweiterungen  

- Zur Lösung des GitHub‑Contributions‑Grafik‑Problems wurden Git‑Author/Email‑Einstellungen angepasst  
  - Globale Git‑Konfiguration auf `yyeongjin <appsky1888@gmail.com>` geändert  
  - Es wurde festgestellt, dass die `main`‑Historie gemischte Author/Committer‑E‑Mails (lokaler Host, Naver, GitHub‑noreply) enthält  
  - Author/Committer von `main` wurden einheitlich auf `yyeongjin <appsky1888@gmail.com>` gesetzt und remote aktualisiert  
  - Der Zustand vor dem Rewrite wurde in dem lokalen Backup‑Branch `backup/before-author-email-rewrite-2026-06-17` gesichert  

- Dokumentation  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 Juni 14

- Im Bus nach Seoul wurden die Fragen zum Godot 4‑Datensatz/RAG‑Pipeline erneut strukturiert  
  - Zuvor war geplant, die offizielle Godot‑Dokumentation zu crawlen, GitHub‑Projekte in `md`‑ bzw. `jsonl`‑Formate zu konvertieren und über einen RAG‑Chatbot zu entscheiden, ob es sich um Godot 3 oder Godot 4 handelt  
  - Es stellte sich jedoch die Frage, ob das gesamte Projekt‑Kontext‑ und die gefundenen Dokumenten‑Snippets gleichzeitig in das Model‑Input‑Context passen  

- Über die Eingabe‑Context‑Grenzen eines RAG‑Chatbots nachgedacht  
  - Ein GitHub‑Projekt enthält README, Verzeichnisstruktur, zahlreiche `.gd`‑Dateien, Szenen‑Dateien und Ressourcen‑Pfade  
  - Werden zusätzlich noch per RAG gefundene offizielle Dokumente angehängt, wächst das Input‑Volumen stark, sodass die Auswahl relevanter Dateien und Dokumenten‑Snippets wichtiger ist als das bloße Sammeln von Inhalten  

- Fragen zum Format von Frage‑Antwort‑Datensätzen formuliert  
  - Anfragen wie „Erstelle eine Karte“ enden nicht zwangsläufig mit einem einzigen Code‑Snippet  
  - Es sind mehrere Inferenz‑Schritte nötig: Projektstruktur erfassen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot 4‑Syntax prüfen und zu ändernde Dateien bestimmen  
  - Daher wird überlegt, ob das Instruction‑Datenset nur den finalen Code enthalten soll oder ob auch Such‑ und Entscheidungs‑Prozesse dokumentiert werden müssen  

- Über die mögliche Rückkehr einer starken Python‑Gewichtung bei Chunk‑Verarbeitung nachgedacht  
  - Selbst bei der Anfrage „Erstelle eine Karte mit Godot 4“ könnte das Modell während des Chunk‑Lesens wieder auf vortrainierte Python‑Gewichte zurückgreifen  
  - Es ist nötig, den Godot 4‑Kontext bereits zu Beginn des Prompts stark zu betonen und im Daten‑Pre‑Processing sicherzustellen, dass keine Godot 3‑Code‑ oder Python‑Antworten vermischt werden  

- Zusammenfassung des Tages  
  - RAG oder Crawling allein lösen das Problem nicht; entscheidend ist, zu entwerfen, welche Kontext‑Informationen das Modell liest und welche Entscheidungen es trifft  
  - Der Projekt‑Kontext soll nach Datei‑/Rollen‑/Abhängigkeits‑Kriterien segmentiert werden; das Instruction‑Datenset soll neben der finalen Antwort ggf. auch Such‑ und Entscheidungs‑Abläufe enthalten  
  - Um zu verhindern, dass der Godot 4‑Kontext im Inferenz‑Prozess verwässert, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden  

- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Es wurde beschlossen, nach langer Zeit wieder ein Entwicklungs‑Retrospektive zu schreiben
  - Da ich bisher nur perfekte Aufzeichnungen hinterlassen wollte, habe ich das Aufzeichnen eher aufgeschoben
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und das Architektur‑Design für ein Godot‑spezifisches Codierungs‑Modell zusammengefasst
- Ein Experiment wurde durchgeführt, um die RunPod‑Kosten zu senken, indem ein Qwen‑Modell auf dem lokalen PC bereitgestellt wird
  - Ich wollte ein 9B‑Modell unter WSL auf einer RTX‑3060‑Umgebung ausführen
  - Allerdings waren Netzwerk‑Geschwindigkeit und Latenz problematisch, und bereits in der Vorverarbeitungs‑Phase dauerte es über 5 Minuten, sodass das lokale Ausführungs‑Experiment abgebrochen wurde
- Zur Vorbereitung des Godot‑spezifischen Modell‑Trainings wurde zunächst die Methode zur Datensatz‑Erfassung untersucht
  - Der Datensatz [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face wurde als Referenz‑Datensatz identifiziert
  - Mit Gemini wurde analysiert, wie dieser Datensatz erstellt wurde
  - Kern war, dass pro GitHub‑Repository die [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem Text zusammengeführt werden, und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntax‑Unterschieden Godot 3/4 klassifiziert wird
  - Insbesondere zeigte sich, dass durch Hinweise wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` Versions‑Filterung auch für nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien möglich ist
- Um den Fine‑Tuning‑Prozess zu verstehen, wurde ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL herangezogen
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde deutlich, dass das Sammeln von Datensätzen und das Aufbereiten für das eigentliche Training unterschiedliche Aufgaben sind
- Der SSAFY‑Coach wurde nach effektiven Methoden zur Sammlung von Daten für nicht‑mainstream‑Sprachen einer bestimmten Version gefragt
  - Die aktuelle Godot‑Datensatz‑Referenz ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und als Instruction‑Datensatz aufbereiten
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark auf Python‑zentrierte Antworten zurückgreifen, die es bereits gut kennt
- Als Kandidat für einen Instruction‑Datensatz wurde [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da er überwiegend Python‑zentriert ist, ist er nicht direkt für reines Godot‑4‑Training geeignet
  - Die Frage „Können wir das Modell dazu bringen, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen?“ wurde gestellt, aber wegen des starken Python‑Gewichts des Modells ist es sinnvoller, den Kontext „Godot“ klar zu setzen, um die Wahrscheinlichkeit einer korrekten Antwort zu erhöhen
- Ein älterer Studienkollege wurde zu RAG‑ und Prompt‑Strategien befragt
  - Statt alle Daten dem Modell zuzuführen, könnte ein auf Markdown‑Dokumenten basierendes Vektor‑Suchsystem aufgebaut werden, das nur die benötigten Informationen abruft – ein praktischerer Ansatz
  - Da das erneute Indizieren großer Dokumentmengen kosten‑ und zeitintensiv ist, erscheint in der aktuellen Phase ein Such‑/Prompt‑basiertes System geeigneter als reines Training
- Ein erstes Architektur‑Design für ein Godot‑spezifisches Codierungs‑Modell wurde erstellt

- Zunächst dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei Fehlern Godot‑3‑Code, Python‑Code oder veraltete APIs in den Antwortdaten vermischt werden könnten, habe ich die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot‑3/4‑Versionen habe ich ein RAG‑Chatbot‑Frontend auf Basis der offiziellen Dokumentation entworfen
  - Ich habe die offizielle Godot‑Migrationsdokumentation und die Godot‑4‑Dokumentation gecrawlt, um einen RAG‑Chatbot zu erstellen, und mir überlegt, diesen Chatbot zu nutzen, um gesammelte Daten als Godot 3 oder 4 zu klassifizieren
  - Anschließend habe ich einen Ablauf konzipiert, bei dem nur als Godot 4 erkannte Daten zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT erhielt ich zusätzliche Einblicke in die SFT/DPO‑Lernrichtung
  - Bei SFT kann man Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot‑3‑API‑Ablehnung/Korrektur erstellen
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot‑3‑Code` und `gute Antwort = reine Godot‑4‑Code‑Antwort` definiert
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) verwenden, um die offizielle Godot‑Dokumentation zu crawlen
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Ich habe etwa 1 500 Seiten gecrawlt und dokumentiert, darunter die offizielle Godot‑4‑Dokumentation, die Godot‑3 → 4‑Migrationsdokumente, die Godot‑4‑Klassenreferenz und die Godot‑4‑Tutorial‑Docs
  - Obwohl das Volumen größer erschien, schätze ich es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % des Umfangs ein
- Beratung eines älteren Studienkollegen zu Disk‑I/O‑Engpässen in Speicher‑ und Lern‑Pipelines
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde empfohlen, Datenerfassung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Wir beschlossen, bei Erreichen einer bestimmten Datenmenge Verstärkungs‑ oder Fine‑Tuning‑Schritte anhand von Metriken batch‑weise auszuführen
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, ist die Stabilität der Datenerfassungs‑ und Verarbeitungspipeline wichtiger als die Echtzeit‑Verfügbarkeit des Trainings
- Derzeit zusammengefasste Gesamtstrategie
  - Offizielle Dokumente crawlen, um eine RAG‑Wissensbasis für Godot 4 aufzubauen
  - GitHub‑Godot‑Projekte sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - Erste Filterung mittels `project.godot`‑Einstellungen und Godot‑3/4‑Syntaxunterschieden
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den als Godot 4 bereinigten Daten Instruction/Response‑Datensätze erzeugen
  - Godot‑4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das fertige Ergebnis festhalten und habe deshalb den Prozess nicht dokumentiert
  - Ich habe jedoch erkannt, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig werde ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und mich weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wird das Modell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu ausprobiert
  - Da dieses Modell jedoch schwache Bildanalysefähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Geplant ist, dass Qwen bei der Auswahl von Assets im Godot‑Code nicht die PNG‑Datei selbst öffnet, sondern die dokumentierten Asset‑Beschreibungen heranzieht
- Qwen untersucht über `web-search-mcp` Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Der Reddit‑Such‑/Untersuchungs‑Workflow wird als MCP angebunden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden – ein experimenteller Ansatz
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird untersucht, ob das Projekt beim Vereinfachen der Modell‑Ausführung auf lokaler GPU/Server‑Umgebung hilfreich sein kann
- Für Fine‑Tuning‑/Training‑Experimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Sollte künftig ein Bedarf entstehen, Godot‑Arbeitsmuster oder Fehlerszenarien zu sammeln und das Modell anzupassen/zu tunen, wird dies ausprobiert
- `qwen2.5-coder` zeigte unterschiedliche Antworten je nach Ausführungsumgebung (vLLM vs. llama.cpp)
  - In llama.cpp wird das Tool‑Calling von Qwen Code nicht korrekt verbunden, sodass Texte wie `<function=glob>` ausgegeben werden
  - Bei vLLM ist das Tool‑Calling theoretisch wahrscheinlicher, aber nach den bisherigen Tests führen beide Varianten nicht zu stabilen Code‑Korrekturen
  - Das aktuelle Modell‑/Serving‑Setup konnte den Gesamtkontext des Projekts nicht erfassen und reparieren; wir sehen dies jedoch nicht als Aufgabe aufzugeben, sondern als Fine‑Tuning‑/Umgebungs‑Alignierungs‑Problem, um ein Godot‑Coding‑Tool zu schaffen
  - Ziel ist, Qwen nicht nur als eingeschränktes Hilfsmittel, sondern als Coding‑Agenten zu entwickeln, der echte Code‑Änderungen vornimmt
- Der Coach hat AlphaEvolve erwähnt; wir werden weitere Einblicke dazu recherchieren und entscheiden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts integriert werden soll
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
  - Allerdings war das spezialisierte Modell klein in den Parametern und schwach im Kontextverständnis, sodass es nicht so stabil war wie erwartet
- Rückblick auf die Nutzung von KI‑Werkzeugen
  - Ohne das genaue Tuning von Qwen Code wird das Wiederholungsproblem bei jedem Modell kaum behoben werden können
  - Godot‑Arbeiten lassen sich nur schwer als abgeschlossen betrachten, wenn keine tatsächliche Ausführungs‑ und Bildschirmenvalidierung erfolgt
  - Ich habe das Gefühl, dass dieses Feld nicht gut zu mir passt
  - Ab morgen sollte ich die benötigten Godot‑Arbeitspatterns selbst sammeln und ein Fine‑Tuning versuchen
- Entwicklungsrückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)
- Sitzungsprotokoll: [docs/meetings/2026-06-01.md](docs/de/meetings/2026-06-01.md)

</details>

<details>
<summary>Mai 2026</summary>

### 29. Mai 2026

- Qwen Code Automatisierungsumgebung bereinigen
  - Die `.github`‑Workflows und `.qwen`‑Konfigurationspfade des Original‑`qwen-code` wurden an den Branch `test/ci-verify` angepasst
  - Da das Verzeichnis `.qwen` ignoriert wird, muss es mit `git add -f .qwen` zwangsweise hinzugefügt werden
  - GitHub‑Actions für Qwen‑PR‑Reviews, Issue‑Triage und Follow‑up‑Bot wurden überprüft
  - Der repository‑guard für `QwenLM/qwen-code` wurde im Qwen‑Automatisierungs‑Workflow auf das aktuelle Repository angepasst
- RunPod‑Self‑Hosted‑Qwen‑API‑Anbindung dokumentieren
  - Auf Basis von GitHub‑Actions‑Secrets werden `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL` benötigt
  - `QWEN_CODE_BOT_TOKEN` und `CI_BOT_PAT` sind keine Modell‑API‑Keys, sondern GitHub‑PATs
- CI bereinigen
  - SDK‑Python‑Prüfung und E2E‑Tests‑Workflow, die vom ursprünglichen Qwen‑Code‑Layout ausgehen, wurden entfernt
  - Im aktuellen Projekt gibt es keine Strukturen wie `packages/sdk-python`, `npm run build`, `npm run bundle` oder `test:e2e`; das Beibehalten des Original‑CI würde daher fehlschlagen
  - Das **Idea World CI** wurde auf `npm ci` + `npm run lint` reduziert und an das aktuelle Repository angepasst
  - In PR #3 wurden die neuesten Lint‑Checks und die manuelle Ausführung des Qwen‑PR‑Reviews erfolgreich abgeschlossen und anschließend per Squash‑Merge zusammengeführt
- Web‑Search‑MCP untersuchen
  - `web-search-mcp` bietet die Suchmaschinen `bing`, `brave` und `duckduckgo`
  - Hinweis: https://github.com/mrkrsl/web-search-mcp
  - Geplant ist ein Fork, um das Ergebnisformat und den Qwen‑Code‑Workflow anzupassen
- Probleme mit dem Qwen 3.6‑Modell
  - Die Notwendigkeit, die `.github`‑Workflows exakt zu synchronisieren, wurde fälschlich als Kopieren einzelner `.qwen`‑Dateien interpretiert
  - Bei reinen Verzeichnis‑Synchronisations‑Aufgaben muss zuerst ein Diff‑Check zwischen Quelle und Ziel erfolgen
  - Die Fähigkeit, Web‑Suchergebnisse zu finden, hat sich verbessert, jedoch muss die Interpretation dieser Ergebnisse im Kontext von Code‑Arbeiten separat geprüft werden
- Nach 14 Uhr kam es zu einer Internet‑Störung, wodurch die RunPod‑Qwen‑Serververbindung abbrach und weitere automatisierte Prüfungen gestoppt wurden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-29.md](docs/de/retrospectives/2026-05-29.md)

### 28. Mai 2026

- Projekt erstellt
- Konzept des Bauernhofspiels zusammengefasst
- Spiel-Assets gesammelt und Download abgeschlossen (132 PNG)
  - GitHub-Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset-Kategorien: characters (26), tiles (19), objects (36), ui (31)
  - Alle kommerziell nutzbar
- CI/CD-Pipeline eingerichtet: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 Flat Config Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` Bug behoben (`errors` → `error`)
  - CodeRabbit KI PR-Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor-Integration abgeschlossen — automatisierte Code-Bewertung (A~F)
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
