<!-- multilingual-docs: source=README.md lang=de hash=8d55b7fba3f3991face81fcc8e8688e7f229aa734777a993fdf3fc0472456ce0 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Ein persönliches Labor, in dem ich Experimente mit Godot, Datensammlung und Werkzeugerstellung durchführe und dokumentiere, um `idea_world` zu erstellen.

## Ziel des Repositories

Anfangs begann es als ein Repository zum Erstellen von Spielen. Ich wollte Szenen, die ich im echten Leben erleben wollte, wie eine Bauernhof‑Simulation, im Spiel umsetzen.

Jetzt hat sich das zu einem breiteren Vorhaben entwickelt, Godot besser zu verstehen und Werkzeuge zu erstellen, die Godot‑Code erklären, reparieren und umwandeln. Letztlich möchte ich basierend auf diesen Erfahrungen und Werkzeugen auch das von mir gewünschte `idea_world` erschaffen.

Deshalb ist dieses Repository eher ein `idea_world_lab`. Es ist kein Ort, an dem Ideen einfach vorbeiziehen, sondern ein Arbeitsbereich, in dem Experimente, Rückblicke, Architektur, Datensammlung, Vorbereitung des Modelltrainings und die Richtung der Spielentwicklung, die für die Erstellung von `idea_world` nötig sind, festgehalten werden.

Es ist jedoch kein Repository, das wie ein fertiges Produkt aussehen soll. Es beinhaltet gescheiterte Experimente und unsichere Entscheidungen und dient dazu, festzuhalten, wie ich gedacht und korrigiert habe.

## Projektart

Dieses Projekt soll nicht nur ein einfaches RAG‑Beispiel sein, das die Godot‑Dokumentation kopiert. Es sammelt Material auf Basis der offiziellen Dokumentation, bewahrt den Originaltext, trennt Tabellenfunktionen, ordnet Belege zu, fügt einen Validator hinzu und dokumentiert den Produktionsablauf, bei dem ein Debugger Fehler prüft.

Die offiziellen Godot‑Dokumente und externen Assets im Repository folgen ihrer jeweiligen Lizenz und werden gesondert gekennzeichnet. Alle anderen Rückblicke, Diagramme, Screenshots, Validierungsabläufe, Erklärungsreihenfolgen und Design‑Aufzeichnungen sind von mir selbst erstellte Arbeiten.

Dieses Projekt will das abstrakte RAG‑Konzept nicht monopolisieren. Es soll im Open‑Source‑Ökosystem lernen und teilen, dabei aber die Quellen und den Kontext meiner eigenen Fehlversuche und Design‑Abläufe klar dokumentieren.

Lizenzen und externe Quellen werden separat in [LICENSE](LICENSE) und [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) aufgeführt.

## Das ursprünglich geplante Spiel

Das erste Spiel, das mir einfiel, war eine Bauernhof‑Simulation. Ich wollte die Ruhe von Stardew Valley, das gemächliche Leben auf dem Bauernhof und ein Leben, das in der Realität schwer umzusetzen ist, im Spiel nachbilden.

Jetzt arbeite ich zuerst an einem Godot‑Modell und Werkzeugen, die das Spiel besser machen, bevor ich das eigentliche Spiel entwickle. Der Fokus hat sich nicht verloren, sondern zu einer grundlegenden Vorarbeit für das Spiel ausgeweitet.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL
- Dokumentation der Gründe für die Migration von Godot 3 → Godot 4
- Entwurf eines Datensatzes für Code‑Erklärungen/‑Umwandlungen
- Experimente mit Retriever‑, Validator‑ und LLM‑Aufrufabläufen
- Werkzeuge und Modelle entwickeln, die später wieder mit der Spielproduktion verknüpft werden können

## Entwicklungs‑/Automatisierungsablauf

- **LLM**: Experimente auf Basis von Qwen 3.6 35B. Validierung von Godot‑Dokumentklassifizierung, Code‑Erklärungen und Migrationsdatengenerierung
- **AI PR Review**: Neben der CodeRabbit‑GitHub‑App wird der qwen‑code‑Workflow angepasst und customisiert, um Kommentare im PR zu hinterlassen
- **AI PR Review API**: Anfangs wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter‑Free‑Tier mit openai/gpt‑oss‑120b:free
- **Static CI**: GitHub Actions + ESLint
- **Code‑Score**: Automatische Bewertung CodeFactor A~F
- **Assets**: Prüfung von kostenlosen/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw.

## Entwicklungsprotokoll

<details open>
<summary>Juli 2026</summary>

### 12. Juli 2026

- Die mehrsprachige Entwicklungsprotokoll‑App wurde auf Vercel in Produktion bereitgestellt
- Bereitstellungslink: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Derzeit ist es die Standard‑Domain von Vercel; später wird nach Anschluss einer benutzerdefinierten Domain der offizielle Link in der README ersetzt
- Mit dem Markdown → JSONL‑Konverter wurde die Menge der konvertierten offiziellen Dokumente von 1230 auf 1260 erhöht
- Am 11. wurde eine automatische Übersetzungspipeline eingeführt
- Rückblick: [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)
</details>

### 10. Juli 2026

- Mit dem **Markdown → JSONL Converter** wurde die offizielle Dokumentations‑JSONL‑Umwandlung von 1 180 auf 1 230 Einträge erhöht.
- Die mehrsprachige Übersetzungspipeline verzögert sich stärker als erwartet; es kann also länger dauern, bis sie stabil läuft.
- In einem privaten Repository habe ich die Synchronisationspipeline für mehrsprachige Dokumente getestet und dabei folgende Kriterien festgelegt.

**Kriterien für die Dokumentenstruktur**
- Koreanische Dokumente gelten als Ausgangsdokumente.
- Dokumente anderer Sprachen liegen im Format `docs/<lang>/…`.
- Unterverzeichnisse, die bisher direkt unter `docs/` lagen, werden als koreanische Basisdokumente betrachtet und nach `docs/ko/…` verschoben.
- Sprachcodes sind keine willkürlichen Kürzel wie `jp` oder `ch`, sondern standardisierte Codes wie `ja`, `zh`, `pt-BR`.
- Die `README.md` im Root bleibt das Root‑Dokument.
- Übersetzte README‑Versionen werden ebenfalls im Root behandelt.
- Änderungen an `README.md` dürfen nicht fälschlicherweise als Änderungen innerhalb von `docs/` interpretiert werden.
- Bereits vorhandene Sprachordner wie `docs/en`, `docs/ja` dürfen nicht zu verschachtelten Pfaden wie `docs/ko/en` führen.
- Beim Testen von komprimierten Archiven werden nur `README` und `docs` entpackt und übernommen.

**Kriterien für Links und Pfade**
- Links in README und in den Docs werden an die jeweilige Zielsprache angepasst. Beispiel: Ein Link `docs/ko/...` in der koreanischen README wird in der englischen README zu `docs/en/...`.
- Relative Pfade zwischen Dokumenten innerhalb von `docs` werden ebenfalls an die Zielsprache angepasst.
- Bildpfade, Unterverzeichnis‑Links und relative Pfade dürfen beim Übersetz‑/Synchronisationsprozess nicht kaputtgehen.
- Die Sprachlinks im README sollen so gestaltet sein, dass der Nutzer das Gefühl hat, zur jeweiligen Sprachversion zu wechseln.

**Kriterien für die automatische Synchronisation**
- Wird eine Datei in `docs/ko` hinzugefügt, erzeugt die Pipeline entsprechende Dateien in den anderen Sprachen.
- Wird eine Datei in `docs/ko` gelöscht, wird die entsprechende Datei in den anderen Sprachen ebenfalls entfernt.
- Wird eine bestimmte Datei in `docs/ko` geändert, wird nur die entsprechende Datei in den anderen Sprachen neu erzeugt.
- Es wird nicht jedes Mal alles von Grund auf neu übersetzt.
- Erfolgreich übersetzte Sprachen/Dateien werden nicht erneut übersetzt.
- Bei einem Fehlschlag werden bereits erfolgreiche Ergebnisse nicht gelöscht.
- Nur die fehlgeschlagenen Ziel‑Dateien werden entfernt und beim nächsten Durchlauf neu erzeugt.
- Wenn die Dateianzahl oder eine einfache Versionsdatei bereits stimmt, wird der entsprechende Sprachordner übersprungen.
- Versionsdateien verwenden ein einfaches Format wie `v1` oder eine Zahl statt komplexer JSON/Hash‑Strukturen.

**Kriterien für die Übersetzungs‑Verarbeitung**
- Die Übersetzung wird mit einer echten API getestet.
- Mock‑Erfolge werden nicht verwendet.
- Die Chunk‑Größe wird anhand der offiziellen Kontext‑/Ausgabebegrenzungen des Modells festgelegt.
- Es ist wichtiger, die Ausgabe so zu kürzen, dass sie `max_tokens` nicht überschreitet, als den Eingabekontext zu reduzieren.
- Direkt nach dem Übersetzen eines Chunks wird dieser sofort geprüft.
- Fehlgeschlagene Bereiche werden in eine Warteschlange gestellt.
- Nur die in der Warteschlange befindlichen fehlerhaften Bereiche erhalten ein erhöhtes `depth`, werden feiner aufgeteilt und erneut übersetzt bzw. geprüft.
- Ein Ansatz, bei dem alle Chunks erst am Ende zusammengeführt und dann einmalig geprüft werden, wird vermieden.

**Prüfungskriterien:**  
- Überprüfen, ob das Übersetzungsergebnis noch Koreanisch enthält.  
- Prüfen, ob Leerzeichen erhalten geblieben sind.  
- Sicherstellen, dass die Markdown‑Struktur erhalten bleibt.  
- Code‑Fences, Links, Bilder und Überschriften müssen erhalten bleiben.  
- Bei Sprachen wie Chinesisch, die kürzer werden, darf nicht nur die Länge verglichen werden.  
- Das Ergebnis muss tatsächlich lesbar sein und keine merkwürdigen Abweichungen zum Original aufweisen.

**Fehlerprotokoll‑Kriterien:**  
- `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten müssen als Fehlertypen erkannt werden.  
- Antwort‑Header, -Body, Laufzeit, Modellname, Eingabe‑Größe und Token‑Verbrauch müssen im Log festgehalten werden.  
- Ein einzelner Fehler darf nicht die gesamte Pipeline stoppen oder das Ergebnis verlieren.  
- Bei wiederholten Fehlern zuerst die Ursache analysieren.

**NVIDIA‑API‑Nutzungsrichtlinien:**  
- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.  
- `gpt-oss-120b` akzeptiert bis zu 128 kB Eingabekontext, aber die Ausgabe ist laut NVIDIA‑Richtlinie auf etwa 4096 Token begrenzt.  
- Auch wenn große Eingaben möglich sind, kann die Ausgabe wegen des Token‑Limits abgeschnitten werden; daher wird das Chunk‑Limit auf 4096 Token festgelegt.  
- Es werden maximal 40 Aufrufe pro Minute versucht; bei Fehlern wird ein Warte‑/Retry‑Verfahren eingesetzt.

**Hard‑Coding‑Richtlinien:**  
- Strukturen wie `docs/<lang>`, Marker, Link‑Regex und Code‑Fence‑Parsing werden verwendet.  
- Keine willkürlichen Wortänderungen oder Entfernungen.  
- `example.com` darf nicht entfernt werden.  
- Dokumente werden nicht einzeln als Pfade registriert.  
- Sprachliche Ausdrücke oder einzelne Sätze/ Wörter werden nicht erzwungen umgeändert.

**Betriebsrichtlinien:**  
- Sowohl GitHub Actions als auch ein selbstgehosteter Mac‑Runner werden geprüft.  
- Auf dem Mac soll nach Abschluss automatisch ein Commit/Push erfolgen.  
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.  
- Log‑Einträge müssen zeigen, welche Sprache/Datei/Chunk gerade bearbeitet wird.  
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt werden klar dokumentiert.

Zusätzlich zu den Übersetzungsaufgaben habe ich kürzlich ein interessantes Dokument gefunden.

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen  
- Selbst ohne API‑Schlüssel liefert ein `curl`‑Aufruf Text‑Antworten, und Bildgenerierung scheint ebenfalls möglich zu sein  
- Vielleicht lässt sich damit leicht experimentieren, ohne sich Sorgen um Kosten zu machen  
- Ich habe bereits ein kleines Projekt damit gestartet und plane, nach weiterer Nutzung das Ergebnis öffentlich zu teilen

- Die Versions‑Trenn‑JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde erneut überarbeitet
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑Code und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht in separate Godot 3‑ bzw. Godot 4‑JSONL-Dateien aufgeteilt, sondern gemeinsam mit Godot 3‑ und Godot 4‑Code in ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL eingefügt
  - Der erwartete Validierungswert des `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL ist für Godot 3‑Code `예` und für Godot 4‑Code `아니오`
  - Der erwartete Validierungswert des irrelevanten Umwandlungs‑JSONL ist für sowohl Godot 3‑ als auch Godot 4‑Code `아니오`
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown -> JSONL Converter die Menge der offiziellen Dokumente für JSONL‑Konvertierung von 1074 auf 1180 erhöht.
- In den frühen Morgenstunden habe ich zusammen mit einem SSAFY‑Kameraden gearbeitet und über KI‑Philosophie, Astronomie und verschiedene Hypothesen gesprochen; dabei hatte ich das Gefühl, dass mein Denken deutlich erweitert wurde.

- Mit einem SSAFY‑Kollegen über das Thema „Wird KI nicht genauso sein wie Menschen?“ gesprochen und dabei AI‑Training und menschliches Lernen nebeneinander betrachtet
  - Der Prozess, in dem ein Baby die Welt durch Sinne wie Sehen, Hören und Riechen lernt, wirkt wie SFT, und wenn das Baby dieselben Worte wiederholt, könnte die Korrektur durch die Eltern wie DPO erscheinen

- Wenn man eine KI‑Simulation erstellt, könnte man KI in der Kindheitsphase, trainierte KI sowie Nachkommen/Verlust/Entstehungs‑Ereignisse einbauen und sich vorstellen, dass sogar natürliche Ereignisse wie die Entstehung/Evolution der Erde, Meteoriten und Erdbeben berücksichtigt werden könnten.

- Wenn alle KI dieselbe Philosophie und dieselben Sicherheitsregeln hätten, könnten sie zum Durchschnitt konvergieren oder zusammenbrechen; daher denke ich, dass ein Ökosystem von KIs mit unterschiedlichen Philosophien und Fähigkeiten nötig ist.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz kann mit den Halluzinationen von KI verglichen werden, und das Führen von Tagebüchern/Lesen/Verstehen des Kontexts fühlt sich für Menschen ebenfalls wie kontinuierliches Lernen und Gedächtniskorrektur an.
- Ich habe auch kurz das von einem SSAFY‑Kommilitonen geteilte Referenzmaterial überprüft
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Eine Seite, auf der man Docusaurus‑Dokumentationsseiten direkt im Browser testen kann
  - DesignCompass‑Artikel über Meta Astryx: Ein Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant war, dass das Design‑System so gestaltet ist, dass ein KI‑Coding‑Agent es leicht verstehen und nutzen kann.

- Da die README immer größer wird, könnte die Qwen PR Review den eigentlichen Code‑Review‑Kontext nicht richtig erfassen, weil sie den README‑Text liest.

- Im Qwen PR Review-Workflow wurde geändert, dass `README.md` von den Review‑Eingaben ausgeschlossen wird  
- Mit dem `Qwen Validation Debugger` wurden die Einträge von Nummer 23 bis Nummer 32 fortgesetzt  
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Gestern, während ich mit der Übersetzung beschäftigt war, kam mir plötzlich die Idee. Was wäre, wenn ich meine Rückblicke, Fehlermeldungen und Denkprozesse wie die 9‑Sprachen‑Seiten von Vercel betreiben würde?
- Das ist erst nach der Einführung des Übersetzungsprogramms zu überlegen; im Moment bleibt es eine Ideensammlung.
- Mit dem **Markdown → JSONL Converter** die gesammelte Menge der offiziellen Dokumente von 1040 auf 1074 JSONL‑Einträge erhöht.
- Mit dem `Qwen Validation Debugger` nur bis Eintrag 23 weitergearbeitet (nach Eintrag 22).
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ich werde ein Godot‑Modell erstellen und darauf basierend Spiele entwickeln, daher soll täglich ein Stichwort in [docs/story/README.md](docs/de/story/README.md) festgehalten werden.
- Mit dem **Markdown → JSONL Converter** die gesammelte Menge der offiziellen Dokumente von 950 auf 1040 JSONL‑Einträge erhöht.
- Mit dem `Qwen Validation Debugger` von Eintrag 11 bis Eintrag 22 weitergearbeitet (nach Eintrag 10).
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte wegen Limit‑Überschreitungen und langer Verarbeitungszeit; daher wurde auf lokale Ausführung auf dem MacBook umgestellt. Beim Chunk‑basierten Übersetzen kam es jedoch gelegentlich zu leeren Antworten, sodass die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nachdem ich am 4. Juli die Lizenz streng gesetzt hatte, habe ich anschließend geschlafen und war unruhig, also habe ich meine Gedanken sortiert
- Ich habe `idea_world` wie ein Hobby‑Repository erstellt, aber habe das Gefühl, dass die strengen Warnungen nicht zum Charakter des Repos passen
- Durch diese Gelegenheit schreibe ich ein Retrospektive, um mich selbst zu reflektieren
- Mit dem Markdown → JSONL‑Converter habe ich die offizielle Dokumentations‑JSONL‑Umwandlung von 850 auf 950 Einträge erhöht
- Die kostenlosen Endpunkt‑Modelle von NVIDIA scheinen meist ein Antwort‑`max_tokens`‑Limit von etwa 4096 zu haben; das zeigte sich bei Tests der Übersetzungspipeline als Einschränkung
- Retrospektive: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Da ich stark an meinen Arbeiten hänge, habe ich eine Lizenzdatei erstellt, um Code/Dokumentation/Daten im Repository zu schützen
- Die Hauptlizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihrer ursprünglichen Lizenz folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis eingefügt
- Damals war ich besorgt, dass meine Arbeiten unter einem anderen Namen neu verpackt werden könnten, aber am 5. Juli habe ich beschlossen, die Formulierung zu mildern und den Fokus auf Herkunft/Hinweis zu legen
- In Zukunft plane ich eine umfangreiche Dokumenten‑Säuberung, bei der Roadmap, Retrospektiven, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen auf einmal zusammengefasst werden
- Anhand des GitHub‑Offiziellen‑Übersetzungs‑Workflows habe ich vorläufig 9 Sprach‑Links für das README angelegt:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte bereits für vier Sprachen; um alle neun Sprachen abzudecken, sind weitere Tests nötig
- Retrospektive: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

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

- Zu Beginn war die Struktur so, dass JSONL, das mit Godot 3‑Code erstellt wurde, nur mit Godot 3‑Code geprüft wurde und JSONL, das mit Godot 4‑Code erstellt wurde, nur mit Godot 4‑Code geprüft wurde
  - In der Praxis muss jedoch auch überprüft werden, ob bei Anbringung von JSONL nach dem Godot‑3‑Standard im Godot‑4‑Code ein „Nein“ ausgegeben wird
  - Deshalb wurden für jeden Slot separate Schaltflächen „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt erfolgen die Auswahl des Items, das Labeln, die Code‑Erzeugung, die JSONL‑Erstellung, die Godot 3/4‑Kreuzvalidierung sowie die Ansicht von Roh‑Prompt/Response auf einem einzigen Bildschirm
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich der zu merkende Zustand für den Menschen, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man sendet, in welcher Reihenfolge die JSONL‑Massen‑Erstellung/Validierung aufgerufen wird und wie der Validierungs‑Prompt sowie der Anforderungs‑Prompt selbst aufgebaut sind
  - Die erwartete Antwort wird je nach Label und Slot‑Charakteristik festgelegt, sodass die „Ja“/„Nein“‑Kriterien nicht verwirren
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich viel schneller erkennen, welche Code‑ und JSONL‑Kombination fehlschlug
  - Auch wenn ein Fall wegen des Prompts fehlgeschlagen ist, bleibt der verwendete Prompt auf dem Bildschirm, sodass das nachträgliche Prompt‑Tuning einfacher ist
- Da das Tool nun weitgehend fertig ist, planen wir, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien schrittweise zu verfeinern
Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute soll entschieden werden, welchem Such‑/Validierungs‑Ansatz gefolgt wird
  - `chunkText` bleibt unverändert als Eingabe, und es muss entschieden werden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden
  - Anfangs war es noch kein festes Design, sondern lediglich eine Sammlung von Vor‑ und Nachteilen der einzelnen Suchmethoden, die über ChatGPT gewonnen wurden, sowie von `Ja`/`Nein`‑Antwortflüssen als Entscheidungsgrundlage
  - Anschließend wurde anhand von Simulationen und einer Gesamttabelle beschlossen, die F‑Strategie vorrangig zu wählen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Das heißt, `chunkText` bleibt das Sucheingabe‑Token, BM25 und Embedding sammeln breit Kandidaten, der Reranker sortiert neu, und zuletzt prüft Qwen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Validierungsschritt testet Qwen mit je 50 Einträgen aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle
  - In jeder Tabelle werden etwa 50 Stichproben in passende und nicht passende Fälle aufgeteilt, um zu beobachten, wie sich die Antworten bei erwarteten `Ja`‑ bzw. `Nein`‑Fällen unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als legitimen Beleg zum Code‑Chunk akzeptiert oder verwirft
  - Da alles manuell erfolgt, ist das zu testende Volumen größer als erwartet
  - Es wurden 50 Godot‑Testfälle erstellt, wobei für jeden Fall alle drei Tabellen (`docs_chunks`, `api_mapping`, `label_prototypes`) geprüft werden müssen
  - Bei gemeinsamen Funktionen/ Syntax wird ein Godot‑Code‑Chunk erstellt und die erwarteten `Ja`/`Nein`‑Daten für die drei Tabellen erzeugt; anschließend werden Prompt + Testcode + sechs Datensätze eingesetzt, um das Antwortmuster zu analysieren
  - Bei nicht‑gemeinsamen Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Aufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikationskennzahl (z. B. F1‑Score) zusammenzufassen, müssen alle wahren/falschen Resultate manuell dokumentiert werden
  - Daher wurde entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag zu erledigen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen soll nicht einfach die Testanzahl erhöht, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster analysiert werden
  - Tatsächlich wurden 5 von 50 Fällen durchgeführt
  - Auch bei nur 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich waren
  - Insbesondere bei versionsabhängigem Code kann ein mit Godot 3‑JSONL erstelltes Ergebnis bei Prüfung von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrationsbelegen ein `Ja` liefern, und umgekehrt kann ein Godot 4‑JSONL bei Prüfung von Godot 3‑Code ein uneindeutiges Ergebnis erzeugen, wenn Quell‑/Ziel‑Strings vermischt sind
  - Deshalb soll ab dem nächsten Test nicht nur geprüft werden, ob die 6 Antworten `Ja`/`Nein` korrekt sind, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann **JSONL‑Erstellungs‑Version** und **Prüf‑Code‑Version** getrennt erfassen, um die Rohantworten zu dokumentieren
  - Dabei wird klar, dass nicht nur die Validierungs‑Prompts angepasst werden müssen, sondern auch Prompt‑Strategie und Datensammlungs‑Strategie überarbeitet werden sollten
  - Künftig muss beim Erstellen von JSONL darauf geachtet werden, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrationsbelege getrennt gesammelt/erstellt werden
  - Gleichzeitig läuft die Konvertierung von offizieller Dokumentation Markdown → JSONL weiter; bis heute wurden von insgesamt 1 570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
  - Test‑Protokoll: [Qwen Godot Code JSONL Beleg‑Matching‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schemas zur Referenz: [Qwen Test‑JSONL Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Recherche‑Notizen: [Retriever Such‑Alternative ChatGPT Notizen](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Beispiel‑Zerlegungs‑Dokument: [Retriever Such‑Alternative Zerlegungs‑Dokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detail‑Dokumente pro Alternative: [A aktuelle Volltextsuche](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B nur BM25](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C nur Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen‑Abfrage‑Profil](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F Reranker + Validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag habe ich das [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) erneut gelesen und festgestellt, dass dem Dokument insgesamt Konsistenz fehlt
  - Statt Inhalte einfach anzuhängen, halte ich ein Dokument für nötig, das das gleiche Thema zum Stand vom 27. Tag erneut zusammenfasst
  - Deshalb habe ich das [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das ursprünglich am 27. erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass es schwer nachzuvollziehen war, wie die Eingabe tatsächlich fließt
  - Anschließend wurde die Dokumentationsrichtung anhand von PR‑Feedback neu ausgerichtet
  - Es wurde zu einer Form geändert, in der bei der ausgeklappten Eingabe `# <relativer Pfad>` genau angegeben wird, welche Zeile welcher Datei in den AST‑Parser gelangt
  - Wie bei `player.gd` von E020‑E034 wird anhand des tatsächlichen Zeilenbereichs beschrieben, wie ein Teil des Textes in die Retriever‑Suche und die LLM‑Entscheidung einfließt
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Text‑Abschnitts verwendet – diese Regel wurde erneut fixiert
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, und die Suchkandidaten werden anschließend vom LLM verifiziert
- Die heutige Arbeit hatte das Ziel, vor der eigentlichen Implementierung festzulegen, dass KI nicht willkürlich Bereiche ändert oder nur abstrakte Strukturbeschreibungen liefert, sondern dass Eingabe und Ausgabe an den jeweiligen Punkten klar dokumentiert sind
  - Roadmap: [Linien‑Tracking‑Flow von Quell‑Eingabe zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Flow zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` gestartet, um die Godot‑Projekteingabe direkt zu inspizieren
  - Die mit `# <relativer Pfad>` ausgeklappte Projekteingabe wird dateibasiert wieder aufgeteilt; `.gd`‑Dateien werden zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Ein kleines Godot‑Projekt wurde getestet und in `5 files`, `14 chunks`, `AST 9`, `Direct 5` zerlegt
  - Dokumentationsdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen, und der Ausschluss samt Grund wird auf dem Bildschirm angezeigt
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seitenaufruf wurde entfernt
  - Beim erneuten Hochladen derselben Datei/Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Responses hinzugefügt
  - Beim PostgreSQL‑Suchpfad wird bei fehlgeschlagener Client‑Erstellung/Verbindung das Aufräumen durch ein geschütztes `client.end()` sichergestellt
- Das Ergebnis der Implementierung wurde mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping` und `label_prototypes` allein anhand von `chunkText` zurückkommen
  - Außerdem muss entschieden werden, wie im Qwen‑Validierungsschritt beurteilt wird, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen wird
- Vor der DB‑Suche wurden mit GPT Demo‑Chunks für Godot sowie zugehörige/irrelevante JSONL erzeugt, um Prompt‑Matching‑Grundlagen zu testen
  - Zunächst fragte man: „Enthält dieses JSONL Code‑Inhalte? Bitte nur Ja/Nein antworten.“ – sowohl relevante als auch irrelevante JSONL wurden mit „Ja“ bewertet
  - Danach wurde die Bedingung eingeführt, dass mindestens einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten
  - Durch die Beschränkung auf reine String‑Übereinstimmung (keine weite semantische Ähnlichkeit oder Vorwissen des LLM über Godot) wurden relevante JSONL mit „Ja“ und irrelevante mit „Nein“ klassifiziert
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf „plausibler semantischer Ähnlichkeit“ beruhen darf, sondern prüfen muss, ob das gefundene JSONL einen direkten String‑Beweis für den aktuellen Chunk enthält
  - Beobachtungstagebuch: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammel‑Status](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungstagebuch: [Beobachtung des JSONL‑Matching‑Prompts](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen/irrelevanten JSONL erstellt werden, um wiederholt zu testen, welche Begründungen Qwen für „Ja“ bzw. „Nein“ liefert

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel für die AST‑Syntaxanalyse, sondern wird getrennt nach Analyse‑Intention und Retriever/LLM‑Entscheidungsrichtung behandelt
  - Beim AST‑Parser werden Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten übergeben
  - Der Retriever muss basierend auf APIs, Symbolen, Identifiern und Prompt‑Intentionen aus Code‑Fragments den Vektor‑DB‑Index durchsuchen, nicht nach Dateipfaden
  - Das heute erstellte Dokument muss morgen noch einmal überprüft werden. Insbesondere muss geprüft werden, ob die Grenzen zwischen AST‑Fragment, Direct‑Chunk, Retriever‑Query und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Fluss von Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 2026 Juni 25

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Auf Basis von AST‑/Code‑Fragmenten und Prompt werden offizielle Dokumentations‑Chunks gesucht, irrelevante Belege verworfen und anschließend ein Erklärungs‑JSONL erzeugt.
  - `api_mapping` ist das Ziel, in dem gespeichert wird, wie Funktions‑, Klassen‑ und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` speichert Transformationsmuster für Fälle, in denen nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub bzw. das lokale Dateisystem wird auf AST‑/Code‑Fragment‑Ebene analysiert, danach wird der benötigte Retriever aufgerufen und Qwen 3.6 on‑demand gestartet – die Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdowns werden je nach Inhalt entweder als `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen der Nutzung/Aufrufmuster) klassifiziert und als JSONL gespeichert.
  - Die Retriever‑Ergebnisse pro Fragment, die LLM‑Validierung und das Bestehen des Validators werden im JSONL/Score‑DB‑Fluss abgelegt.
  - Die Spalten, Aggregationsmethoden und Klassifikations‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für die Vor‑Klassifikations‑Ergebnisse des Dateisystems.
  - Auf Basis des klassifizierten Dateisystems soll künftig Quellcode für SFT‑ und DPO‑Design erstellt werden.
  - Während der Dokumentation der LLM‑Klassifikations‑Methodik stellte sich heraus, dass das LLM – entgegen der ursprünglichen Anforderung – nur die ersten 3000 Zeichen des Markdown‑Texts übermittelte; dies wurde korrigiert, sodass nun das gesamte Markdown gesendet wird.
  - Dieser Vorgang bestätigte erneut, dass Dokumentation nicht nur eine Aufzeichnung, sondern ein Prüfprozess für das tatsächliche Verhalten des Codes ist.
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgeführt wurde.
  - Nach dem Neustart der App wurden noch nicht verarbeitete Dateien auf `pending` zurückgesetzt; ein erneuter Start nutzte die bestehenden Klassifikationsergebnisse und setzte die Verarbeitung beim gleichen File fort.
  - Für langwierige Konvertierungsjobs ist ein Frühwarn‑Alarm nötig, der über das bevorstehende Herunterfahren bzw. die Nicht‑Erreichbarkeit des RunPod‑Servers informiert.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungs‑Logbuch: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 Juni 22

- Lokale PostgreSQL‑Einrichtung für den Godot‑Dokumentations‑RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis wird ein `pgvector/pgvector:pg16`‑Container bereitgestellt.
  - Die DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst.
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Keyword‑/Exact‑Such‑Indizes werden definiert.
  - Die Embedding‑Spalte bleibt leer; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt.
  - DB‑Einrichtungs‑Dokumentation: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Konverter von Markdown → JSONL und die Vorbereitung zum Einspielen in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein Zwischen‑JSONL‑Produkt konvertiert, um Vorschau und Validierung zu ermöglichen.
  - Die Aufteilung des Konverter‑Outputs in `docs_chunks`, `api_mapping` und `label_prototypes` erleichtert das Einspielen in die lokale PostgreSQL‑Datenbank.
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das kurzzeitige Öffnen und erneute Schließen des Repositorys sowie Überlegungen zur Veröffentlichung wurden im Rückblick festgehalten
  - Aufgrund von Unsicherheit über die eigene Kompetenz war das öffentliche Bereitstellen zunächst belastend, jedoch wird das Teilen von Aufzeichnungen als Sprungbrett für andere und als Beschleuniger des eigenen Wachstums gesehen.
  - Es war geplant, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM zu betreiben und diesen in GitHub‑Workflows/PR‑Review‑Automatisierung zu integrieren.
  - Da das Oracle‑Cloud‑Konto verloren ging und die RunPod‑Einrichtung zu umständlich war, wird die LLM‑basierte PR‑Review‑Automatisierung vorerst aufgeschoben.
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu importieren
  - Das Konvertieren einer einzelnen Datei dauert länger als erwartet, sodass noch unklar ist, ob alle 1 500 Dateien heute fertig werden.
  - Laut aktuellem Log wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien verarbeitet – insgesamt 43 Dateien.
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch ein Aufwand von etwa 42 Stunden geschätzt.
- Für morgen und übermorgen ist wenig Zeit eingeplant; daher wird ein Plan für die anschließende Validierung erstellt
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL‑Datenbank geladen und deren Abfragbarkeit geprüft.
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird ein kleiner Test von `source code → AST‑Parser → Retriever → evidence JSONL → Qwen 3.6 API` in einem Python‑Skript durchgeführt.
  - Zwischendurch wird beobachtet, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet.

### 21. Juni 2026

- Das gesamte Godot‑LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher entstanden Teilaufgaben und Ergebnisse zuerst, wodurch die Gesamtrahmenbedingungen wankten
  - Es ist notwendig, zunächst die gesamte Architektur zu konsolidieren und anschließend die einzelnen Schritt‑Architekturen separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das Schema und die Architektur des Godot‑Dokumentations‑RAG‑Classifiers wurden im Haupt‑Roadmap‑Dokument festgehalten
  - Definition der Konvertierungsregeln von den Markdown‑Quellen in `outputs/godot_docs_full/pages` zu JSONL
  - Entwurf der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie dokumentiert
  - Verantwortungs‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6 festgehalten
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Rückblick auf die Fragen an Qwen zur Implementierung eines Markdown → JSONL‑Konverters
  - Neben einem simplen CLI‑Tool werden Web‑Upload, API‑Key‑Eingabe, Diff‑Anzeige, Schema‑Validierung und Routing zu mehreren Tabellen gefordert
  - Ein einzelnes Markdown‑File kann gleichzeitig auf `docs_chunks`, `api_mapping` und `label_prototypes` abgebildet werden
  - Rückblick: [docs/retrospectives/2026-06-21.md](docs/de/retrospectives/2026-06-21.md)

### 20. Juni 2026

- Beim Datensammeln soll ein Schutzmechanismus gegen schädliche Daten entwickelt werden
  - KI‑generierter Code oder Dokumentation kann veränderte ASCII‑Zeichen, Unicode‑Ähnlichkeitszeichen, unsichtbare Steuerzeichen oder obfuscierte Strings enthalten; es muss überlegt werden, wie diese bereits in der Sammelphase erkannt und normalisiert werden können
  - Es ist wichtiger, zuerst Kriterien zum Filtern von schädlichen/verschmutzten/obfuskierten Daten zu definieren, anstatt lediglich große Mengen an GitHub‑Daten zu sammeln
- Aufgrund von Konditionsproblemen können die Arbeiten vorübergehend verzögert werden

### 18. Juni 2026

- Gestern im Café etwa einen Liter Kaffee getrunken – heute war mein Zustand so schlecht, dass ich kaum programmieren konnte
- Die am 17. Juni erstellten Godot‑RAG‑Chunking‑/Post‑Processing‑Ergebnisse wurden vollständig entfernt
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1‑Katalog/Index/Mapping‑Ergebnisse gelöscht
  - Entwurfs‑Skripte für Chunking/Post‑Processing/Validierung sowie die ersten RAG‑Chat/Index‑Entwürfe ebenfalls entfernt
  - `work/godot_rag/` bleibt leer, um falsche Ergebnisse nicht als Referenz zu verwenden
- Der Grund für das Aufräumen wurde dokumentiert
  - Das Problem lag darin, dass das Chunking begonnen wurde, bevor die Struktur der Original‑Dokumentation ausreichend analysiert war
  - Das Ziel, die gesamte Godot‑Dokumentation als Basis zu nutzen, wurde durch ein von LLMs willkürlich festgelegtes „MVP‑Kern‑API“ und über‑härtende Vorgehensweisen verfälscht
  - Ohne mein Zutun reduzierten ChatGPT/Codex den Umfang eigenmächtig oder gingen davon aus, dass Antworten bereits vor Abschluss eines Schrittes vorliegen, und erzeugten weitere Ergebnisse
  - Wenn LLM‑Erzeugnisse, Regex‑Vorschläge, Dokumentations‑Belege und vom Nutzer genehmigte Regeln vermischt werden, können sie nicht als Grundlage für Label‑/RAG‑Entscheidungen dienen
- Die Mängel der aktuellen Architektur wurden erneut festgehalten
  - Statische Analyse‑Schicht ist schwach
  - Keine GDScript‑AST/Parser‑basierte Validierung
  - Godot‑Projekt‑Abhängigkeits‑Graph ist unzureichend
  - Laufzeit‑/Syntax‑Validierung ist schwach
  - Label‑Taxonomie ist noch grob
  - Unterscheidung von Provenienz zwischen LLM‑Erzeugnissen und validierten Antworten ist mangelhaft
  - Entwurf zur Daten‑Leak‑/Duplikat‑Entfernung ist schwach
- Der nächste Arbeitsschritt wird auf die Analyse der Original‑`godot_docs_full`‑Daten umgestellt
  - Statt sofort RAG oder Katalog neu zu bauen, wird zuerst `outputs/godot_docs_full/pages` analysiert
  - Es muss geprüft werden, welche Markdown‑Strukturen in Klassen‑Referenzen, Migrationen und Tutorials verwendet werden
  - Auf Basis der Godot‑Dokumentations‑Struktur muss entschieden werden, ob Chunking auf Seiten‑, Abschnitts‑ oder API‑Member‑Ebene erfolgen soll
  - Vor dem Chunking muss zunächst ein Validierungs‑Report‑Standard definiert werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/de/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 Juni 17

- Die Ausrichtung des Godot 4‑Coding‑Modells wurde von reinem Q&A‑Lernen zu einem **SWE‑Agent‑Trajectory‑Lernansatz** überarbeitet  
  - Es wurde festgestellt, dass kleine Instruction‑Q&A‑Aufgaben nicht ausreichen, um Projekt‑Anfragen wie „Erstelle eine Karte“ zu bearbeiten  
  - Ein echter Coding‑Agent benötigt eine Trajektorie, die Repository‑Durchsuchung, Dateiauswahl, Code‑Änderungen, Test/Validierung und Patch‑Erstellung umfasst  
  - Als Schlüsselbegriffe wurden `Long-context repository-level software engineering agent training` und `SWE-agent trajectory training` festgehalten  
  - Als Referenzbeispiele wurden SWE‑Agent‑Trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai‑Dataset aufgeführt  

- Der gesamte Roadmap für die Entwicklung eines Godot‑LLM wurde in Bild‑ und Textform dokumentiert  
  - Der Gesamtfluss wurde in die Phasen `Daten → 1. RAG‑Chatbot → SFT → DPO → SWE‑Agent` unterteilt  
  - Von **Stage 0** (Vorbereitung) bis **Stage 6** (kontinuierliche Verbesserung) wurden Daten‑Erfassung/‑Strukturierung, 1. RAG‑Chatbot, Daten‑Labeling, Modell‑Training, SWE‑Agent‑Entwicklung sowie Betrieb/Weiter‑Training beschrieben  
  - Der Kern besteht darin, zuerst den 1. RAG‑Chatbot zum Godot‑Dokumentations‑Experten zu machen, diesen Chatbot für das Labeling/Processing von GitHub‑Daten zu nutzen und anschließend das Modell sowie den SWE‑Agent zu erweitern  

- Ergänzende Notiz zur **Godot‑RAG‑Judge‑basierten Datengenerierung**  
  - Die endgültige Label‑Entscheidung wird nicht dem LLM überlassen, sondern vom System‑Pipeline‑Mechanismus getroffen  
  - Das LLM übernimmt nur unterstützende Rollen wie das Erzeugen von geänderten Code‑Snippets, Erklärungen, SFT‑Fragen/‑Antworten, DPO‑Negativ‑Beispielen und Patch‑Entwürfen  
  - Der Ablauf umfasst API‑Mapping‑DB, offizielle Dokumentations‑Vektor‑DB, Label‑Prototype‑DB → Symbol‑Extraktion → Suche → Label‑Scoring → JSONL‑Zusammenstellung/‑Validierung  
  - Die zu erzeugenden Datensätze wurden in acht Kategorien eingeteilt: **Version Classification, API Mapping, Migration Fix, Instruction SFT, DPO Preference, Repo Explorer, Patch Generation, Metadata Verification**  

- Separate Notiz zum **MVP‑Entwicklungsfluss** vom Godot‑RAG‑Judge zum Qwen 3.6‑Coding‑Modell  
  - Von der Vorbereitung des Original‑Archives `godot_docs_full.zip` über das Chunking mit `chunk_docs.py`, Godot‑spezifisches Post‑Processing bis zum Aufbau einer lokalen Such‑Infrastruktur wurde alles dokumentiert  
  - Durch Kombination von Vector‑DB, Keyword‑Index, Reranker, API‑Mapping‑DB und Label‑Prototype‑DB entscheidet das System über die Labels  
  - Nach Strukturierung der GitHub‑Daten wird der RAG‑Judge ausgeführt; das LLM bleibt auf unterstützende Aufgaben (Code‑Änderungen, Erklärungen, QA‑Beispiele) beschränkt  
  - Im ersten Qwen 3.6‑SFT‑Durchlauf liegt der Fokus auf Godot 4‑Priorität, Grundausgabe von GDScript und Ablehnung von Godot 3‑APIs; anschließend folgen DPO‑ und SWE‑Erweiterungen  

- **Git‑Author/Email‑Einstellungen** zur Lösung des GitHub‑Grass‑Problems  
  - Globale Git‑Konfiguration auf `yyeongjin <appsky1888@gmail.com>` geändert  
  - Es wurde festgestellt, dass im bisherigen `main`‑Verlauf Author‑/Committer‑Emails aus localhost, Naver und GitHub‑noreply gemischt waren  
  - Alle Author‑/Committer‑Einträge im `main`‑Verlauf wurden auf `yyeongjin <appsky1888@gmail.com>` vereinheitlicht und remote gepusht  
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
  - Es stellte sich jedoch die Frage, ob das gesamte Projekt‑Kontext‑ und die gefundenen Dokumenten‑Snippets gleichzeitig in den Modell‑Input passen  

- Überlegungen zu den **Eingabe‑Kontext‑Grenzen** eines RAG‑Chatbots  
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, zahlreiche `.gd`‑Dateien, Szenen‑Dateien und Ressourcen‑Pfade  
  - Werden zusätzlich die per RAG gefundenen offiziellen Dokumente angehängt, wächst der Input stark; daher ist die Auswahl relevanter Dateien und Dokumenten‑Snippets wichtiger als das bloße Sammeln vieler Texte  

- Fragen zur **Form des Frage‑/Antwort‑Datensatzes**  
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer mit einem einzigen Code‑Snippet  
  - Es sind mehrere Inferenz‑Schritte nötig: Projektstruktur verstehen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot 4‑Syntax prüfen und zu ändernde Dateien bestimmen  
  - Daher wird diskutiert, ob ein Instruction‑Datensatz nur den finalen Code enthalten soll oder ob auch die Such‑ und Entscheidungsprozesse dokumentiert werden müssen  

- Bedenken, dass **Python‑Gewichte** bei Chunk‑Verarbeitung wieder dominanter werden könnten  
  - Selbst bei der Anfrage „Erstelle eine Karte mit Godot 4“ könnte das Modell beim Chunk‑basierten Lesen von Projekt‑ und Dokumenten‑Daten wieder stark auf vortrainierte Python‑Muster zurückgreifen  
  - Es ist nötig, Godot 4‑Kontext zu Beginn des Prompts stark zu betonen und im Pre‑Processing sicherzustellen, dass keine Godot 3‑ oder Python‑Antworten vermischt werden  

- **Zusammenfassung des Tages**  
  - RAG oder Crawling allein lösen das Problem nicht; entscheidend ist, zu designen, welche Kontext‑Informationen das Modell liest und wie es daraus Schlüsse zieht  
  - Der Projekt‑Kontext soll nach Datei‑/Rollen‑/Abhängigkeits‑Kriterien segmentiert werden; Instruction‑Daten können neben der finalen Antwort auch, falls nötig, den Such‑ und Entscheidungsablauf enthalten  
  - Um zu verhindern, dass Godot 4‑Kontext im Inferenz‑Prozess verwässert, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden  

- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Ich habe beschlossen, nach langer Zeit wieder ein Entwicklungs‑Retrospektive zu schreiben
  - Da ich bisher nur perfekte Aufzeichnungen hinterlassen wollte, habe ich das Aufzeichnen eher aufgeschoben
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich den Recherche‑ und Architektur‑Design‑Prozess für ein Godot‑spezifisches Codemodell zusammengefasst
- Ich habe ein Experiment durchgeführt, um die RunPod‑Kosten zu senken, indem ich ein Qwen‑Modell auf meinem lokalen PC bereitstelle
  - Ich wollte ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung ausführen
  - Allerdings waren Netzwerk‑Durchsatz und Latenz problematisch, und bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Für das Training eines Godot‑spezifischen Modells habe ich zunächst die Methode zur Datensatz‑Erfassung untersucht
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face wurde als Referenz‑Datensatz identifiziert
  - Mit Gemini habe ich analysiert, wie dieses Dataset erstellt wurde
  - Der Kern bestand darin, für jedes GitHub‑Repository die [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem einzigen Text zusammenzuführen und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntax‑Unterschieden Godot 3/4 zu klassifizieren
  - Insbesondere zeigte sich, dass man mithilfe von Versions‑Hinweisen wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` auch bei nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien eine Versions‑Filterung durchführen kann
- Um den Fine‑Tuning‑Prozess zu verstehen, habe ich ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL angesehen
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde klar, dass das Sammeln von Daten und das Aufbereiten für das eigentliche Training unterschiedliche Aufgaben sind
- Ich habe den SSAFY‑Coach gefragt, wie man effektiv Daten von weniger verbreiteten Sprachen einer bestimmten Version sammelt
  - Die aktuelle Godot‑Datensammlung ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und zu einem Instruction‑Datensatz verarbeiten
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark von Python‑zentrierten Antworten beeinflusst sein
- Als Kandidat für einen Instruction‑Datensatz habe ich [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da er überwiegend Python‑basiert ist, ist er nicht ideal, um ihn unverändert für reines Godot 4‑Training zu nutzen
  - Ich fragte mich, ob man das Modell dazu bringen kann, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen, kam jedoch zu dem Schluss, dass das klare Setzen des Kontextes „Godot“ die Wahrscheinlichkeit einer korrekten Antwort erhöht, weil das vorhandene Modell stark auf Python gewichtet ist
- Ich habe einen Senior aus der Hochschule zu RAG‑ und Prompt‑Strategien befragt
  - Statt alle Daten ins Modell zu injizieren, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten gebaut werden, das nur die benötigten Informationen abruft – ein pragmatischer Ansatz
  - Da das erneute Indizieren großer Dokumentmengen kosten‑ und zeitintensiv ist, erscheint in der aktuellen Phase ein Retrieval‑/Prompt‑basiertes System geeigneter als reines Training
- Ich habe die anfängliche Architektur für ein Godot‑spezifisches Codemodell entworfen

- Zunächst dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch heraus, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei falscher Handhabung Godot‑3‑Code, Python‑Code oder veraltete APIs in den Antwortdaten vermischt werden könnten, wurde die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot 3/4‑Versionen wurde ein RAG‑Chatbot auf Basis der offiziellen Dokumentation an der Front platziert
  - Ich dachte daran, die offizielle Godot‑Migrationsdokumentation und die Godot‑4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu erstellen und diesen zu nutzen, um zu bestimmen, ob gesammelte Daten zu Godot 3 oder 4 gehören
  - Anschließend soll nur der als Godot 4 erkannte Datensatz zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT weitere Einblicke in die SFT/DPO‑Lernrichtung erhalten
  - Bei SFT können Aufgaben wie Klassifizierung von Godot 3/4, Konvertierung von Godot 3 → 4, Generierung von Godot‑4‑Code, Korrektur von Godot‑4‑Fehlern sowie Ablehnung/Korrektur von Godot‑3‑APIs erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot‑3‑Code` und `gute Antwort = reine Godot‑4‑Code‑Antwort` definiert
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) zum Crawlen der offiziellen Godot‑Dokumentation verwenden
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Etwa 1 500 Seiten wurden inklusive der offiziellen Godot‑4‑Dokumentation, der Godot‑3 → 4‑Migrationsdokumente, der Godot‑4‑Klassenreferenz und der Godot‑4‑Tutorials gecrawlt und dokumentiert
  - Obwohl das Volumen größer erschien, schätzte ich es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % ein
- Beratung eines älteren Studienkollegen zu Disk‑I/O‑Engpässen in Speicher‑ und Lern‑Pipelines
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde empfohlen, Datenerfassung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Wenn der Datensatz einen bestimmten Schwellenwert überschreitet, soll Verstärkungs‑ oder Fine‑Tuning‑Training auf Basis von Metriken batch‑weise ausgelöst werden
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Daten‑Erfassungs‑ und Verarbeitungs‑Pipeline wichtiger ist als die Echtzeit‑Verfügbarkeit des Trainings
- Aktuell zusammengefasste Gesamtstrategie
  - Offizielle Dokumentation crawlen, um eine RAG‑Wissensbasis auf Basis von Godot 4 aufzubauen
  - GitHub‑Godot‑Projekte sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - `project.godot`‑Einstellungen und Unterschiede in der Syntax von Godot 3/4 für die erste Filterung nutzen
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den zu Godot 4 bereinigten Daten Instruction/Response‑Datensätze erzeugen
  - Godot‑4‑Coding‑Modell mit SFT‑ und DPO/Preference‑Daten trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das fertige Ergebnis festhalten und habe deshalb den Prozess nicht dokumentiert
  - Ich habe jedoch erkannt, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig will ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und so weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2026 Juni 2

- Als neues Hilfs‑Modell für Godot‑Arbeiten soll [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) ausprobiert werden  
  - Das Modell hat jedoch nur schwache Bild‑Interpretationsfähigkeiten, daher wird Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren  
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung  
  - Qwen soll beim Schreiben von Godot‑Code nicht die PNG‑Datei selbst öffnen, sondern die dokumentierten Asset‑Beschreibungen heranziehen
- Qwen recherchiert über `web-search-mcp` nach Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu  
  - Ziel: Den Reddit‑Such‑/Untersuchungs‑Workflow als MCP anzubinden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden
- Als Referenzprojekt für das lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft  
  - Es wird untersucht, ob die Vereinfachung der Modell‑Ausführung auf lokaler GPU/Server‑Umgebung nützlich ist
- Für mögliche Fine‑Tuning‑/Training‑Experimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet  
  - Bei Bedarf, wenn Godot‑Arbeitsmuster oder Fehlerszenarien gesammelt werden, könnte das Modell angepasst bzw. getuned werden
- `qwen2.5-coder` zeigte unterschiedliche Antworten je nach Ausführungsumgebung (vLLM vs. llama.cpp)  
  - In llama.cpp wird das Tool‑Calling von Qwen Code nicht korrekt verbunden, sodass Texte wie `<function=glob>` ausgegeben werden  
  - vLLM ermöglicht grundsätzlich Tool‑Calling, doch in den bisherigen Tests führten beide Varianten nicht zu stabilen Code‑Korrekturen  
  - Das aktuelle Modell‑/Serving‑Setup fehlt die Fähigkeit, den Gesamtkontext eines Projekts zu erfassen und zu reparieren; dennoch wird dies nicht aufgegeben, sondern als Fine‑Tuning‑/Umgebungs‑Alignments‑Aufgabe gesehen  
  - Ziel: Qwen von einem rein unterstützenden Werkzeug zu einem echten Coding‑Agenten zu entwickeln, der eigenständig Code‑Änderungen vornimmt
- Der Hinweis des Coaches zu AlphaEvolve wird weiter recherchiert; falls sinnvoll, wird entschieden, ob es in den Experiment‑/Optimierungs‑Workflow des Projekts integriert wird  
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 2026 Juni 1

- Godot‑Projekt gestartet und Ergebnis der Kartengenerierung überprüft  
  - Der eigentliche Arbeitstag bestand darin, Godot zu starten und den Kartenstatus zu betrachten  
  - Das Modell konnte Bilder und Bildschirmausgaben nicht zuverlässig interpretieren, sodass Entscheidungen zur Kartenverbesserung schwer fielen
- Eigenes privates Repository für benutzerdefiniertes Web‑Research‑MCP  
  - `web-search-mcp` an den gewünschten Such‑Flow und die Ausgabe angepasst  
  - Bei Werkzeugen außer Qwen Code war die Nutzbarkeit von web‑search‑MCP schlechter als erwartet, was zu Frustration führte
- Vergleichstest Qwen Code, Codex, OpenCode  
  - Qwen Code wiederholte häufig dieselben Antworten und startete Plan‑Neuausführungen  
  - Codex und OpenCode zeigten Grenzen beim Verständnis des Godot‑Kontexts und bei der Bildinterpretation  
  - Einige Werkzeuge scheiterten beim Planen, während Sub‑Agenten für Recherche das Dateisystem abfragten – der Ablauf geriet aus den Fugen
- Godot‑spezifische Modell‑Experimente  
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwendet  
  - Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Mehrere Modelle schlagen Code‑Muster aus älteren Godot‑Versionen vor; daher wurde ein spezialisiertes Modell getestet  
  - Dieses spezialisierte Modell hat jedoch wenige Parameter und ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erhofft
- Rückblick zur Nutzung von KI‑Werkzeugen  
  - Ohne gezieltes Tuning wird Qwen Code bei jedem Modell wiederholt dieselben Probleme zeigen  
  - Godot‑Arbeiten lassen sich ohne tatsächliche Ausführungs‑ und Bild‑Validierung kaum als abgeschlossen betrachten  
  - Der Eindruck entsteht, dass dieses Feld nicht optimal zu mir passt  
  - Ab morgen soll ich die typischen Godot‑Arbeitsmuster selbst sammeln und ein Fine‑Tuning versuchen
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)  
- Sitzungsprotokoll: [docs/meetings/2026-06-01.md](docs/de/meetings/2026-06-01.md)

</details>

<details>
<summary>2026 Mai</summary>

### 2026 Mai 29

- Qwen Code Automatisierungs‑Umgebung aufgeräumt  
  - Original‑`qwen-code`‑`.github`‑Workflow und `.qwen`‑Konfiguration auf den Branch `test/ci-verify` übertragen  
  - Da das Verzeichnis `.qwen` ignoriert wird, muss es mit `git add -f .qwen` erzwungen werden  
  - Qwen‑PR‑Review, Issue‑Triage und Follow‑up‑Bot‑GitHub‑Actions wurden überprüft  
  - Das repository‑spezifische Guard für `QwenLM/qwen-code` wurde im Qwen‑Automatisierungs‑Workflow an das aktuelle Repo angepasst
- RunPod Self‑Hosted Qwen‑API‑Anbindung dokumentiert  
  - GitHub‑Actions‑Secrets benötigen `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` und `CI_BOT_PAT` sind keine Modell‑API‑Keys, sondern GitHub‑PATs
- CI‑Bereinigung  
  - SDK‑Python‑Check und E2E‑Tests‑Workflow, die auf der Original‑Qwen‑Code‑Struktur basieren, wurden entfernt  
  - Da unser Projekt keine Verzeichnisse `packages/sdk-python`, `npm run build`, `npm run bundle` oder `test:e2e` enthält, würde das Beibehalten der Original‑CI zum Fehlschlag führen  
  - Der „Idea World CI“ wurde auf `npm ci` + `npm run lint` reduziert, passend zum aktuellen Repo  
  - PR #3 führte den neuesten Lint‑Check und die manuelle Ausführung des Qwen‑PR‑Reviews aus; danach wurde ein Squash‑Merge durchgeführt
- Web‑Search‑MCP Untersuchung  
  - `web-search-mcp` bietet `bing`, `brave` und `duckduckgo`‑Suche  
  - Hinweis: https://github.com/mrkrsl/web-search-mcp  
  - Geplant ist ein Fork, um das Ergebnis‑Format und den Qwen‑Code‑Flow anzupassen
- Problem mit Qwen 3.6‑Modell entdeckt  
  - Das `.github`‑Workflow‑Sync‑Verfahren wurde fälschlich als reines Kopieren von `.qwen`‑Dateien interpretiert  
  - Bei reinen Verzeichnis‑Synchronisations‑Aufgaben muss zuerst ein Diff‑Check zwischen Quelle und Ziel erfolgen  
  - Die Fähigkeit, Web‑Such‑Ergebnisse zu finden, hat sich verbessert, aber die Interpretation dieser Ergebnisse im Kontext von Code‑Arbeit erfordert zusätzliche Validierung
- Nach 14 Uhr kam es zu einem Internet‑Ausfall, wodurch die RunPod‑Qwen‑Server‑Verbindung abbrach und weitere automatisierte Tests gestoppt wurden  
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-29.md](docs/de/retrospectives/2026-05-29.md)

### 28. Mai 2026

- Projekt erstellen
- Konzept für das Bauernhof‑Spiel zusammenfassen
- Spiel‑Assets gesammelt und heruntergeladen (132 PNG)
  - GitHub‑Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorisierung: characters (26 Stücke), tiles (19 Stücke), objects (36 Stücke), ui (31 Stücke)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline eingerichtet: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9‑Flat‑Config‑Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog‑`fail_level`‑Bug behoben (`errors` → `error`)
  - CodeRabbit AI‑PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — automatisierte Code‑Bewertung (A–F)
- KI‑Tools integriert: CodeRabbit + Qwen Code (RunPod‑self‑hosted)
- LLM: Qwen 3.6 35B (RunPod) für die Entwicklung verwendet
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-28.md](docs/de/retrospectives/2026-05-28.md)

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
