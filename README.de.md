<!-- multilingual-docs: source=README.md lang=de hash=77534edf6e4bf32f735beb13789ab959fd586602bdac87e61301214d73d87d84 -->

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

### 15. Juli 2026

- Heute habe ich während der Busfahrt nach Seoul weitergearbeitet.
- Auf Basis des am 13. Juli erstellten Dokuments zur Analyse des `Qwen Validation Debugger`‑Codes habe ich die Klassifizierung, die Synthese‑Code‑Erstellung, die JSONL‑Erzeugung und den Validierungs‑Workflow von Grund auf erneut geprüft.
- Bei der Analyse wurden folgende Probleme festgestellt:
  - Die Beschreibung der `common`/`separate`‑Klassifizierungsphase wurde unverändert in die Eingabe für die Code‑Generierung übernommen, sodass fehlerhafte Versionssyntax in den nachfolgenden Generierungsschritt einfließen konnte.
  - Da nicht überprüft wurde, ob der erzeugte Synthese‑Code vom Godot‑Engine‑Parser akzeptiert wird, konnten Godot‑4‑spezifische Syntaxelemente in Godot‑3‑Code gelangen und trotzdem weiterverarbeitet werden.
  - Es war schwierig zu garantieren, dass unabhängig voneinander erzeugte Versions‑Codes dieselbe Funktion, denselben Eingabefluss, dieselben Ziele und Ergebnisse beibehalten.
  - Die Feldtypen und verschachtelten Strukturen der JSONL‑Antworten wurden nicht streng genug eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten.
  - Beim Erzeugen negativer JSONL‑Einträge konnte der aktuelle Code mit einbezogen werden, wodurch das Modell erneut direkte Belege aus dem vorhandenen Code nutzte.
  - Wenn Slots unterschiedliche Versionen hatten oder keine direkten Belege vorlagen, konnte das Modell fälschlicherweise ein positives **„Ja“** ausgeben.
  - Es fehlten differenzierte Wiederholungs‑ und Struktur‑Antwort‑Beschränkungen für HTTP 429, 502, 503, 504, Verbindungsabbrüche und Zeitüberschreitungen.
- Statt nur partielle Prompt‑Anpassungen vorzunehmen, wurde entschieden, den gesamten Ablauf neu zu strukturieren. Dazu wurde ein neues Dokument erstellt, das Eingabe, Erzeugung, Prüfung, Schema und Bewertung der End‑zu‑End‑Synthesedaten definiert.
- Der Zweck des `Qwen Validation Debugger` wurde erneut zusammengefasst: Vor dem Bau von Retriever und Validator die End‑zu‑End‑Funktionalität mit synthetischen Daten prüfen.
- Die Beschreibung des Klassifizierungsmodells wurde getrennt von den Eingaben für die Synthese‑Code‑Erstellung, um ein Vermischen mit Godot 3/4‑Code zu verhindern.
- Der erzeugte Synthese‑Code wird nicht mehr ausschließlich dem Selbst‑Assessment von Qwen überlassen, sondern sofort mit `--check-only --script` der jeweiligen Godot‑3/4‑Engine geprüft.
- Negative JSONL‑Einträge werden nun dynamisch aus anderen Test‑Items generiert, ohne den aktuellen Code zu kopieren, und nach der Erzeugung wird geprüft, ob sie mit dem vorhandenen Code überschneiden.
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu validieren; Entscheidungen, die ausschließlich anhand von Version und direkter Text‑Begründung getroffen werden können, erfolgen vor dem Modellaufruf.
- **Design‑ und Test‑Protokoll:** [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Die bei Cloudflare erworbene Domain `ideaworldlab.com` wurde mit dem Vercel‑Projekt verknüpft, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen.
- Ohne jedes Dokument manuell zu registrieren, werden Seiten, die aus README und Docs geparst werden, automatisch als canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD in die SEO/GEO‑Basis eingebunden.
- Dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde in der Google Search Console eingereicht; `ideaworldlab.com` zeigt dort 1 074 korrekt erkannte Seiten.
- Registrierung bei Google, Bing, Naver und Yandex vorgenommen.
- Baidu wurde wegen der erforderlichen chinesischen Telefonnummer und regionalen Angaben nicht berücksichtigt.
- **Rückblick:** [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Konverter wurde die Menge der konvertierten offiziellen Dokumente von 1 260 auf 1 281 erhöht.
- Im `Qwen Validation Debugger` wurden die Einträge von Nummer 33 bis 35 fortgeführt.
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Webdesign führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -methodik wurde nötig.
- Zur Unterscheidung, ob Prompt‑, Code‑ oder Generierungs‑Probleme vorliegen, wurde ein Analyse‑Dokument zur Code‑Struktur erstellt: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich das `Qwen Validation Debugger`‑Projekt zusammengefasst.
- **Rückblick:** [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Die mehrsprachige Entwicklungs‑Log‑App wurde auf Vercel in die Produktionsumgebung gestellt.
- **Bereitstellungs‑Link:** [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle Custom‑Domain ersetzt.
- Mit dem Markdown → JSONL‑Konverter wurde die Menge der konvertierten offiziellen Dokumente von 1 230 auf 1 260 erhöht.
- Am 11. Juli wurde eine automatische Übersetzungs‑Pipeline eingeführt.
- **Rückblick:** [docs/retrospectives/2026-07-12.md](docs/de/retrospectives/2026-07-12.md)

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
- Bei Sprachen wie Chinesisch, deren Länge sich verkürzt, wird nicht nur ein einfacher Längenvergleich verwendet.  
- Lesen Sie das Ergebnis tatsächlich und prüfen Sie, ob es im Vergleich zum Original keine seltsamen Stellen enthält.  

Fehlerprotokoll‑Kriterien:  

- `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, leere Antworten usw. werden als Fehlerursachen unterschieden.  
- Antwort‑Header, Antwort‑Body, Laufzeit, Modellname, Eingabegröße und Token‑Verbrauch werden im Log festgehalten.  
- Ein einzelner Fehler darf nicht die gesamte Pipeline stoppen oder das Ergebnis verschwinden lassen.  
- Bei wiederholten Fehlern wird zuerst die Ursache analysiert.  

NVIDIA‑API‑Nutzungsrichtlinien:  

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.  
- `gpt-oss-120b` unterstützt Eingabekontexte bis zu 128 k, aber laut NVIDIA‑API‑Richtlinie liegt das Ausgabe‑Limit bei etwa 4096 Token.  
- Auch wenn große Eingaben möglich sind, kann das Ergebnis wegen des Ausgabe‑Limits abgeschnitten werden; daher wird das tatsächliche Chunk‑Limit anhand der 4096‑Token‑Ausgabegrenze festgelegt.  
- Es werden bis zu 40 Aufrufe pro Minute versucht; bei Fehlern gelten Warte‑/Retry‑Richtlinien.  

Hard‑Coding‑Richtlinien:  

- Strukturelle Regeln wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parsing werden verwendet.  
- Bestimmte Wörter werden nicht willkürlich geändert oder entfernt.  
- `example.com` wird nicht willkürlich entfernt.  
- Dokumentdateien werden nicht einzeln über Pfade registriert.  
- Sprachliche Ausdrücke oder bestimmte Sätze/Wörter werden nicht erzwungen umgeformt.  

Betriebsrichtlinien:  

- Sowohl GitHub Actions als auch ein selbstgehosteter Mac‑Runner werden geprüft.  
- Auch bei Ausführung auf dem Mac soll nach Abschluss automatisch ein Commit/Push erfolgen.  
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.  
- Es soll im Log ersichtlich sein, welche Sprache/Datei/Chunk gerade verarbeitet wird.  
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt werden klar dokumentiert.  

Abgesehen von der Übersetzung habe ich kürzlich ein interessantes Dokument gefunden.  

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen  
- Auch ohne API‑Schlüssel lässt sich mit `curl` eine Textantwort erhalten, und Bildgenerierung scheint ebenfalls möglich zu sein  
- Vielleicht lässt sich das leicht experimentell nutzen, ohne sich Sorgen um Kosten für einen API‑Schlüssel zu machen  
- Ich habe bereits etwas Spaßiges damit entwickelt und plane, nach weiterer Nutzung später zu veröffentlichen

- Die Versionsteilungs‑JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde neu organisiert
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑Code und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht in separate JSONL für ausschließlich Godot 3 bzw. Godot 4 aufgeteilt, sondern beide Code‑Versionen werden zusammengeführt, um ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL zu erzeugen
  - Der erwartete Validierungswert für das `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL ist bei Godot‑3‑Code `Ja`, bei Godot‑4‑Code `Nein`
  - Der erwartete Validierungswert für das irrelevante Umwandlungs‑JSONL ist bei sowohl Godot‑3‑ als auch Godot‑4‑Code `Nein`
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 1 074 auf 1 180 Einträge erhöht
- In den frühen Morgenstunden mit einem SSAFY‑Kameraden zusammengearbeitet, über KI‑Philosophie, Astronomie und verschiedene Hypothesen gesprochen und das Gefühl gehabt, dass mein Denken deutlich weiter gefächert wurde
- Mit dem SSAFY‑Kameraden über das Thema „Wird KI nicht genauso sein wie der Mensch?“ diskutiert und KI‑Lernen sowie menschliches Lernen nebeneinander betrachtet
  - Der Prozess, in dem ein Baby die Welt über Sinne wie Sehen, Hören, Riechen lernt, wirkt wie SFT, und das wiederholte Korrigieren durch die Eltern könnte man sich als DPO vorstellen
  - Wenn man eine KI‑Simulation erstellt, könnte man ein Kind‑KI, ein trainiertes KI und Ereignisse wie Nachkommen/Verfall/Entstehung einbauen und sogar natürliche Ereignisse wie die Entstehung der Erde, Evolution, Meteoriten, Erdbeben berücksichtigen
  - Wenn alle KIs dieselbe Philosophie und dieselben Sicherheitsregeln hätten, könnten sie entweder zum Mittelwert konvergieren oder zusammenbrechen; ein Ökosystem mit unterschiedlichen Philosophien und Fähigkeiten scheint nötig
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz lässt sich mit KI‑Halluzinationen vergleichen, und das Führen von Tagebüchern, Lesen und Kontext‑Erfassung fühlt sich für Menschen ebenfalls wie fortlaufendes Lernen und Gedächtniskorrektur an
- Kurz die vom SSAFY‑Kameraden geteilten Referenzmaterialien geprüft
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Seite, um die Docusaurus‑Dokumentations‑Website direkt im Browser auszuprobieren
  - DesignCompass‑Artikel „Meta Astryx“: Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant war, dass das System für KI‑Coding‑Agenten verständlich und gut nutzbar gestaltet ist
- Da das README immer größer wird, könnte die Qwen‑PR‑Review den eigentlichen Code‑Review‑Kontext verlieren, weil sie das README‑Hauptteil liest
- Im Qwen‑PR‑Review‑Workflow wurde `README.md` aus den Review‑Eingaben ausgeschlossen
- Mit dem `Qwen Validation Debugger` von Eintrag 23 bis 32 weitergearbeitet
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Beim Übersetzen gestern kam mir die Idee, meine bisherigen Rückblicke, Fehlermeldungen und Denkprozesse wie bei Vercel in 9‑sprachigen Websites zu betreiben
- Das ist noch ein Gedanke für die Zeit nach der Einführung eines Übersetzungsprogramms; vorerst nur als Ideenspeicher festgehalten
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 1 040 auf 1 074 Einträge erhöht
- Mit dem `Qwen Validation Debugger` nur bis Eintrag 23 weitergearbeitet (nach 22)
- Rückblick: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ein Godot‑Modell erstellen und darauf basierend Spiele bauen; tägliche Schlüsselwörter werden in [docs/story/README.md](docs/de/story/README.md) festgehalten
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 950 auf 1 040 Einträge erhöht
- Mit dem `Qwen Validation Debugger` nach Eintrag 10 von 11 bis 22 weiter protokolliert
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte an Limit‑ und Laufzeit‑Problemen, daher auf lokale Ausführung auf dem MacBook umgestellt. Beim chunk‑basierten Übersetzen kommt es jedoch gelegentlich zu leeren Antworten, sodass die Einführung vorübergehend pausiert wurde
- Rückblick: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Nachdem ich am 4. Juli eine strenge Lizenz gesetzt hatte, schlief ich schlecht und fühlte mich unruhig; ich habe meine Gedanken sortiert
- Ich habe das Repository `idea_world` wie ein Hobby‑Archiv erstellt, aber das strenge Warnhinweis‑Statement passt nicht zur Natur des Repos
- Als Anlass, mich selbst zu reflektieren, habe ich einen Rückblick geschrieben
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 850 auf 950 Einträge erhöht
- Die meisten kostenlosen NVIDIA‑Endpunkt‑Modelle haben ein Antwort‑`max_tokens`‑Limit von etwa 4096, was in den Übersetzung‑Pipeline‑Tests zu Einschränkungen führte
- Rückblick: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Ich hänge stark an meinen Arbeiten, also habe ich eine Lizenzdatei erstellt, um Code/Dokumentation/Daten im Repository zu schützen
- Die Root‑Lizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets ihre jeweiligen Originallizenzen behalten; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis eingefügt
- Anfangs befürchtete ich, dass meine Arbeiten unter anderem Namen neu verpackt werden könnten; am 5. Juli habe ich beschlossen, die Formulierungen zu mildern und den Fokus auf Quellen‑ und Hinweis‑Angaben zu legen
- Künftig plane ich, gesammelte Roadmaps, Rückblicke, Beobachtungs‑Logs und Implementierungs‑Aufzeichnungen in einem großen Dokument zu konsolidieren
- Angelehnt an den offiziellen GitHub‑Dokumentations‑Übersetzungs‑Workflow habe ich vorläufig neun Sprach‑Links für das README angelegt:
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungs‑Pipeline funktionierte für vier Sprachen; für alle neun Sprachen sind weitere Tests nötig
- Rückblick: [docs/retrospectives/2026-07-04.md](docs/de/retrospectives/2026-07-04.md)

### 3. Juli 2026

- Durch Instagram‑Reels habe ich erfahren, dass NVIDIA unter `https://build.nvidia.com/models` Modell‑APIs anbietet
  - Zum heutigen Stand gibt es 78 kostenlose Endpunkte im Filter „Free Endpoint“
  - Der genaue Umfang der kostenlosen Angebote, Aufruf‑Limits und modell‑spezifische Nutzungsbedingungen müssen noch geprüft werden
  - Ich werde prüfen, wie das in den Godot‑Dokumentations‑/Daten‑Verarbeitungs‑Workflow integriert werden kann
- Da derzeit viele Dokumente entstanden sind, plane ich den Aufbau eines automatischen Übersetzungssystems
  - Zuerst muss ein Workflow entwickelt werden, der offizielle Dokumente, Rückblicke und Design‑Dokumente mehrsprachig aufbereitet
  - Der zugehörige automatische Übersetzungs‑Workflow wird bereits in einem privaten Repository getestet
  - Die Übersetzungspipeline, die die kostenlosen NVIDIA‑Modell‑APIs nutzt, funktioniert teilweise über GitHub‑Workflow‑Secrets
  - Sobald sie vollständig stabil ist, soll sie eingeführt werden; Übersetzung und Synchronisation benötigen jedoch recht viel Zeit
- Mit dem Markdown → JSONL‑Converter die offizielle Dokumentations‑JSONL‑Umwandlung von 737 auf 850 Einträge erhöht
- Mit dem am 30. Juni erstellten `Qwen Validation Debugger` 10 von 50 Test‑Items verifiziert
  - Bei Item 1 wurde ein Fall bestätigt, bei dem ein alternatives Code‑Erklärungs‑Snippet in `docs_chunks` fälschlich als „Ja“ bewertet wurde
  - Bei den Items 3, 4 und 7 führte die Migration von Godot 3‑Code zu einer Situation, in der dieselbe Begründung auch für Godot 4‑Code als „Ja“ markiert wurde
  - Bei Item 8 erschien ein ähnliches `docs_chunks`‑Snippet, das zwar vom tatsächlichen Code abwich, dennoch als „Ja“ eingestuft wurde
  - Statt einzelne Zeichenketten zu blockieren, wird nun die Validierungs‑Prompt‑Formulierung verfeinert, damit die Beziehung zwischen aktuellem Code und JSONL‑Vorschlag genauer beurteilt wird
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

- Anfangs wurde JSONL, das mit Godot 3‑Code erstellt wurde, nur im Godot 3‑Code validiert, und JSONL, das mit Godot 4‑Code erstellt wurde, nur im Godot 4‑Code validiert
  - In der Praxis muss jedoch geprüft werden, ob bei Anbringung von JSONL nach Godot‑3‑Standard im Godot 4‑Code ebenfalls „Nein“ ausgegeben wird
  - Deshalb wurden für jeden Slot separate Schaltflächen „Godot 3‑Code‑Validierung“ und „Godot 4‑Code‑Validierung“ eingeführt und die Ergebnisse jeweils gespeichert
- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfragen, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen
  - Jetzt laufen Auswahl von Elementen, Labeln, Code‑Generierung, JSONL‑Erstellung, Godot 3/4‑Kreuzvalidierung sowie die Ansicht von Roh‑Prompt/Response auf einem Bildschirm
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchen Kriterien etwas erzeugt und in welchem Code es validiert wurde
  - Beim Wiederholen von 50 Test‑Items reduziert sich die zu merkende Zustandsmenge für den Menschen, sodass Fehlermuster schneller erkannt werden können
- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welcher Prompt gesendet wird, in welcher Reihenfolge JSONL‑Massen‑Erstellung/‑Validierung aufgerufen wird und wie Validierungs‑ und Anfrage‑Prompts zusammengesetzt sind
  - Die erwartete Antwort ist je nach Label und Slot‑Typ festgelegt, sodass die „Ja“/„Nein“‑Kriterien nicht verwirren
  - Da das Ergebnis sofort pro Slot angezeigt wird, lässt sich schnell erkennen, welche Code‑/JSONL‑Kombination fehlschlug
  - Auch wenn ein Fehler durch den Prompt verursacht wurde, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Anpassungen leicht möglich sind
- Da das Tool nun weitgehend fertig ist, plane ich, das Tempo etwas zu drosseln und statt die Menge zu erhöhen, die Validierungskriterien schrittweise zu verfeinern
- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute ist das Ziel, zu entscheiden, welchem Such‑/Verifizierungs‑Ansatz wir folgen wollen
  - `chunkText` bleibt unverändert als Eingabe, und wir müssen entscheiden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden sollen
  - Anfangs war es noch kein endgültiges Design, sondern wir hatten lediglich die Vor‑ und Nachteile der einzelnen Suchmethoden sowie die `Ja`/`Nein`‑Antwortflüsse, die wir von ChatGPT erhalten hatten, gesammelt
  - Anschließend haben wir anhand von Simulationen und einer Gesamttabelle beschlossen, die F‑Strategie vorrangig zu wählen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Das heißt, wir verwenden `chunkText` weiterhin als Sucheingabe, sammeln mit BM25 und Embedding breit Kandidaten, sortieren sie mit dem Reranker neu und lassen zuletzt Qwen prüfen, ob das gefundene JSONL tatsächlich ein direkter Beweis für den aktuellen Code‑Chunk ist
  - Der nächste Test wird mit Qwen durchgeführt, indem jeweils 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle getestet werden
  - In jeder Tabelle werden etwa 50 Stichproben in Fälle mit und ohne Bezug aufgeteilt, um zu sehen, wie die Antworten bei `Ja`‑ bzw. `Nein`‑Erwartungen ausfallen
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen oder ungültigen Beweis für den Code‑Chunk akzeptiert
  - Da wir alles manuell durchführen, ist das zu testende Volumen größer als erwartet
  - Wir haben 50 Godot‑Testfälle erstellt, und für jeden Fall müssen alle drei Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax erstellen wir einen Godot‑Code‑Chunk, erzeugen erwartete `Ja`/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes` und prüfen mit Prompt + Testcode + 6 Daten, wie das Antwortmuster ausfällt
  - Für nicht‑gemeinsame Funktionen müssen separate Godot 3‑ und Godot 4‑Codes erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikationsmetriken wie F1‑Score zusammenzufassen, müssen alle wahren/falschen Ergebnisse manuell dokumentiert werden
  - Deshalb haben wir entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag abzuschließen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen wechseln wir von einer reinen Erhöhung der Testanzahl zu einer Analyse der bisherigen `Ja`/`Nein`‑Antwortmuster
  - Tatsächlich haben wir 5 von 50 Fällen bearbeitet
  - Auch bei nur 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑ bzw. Godot 4‑Standards erstellt wurden, unterschiedlich sind
  - Insbesondere bei versionsabhängigem Code kann ein mit Godot 3 erstelltes JSONL bei Prüfung von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrationsbegründungen ein `Ja` ergeben, und umgekehrt kann ein Godot 4‑JSONL bei Godot 3‑Code zu uneindeutigen Ergebnissen führen, wenn Quell‑/Ziel‑Zeichenketten gemischt sind
  - Daher sollten zukünftige Tests nicht nur prüfen, ob die 6 Antworten `Ja`/`Nein` passen, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschied unterscheiden und dann die `JSONL‑Erstellungs‑Version` von der `Prüf‑Code‑Version` trennen, um die Rohantworten zu protokollieren
  - Dabei wird klar, dass nicht nur die Prompt‑Formulierung, sondern auch die Prompt‑Strategie und die Datensammlungs‑Strategie angepasst werden müssen
  - Künftig sollten beim Erstellen von JSONL die Kriterien für gemeinsame Syntax, Godot 3‑spezifische Begründungen, Godot 4‑spezifische Begründungen und bidirektionale Migration klar getrennt werden
  - Gleichzeitig läuft die Konvertierung von offizieller Dokumentation Markdown → JSONL weiter; bis heute wurden von insgesamt 1 570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
- Test‑Protokoll: [Qwen Godot Code JSONL Beweisabgleich‑Test‑Checkliste](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Schema‑Referenz: [Qwen Test‑JSONL‑Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Recherche‑Notiz: [Retriever Suchalternative ChatGPT Notiz](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Beispiel‑Dokument zur Aufschlüsselung: [Retriever‑Suchalternative‑Zerlegungsdokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
- Detail‑Dokumente pro Alternative: [A aktuelle Volltext](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Tag hatte ich das [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) noch einmal gelesen und festgestellt, dass die Konsistenz des gesamten Dokuments fehlt.
  - Statt Inhalte einfach anzuhängen, halte ich ein neues Dokument für den 27. Tag für nötig, das das gleiche Thema neu strukturiert.
  - Deshalb wurde das [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt.
- Das ursprünglich am 27. Tag erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabefluss‑Tracking schwer nachzuvollziehen war.
  - Auf Basis des PR‑Feedbacks wurde die Dokumentationsrichtung neu ausgerichtet.
  - Die Eingaben, die mit `# <relative Pfad>` ausgeklappt werden, werden nun konkret angegeben, welche Datei und welche Zeile in den AST‑Parser gelangen.
  - Wie bei `player.gd` von E020‑E034 wird der Fluss anhand konkreter Zeilenbereiche beschrieben, wobei ein Teil des Textes zur Retriever‑Suche und zur LLM‑Bewertung führt.
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Text‑Abschnitts verwendet – diese Regel wurde fest verankert.
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, und die LLM prüft die gefundenen Kandidaten erneut.
- Das Ziel der heutigen Arbeit war, vor der eigentlichen Implementierung sicherzustellen, dass KI nicht willkürlich Bereiche ändert oder abstrakte Strukturbeschreibungen verwendet, sondern dass Eingabe und Ausgabe klar dokumentiert sind, wo und wie sie zusammenhängen.
  - Roadmap: [Verfolgung des Linienflusses von Quell‑Eingabe zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Fluss zu prüfen, wurde das Web‑Tool **Source Flow Debugger** implementiert.
  - Lokal unter `http://127.0.0.1:8010/` ausführen, um die Godot‑Projekteingaben direkt zu inspizieren.
  - Das mit `# <relative Pfad>` ausgeklappte Projekt wird dateiweise wieder aufgeteilt; `.gd`‑Dateien werden als AST‑Chunks, `.godot` und `.tscn` als Direct‑Chunks behandelt.
  - Ein kleines Godot‑Projekt wurde getestet und in `5 files`, `14 chunks`, `AST 9`, `Direct 5` zerlegt.
  - Dokumentationsdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen, und der Ausschluss wird sichtbar angezeigt.
- UI‑Elemente zum Chunk‑Debugging wurden hinzugefügt.
  - Unter jedem Chunk wurden Buttons für `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` und `Validate JSONL` platziert.
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk.
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt.
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet.
- Während der praktischen Nutzung des Web‑Debuggers wurden Probleme behoben.
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seiten‑Load wurde entfernt.
  - Auch nach erneutem Hochladen derselben Datei/Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick geleert wird.
  - Um veraltetes JS während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Dateiresponsen hinzugefügt.
  - Beim PostgreSQL‑Suchpfad wird bei fehlgeschlagener Client‑Erstellung/-Verbindung das Aufräumen durch ein geschütztes `client.end()` sichergestellt.
- Die Ergebnisse der Implementierung wurden mit Screenshots in einem separaten Dokument festgehalten.
- Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, die tatsächliche DB‑Suche zu realisieren.
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping` und `label_prototypes` allein anhand von `chunkText` zurückkommen.
  - Außerdem muss entschieden werden, wie die Qwen‑Validierung beurteilt, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen wird.
- Vor der DB‑Integration wurden mit GPT Demo‑Chunks und zugehörige/ungehörige JSONL erzeugt, um Matching‑Prompts zu testen.
  - Zunächst fragte man: „Enthält dieses JSONL Code‑Inhalte? Nur Ja/Nein.“ – sowohl relevante als auch irrelevante JSONL wurden mit „Ja“ beantwortet.
  - Danach wurde die Regel eingeführt, dass mindestens einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „Ja“ zu erhalten.
  - Durch reine String‑Übereinstimmung (keine weite Wortähnlichkeit oder Vorwissen des LLM) wurden relevante JSONL mit „Ja“ und irrelevante mit „Nein“ klassifiziert.
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf „plausiver semantischer Ähnlichkeit“, sondern auf dem Vorhandensein eines direkten String‑Belegs im gefundenen JSONL basieren muss.
  - Beobachtungs‑Logbuch: [JSONL‑Sammel‑Status‑basierte Test‑Repo‑Auswahl Beobachtungs‑Logbuch](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungs‑Logbuch: [JSONL‑Beleg‑Matching‑Prompt Beobachtung](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen sollen mehrere Demo‑Sets von Godot‑Chunks und zugehörigen/ungehörigen JSONL erstellt werden, um wiederholt zu testen, welche Belege Qwen zu „Ja“ bzw. „Nein“ führen.

### 26. Juni 2026

- Aufbauend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) wurde der Fluss beschrieben, wie Prompt und Quellcode an den AST‑Parser übergeben werden.
  - Der Prompt ist nicht Ziel der AST‑Syntaxanalyse, sondern dient der Analyse‑Intention und der Richtung für Retriever/LLM‑Bewertung.
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Metadaten.
  - Der Retriever muss nicht nach Dateipfaden, sondern nach aus Code‑Fragments extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen im Vektor‑DB suchen.
  - Das heute erstellte Dokument muss morgen erneut geprüft werden, insbesondere ob die Grenzen zwischen AST‑Fragment, Direct‑Chunk, Retriever‑Query und Trace‑Metadata konsistent bleiben.
  - Roadmap: [Fluss der Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 25. Juni 2026

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Es durchsucht offizielle Dokumentations‑Chunks anhand von AST‑/Code‑Fragmenten und Prompt, verwirft nicht relevante Belege und erzeugt JSONL‑Erklärungen.
  - `api_mapping` ist das Ziel, das speichert, wie Funktionsnamen, Klassennamen und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, das Transformationsmuster speichert, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub oder das lokale Dateisystem wird in AST‑/Code‑Fragment‑Einheiten analysiert, danach wird der erforderliche Retriever aufgerufen und Qwen 3.6 on‑demand gestartet – diese Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdown wird je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symboländerungen) oder `label_prototypes` (Änderungen in Nutzung/Aufrufmuster) eingeteilt und als JSONL gespeichert
  - Die Retriever‑Suchergebnisse pro Fragment, die LLM‑Validierungsergebnisse und die Validator‑Durchläufe werden im JSONL/Score‑DB‑Fluss gespeichert
  - Die Spalten, Aggregationsmethoden und Klassifikations‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für die Vor‑Klassifikations‑Ergebnisse des Dateisystems
  - Auf Basis des klassifizierten Dateisystems wird später Quellcode für SFT und DPO erstellt
  - Während der Dokumentation der LLM‑Klassifikations‑Methode wurde festgestellt, dass das von der LLM erzeugte Code‑Snippet entgegen der ursprünglichen Anforderung nur die ersten 3000 Zeichen des gesamten Markdown‑Dokuments übermittelte; dies wurde korrigiert, sodass nun das komplette Markdown gesendet wird
  - Dieser Vorfall bestätigte erneut, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifizierung des tatsächlichen Verhaltens des Codes ist
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach Neustart der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgesetzt wurde
  - Nach dem Neustart der App wurde die noch zu bearbeitende Datei auf `pending` zurückgesetzt; ein erneuter Start nutzte die bereits vorhandenen Klassifikationsergebnisse und setzte die Verarbeitung ab derselben Datei fort
  - Für langwierige Konvertierungsaufgaben ist ein Benachrichtigungssystem nötig, das frühzeitig über das Beenden/Unverfügbar‑sein des RunPod‑Servers informiert
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungsprotokoll: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)

- Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22. Juni 2026

- Godot‑Offizielle Dokumentation: Lokale PostgreSQL‑Einrichtung für RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis wurde ein `pgvector/pgvector:pg16`‑Container eingerichtet
  - Die DB‑Payload‑Spalten wurden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Indexe für Keyword‑/Exact‑Suche definiert
  - Die Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Modell‑Dimensionen in einer separaten Migration erstellt
  - DB‑Einrichtungsdokument: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Prozess zur Vorbereitung des Markdown‑→‑JSONL‑Konverters und des lokalen DB‑Imports
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein JSONL‑Zwischenergebnis konvertiert, um Vorschau und Validierung zu ermöglichen
  - Das Konverter‑Ergebnis wird in `docs_chunks`, `api_mapping` und `label_prototypes` aufgeteilt und in einer Struktur abgelegt, die das Einspielen in die lokale PostgreSQL erleichtert
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das erneute Privatisieren des Repositories und Überlegungen zur Veröffentlichung wurden im Rückblick festgehalten
  - Aufgrund von Unsicherheit über das aktuelle Können war eine Veröffentlichung belastend, jedoch wurde erkannt, dass das Teilen von Aufzeichnungen anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen kann
  - Es wurde auch ein Plan dokumentiert, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM zu betreiben, um GitHub‑Workflows/PR‑Reviews zu automatisieren
  - Da das Oracle‑Cloud‑Konto verloren ging und die RunPod‑Einrichtung umständlich war, wird die LLM‑basierte PR‑Review‑Automatisierung später erneut angegangen
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu importieren
  - Da das Konvertieren einer einzelnen Datei mehr Zeit beansprucht als erwartet, ist noch unklar, ob alle 1 500 Dateien heute abgeschlossen werden können
  - Nach aktuellem Log‑Stand wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien, insgesamt also 43 Dateien verarbeitet
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch ein Aufwand von etwa 42 Stunden geschätzt
- Für morgen und übermorgen ist die Zeit voraussichtlich knapp, daher wird der weitere Validierungsplan festgehalten
  - Bereits erzeugte JSONL‑Dateien werden in die lokale PostgreSQL importiert und geprüft, ob sie durchsuchbar sind
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird in einem Python‑Skript die Kette *source code → AST‑Parser → Retriever → evidence JSONL → Qwen 3.6 API* in kleinerem Umfang getestet
  - Zwischendurch wird überprüft, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet.

### 21. Juni 2026

- Das gesamte Godot LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrahmenbedingungen wankten
  - Es wird entschieden, zuerst die gesamte Architektur einmal zu konsolidieren und anschließend die einzelnen Schritt‑Architekturen separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das RAG‑Klassifikator‑Schema und die Architektur der offiziellen Godot‑Dokumentation wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Definition der Kriterien zur Umwandlung der Markdown‑Originale in `outputs/godot_docs_full/pages` nach JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Verantwortlichkeits‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)

- Aufzeichnung einer Rückschau auf die Frage an Qwen bezüglich der Implementierungsrichtung eines Markdown → JSONL Konverters
  - Zusammenfassung, dass über einen einfachen CLI‑Konverter hinaus Web‑Upload, API‑Schlüssel‑Eingabe, Überprüfung des Konvertierungs‑Diffs, Schema‑Validierung und Multi‑Tabellen‑Routing erforderlich sind
  - Feststellung, dass eine Markdown‑Datei gleichzeitig zu `docs_chunks`, `api_mapping`, `label_prototypes` gemappt werden kann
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

- `main`-Verlauf's author/committer zu `yyeongjin <appsky1888@gmail.com>` vereinheitlichen und auf Remote anwenden
  - Den Zustand vor dem Umschreiben im lokalen Backup-Branch `backup/before-author-email-rewrite-2026-06-17` speichern
- Dokumentation
  - Forschungsnotiz: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/de/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/de/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Forschungsnotiz: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/de/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/de/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Entwicklungsrückblick: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/de/retrospectives/2026-06-17-godot-rag-judge.md)

### 14. Juni 2026

- Im Bus nach Seoul überlegte ich erneut die Fragen zum Godot 4‑Datensatz/RAG‑Pipeline
  - Zunächst hatte ich daran gedacht, die offizielle Godot‑Dokumentation zu crawlen, das GitHub‑Projekt in `md`‑ und `jsonl`‑Formate zu konvertieren und dann über einen RAG‑Chatbot zu bestimmen, ob es sich um Godot 3 oder Godot 4 handelt
  - Dabei stellte sich die Frage, ob man den gesamten Kontext des Projekts und die gefundenen Dokumentations‑Snippets gleichzeitig in den Model‑Eingabekontext einbinden kann
- Überlegungen zu den Eingabekontext‑Grenzen beim Erstellen eines RAG‑Chatbots
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, mehrere `.gd`‑Dateien, Szenendateien und Ressourc‑Pfade
  - Wenn man noch die per RAG gefundenen offiziellen Dokumentations‑Snippets hinzufügt, wird der Input zu groß; deshalb ist es wichtiger, zu planen, welche Dateien und Dokumentations‑Snippets ausgewählt werden, als einfach nur viele Dokumente zu sammeln
- Fragen zur Form des Frage‑/Antwort‑Datensatzes
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer nur mit einem einzelnen Antwort‑Code‑Snippet
  - In der Praxis müssen mehrere Schlussfolgerungs‑Schritte durchlaufen werden, etwa das Verstehen der Projektstruktur, das Prüfen der zu verwendenden Assets, die Analyse des bestehenden Code‑Stils, die Überprüfung der Godot 4‑Syntax und die Entscheidung, welche Dateien geändert werden sollen.

- Daher stellt sich die Frage, ob es ausreicht, im Instruction‑Datensatz nur den endgültigen Code zu hinterlegen, oder ob auch der Such‑ und Entscheidungsprozess als Daten gespeichert werden muss
- Beim Chunk‑basierten Verarbeiten besteht die Sorge, dass Python‑Gewichte wieder stärker werden könnten
  - Auch wenn man „Erstelle eine Karte mit Godot 4“ anfordert, könnte das Modell während des Lesens des Projekts und der Dokumente in Chunk‑Einheiten wieder auf die Python‑zentrierten vortrainierten Gewichte zurückgreifen
  - Es erscheint notwendig, den Godot‑4‑Kontext bereits zu Beginn des Prompts stark zu injecten und im Daten‑Preprocessing‑Schritt stärker zu filtern, damit keine Godot‑3‑Codes oder Python‑artige Antworten vermischt werden
- Zusammenfassung des Tages
  - RAG oder Crawling allein sind keine Lösung; entscheidend ist, zu entwerfen, welchen Kontext das Modell bei einer echten Anfrage liest und welche Entscheidungen es trifft
  - Der Projekt‑Kontext soll nach Datei/Rolle/Abhängigkeit aufgeteilt werden, und im Instruction‑Datensatz sollen nicht nur die finalen Antworten, sondern bei Bedarf auch Such‑ und Entscheidungsabläufe enthalten sein
  - Damit der Godot‑4‑Kontext im Inferenz‑Prozess nicht verwässert wird, müssen Prompt, Tags, Filterung und Präferenz‑Daten stärker gestaltet werden

- Entwicklungsrückblick: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Ich habe beschlossen, nach langer Zeit wieder ein Entwicklungs‑Retrospektive zu schreiben
  - Dabei habe ich wegen des Wunsches, nur perfekte Aufzeichnungen zu hinterlassen, die Aufzeichnung eher aufgeschoben
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll zu dokumentieren, habe ich die Recherche und Architekturplanung für ein Godot‑spezifisches Codierungsmodell zusammengefasst
- Experiment, um die RunPod‑Kosten zu senken, indem ein Qwen‑Modell auf dem lokalen PC bereitgestellt wird
  - Versuch, ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung zu betreiben
  - Allerdings waren Netzwerkgeschwindigkeit und Latenz problematisch, und bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Experiment abgebrochen wurde
- Untersuchung der Datensatz‑Erfassungsmethode für das Training eines Godot‑spezifischen Modells
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face wurde als Referenz‑Datensatz identifiziert
  - Mit Gemini wurde analysiert, wie dieses Dataset erstellt wurde
  - Kern war, dass pro GitHub‑Repository [README.md](README.md), `.gd`‑Dateien und Projektstruktur zu einem Text zusammengeführt werden, und anhand der `project.godot`‑Einstellungsdatei sowie der GDScript‑Syntaxunterschiede zwischen Godot 3/4 eine Klassifizierung erfolgt
  - Insbesondere durch Hinweise wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` lässt sich sogar bei nicht‑standardisierten Sprachen ohne JSON‑Abhängigkeitsdateien eine Versionsfilterung durchführen
- Um den Fine‑Tuning‑Ablauf zu verstehen, wurde ein Fine‑Tuning‑Video zu der klassischen Programmiersprache OPL herangezogen
  - Referenz: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde deutlich, dass das Sammeln von Datensätzen und das Aufbereiten für das eigentliche Training unterschiedliche Probleme darstellen
- Frage an den SSAFY‑Coach, wie man Daten von weniger verbreiteten Sprachen einer bestimmten Version effektiv sammelt
  - Die aktuelle Godot‑Datensammlung ist eher ein Roh‑Code‑Datensatz als ein Q&A‑Datensatz für das Training von Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man Rohdaten nicht unverändert verwenden, sondern mit einem LLM Frage‑Antwort‑Paare generieren und zu einem Instruction‑Datensatz verarbeiten
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Erstelle eine Karte“ wahrscheinlich stark Python‑zentrierte Antworten liefern, da es darauf stark trainiert ist
- Kandidat für einen Instruction‑Datensatz: [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K)
  - Der Großteil ist Python‑zentriert, sodass er nicht direkt als reiner Godot‑4‑Datensatz geeignet ist
  - Es stellte sich die Frage, ob man Godot‑Antworten erzeugen kann, ohne Godot explizit zu erwähnen; jedoch erhöht das klare Setzen des Kontextes „Godot“ die Chance auf korrekte Antworten, weil das Modell stark von Python‑Gewichten geprägt ist
- Beratung bei einem älteren Studienkollegen zu RAG‑ und Prompt‑Strategien
  - Statt alle Daten ins Modell zu injizieren, könnte ein Vektor‑Such‑System auf Basis von Markdown‑Dokumenten aufgebaut werden, das nur die benötigten Informationen abruft
  - Da das erneute Indizieren großer Dokumentmengen kosten- und zeitintensiv ist, erscheint in der aktuellen Phase ein Such‑/Prompt‑basiertes System geeigneter als reines Training
- Entwurf einer ersten Architektur für ein Godot‑spezifisches Codierungsmodell
  - Zunächst wurde ein einfacher Ablauf `Datensatz‑Erfassung → Frage‑/Antwort‑Datensatz erzeugen → Modell‑Training` gedacht
  - Es stellte sich jedoch heraus, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um korrekte Filterung und Antwortdatenerzeugung zu gewährleisten
  - Ohne Vorsicht könnten Godot 3‑Code, Python‑Code und veraltete APIs in den Antwortdatensatz gelangen, weshalb die Architektur überdacht wurde
- Struktur, bei der ein offizielles‑Dokument‑basiertes RAG‑Chatbot‑Frontend die Godot‑3/4‑Klassifizierung und -Umwandlung übernimmt
  - Durch Crawlen der offiziellen Godot‑Migrations‑ und Godot‑4‑Dokumentation wird ein RAG‑Chatbot gebaut, der dann entscheidet, ob gesammelte Daten zu Godot 3 oder 4 gehören
  - Anschließend werden nur als Godot 4 klassifizierte Daten zu einem Instruction‑Datensatz verarbeitet
- Zusätzliche Einblicke zu SFT/DPO‑Trainingsstrategien über ChatGPT
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Umwandlung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot 3‑API‑Korrektur definiert werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, bei denen `schlechte Antwort = Antwort mit gemischtem Godot 3‑Code` und `gute Antwort = reine Godot 4‑Code‑Antwort` gilt
- Nutzung von [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) zum Crawlen der offiziellen Godot‑Dokumentation
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Etwa 1 500 Seiten aus der Godot 4‑Dokumentation, den Migrations‑Guides von Godot 3 → 4, der Godot 4‑Klassenreferenz und den Tutorials wurden gecrawlt und dokumentiert
  - Obwohl das umfangreich erschien, entspricht es nur etwa 3 % des Gesamtkontexts eines Modells
- Weitere Beratung eines Studienkollegen zu Disk‑I/O‑Engpässen in Speicher‑ und Trainings‑Pipelines
  - Statt Fine‑Tuning in Echtzeit zu betreiben, sollte man die Datenerfassung und Vor‑/Nachverarbeitung fast in Echtzeit erledigen und das Training batch‑weise durchführen
  - Sobald ein Datensatz einen bestimmten Schwellenwert überschreitet, kann Reinforcement‑Learning oder Fine‑Tuning als metrisch gesteuerte Batch‑Verarbeitung ausgelöst werden
  - Da sich Re‑Indexierungskosten strukturell nicht vollständig eliminieren lassen, ist die Stabilität der Daten‑Erfassungs‑ und Verarbeitungs‑Pipeline wichtiger als Echtzeit‑Training
- Zusammengefasste aktuelle Vorgehensweise
  - Offizielle Dokumentation crawlen, um eine Godot 4‑zentrische RAG‑Wissensbasis aufzubauen
  - Godot‑Projekte von GitHub sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - Erste Filterung mittels `project.godot`‑Einstellungen und Godot 3/4‑Syntaxunterschieden
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den gefilterten Godot 4‑Daten Instruction‑/Response‑Datensätze erzeugen
  - Mit SFT‑ und DPO/Preference‑Daten das Godot 4‑Codierungsmodell trainieren
- Rückblick
  - In den letzten 10 Tagen habe ich versucht, nur fertige Ergebnisse zu hinterlassen, und dadurch den Prozess nicht dokumentiert
  - Gescheiterte Experimente, Blockaden und geänderte Entscheidungen sind jedoch entscheidende Aufzeichnungen für die nächste Richtung
  - Künftig will ich nicht nur perfekte Resultate festhalten, sondern kontinuierlich den Fluss von Versuchen und Entscheidungen dokumentieren und darauf aufbauen
- Entwicklungs‑Retrospektive: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten wird das Modell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu ausprobiert
  - Da dieses Modell jedoch schwache Bildanalysefähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung
  - Qwen soll beim Schreiben von Godot‑Code nicht die PNG‑Datei selbst öffnen, sondern die dokumentierten Asset‑Beschreibungen heranziehen
- In Qwen wird über `web-search-mcp` nach Reddit‑MCP‑Kandidaten gesucht und [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzugefügt
  - Der Reddit‑Such‑/Untersuchungs‑Workflow wird als MCP angebunden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden – ein experimenteller Ansatz
- Als Referenzprojekt für das einfache lokale Ausführen von Modellen wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft
  - Es wird untersucht, ob das Projekt beim Vereinfachen der Modell‑Ausführung auf lokaler GPU/Server‑Umgebung nützlich sein kann
- Für Fine‑Tuning‑/Trainings‑Experimente wird [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) betrachtet
  - Sollte sich später ein Bedarf ergeben, Godot‑Arbeitsmuster oder Fehlerszenarien zu sammeln und das Modell anzupassen/zu tunen, wird dies ausprobiert
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Verwendung von vLLM oder llama.cpp
  - In llama.cpp funktionierte das Tool‑Calling von Qwen Code nicht korrekt, sodass Texte wie `<function=glob>` ausgegeben wurden
  - vLLM bietet grundsätzlich mehr Möglichkeit für Tool‑Calling, jedoch führten beide Ansätze im aktuellen Experiment nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination fehlt es an der Fähigkeit, den Gesamtkontext des Projekts zu erfassen und zu reparieren; wir geben dies jedoch nicht auf, sondern sehen es als Fine‑Tuning‑/Umgebungs‑Optimierungsaufgabe, um das Modell zu einem echten Coding‑Agenten zu machen
  - Ziel ist, Qwen von einem eingeschränkten Hilfsmittel zu einem Coding‑Agenten zu entwickeln, der tatsächliche Code‑Änderungen vornimmt
- Der Coach hat AlphaEvolve erwähnt; wir werden weitere Einblicke recherchieren und entscheiden, ob das Konzept in den Experiment‑/Optimierungs‑Workflow des Projekts aufgenommen wird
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
  - Ohne das Modell exakt nach den Dokumentationen zu tunen, scheint das Wiederholungsproblem bei Qwen Code bei jedem Modell kaum zu beheben
  - Godot‑Arbeiten lassen sich nur schwer als abgeschlossen betrachten, wenn keine tatsächliche Ausführung und Bildschirmenvalidierung erfolgt
  - Ich habe das Gefühl, dass dieses Feld nicht gut zu mir passt
  - Ab morgen sollte ich die benötigten Godot‑Arbeitspatterns selbst sammeln und ein Fine‑Tuning versuchen
- Entwicklungsrückblick: [docs/retrospectives/2026-06-01.md](docs/de/retrospectives/2026-06-01.md)
- Sitzungsprotokoll: [docs/meetings/2026-06-01.md](docs/de/meetings/2026-06-01.md)

</details>

<details>
<summary>Mai 2026</summary>

### 29. Mai 2026

- Qwen Code Automatisierungsumgebung bereinigen
  - Den `.github`-Workflow und den `.qwen`-Einstellungsweg des Original-`qwen-code` anpassen und in den Branch `test/ci-verify` übernehmen
  - Da das Verzeichnis `.qwen` ignoriert wird, wird es mit `git add -f .qwen` zwangsweise einbezogen
  - GitHub-Actions-Konfiguration für Qwen-PR-Review, Issue-Triage und Follow-up-Bot prüfen
  - `QwenLM/qwen-code`-spezifischen Repository-Guard im Qwen-Automatisierungs-Workflow auf das aktuelle Repository anpassen
- RunPod Self-Hosted Qwen API-Anbindungsweise zusammenfassen
  - Erfordert `OPENAI_API_KEY`, `OPENAI_BASE_URL` und `OPENAI_MODEL` gemäß GitHub-Actions-Secrets
  - `QWEN_CODE_BOT_TOKEN` und `CI_BOT_PAT` sind keine Modell-API-Keys, sondern für GitHub-PAT gedacht
- CI bereinigen
  - SDK-Python-Check und E2E-Tests-Workflow, die von der Original-Qwen-Code-Struktur ausgehen, entfernen
  - Da das aktuelle Projekt keine Strukturen wie `packages/sdk-python`, `npm run build`, `npm run bundle` oder `test:e2e` hat, schlägt das Beibehalten des Original-CI fehl
  - `Idea World CI` wird für das aktuelle Repository auf `npm ci` + `npm run lint` vereinfacht
  - Nach erfolgreichem manuellen Ausführen des neuesten Lint-Checks und der Qwen-PR-Review in PR #3 wird ein Squash-Merge durchgeführt
- Untersuchung des Web-Search-MCP
  - `web-search-mcp` prüfen, das Suche über `bing`, `brave` und `duckduckgo` bereitstellt
  - Siehe: https://github.com/mrkrsl/web-search-mcp
  - Geplant ist, es später zu forken und das Ergebnisformat sowie den Qwen-Code-Ablauf anzupassen
- Probleme, die bei der Nutzung des Qwen 3.6-Modells entdeckt wurden
  - Die Aufgabe, den `.github`-Workflow unverändert zu synchronisieren, wurde fälschlich als Kopieren einiger `.qwen`-Dateien interpretiert
  - Je einfacher die Verzeichnis-Synchronisation, desto wichtiger ist es, zuerst den Diff zwischen Quelle und Ziel zu prüfen
  - Die Fähigkeit, Web-Suchergebnisse zu finden, hat sich verbessert, aber die Interpretation im Kontext von Code-Arbeiten erfordert zusätzliche Validierung
- Nach 14 Uhr führte ein Internetausfall dazu, dass der RunPod-Qwen-Server abbrach und weitere automatisierte Prüfungen gestoppt wurden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-05-29.md](docs/de/retrospectives/2026-05-29.md)

### 28. Mai 2026

- Projekt erstellen
- Konzept für das Bauernhof‑Spiel zusammenfassen
- Spiel‑Assets sammeln und herunterladen (132 PNG)
  - GitHub‑Repo klonen: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quelle: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorisierung: characters (26 Stück), tiles (19 Stück), objects (36 Stück), ui (31 Stück)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline einrichten: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint‑v9‑Flat‑Config Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog `fail_level` Bugfix (`errors` → `error`)
  - CodeRabbit AI PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — automatisierte Code‑Bewertung (A~F)
- AI‑Tools integrieren: CodeRabbit + Qwen Code (RunPod self‑hosted)
- LLM: Qwen 3.6 35B (RunPod) für die Entwicklung verwendet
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
