<!-- multilingual-docs: source=README.md lang=de hash=aae611c205fe15290b7cd3281fb0790942b5f3616b11f783de0ed50a6633a69e -->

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

## Das Spiel, das ich ursprünglich erstellen wollte

Das zuerst vorgestellte Spiel war eine Bauernhof‑Simulation. Ich wollte die Ruhe, die ich in Stardew Valley gespürt habe, das ruhige Leben auf dem Bauernhof und ein Leben, das in der Realität momentan nicht umsetzbar ist, im Spiel nachbilden.

Jetzt arbeite ich zunächst an einem Godot‑Modell und Werkzeugen, um das Spiel besser zu machen, bevor ich das eigentliche Spiel entwickle. Der Weg ist nicht verloren, sondern hat sich zu einer Basisarbeit für die Spielentwicklung ausgeweitet.

## Aktuelle Interessen

- Sammlung der offiziellen Godot‑Dokumentation und Umwandlung in JSONL  
- Dokumentation der Gründe für die Migration von Godot 3 → Godot 4  
- Entwurf eines Datensatzes für Godot‑Code‑Erklärungen/‑Umwandlungen  
- Experimente mit Retriever, Validator und LLM‑Aufruf‑Flows  
- Werkzeuge und Modelle entwickeln, die später wieder mit der Spielproduktion verknüpft werden können  

## Entwicklungs‑/Automatisierungs‑Flow

- **LLM**: Experimente auf Basis von Qwen 3.6 35B. Validierung des Flusses für Godot‑Dokumentklassifizierung, Code‑Erklärung und Migration‑Datengenerierung  
- **AI PR Review**: Neben der CodeRabbit‑GitHub‑App wird der qwen‑code‑Workflow angepasst und customisiert, um Kommentare im PR zu hinterlassen  
- **AI PR Review API**: Zunächst wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter‑Free‑Tier mit openai/gpt‑oss‑120b:free  
- **Static CI**: GitHub Actions + ESLint  
- **Code‑Score**: Automatische Bewertung mit CodeFactor von A bis F  
- **Assets**: Kostenlose/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw. prüfen  

## Entwicklungstagebuch

<details open>
<summary>Juli 2026</summary>

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Converter die gesammelten offiziellen Dokumente von 1260 auf 1281 Einträge erweitert  
- Mit dem `Qwen Validation Debugger` von Eintrag 33 bis Eintrag 35 weitergearbeitet  
- Die Registrierung im Suchmaschinen‑Index, das Anpassen des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Webdesign haben zu starkem Burnout geführt; ich habe das Bedürfnis gespürt, Arbeitsumgebung und Vorgehensweise zu ändern  
- Einen Analyse‑Report zur Unterscheidung, ob das Problem beim Prompt, beim Code oder bei der Generierung liegt, erstellt: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)  
- Heute nur den `Qwen Validation Debugger` aufgeräumt  
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)
</details>

### 12. Juli 2026

- Bei Vercel wurde die mehrsprachige Entwicklungs‑Tagebuch‑App in die Produktion gestellt
- Bereitstellungslink: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Derzeit ist es die Standarddomain von Vercel, und später, wenn eine benutzerdefinierte Domain verbunden wird, soll der offizielle Link im README ausgetauscht werden
- Mit dem Markdown → JSONL Converter wurde die Menge der konvertierten offiziellen Dokumente von 1230 auf 1260 erhöht
- Am 11. wurde eine automatische Übersetzungspipeline eingeführt
- Rückblick: [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)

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
- Überprüfen, ob koreanischer Text im Übersetzungsergebnis unverändert bleibt.
- Sicherstellen, dass keine Leerzeichen verloren gehen.
- Die Markdown‑Struktur muss erhalten bleiben.
- Code‑Fences, Links, Bilder und Überschriften dürfen nicht verändert werden.
- Bei Sprachen, die wie Chinesisch kürzer werden, darf nicht nur die Länge verglichen werden.
- Das Ergebnis muss tatsächlich lesbar sein und keine merkwürdigen Abweichungen vom Original aufweisen.

**Fehlerprotokoll‑Kriterien:**
- Unterscheiden Sie Fehlertypen wie `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten.
- Protokollieren Sie Antwort‑Header, -Body, Laufzeit, Modellname, Eingabegröße und Token‑Verbrauch.
- Verhindern Sie, dass ein einzelner Fehler die gesamte Pipeline stoppt oder das Ergebnis verloren geht.
- Bei wiederholten Fehlern zuerst die Ursache analysieren.

**NVIDIA‑API‑Nutzungsrichtlinien:**
- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.
- `gpt-oss-120b` unterstützt Eingabekontexte bis zu 128 k, aber die Ausgabe ist laut NVIDIA‑Richtlinie auf etwa 4096 Token begrenzt.
- Auch wenn große Eingaben möglich sind, kann das Ergebnis wegen des Ausgabelimits abgeschnitten werden; daher wird das Chunk‑Limit auf 4096 Token festgelegt.
- Es werden maximal 40 Aufrufe pro Minute versucht; bei Fehlern gelten Warte‑/Retry‑Strategien.

**Hard‑Coding‑Richtlinien:**
- Verwenden Sie Strukturen wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parsing.
- Ändern oder entfernen Sie keine spezifischen Wörter oder Phrasen willkürlich.
- Entfernen Sie nicht `example.com`.
- Registrieren Sie Dokumentdateien nicht einzeln über Pfade.
- Vermeiden Sie erzwungene sprachliche Ersetzungen oder Manipulationen einzelner Sätze/Wörter.

**Betriebsrichtlinien:**
- Sowohl GitHub Actions als auch ein selbstgehosteter Mac‑Runner werden geprüft.
- Auf dem Mac soll nach Abschluss automatisch ein Commit/Push erfolgen.
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.
- Log‑Ausgaben müssen zeigen, welche Sprache/Datei/Chunk gerade verarbeitet wird.
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt müssen klar dokumentiert werden.

**Neben der Übersetzung:**
- Ich habe kürzlich ein interessantes Dokument entdeckt.

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen
- Mit `curl` lässt sich die API sogar ohne Schlüssel anrufen und erhält Text‑Antworten; Bildgenerierung scheint ebenfalls möglich
- Vielleicht lässt sich das leicht experimentell nutzen, ohne sich um Kosten zu sorgen
- Ich habe bereits ein kleines Projekt damit gebaut und plane, nach weiterer Nutzung das Ergebnis später zu veröffentlichen

- Die Versions‑Trennungs‑JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde neu organisiert
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑Code und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht in separate JSONL‑Dateien für Godot 3 bzw. Godot 4 aufgeteilt, sondern gemeinsam mit Godot 3‑ und Godot 4‑Code in ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL eingefügt
  - Die erwarteten Validierungswerte des `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL sind für Godot 3‑Code `Ja`, für Godot 4‑Code `Nein`
  - Für das irrelevante Umwandlungs‑JSONL werden die Validierungswerte sowohl für Godot 3‑Code als auch für Godot 4‑Code auf `Nein` gesetzt
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown -> JSONL Converter die Menge der offiziellen Dokumente für JSONL‑Konvertierung von 1074 auf 1180 erhöht.
- In den frühen Morgenstunden habe ich zusammen mit einem SSAFY‑Kameraden gearbeitet und über KI‑Philosophie, Astronomie und verschiedene Hypothesen gesprochen; dabei hatte ich das Gefühl, dass mein Denken deutlich erweitert wurde.

- Mit einem SSAFY‑Kollegen über das Thema „Wird KI nicht genauso sein wie Menschen?“ gesprochen und dabei AI‑Training und menschliches Lernen nebeneinander betrachtet
  - Der Prozess, in dem ein Baby die Welt durch Sinne wie Sehen, Hören und Riechen lernt, wirkt wie SFT, und wenn das Baby dieselben Worte wiederholt, könnte die Korrektur durch die Eltern wie DPO erscheinen

- Wenn man eine KI‑Simulation erstellt, könnte man KI in der Kindheitsphase, trainierte KI sowie Nachkommen/Verlust/Entstehungs‑Ereignisse einbauen und sich vorstellen, dass sogar natürliche Ereignisse wie die Entstehung/Evolution der Erde, Meteoriten und Erdbeben berücksichtigt werden könnten.

- Wenn alle KI dieselbe Philosophie und dieselben Sicherheitsregeln hätten, könnten sie entweder zum Durchschnitt konvergieren oder zusammenbrechen; daher denke ich, dass ein Ökosystem von KIs mit unterschiedlichen Philosophien und Fähigkeiten nötig ist.
  - Der altersbedingte Gedächtnisverlust oder Demenz lässt sich mit den Halluzinationen von KI vergleichen, und das Führen von Tagebüchern/Lesen/Verstehen von Kontext fühlt sich für Menschen ebenfalls wie kontinuierliches Lernen und Gedächtniskorrektur an.
- Ich habe auch kurz das von einem SSAFY‑Kommilitonen geteilte Referenzmaterial überprüft
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Eine Seite, auf der man die Docusaurus‑Dokumentationssite direkt im Browser testen kann
  - DesignCompass‑Artikel zu Meta Astryx: Ein Artikel über das von Meta veröffentlichte Designsystem auf Basis von React + StyleX. Interessant war, dass das Designsystem so gestaltet ist, dass ein KI‑Coding‑Agent es leicht verstehen und verwenden kann.

- Da die README immer größer wird, könnte die Qwen PR Review den eigentlichen Code‑Review‑Kontext nicht richtig erfassen, weil sie den README‑Text liest.

- Im Qwen PR Review-Workflow wurde geändert, dass `README.md` von der Review‑Eingabe ausgeschlossen wird
- Mit dem `Qwen Validation Debugger` wurden die Einträge von Nummer 23 bis 32 fortgeführt
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Gestern beim Übersetzen kam mir plötzlich die Idee. Was wäre, wenn ich meine Rückblicke, Fehlermeldungen und Denkprozesse wie die 9‑Sprachen‑Sites von Vercel betreiben würde?
- Das ist erst nach der Einführung eines Übersetzungsprogramms zu überlegen; im Moment bleibt es eine Ideensammlung.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokument‑JSONL von 1 040 auf 1 074 erhöht.
- Mit dem `Qwen Validation Debugger` wurde nach Eintrag 22 nur bis Eintrag 23 weitergemacht.
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Da ich ein Godot‑Modell erstellen und darauf basierend Spiele entwickeln will, soll täglich ein Stichwort in [docs/story/README.md](docs/de/story/README.md) festgehalten werden.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokument‑JSONL von 950 auf 1 040 erhöht.
- Mit dem `Qwen Validation Debugger` wurden nach Eintrag 10 die Einträge 11 bis 22 aufgezeichnet.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte wegen Kontingent‑ und langer Verarbeitungszeit; daher wurde auf lokale Ausführung auf dem MacBook umgestellt. Beim Übersetzen von Chunks kommt es jedoch gelegentlich zu leeren Antworten, sodass die Einführung vorübergehend pausiert wurde.
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nachdem ich am 4. Juli eine strenge Lizenz gesetzt hatte, habe ich danach geschlafen, war aber nicht beruhigt und habe meine Gedanken sortiert.
- `idea_world` wurde wie ein Hobby‑Repository erstellt, aber ich habe das Gefühl, dass die strengen Warnungen nicht zum Charakter des Repositories passen.
- Durch diesen Anlass habe ich ein Retrospektive geschrieben, um mich selbst zu reflektieren.
- Mit dem Markdown -> JSONL Converter habe ich die Menge der konvertierten offiziellen Dokumente von 850 auf 950 erhöht.
- Bei den kostenlosen NVIDIA‑Endpunktmodellen scheint das Antwort‑`max_tokens`‑Limit bei etwa 4096 zu liegen, was ich beim Testen der Übersetzungspipeline festgestellt habe.
- Retrospektive: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Ich bin sehr an meinen Arbeiten hängend, daher habe ich eine Lizenzdatei erstellt, um den Code/Dokumente/Daten des Repositories zu schützen.
- Die Root‑Lizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihren eigenen Originallizenzen folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis hinzugefügt.
- Damals machte ich mir große Sorgen, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten, aber am 5. Juli habe ich beschlossen, die Formulierung zu mildern und sich auf Herkunft/Hinweis zu konzentrieren.
- Ich plane, künftig die gesammelten Roadmaps, Retrospektiven, Beobachtungsprotokolle und Implementierungsaufzeichnungen in einer umfangreichen Dokumentenbereinigung zusammenzufassen.
- Anhand des offiziellen GitHub‑Dokumentations‑Übersetzungsflusses habe ich vorläufig 9 Sprachoptionen für README‑Mehrsprachigkeits‑Links bereitgestellt:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktionierte bisher für vier Sprachen; um sie auf alle neun Sprachen auszudehnen, sind weitere Tests nötig.
- Retrospektive: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch Instagram Reels habe ich die Information erhalten, dass NVIDIA unter `https://build.nvidia.com/models` Modell‑APIs anbietet
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte, die im Filter **Free Endpoint** auftauchen
  - Der genaue Umfang der kostenlosen Bereitstellung, Aufruf‑Limits und nutzerspezifische Bedingungen pro Modell müssen noch geprüft werden
  - Es wird untersucht, wie das in die Godot‑Dokumentation/Datenverarbeitungs‑Pipeline integriert werden kann
- Da derzeit viele Dokumente angesammelt sind, ist geplant, ein automatisches Übersetzungssystem aufzubauen
  - Zunächst muss ein Workflow entwickelt werden, der offizielle Dokumentation, Rückblicke und Entwurfsdokumente mehrsprachig aufbereiten kann
  - Der zugehörige automatische Übersetzungs‑Workflow wird bereits in einem privaten Repository getestet
  - Die Übersetzungspipeline, die die kostenlosen NVIDIA‑Modell‑APIs nutzt, funktioniert teilweise auf Basis von GitHub‑Workflow‑Secrets
  - Sobald sie vollständig stabil ist, wird sie eingeführt; Übersetzung und Synchronisation benötigen jedoch relativ viel Zeit
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokumente von 737 auf 850 JSONL‑Einträge erhöht
- Der am 30. Juni erstellte `Qwen Validation Debugger` hat von 50 Testfällen bis zum 10. Fall verifiziert
  - Bei Testfall 1 wurde ein Fall entdeckt, in dem ein alternatives Code‑Erklärungs‑Snippet in `docs_chunks` fälschlich als **Ja** bewertet wurde
  - In den Fällen 3, 4 und 7 wurde das Migrations‑Argument für Godot 3 bereits fälschlich als **Ja** an Code‑Snippets von Godot 4 angehängt
  - In Fall 8 erschien ein ähnlicher `docs_chunks`‑Vorschlag, der zwar vom tatsächlichen Code abwich, dennoch als **Ja** eingestuft wurde
  - Statt einzelne Zeichenketten zu blockieren, wird die Validierungs‑Prompt so verfeinert, dass sie die Beziehung zwischen aktuellem Code und JSONL‑Vorschlag genauer beurteilt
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

- Anfangs war die Struktur so, dass JSONL, die mit Godot 3‑Code erstellt wurden, nur mit Godot 3‑Code validiert wurden und JSONL, die mit Godot 4‑Code erstellt wurden, nur mit Godot 4‑Code validiert wurden
  - In der Praxis muss jedoch geprüft werden, ob bei Anbringung von Godot 3‑JSONL an Godot 4‑Code ebenfalls „Nein“ ausgegeben wird
  - Deshalb wurden für jeden Slot separate Schaltflächen „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt erfolgen Auswahl des Elements, Labeling, Code‑Generierung, JSONL‑Erstellung, Godot 3/4‑Kreuzvalidierung sowie die Ansicht von Roh‑Prompt/Response auf einem einzigen Bildschirm
  - Statt einfach nur schnell viel zu produzieren, ist es jetzt am wichtigsten, dass man nicht mehr verwirrt ist, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich der zu merkende Zustand für den Menschen, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man sendet, in welcher Reihenfolge die Batch‑Erstellung/Validierung von JSONL aufgerufen wird und wie Validierungs‑ und Anforderungs‑Prompts zusammengesetzt sind
  - Die erwartete Antwort ist je nach Labeling und Slot‑Charakteristik festgelegt, sodass die „Ja“/„Nein“‑Kriterien nicht verwirrend sind
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich schnell erkennen, welche Code‑ und JSONL‑Kombination fehlschlug
  - Auch wenn ein Fehler durch den Prompt verursacht wurde, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind
- Da das Tool nun weitgehend fertig ist, plane ich, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien schrittweise zu verfeinern
- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute geht es darum, zu entscheiden, welchem Such‑/Verifizierungs‑Ansatz wir folgen wollen
  - `chunkText` bleibt unverändert als Eingabe, und wir müssen entscheiden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden sollen
  - Anfangs war es noch kein fester Entwurf, sondern wir hatten nur die Vor‑ und Nachteile der einzelnen Suchmethoden, die wir über ChatGPT erhalten hatten, sowie die `Ja`/`Nein`‑Antwortflüsse als Entscheidungsgrundlage gesammelt
  - Anschließend haben wir anhand von Simulationen und einer Gesamttabelle die F‑Strategie priorisiert
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Das heißt, wir verwenden `chunkText` weiterhin als Such‑Input, sammeln zunächst breit Kandidaten mit BM25 und Embedding, sortieren sie anschließend mit dem Reranker und lassen zuletzt Qwen prüfen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Validierungsschritt besteht darin, mit Qwen jeweils 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle zu testen
  - In jeder Tabelle werden etwa 50 Stichproben in „relevante Fälle“ und „nicht‑relevante Fälle“ aufgeteilt, um zu beobachten, wie sich die Antworten bei erwarteten `Ja`‑ bzw. `Nein`‑Fällen unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator die gefundenen JSONL als gültige Belege für den Code‑Chunk akzeptiert oder verwirft
  - Da wir alles manuell durchführen, ist das zu testende Volumen größer als erwartet
  - Wir haben 50 Godot‑Testfälle erstellt, und für jeden Fall müssen alle drei Tabellen (`docs_chunks`, `api_mapping`, `label_prototypes`) geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax erzeugen wir einen Godot‑Code‑Chunk und erstellen erwartete `Ja`/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes`; anschließend prüfen wir mit Prompt + Testcode + sechs Daten, wie das Antwortmuster ausfällt
  - Für nicht‑gemeinsame Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikationskennzahl (z. B. F1‑Score) zusammenzufassen, müssen wir die wahren/ falschen Resultate aller Fälle manuell festhalten
  - Daher ist es unrealistisch, alle 50 Fälle an einem Tag abzuschließen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen wechseln wir von einer reinen Erhöhung der Testanzahl zu einer Analyse der bisherigen `Ja`/`Nein`‑Antwortmuster
  - Wir haben tatsächlich 5 von 50 Fällen bearbeitet
  - Schon bei diesen 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich sind
  - Insbesondere bei versionsabhängigem Code kann ein mit Godot 3 erstelltes JSONL beim Prüfen von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrationsbelegen ein `Ja` ergeben, und umgekehrt kann ein Godot 4‑JSONL beim Prüfen von Godot 3‑Code ein uneindeutiges Ergebnis liefern, wenn Quell‑/Ziel‑Zeichenketten vermischt sind
  - Deshalb sollten wir ab dem nächsten Test nicht nur prüfen, ob die 6 Antworten `Ja`/`Nein` entsprechen, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann die `JSONL‑Erstellungs‑Version` und die `Prüf‑Code‑Version` getrennt protokollieren
  - Dabei wird klar, dass wir nicht nur den Validierungs‑Prompt anpassen, sondern auch die Prompt‑Strategie und die Datensammlungs‑Strategie überarbeiten müssen
  - Künftig sollten wir beim Erstellen von JSONL die Sammlung/Erzeugung so trennen, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrationsbelege nicht vermischt werden
  - Gleichzeitig läuft die Konvertierung von offizieller Dokumentation Markdown → JSONL weiter; bis heute wurden von insgesamt 1 570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
  - Test‑Protokoll: [Qwen Godot‑Code‑JSONL‑Beleg‑Matching‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schemas zur Referenz: [Qwen‑Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Recherche‑Notiz: [Retriever‑Such‑Alternative‑ChatGPT‑Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Beispiel‑Zerlegungs‑Dokument: [Retriever‑Such‑Alternative‑Zerlegungs‑Dokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detail‑Dokumente pro Alternative: [A aktuelle Volltextsuche](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B nur BM25](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C nur Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen‑Abfrage‑Profil](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F Reranker + Validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. geschriebenes [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) erneut gelesen und festgestellt, dass die Konsistenz des gesamten Dokuments fehlt
  - Statt Inhalte einfach anzuhängen, ist ein Dokument nötig, das das gleiche Thema zum Stand vom 27. neu strukturiert
  - Deshalb wurde [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das am 27. zuerst erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabeverhalten schwer nachzuvollziehen war
  - Anschließend wurde die Dokumentationsrichtung anhand von PR‑Feedback neu ausgerichtet
  - Die Form wurde geändert, sodass in den ausgeklappten Eingaben `# <relative Pfad>` konkret angegeben wird, welche Zeile welcher Datei in den AST‑Parser gelangt
  - Wie bei `player.gd` E020‑E034 wird anhand tatsächlicher Zeilenbereiche beschrieben, wie ein Teil des Textes in die Retriever‑Suche und die LLM‑Entscheidung übergeht
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Textabschnitts verwendet – diese Regel wurde erneut fixiert
- `docs_chunks`, `api_mapping`, `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, wobei die LLM die gefundenen Kandidaten erneut verifiziert
- Die heutige Arbeit hatte das Ziel, vor der eigentlichen Implementierung festzulegen, wie Eingaben und Ausgaben an welchen Stellen verbunden werden, um zu verhindern, dass die KI willkürlich Bereiche ändert oder nur abstrakte Strukturbeschreibungen liefert
  - Roadmap: [Linienverfolgungs‑Flow von Quell‑Eingabe zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Flow zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` gestartet, um die Godot‑Projekteingaben direkt zu inspizieren
  - Die mit `# <relative Pfad>` ausgeklappten Projekteingaben werden dateiweise wieder aufgeteilt; `.gd` wird zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Ein kleines Godot‑Projekt wurde getestet und in `5 files`, `14 chunks`, `AST 9`, `Direct 5` zerlegt
  - Dokumente wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen und der Ausschluss sowie dessen Grund bleiben sichtbar
- UI zum Debuggen pro Chunk hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Probleme, die beim praktischen Einsatz des Web‑Debuggers auftraten, wurden behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seiten‑Load wurde entfernt
  - Auch nach erneutem Hochladen derselben Datei/Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Dateiresponsen hinzugefügt
  - Beim PostgreSQL‑Suchpfad wird ein möglicher Fehler beim Erzeugen/Verbinden des Clients durch ein geschütztes `client.end()` abgefangen, sodass das Aufräumen sicher abläuft
- Das Ergebnis der Implementierung wurde mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping`, `label_prototypes` allein anhand von `chunkText` zurückkommen
  - Außerdem muss entschieden werden, wie die Qwen‑Validierung beurteilt, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen wird
- Vor der DB‑Integration wurden Demo‑Godot‑Chunks und zugehörige/irrelevante JSONL mit GPT erzeugt, um Prompt‑Matching‑Experimente durchzuführen
  - Zunächst fragte man: „Enthält dieses JSONL Code‑Inhalte? Bitte nur Ja/Nein antworten.“ – sowohl relevante als auch irrelevante JSONL wurden mit „Ja“ beantwortet
  - Danach wurde die Regel eingeführt, dass einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten
  - Statt breiter Wortähnlichkeiten oder Vorwissen der LLM über Godot zu nutzen, soll ausschließlich der im JSONL angegebene String als Beleg herangezogen werden: relevante JSONL → „Ja“, irrelevante → „Nein“
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf einer vagen semantischen Ähnlichkeit, sondern darauf basieren muss, ob das gefundene JSONL einen direkten String‑Beleg für den aktuellen Chunk enthält
  - Beobachtungstagebuch: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammel‑Status](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungstagebuch: [JSONL‑Beleg‑Matching‑Prompt Beobachtung](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen/irrelevanten JSONL erstellt werden, um wiederholt zu testen, welche Belege Qwen zu „Ja“ bzw. „Nein“ führen

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Flow beschrieben, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntax‑Analyse, sondern wird getrennt nach Analyse‑Intention und Retriever/LLM‑Entscheidungsrichtung behandelt
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Quell‑Metadaten
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Snippets extrahierten APIs, Symbolen, Identifiern und Prompt‑Intent‑Wörtern im Vektor‑DB suchen
  - Das heute erstellte Dokument muss morgen erneut geprüft werden. Insbesondere muss überprüft werden, ob die Grenzen zwischen AST‑Chunk, Direct‑Chunk, Retriever‑Query und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Flow von Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 25. Juni 2026

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Beschreibungen verwendet. Offizielle Dokumentations‑Chunks werden anhand von AST‑/Code‑Fragmenten und Prompt gesucht, nicht relevante Belege werden verworfen und anschließend ein Beschreibungs‑JSONL erzeugt.
  - `api_mapping` ist das Ziel, in dem gespeichert wird, wie Funktionsnamen, Klassennamen und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, das Transformationsmuster speichert, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub bzw. das lokale Dateisystem wird in AST‑/Code‑Fragment‑Einheiten analysiert, die erforderlichen Retriever werden aufgerufen und anschließend Qwen 3.6 on‑demand gestartet – die Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdown wird je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen in Nutzung/Aufrufmustern) eingeteilt und als JSONL gespeichert.
  - Die Retriever‑Ergebnisse pro Fragment, die LLM‑Validierungsergebnisse und die Validator‑Durchläufe werden im JSONL/Score‑DB‑Fluss gespeichert.
  - Die Spalten, Aggregationsmethoden und Klassifizierungs‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für die Vor‑Klassifizierungsergebnisse des Dateisystems.
  - Auf Basis des klassifizierten Dateisystems soll später Quellcode für SFT und DPO erstellt werden.
  - Während der Dokumentation der LLM‑Klassifizierung stellte sich heraus, dass entgegen der ursprünglichen Anforderung der von LLM erzeugte Code nur die ersten 3000 Zeichen des gesamten Markdown‑Dokuments übermittelte; dies wurde korrigiert, sodass nun das komplette Markdown gesendet wird.
  - Dieser Vorgang hat erneut verdeutlicht, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifizierung des tatsächlichen Verhaltens des Codes ist.
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgeführt wurde.
  - Nach dem Neustart der App wurde die noch zu bearbeitende Datei auf `pending` zurückgesetzt; ein erneuter Start nutzte die bereits vorhandenen Klassifizierungsergebnisse und setzte die Verarbeitung ab derselben Datei fort.
  - Für langwierige Konvertierungsaufgaben ist ein Benachrichtigungssystem nötig, das frühzeitig über das Beenden/Erreichen eines nicht‑antwortenden Zustands des RunPod‑Servers informiert.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungsprotokoll: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)

- Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22. Juni 2026

- Godot‑Offizielle Dokumentation: Lokale PostgreSQL‑Einrichtung für RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis wird ein `pgvector/pgvector:pg16`‑Container gestartet
  - DB‑Payload‑Spalten werden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl`, `label_prototypes.jsonl` angepasst
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Indizes für Keyword‑/Exact‑Suche definiert
  - Die Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt
  - DB‑Einrichtungsdokument: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Prozess zur Vorbereitung des Markdown‑→‑JSONL‑Konverters und des Einspielens in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein Zwischen‑JSONL‑Produkt konvertiert, um eine Vorschau/Validierung zu ermöglichen
  - Das Konverter‑Ergebnis wird in `docs_chunks`, `api_mapping`, `label_prototypes` aufgeteilt und in einer Struktur abgelegt, die das Einspielen in die lokale PostgreSQL erleichtert
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das erneute Privatisieren des Repositories und Überlegungen zur Veröffentlichung wurden im Rückblick festgehalten
  - Aufgrund von Unsicherheit über das aktuelle Können war eine Veröffentlichung belastend, aber das Teilen von Aufzeichnungen kann anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen
  - Geplant war, in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM einen lokalen LLM‑Endpoint zu betreiben und diesen zur Automatisierung von GitHub‑Workflows/PR‑Reviews zu nutzen
  - Wegen Verlust des Oracle‑Cloud‑Kontos und des umständlichen RunPod‑Setups wird die LLM‑basierte PR‑Review‑Automatisierung vorerst verschoben
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu laden
  - Da die Konvertierung einer Datei mehr Zeit beansprucht als erwartet, ist noch unklar, ob alle 1 500 Dateien heute abgeschlossen werden können
  - Nach aktuellem Log‑Stand wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien, insgesamt also 43 Dateien verarbeitet
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch ein Aufwand von etwa 42 Stunden erwartet
- Für morgen und übermorgen ist die Zeit voraussichtlich knapp, daher wird der weitere Validierungsplan festgehalten
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL importiert und geprüft, ob sie durchsuchbar sind
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird in einem kleinen Test von einem Python‑Skript aus der Quellcode‑→‑AST‑Parser‑→‑Retriever‑→‑Evidence‑JSONL‑→‑Qwen 3.6‑API‑Aufruf‑Kette verifiziert
  - Zwischendurch wird geprüft, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet

### 21. Juni 2026

- Das gesamte Godot LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrahmenbedingungen wankten
  - Es wird entschieden, zuerst die gesamte Architektur als Ganzes zu ordnen und anschließend die detaillierten Architekturen für jeden Schritt separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das RAG‑Klassifikator‑Schema und die Architektur der offiziellen Godot‑Dokumentation wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Definition der Kriterien zur Umwandlung der Markdown‑Originale aus `outputs/godot_docs_full/pages` in JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Verantwortlichkeits‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)

- An Qwen gestellte Frage zur Implementierungsrichtung des Markdown -> JSONL Konverters als Rückblick festgehalten
  - Über einen einfachen CLI‑Konverter hinaus werden Web‑Upload, API‑Schlüssel‑Eingabe, Überprüfung des Konvertierungs‑Diffs, Schema‑Validierung und Multi‑Table‑Routing benötigt
  - Es wird angegeben, dass eine Markdown‑Datei gleichzeitig `docs_chunks`, `api_mapping`, `label_prototypes` zugeordnet werden kann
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

### 2026 Juni 17

- Die Ausrichtung des Godot 4‑Coding‑Modells wurde von reinem Q&A‑Lernen zu einem **SWE‑Agent‑Trajectory‑Learning**‑Ansatz umstrukturiert  
  - Allein kleine Instruction‑Q&A reichen nicht aus, um Projekt‑Anfragen wie „Erstelle eine Karte“ zu bearbeiten  
  - Ein echter Coding‑Agent benötigt einen kompletten Trajectory von Repository‑Durchsuchung, Dateiauswahl, Code‑Änderung, Test/Validierung bis zur Patch‑Erstellung  
  - Als Schlüsselbegriffe wurden `Long-context repository-level software engineering agent training` und `SWE-agent trajectory training` notiert  
  - Als Referenzbeispiele wurden SWE‑Agent‑Trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai‑Dataset zusammengefasst  

- Der gesamte Roadmap für die Entwicklung eines Godot‑LLM wurde in Bild‑ und Textform festgehalten  
  - Der Gesamtfluss wurde in die Phasen `Daten → 1. RAG‑Chatbot → SFT → DPO → SWE‑Agent` eingeteilt  
  - Von **Stage 0** (Vorbereitung) bis **Stage 6** (kontinuierliche Verbesserung) wurden Daten‑Erfassung/‑Strukturierung, 1. RAG‑Chatbot, Daten‑Labeling, Modell‑Training, SWE‑Agent‑Entwicklung sowie Betrieb/​Retraining beschrieben  
  - Der Kern: Zuerst den 1. RAG‑Chatbot zum Godot‑Dokumentations‑Experten machen, diesen zum Labeln/​Aufbereiten von GitHub‑Daten nutzen und anschließend das Modell sowie den SWE‑Agent erweitern  

- Ergänzende Notiz zum Daten‑Generierungs‑Framework auf Basis eines Godot‑RAG‑Judgers  
  - Die endgültige Label‑Entscheidung wird nicht dem LLM überlassen, sondern vom System‑Pipeline‑Mechanismus getroffen  
  - Das LLM übernimmt nur unterstützende Generierungs‑Aufgaben (geänderter Code, Erklärungen, SFT‑Fragen/‑Antworten, DPO‑Negative‑Beispiele, Patch‑Entwürfe)  
  - Der Ablauf umfasst API‑Mapping‑DB, offizielle Dokumentations‑Vektor‑DB, Label‑Prototype‑DB → Symbol‑Extraktion → Suche → Label‑Scoring → JSONL‑Zusammenstellung/‑Validierung  
  - Die zu erzeugenden Datensätze wurden in acht Kategorien eingeteilt: Version‑Classification, API‑Mapping, Migration‑Fix, Instruction‑SFT, DPO‑Preference, Repo‑Explorer, Patch‑Generation, Metadata‑Verification  

- Separate Notiz zum MVP‑Entwicklungs‑Flow, bei dem das Qwen 3.6‑Coding‑Model an den Godot‑RAG‑Judger anschließt  
  - Von der Vorbereitung des Original‑Archives `godot_docs_full.zip` über das Chunking mit `chunk_docs.py`, Godot‑spezifische Nachbearbeitung bis zum Aufbau einer lokalen Such‑Infrastruktur wurde alles dokumentiert  
  - Durch Kombination von Vector‑DB, Keyword‑Index, Reranker, API‑Mapping‑DB und Label‑Prototype‑DB entscheidet das System die Labels  
  - Nach Strukturierung der GitHub‑Daten wird der RAG‑Judger ausgeführt; das LLM bleibt nur für unterstützende Generierung (geänderter Code, Erklärungen, QA‑Beispiele) zuständig  
  - Im ersten Qwen 3.6‑SFT‑Durchlauf liegt der Fokus auf Godot 4‑Priorität, Grund‑GDScript‑Ausgabe und Ablehnung von Godot 3‑APIs; anschließend folgen DPO‑ und SWE‑Erweiterungen  

- Lösung des Problems mit der GitHub‑Contributions‑Anzeige durch Anpassung von Git‑Author/Email  
  - Globale Git‑Konfiguration auf `yyeongjin <appsky1888@gmail.com>` geändert  
  - Festgestellt, dass im bisherigen `main`‑Verlauf Author‑/Committer‑Emails gemischt waren (lokaler Host, Naver, GitHub‑noreply usw.)  
  - Author‑/Committer‑Einträge im `main`‑Verlauf auf `yyeongjin <appsky1888@gmail.com>` vereinheitlicht und remote aktualisiert  
  - Der Zustand vor dem Rewrite wurde in einem lokalen Backup‑Branch `backup/before-author-email-rewrite-2026-06-17` gesichert  

- Dokumentation  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - Forschungs‑Notiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 Juni 14

- Im Bus nach Seoul habe ich meine Fragen zum Godot 4‑Datensatz/RAG‑Pipeline neu strukturiert  
  - Zunächst dachte ich, man crawlt die offizielle Godot‑Dokumentation, wandelt GitHub‑Projekte in `md`‑ bzw. `jsonl`‑Formate um und lässt den RAG‑Chatbot entscheiden, ob es sich um Godot 3 oder 4 handelt  
  - Dabei stellte sich die Frage, ob das gesamte Projekt‑Kontext‑ und die gefundenen Dokument‑Snippets gleichzeitig in das Modell‑Input‑Context passen  

- Überlegungen zu den Eingabe‑Context‑Grenzen eines RAG‑Chatbots  
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, zahlreiche `.gd`‑Dateien, Szenen‑Dateien und Ressourcen‑Pfade  
  - Werden zusätzlich die per RAG gefundenen offiziellen Dokumente angehängt, wächst das Input‑Volumen stark; daher ist die Auswahl relevanter Dateien und Dokument‑Snippets wichtiger als das bloße Sammeln vieler Texte  

- Fragen zur Form des Frage‑/Antwort‑Datensatzes  
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer mit einer einzigen Code‑Antwort  
  - Es sind mehrere Inferenz‑Schritte nötig: Projekt‑Struktur erfassen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot 4‑Syntax prüfen, zu ändernde Dateien bestimmen usw.  
  - Deshalb stellt sich die Frage, ob ein Instruction‑Datensatz nur den finalen Code enthalten sollte oder ob auch die Such‑ und Entscheidungs‑Schritte dokumentiert werden müssen  

- Bedenken, dass Python‑Gewichte bei Chunk‑Verarbeitung wieder dominanter werden könnten  
  - Selbst bei der Anfrage „Erstelle eine Karte mit Godot 4“ könnte das Modell während des Chunk‑basierten Lesens von Projekt‑ und Dokument‑Daten wieder stark auf Python‑Pre‑Training‑Gewichte zurückgreifen  
  - Es ist nötig, den Godot 4‑Kontext bereits zu Beginn des Prompts stark zu betonen und im Daten‑Pre‑Processing sicherzustellen, dass keine Python‑artige Antworten oder Godot 3‑Code mehr vorkommen  

- Zusammenfassung des Tages  
  - RAG oder Crawling allein lösen das Problem nicht; entscheidend ist, zu designen, welchen Kontext das Modell liest und welche Entscheidungen es trifft  
  - Der Projekt‑Kontext soll nach Datei/​Rolle/​Abhängigkeit aufgeteilt werden; die Instruction‑Daten sollen nicht nur die End‑Antwort, sondern bei Bedarf auch den Such‑ und Entscheidungs‑Flow enthalten  
  - Der Godot 4‑Kontext muss während der Inferenz nicht verwässert werden – Prompt, Tags, Filter und Präferenz‑Daten sollten stärker gestaltet werden  

- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Ich habe beschlossen, nach langer Zeit das Entwicklungs‑Review erneut zu schreiben
  - Ich habe es immer aufgeschoben, weil ich nur perfekte Aufzeichnungen hinterlassen wollte
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und den Architekturentwurf für ein auf Godot spezialisiertes Codierungsmodell zusammengefasst
- Ich habe ein Experiment durchgeführt, um die RunPod‑Kosten zu senken, indem ich Qwen‑Modelle auf meinem lokalen PC bereitstelle
  - Ich wollte ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung ausführen
  - Allerdings waren Netzwerkgeschwindigkeit und Latenz problematisch, und bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Für das Training eines Godot‑spezifischen Modells habe ich zunächst die Datensatzerfassungsmethode untersucht
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) wurde als Referenz‑Dataset identifiziert
  - Mit Gemini habe ich analysiert, wie dieses Dataset erstellt wurde
  - Kern war, dass GitHub‑Repository‑Einheiten wie [README.md](README.md), `.gd`‑Dateien und Projektstrukturen zu einem einzigen Text zusammengeführt werden und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntaxunterschiede Godot 3/4‑Versionen klassifiziert werden
  - Insbesondere zeigte sich, dass man mithilfe von Versions‑Hinweisen wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` auch bei nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien eine Versionsfilterung durchführen kann
- Um den Fine‑Tuning‑Prozess zu verstehen, habe ich ein Fine‑Tuning‑Video zu der klassischen Programmiersprache OPL angesehen
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde deutlich, dass das Sammeln von Datasets und das Aufbereiten für das eigentliche Training separate Aufgaben sind
- Ich habe den SSAFY‑Coach gefragt, wie man Daten von nicht‑mainstream‑Sprachen einer bestimmten Version effektiv sammelt
  - Die derzeit betrachteten Godot‑Daten entsprechen eher einem rohen Code‑Dataset als einem Q&A‑Dataset für das Training von Assistenten
  - Für ein Chatbot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und in ein Instruction‑Dataset umwandeln
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark python‑zentrierte Antworten liefern, die es bereits gelernt hat
- Als Kandidat für ein Instruction‑Dataset habe ich [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da es überwiegend Python‑zentriert ist, ist es nicht direkt für reines Godot 4‑Training geeignet
  - Ich fragte mich, ob man das Modell dazu bringen kann, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen, kam jedoch zu dem Schluss, dass das klare Setzen des Kontextes „Godot“ die Wahrscheinlichkeit einer korrekten Antwort erhöht, weil das Ausgangs‑LLM stark auf Python gewichtet ist
- Ich habe einen Senior‑Studenten zu RAG‑ und Prompt‑Strategien befragt
  - Statt alle Daten in das Modell zu injizieren, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten aufgebaut werden, das nur die benötigten Informationen abruft – ein pragmatischer Ansatz
  - Da das erneute Indizieren großer Dokumentmengen kosten‑ und zeitintensiv ist, erscheint in der aktuellen Phase ein auf Suche/Prompting basierendes System geeigneter als reines Training
- Ich habe die anfängliche Architektur für ein Godot‑spezifisches Codierungsmodell entworfen

- Anfangs dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei einem Fehler Godot‑3‑Code, Python‑Code oder veraltete APIs in den Antwortdaten vermischt werden könnten, habe ich die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot‑3/4‑Versionen habe ich ein Design mit einem RAG‑Chatbot an der Front konzipiert
  - Ich dachte daran, die offizielle Godot‑Migrationsdokumentation und die Godot‑4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu erstellen und diesen zu nutzen, um zu bestimmen, ob gesammelte Daten zu Godot 3 oder 4 gehören
  - Anschließend soll nur der als Godot 4 identifizierte Datensatz zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT habe ich zusätzliche Einblicke in die SFT/DPO‑Lernrichtung erhalten
  - Bei SFT können Aufgaben wie Godot‑3/4‑Klassifizierung, Godot‑3 → 4‑Konvertierung, Godot‑4‑Code‑Generierung, Godot‑4‑Fehlerbehebung und Godot‑3‑API‑Ablehnung/Korrektur erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot‑3‑Code` und `gute Antwort = reine Godot‑4‑Code‑Antwort` definiert
- Mit [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) wird das Crawlen der offiziellen Godot‑Dokumentation durchgeführt
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Etwa 1 500 Seiten wurden aus der offiziellen Godot‑4‑Dokumentation, den Godot‑3 → 4‑Migrationsdokumenten, der Godot‑4‑Klassenreferenz und den Godot‑4‑Tutorials gecrawlt und dokumentiert
  - Obwohl das Volumen größer erschien, schätzte ich es im Kontext des gesamten Modell‑Kontexts auf etwa 3 % des Umfangs ein
- Zur Disk‑I/O‑Engpass‑Problematik von Datenspeicherung und Lern‑Pipeline habe ich einen älteren Studienkollegen um Rat gefragt
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde empfohlen, Datenerfassung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Wir beschlossen, ein metrikenbasiertes Batch‑Processing zu erwägen, bei dem Verstärkungs‑Learning oder Fine‑Tuning ausgelöst werden, sobald der Datensatz einen bestimmten Schwellenwert überschreitet
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Datenerfassungs‑ und Verarbeitungspipeline wichtiger ist als die Echtzeit‑Verfügbarkeit des Trainings
- Aktuell zusammengefasste Gesamtstrategie
  - Offizielle Dokumentation crawlen, um eine RAG‑Wissensbasis für Godot 4 aufzubauen
  - Godot‑Projekte von GitHub sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - Erste Filterung mittels `project.godot`‑Einstellungen und Godot‑3/4‑Syntaxunterschieden
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den gefilterten Godot‑4‑Daten Instruction/Response‑Paare erzeugen
  - Mit SFT‑ und DPO/Preference‑Daten ein Godot‑4‑Coding‑Modell trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das fertige Ergebnis festhalten und habe deshalb den Prozess nicht dokumentiert
  - Ich habe jedoch erkannt, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig werde ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Fluss von Versuchen und Entscheidungen dokumentieren und so weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Wir haben beschlossen, das Godot‑Arbeitsassistenzmodell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu zu versuchen
  - Da dieses Modell jedoch nur begrenzte Bildinterpretationsfähigkeiten hat, soll Codex die unterstützende Rolle übernehmen, die Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Geplant ist, dass Qwen beim Auswählen von Assets während des Godot‑Codings die dokumentierten Asset‑Beschreibungen konsultiert, anstatt PNGs direkt zu öffnen
- Qwen untersucht über `web-search-mcp` Reddit‑MCP‑Kandidaten und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Wir experimentieren damit, den Reddit‑Such‑/Untersuchungsablauf an das MCP anzuhängen, um Community‑Beispiele und Godot‑bezogene Problemlösungen leichter zu finden
- Wir prüfen das Referenzprojekt [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) als Beispiel, um das Modell lokal einfach auszuführen

- Überprüfen, ob dies als Referenz zur Vereinfachung der Modellausführung in lokalen GPU/Server-Umgebungen dienen kann
- Als Kandidaten für Feinabstimmung/Trainingsexperimente [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) prüfen
  - Bei Bedarf, wenn zukünftige Godot-Arbeitspatterns oder Fehlerszenarien eine Modellanpassung/Feinabstimmung erfordern, wird ein Versuch unternommen
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Ausführung mit vLLM oder llama.cpp
  - In llama.cpp wurde das Tool‑Calling von Qwen Code nicht korrekt verbunden, was zu Ausgaben wie `<function=glob>` führte
  - Bei vLLM ist das Tool‑Calling aufgrund der Ausführungsweise wahrscheinlicher, jedoch führte beides in den aktuellen Experimenten nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination fehlte die Fähigkeit, den Gesamtkontext des Projekts zu erfassen und zu reparieren; wir betrachten dies jedoch nicht als Aufgabe, die aufgegeben werden soll, sondern als Feinabstimmungs‑/Umgebungs‑Alignments‑Projekt, um ein Godot‑Coding‑Tool zu schaffen
  - Ziel ist es, Qwen nicht nur als eingeschränktes Hilfsmittel, sondern als Coding‑Agenten zu entwickeln, der tatsächliche Code‑Änderungen vornimmt
- Weitere Einblicke zu AlphaEvolve, die vom Coach genannt wurden, einholen und entscheiden, ob sie in den Experiment‑/Optimierungs‑Workflow des Projekts integriert werden sollen.

- Entwicklungsrückblick: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

### 1. Juni 2026

- Godot‑Projekt ausführen und das Ergebnis der Kartenerstellung prüfen  
  - Heute bestand die eigentliche Projektarbeit darin, Godot zu starten und den Kartenstatus zu betrachten.  
  - Da das Modell Bild‑ und Bildschirmausgaben nicht zuverlässig interpretieren konnte, war es schwer, Verbesserungen an der Karte zu beurteilen.  
- Persönliches privates Repository: Web‑Research‑MCP anpassen  
  - `web-search-mcp` an den gewünschten Suchablauf und die Ausgabe anpassen.  
  - In Werkzeugen außer Qwen Code entsprach die Nutzbarkeit von web‑search‑MCP nicht den Erwartungen, was zu Frustration führte.  
- Vergleichstests: Qwen Code, Codex, OpenCode  
  - Qwen Code liefert häufig wiederholte Antworten und muss den Plan oft neu starten.  
  - Codex und OpenCode stoßen bei der Godot‑Kontext‑Verständnis und Bildinterpretation an ihre Grenzen.  
  - Einige Werkzeuge scheitern beim Planen, und Sub‑Agenten für Recherche durchsuchen das Dateisystem, wodurch der Ablauf gestört wird.  
- Experimente mit Godot‑spezifischen Modellen  
  - Hugging Face‑Modell `bekoozkan/godot-gemma-4-e4b-it-GGUF` auf RunPod verwenden.  
  - Hinweis: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Mehrere Modelle neigen dazu, Code‑Muster aus älteren Godot‑Versionen vorzuschlagen, daher wurde ein spezialisiertes Modell ausprobiert.  
  - Dieses spezialisierte Modell hat jedoch wenige Parameter und ein schwaches Kontextverständnis, sodass es nicht so stabil war wie erwartet.  
- Rückblick zur Nutzung von KI‑Werkzeugen  
  - Ohne gezieltes Tuning scheint Qwen Code das Wiederholungsproblem nicht zu lösen, egal welches Modell verwendet wird.  
  - Godot‑Arbeiten lassen sich nicht als abgeschlossen betrachten, solange keine tatsächliche Ausführungs‑ und Bildprüfung erfolgt ist.  
  - Ich habe das Gefühl, dass dieses Themenfeld nicht gut zu mir passt.  
  - Ab morgen will ich die benötigten Godot‑Arbeitsschritte selbst sammeln und ein Fine‑Tuning versuchen.  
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

- Projekt erstellen
- Konzept für das Bauernhof‑Spiel zusammenfassen
- Spiel‑Assets sammeln und Download abgeschlossen (132 PNG)
  - GitHub‑Repo klonen: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quelle: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorisierung: characters (26 Stück), tiles (19 Stück), objects (36 Stück), ui (31 Stück)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline einrichten: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 Flat‑Config Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` Bug‑Fix (`errors` → `error`)
  - CodeRabbit AI PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor Integration abgeschlossen — automatische Bewertung des Code‑Scores (A~F)
- AI‑Tools integrieren: CodeRabbit + Qwen Code (RunPod self‑hosted)
- LLM: Qwen 3.6 35B (RunPod) für die Entwicklung verwendet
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
