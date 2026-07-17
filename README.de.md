<!-- multilingual-docs: source=README.md lang=de hash=10f7d8bfde3fbfeec843c5e16f1ddef8988792011b2d60aa775f0fc778dff49c -->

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

- **LLM**: Experiment basierend auf Qwen 3.6 35B. Überprüfung des Workflows zur Klassifizierung von Godot‑Dokumenten, Code‑Erklärung und Erstellung von Migrationsdaten.
- **AI PR Review**: Neben der CodeRabbit GitHub App wird ein Workflow von qwen‑code übernommen, nach eigenem Geschmack angepasst und im PR hinterlassen, experimentell.
- **AI PR Review API**: Zunächst wegen Kosten gestoppt, jetzt erneuter Versuch über den OpenRouter Free Tier mit openai/gpt‑oss‑120b:free.
- **Static CI**: GitHub Actions + ESLint
- **Code Score**: Automatische Bewertung von CodeFactor A~F
- **Assets**: Überprüfung kostenloser/CC0‑Assets wie Sprout Lands, FarmLands, SpriteCook, Kenney usw.

## Entwicklungsjournal

<details open>
<summary>Juli 2026</summary>

### 17. Juli 2026

- Mit dem Markdown → JSONL Converter wurden offizielle Dokumente bis zu 1328 JSONL konvertiert gesammelt.
- Ein Favicon erstellt.
- SEO‑Algorithmus verbessert.
- Rückblick: [docs/retrospectives/2026-07-17.md](docs/de/retrospectives/2026-07-17.md)

</details>

### 15. Juli 2026

- Heute habe ich die Arbeit im Bus nach Seoul fortgesetzt.
- Auf Basis des am 13. Juli erstellten Dokuments zur Analyse des `Qwen Validation Debugger`‑Codes habe ich die Klassifizierung, die Synthese‑Code‑Erstellung, die JSONL‑Erstellung und den Validierungs‑Flow von Grund auf erneut geprüft.
- Bei der Analyse sind folgende Probleme aufgefallen:
  - Die Beschreibung des `common`/`separate`‑Klassifizierungs‑Schritts wurde unverändert in die Eingabe für die Code‑Erstellung übernommen, sodass fehlerhafte Versions‑Syntax in den nachfolgenden Erstellungs‑Schritt einfließen konnte.
  - Es wurde nicht überprüft, ob der erzeugte Synthese‑Code vom Godot‑Engine‑Parser akzeptiert wird; daher konnte Godot‑4‑spezifische Syntax in Godot‑3‑Code gelangen und trotzdem zum nächsten Schritt übergehen.
  - Es war schwierig, sicherzustellen, dass separat für jede Version erzeugter Code dieselbe Funktionalität, denselben Eingabe‑Flow, dieselben Ziel‑ und Ergebnisdefinitionen beibehält.
  - Die Feld‑Typen und verschachtelten Strukturen der JSONL‑Antworten wurden nicht streng genug eingeschränkt, sodass abweichende Formen vom ursprünglichen Schema entstehen konnten.
  - Beim Erzeugen von negativen JSONL‑Beispielen könnte der aktuelle Code mit einbezogen werden, wodurch das Modell dieselbe direkte Evidenz erneut nutzt.
  - Wenn Slots unterschiedliche Versionen haben oder keine direkte Evidenz vor der Änderung vorhanden ist, kann das Modell falsche **Ja**‑Entscheidungen treffen.
  - Es fehlten differenzierte Wiederholungs‑ und Struktur‑Antwort‑Beschränkungen für HTTP‑429, 502, 503, 504, Verbindungsabbrüche und Zeitüberschreitungen.
- Anstatt das Problem nur durch partielle Prompt‑Anpassungen zu lösen, habe ich beschlossen, den gesamten Ablauf neu zu strukturieren und ein Dokument erstellt, das Eingabe, Erzeugung, Prüfung, Schema und Entscheidungs‑Reihenfolge für synthetische E2E‑Daten definiert.
- Die Zielsetzung des `Qwen Validation Debugger` – E2E‑Tests mit synthetischen Daten vor dem Bau von Retriever und Validator durchzuführen – wurde erneut zusammengefasst.
- Die Beschreibung des Klassifizierungs‑Modells wurde von der Godot‑3/4‑Code‑Erstellung getrennt, um ein Vermischen zu verhindern.
- Die erzeugten Synthese‑Codes werden nun nicht mehr ausschließlich dem Selbst‑Judgment von Qwen überlassen, sondern sofort mit `--check-only --script` in der jeweiligen Godot‑3/4‑Engine geprüft.
- Negative JSONL‑Beispiele werden jetzt dynamisch aus anderen Test‑Items generiert, ohne den aktuellen Code zu kopieren, und nach der Erzeugung wird geprüft, ob sie mit dem aktuellen Code und dessen direkter Evidenz kollidieren.
- Das bestehende JSONL‑Schema wird verwendet, um Pflichtfelder, Typen, Enums und optionale Felder zu validieren; Entscheidungen, die ausschließlich anhand von Version und direkter String‑Evidenz getroffen werden können, erfolgen vor dem Modell‑Aufruf.
- Design‑ und Test‑Protokoll: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/de/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Die bei Cloudflare erworbene Domain `ideaworldlab.com` wurde mit dem Vercel‑Projekt verknüpft, DNS‑Verifizierung und HTTPS‑Zertifikatsausstellung abgeschlossen.
- Ohne jedes Dokument manuell zu registrieren, werden Seiten, die aus README und Docs geparst werden, automatisch als canonical, hreflang, sitemap, robots, Open Graph und JSON‑LD in das SEO/GEO‑Framework eingebunden.
- Eine dynamische Sitemap mit Koreanisch, Englisch, Japanisch, Chinesisch, Portugiesisch (Brasilien), Spanisch, Französisch, Deutsch, Russisch und `x-default` wurde in der Google Search Console eingereicht; dort wurden 1 074 Seiten von `ideaworldlab.com` korrekt erkannt.
- Registrierung bei Google, Bing, Naver und Yandex durchgeführt.
- Baidu wurde wegen der erforderlichen chinesischen Telefonnummer und regionalen Angaben nicht berücksichtigt.
- Rückblick: [docs/retrospectives/2026-07-15.md](docs/de/retrospectives/2026-07-15.md)

### 13. Juli 2026

- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 260 auf 1 281 erhöht.
- Der `Qwen Validation Debugger` wurde von Eintrag 33 bis Eintrag 35 fortgeführt.
- Die gleichzeitige Registrierung bei Suchmaschinen, die Anpassung des Debug‑Programms, Müdigkeit und Unzufriedenheit mit dem Web‑Design führten zu starkem Burnout; ein Wechsel von Arbeitsumgebung und -weise wurde nötig.
- Zur Unterscheidung, ob das Problem im Prompt, im Code oder in der Generierung liegt, wurde ein Analyse‑Dokument zur Code‑Struktur erstellt: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/de/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Heute wurde ausschließlich der `Qwen Validation Debugger` zusammengefasst.
- Rückblick: [docs/retrospectives/2026-07-13.md](docs/de/retrospectives/2026-07-13.md)

### 12. Juli 2026

- Die mehrsprachige Entwicklungs‑Log‑App wurde auf Vercel in Produktion gestellt.
- Deploy‑Link: [https://ideaworldlab.com](https://ideaworldlab.com)
- Zunächst wurde die Vercel‑Standard‑Domain verwendet, anschließend durch die offizielle benutzerdefinierte Domain ersetzt.
- Mit dem Markdown → JSONL‑Converter wurde die Menge der konvertierten offiziellen Dokumente von 1 230 auf 1 260 erhöht.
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
- Sprachen, deren Länge sich wie beim Chinesischen verkürzt, werden nicht nur anhand der Länge beurteilt.  
- Lesen Sie das Ergebnis tatsächlich und prüfen Sie, ob im Vergleich zum Original nichts Seltsames vorkommt.  

Fehlerprotokoll‑Kriterien:

- Unterscheiden Sie Fehlerursachen wie `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` oder leere Antworten.  
- Protokollieren Sie Antwort‑Header, Antwort‑Body, Dauer, Modellname, Eingabegröße und Token‑Verbrauch.  
- Verhindern Sie, dass ein einzelner Fehler die gesamte Pipeline stoppt oder das Ergebnis verloren geht.  
- Analysieren Sie die Ursache, wenn Fehler wiederholt auftreten.  

NVIDIA‑API‑Nutzungsrichtlinien:

- Die Übersetzungspipeline wird anhand der NVIDIA‑API getestet.  
- `gpt-oss-120b` unterstützt Eingabekontexte von bis zu 128 k, aber laut NVIDIA‑API‑Richtlinie liegt das Ausgabe‑Limit bei etwa 4096 Token.  
- Auch wenn große Eingaben möglich sind, kann das Ergebnis wegen des Ausgabe‑Limits abgeschnitten werden; daher wird das Chunk‑Limit auf 4096 Token festgelegt.  
- Versuchen Sie 40 Aufrufe pro Minute; bei Fehlern gelten Warte‑/Retry‑Richtlinien.  

Hard‑Coding‑Richtlinien:

- Verwenden Sie Strukturregeln wie `docs/<lang>`, Marker, Link‑Regexes und Code‑Fence‑Parsing.  
- Ändern oder entfernen Sie keine spezifischen Wörter willkürlich.  
- Entfernen Sie nicht willkürlich `example.com`.  
- Registrieren Sie Dokumentdateien nicht einzeln über Pfade.  
- Ersetzen Sie sprachliche Ausdrücke oder bestimmte Sätze/Wörter nicht gewaltsam.  

Betriebsrichtlinien:

- Prüfen Sie sowohl GitHub Actions als auch den selbstgehosteten Mac‑Runner.  
- Auch auf dem Mac soll nach Abschluss ein automatischer Commit/Push erfolgen.  
- Wie bei GitHub Actions soll der Fortschritt sichtbar sein.  
- Loggen Sie, welche Sprache/Datei/Chunk gerade verarbeitet wird.  
- Branch‑Name, Run‑URL, Fehlerursache und aktueller Fortschritt müssen klar dokumentiert werden.  

Abgesehen von der Übersetzung habe ich kürzlich ein interessantes Dokument gefunden.

- [Pollinations‑APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) prüfen  
- Es scheint, dass man mit `curl` ohne API‑Schlüssel Textantworten erhalten und sogar Bilder generieren kann.  
- Vielleicht lässt sich das leicht ausprobieren, ohne sich Sorgen um Kosten zu machen.  
- Ich habe bereits etwas Lustiges damit entwickelt und plane, nach weiterer Nutzung später zu veröffentlichen.

- Die Versionsaufteilung der JSONL‑Slot‑Struktur des `Qwen Validation Debugger` wurde neu organisiert
  - `docs_chunks` dient als Begründung für Code‑Erklärungen, daher werden separate Beschreibungs‑/Irrelevanz‑Slots für Godot 3‑ und Godot 4‑Code beibehalten
  - `api_mapping` und `label_prototypes` werden nicht als separate JSONL‑Dateien nur für Godot 3 bzw. Godot 4 erstellt, sondern beide Code‑Versionen werden zusammengeführt, um ein `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL zu erzeugen
  - Der erwartete Validierungswert des `3 -> 4`‑Umwandlungs‑Begründungs‑JSONL ist für Godot‑3‑Code `Ja` und für Godot‑4‑Code `Nein`
  - Der erwartete Validierungswert des irrelevanten Umwandlungs‑JSONL ist für sowohl Godot‑3‑ als auch Godot‑4‑Code `Nein`
- Rückblick: [docs/retrospectives/2026-07-10.md](docs/de/retrospectives/2026-07-10.md)

### 8. Juli 2026

- Mit dem Markdown -> JSONL Converter die Menge der offiziellen Dokumente für JSONL‑Konvertierung von 1074 auf 1180 erhöht.
- In den frühen Morgenstunden habe ich zusammen mit einem SSAFY‑Kameraden gearbeitet und über KI‑Philosophie, Astronomie und verschiedene Hypothesen gesprochen; dabei hatte ich das Gefühl, dass mein Denken deutlich erweitert wurde.

- Mit einem SSAFY‑Kollegen über das Thema „Wird KI nicht genauso sein wie Menschen?“ gesprochen und dabei AI‑Training und menschliches Lernen nebeneinander betrachtet
  - Der Prozess, in dem ein Baby die Welt durch Sinne wie Sehen, Hören und Riechen lernt, wirkt wie SFT, und wenn das Baby dieselben Worte wiederholt, könnte die Korrektur durch die Eltern wie DPO erscheinen

- Wenn man eine KI‑Simulation erstellt, könnte man KI in der Kindheitsphase, trainierte KI sowie Nachkommen/Verlust/Entstehungs‑Ereignisse einbauen und sich vorstellen, dass sogar natürliche Ereignisse wie die Entstehung/Evolution der Erde, Meteoriten und Erdbeben berücksichtigt werden könnten.

- Wenn alle KI dieselbe Philosophie und dieselben Sicherheitsregeln hätten, würden sie entweder zum Durchschnitt konvergieren oder zusammenbrechen; daher könnte ein Ökosystem von KIs mit unterschiedlichen Philosophien und Fähigkeiten nötig sein.
  - Das Nachlassen des Gedächtnisses im Alter oder Demenz kann mit den Halluzinationen von KI verglichen werden, und das Führen von Tagebüchern/Lesen/Verstehen von Kontext fühlt sich für Menschen ebenfalls wie kontinuierliches Lernen und Gedächtniskorrektur an.
- Ich habe auch kurz das von meinem SSAFY‑Kommilitonen geteilte Referenzmaterial überprüft
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Eine Seite, auf der man Docusaurus‑Dokumentationsseiten direkt im Browser testen kann
  - DesignCompass‑Artikel über Meta Astryx: Ein Artikel über das von Meta veröffentlichte Design‑System auf Basis von React + StyleX. Interessant war, dass das Design‑System so konzipiert ist, dass KI‑Coding‑Agenten es verstehen und gut nutzen können.

- Da die README immer größer wird, könnte die Qwen PR Review den eigentlichen Code‑Review‑Kontext nicht richtig erfassen, weil sie den README‑Text liest.

- Im Qwen PR Review-Workflow wurde geändert, dass `README.md` von den Review‑Eingaben ausgeschlossen wird.
- Mit dem `Qwen Validation Debugger` wurden die Einträge von Nummer 23 bis 32 fortgeführt.
- Rückblick: [docs/retrospectives/2026-07-08.md](docs/de/retrospectives/2026-07-08.md)

### 7. Juli 2026

- Gestern beim Übersetzen kam mir plötzlich die Idee, meine bisherigen Retrospektiven, Fehlermeldungen und Gedankengänge wie bei Vercel in 9‑sprachigen Websites zu betreiben.
- Das ist erst nach Einführung eines Übersetzungsprogramms zu überlegen; im Moment bleibt es eine Ideensammlung.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokumente von 1 040 auf 1 074 JSONL‑Einträge erhöht.
- Mit dem `Qwen Validation Debugger` wurde nach Eintrag 22 nur bis Eintrag 23 weitergemacht.
- Retrospektive: [docs/retrospectives/2026-07-07.md](docs/de/retrospectives/2026-07-07.md)

### 6. Juli 2026

- Ich werde ein Godot‑Modell erstellen und darauf basierend Spiele entwickeln, deshalb soll täglich ein Stichwort in [docs/story/README.md](docs/de/story/README.md) festgehalten werden.
- Mit dem **Markdown → JSONL Converter** wurde die Menge der gesammelten offiziellen Dokumente von 950 auf 1 040 JSONL‑Einträge erhöht.
- Mit dem `Qwen Validation Debugger` wurden nach Eintrag 10 die Einträge 11 bis 22 aufgezeichnet.
- Der Versuch, das Übersetzungssystem über einen GitHub‑Workflow zu betreiben, scheiterte wegen Überschreitungen des Limits und langer Verarbeitungszeiten; daher wurde auf die lokale Ausführung auf dem MacBook umgestellt. Beim Übersetzen von Chunks kommt es jedoch gelegentlich zu leeren Antworten, sodass die Einführung vorübergehend pausiert wurde.
- Retrospektive: [docs/retrospectives/2026-07-06.md](docs/de/retrospectives/2026-07-06.md)

### 5. Juli 2026

- Am 4. Juli habe ich die Lizenz streng gesetzt, danach geschlafen und weil mir das Herz nicht leicht war, meine Gedanken sortiert
- Ich habe `idea_world` wie ein Hobby‑Repository angelegt, aber denke, dass ein starker Warnhinweis nicht zum Charakter des Repositories passt
- Durch diese Gelegenheit habe ich ein persönliches Review geschrieben
- Mit dem Markdown → JSONL‑Konverter habe ich die offizielle Dokumentation von 850 auf 950 JSONL‑Einträge erweitert
- Bei den kostenlosen NVIDIA‑Endpunkt‑Modellen scheint das Antwort‑`max_tokens`‑Limit bei etwa 4096 zu liegen, was ich beim Testen der Übersetzungspipeline festgestellt habe
- Review: [docs/retrospectives/2026-07-05.md](docs/de/retrospectives/2026-07-05.md)

### 4. Juli 2026

- Da ich stark an meinen Arbeiten hänge, habe ich eine Lizenzdatei erstellt, um Code, Dokumentation und Daten im Repository zu schützen
- Die Hauptlizenz gilt für meine Originalarbeiten, während Godot‑Dokumentation und externe Assets jeweils ihrer ursprünglichen Lizenz folgen; dazu habe ich in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) einen separaten Hinweis eingefügt
- Anfangs befürchtete ich, dass meine Arbeiten unter einem anderen Namen neu verpackt werden könnten, beschloss jedoch am 5. Juli, die Formulierung zu lockern und den Fokus auf Herkunft und Hinweis zu legen
- In Zukunft plane ich, Roadmap, Reviews, Beobachtungsprotokolle und Implementierungsnotizen in einem großen Dokument zusammenzufassen
- Angelehnt an den Übersetzungs‑Workflow der offiziellen GitHub‑Dokumentation habe ich vorläufig neun Sprachen für mehrsprachige README‑Links ausgewählt
  - Englisch, Koreanisch, Japanisch, vereinfachtes Chinesisch, brasilianisches Portugiesisch, Spanisch, Französisch, Deutsch, Russisch
- Die am 3. Juli getestete Übersetzungspipeline funktioniert bereits für vier Sprachen; um alle neun Sprachen zu unterstützen, sind weitere Tests nötig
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

- Zu Beginn war die Struktur so, dass JSONL, die mit Godot‑3‑Code erstellt wurden, nur mit Godot‑3‑Code validiert wurden und JSONL, die mit Godot‑4‑Code erstellt wurden, nur mit Godot‑4‑Code validiert wurden  
- In der Praxis muss jedoch geprüft werden, ob bei Anbringung von JSONL nach dem Godot‑3‑Standard an Godot‑4‑Code ebenfalls „Nein“ ausgegeben wird  
- Deshalb wurden für jeden Slot separate Schaltflächen **„Godot 3‑Code‑Validierung“** und **„Godot 4‑Code‑Validierung“** eingeführt und die Ergebnisse jeweils gesondert gespeichert  

- Nachdem das Tool erstellt wurde, hat sich die Entwicklungseffizienz deutlich verändert  
  - Früher musste man Qwen jedes Mal den Code und das JSONL anfordern, das Ergebnis wieder in den Prompt einfügen, validieren und die erwartete Antwort im Kopf vergleichen  
  - Jetzt erfolgen die Auswahl des Items, das Labeln, die Code‑Erzeugung, die JSONL‑Erzeugung, die Godot‑3/4‑Kreuzvalidierung sowie das Anzeigen von Roh‑Prompt/Response auf einem einzigen Bildschirm  
  - Statt nur schnell und viel zu produzieren, ist es jetzt am wichtigsten, nicht zu verwechseln, nach welchem Kriterium etwas erzeugt und in welchem Code es validiert wurde  
  - Beim wiederholten Durchlauf von 50 Test‑Items reduziert sich die Menge an Zuständen, die sich ein Mensch merken muss, sodass Fehlermuster schneller erkannt werden können  

- Mit diesem Tool kann man direkt auf dem Bildschirm sehen, welchen Prompt man gesendet hat, in welcher Reihenfolge die JSONL‑Massen‑Erstellung/‑Validierung aufgerufen wird und wie Validierungs‑ und Anforderungs‑Prompts zusammengesetzt sind  
  - Die erwartete Antwort ist je nach Label und Slot‑Charakteristik festgelegt, sodass die „Ja/Nein“-Grundlage nicht verwirrt  
  - Da die Ergebnis‑Ausgabe sofort pro Slot sichtbar ist, lässt sich sofort erkennen, welche Code‑ und JSONL‑Kombination fehlgeschlagen ist  
  - Auch wenn ein Fehler durch den Prompt verursacht wurde, bleibt der verwendete Prompt auf dem Bildschirm, sodass nachträgliche Prompt‑Anpassungen leicht möglich sind  

- Da das Tool nun weitgehend fertig ist, soll das Tempo künftig etwas reduziert werden; anstatt die Menge gewaltsam zu erhöhen, wird die Validierungs‑Basis langsam verfeinert  

- Dokumentation: [Qwen Validation Debugger Strategie und Implementierungsprotokoll](docs/de/roadmaps/2026-06-30-validation-debug-strategy.md)
- Rückblick: [docs/retrospectives/2026-06-30.md](docs/de/retrospectives/2026-06-30.md)

### 28. Juni 2026

- Heute soll entschieden werden, welchen Ansatz wir unter den verschiedenen Such‑/Validierungsalternativen wählen
  - `chunkText` bleibt unverändert als Eingabe, und es muss entschieden werden, wie BM25, PostgreSQL‑Volltextsuche, Embedding, Reranker und der Qwen‑Direct‑Evidence‑Validator kombiniert werden
  - Anfangs war es noch kein endgültiger Entwurf, sondern ein Sammelstand von Vor‑ und Nachteilen der einzelnen Suchmethoden, die über ChatGPT erhalten wurden, sowie von `Ja`/`Nein`‑Antwortflüssen als Entscheidungsgrundlage
  - Anschließend wurde anhand von Simulationen pro Alternative und einer Gesamttabelle beschlossen, zunächst die F‑Strategie zu übernehmen
  - Die F‑Strategie verbindet `BM25 + embedding + reranker + Qwen direct-evidence validator`
  - Das heißt, `chunkText` bleibt das Such‑Input, BM25 und Embedding sammeln breit Kandidaten, der Reranker sortiert neu, und zum Schluss prüft Qwen, ob das gefundene JSONL tatsächlich als Beleg zum aktuellen Code‑Chunk passt
  - Der nächste Test besteht darin, mit Qwen je 50 Einträge aus `docs_chunks`, `api_mapping` und `label_prototypes` pro Tabelle zu prüfen
  - In jeder Tabelle werden etwa 50 Stichproben in passende und nicht passende Fälle aufgeteilt, um zu sehen, wie sich die Antworten bei erwarteten `Ja`‑ bzw. `Nein`‑Fällen unterscheiden
  - Dieser Test prüft nicht nur, ob die Suche gut funktioniert, sondern ob der Qwen‑Direct‑Evidence‑Validator das gefundene JSONL als gültigen Beleg für den Code‑Chunk akzeptiert oder verwirft
  - Da alles manuell durchgeführt wird, ist das zu testende Volumen größer als erwartet
  - Es wurden 50 Godot‑Testfälle erstellt, und für jeden Fall müssen alle drei Tabellen `docs_chunks`, `api_mapping` und `label_prototypes` geprüft werden
  - Bei gemeinsamen Funktionen/ Syntax wird ein Godot‑Code‑Chunk erstellt und die erwarteten `Ja`/`Nein`‑Daten für `docs_chunks`, `api_mapping` und `label_prototypes` erzeugt; anschließend werden Prompt + Testcode + sechs Datensätze eingesetzt, um das Antwortmuster zu beobachten
  - Bei nicht gemeinsamen Funktionen müssen separate Code‑Chunks für Godot 3 und Godot 4 erstellt werden, was den Arbeitsaufwand praktisch verdoppelt
  - Um die Ergebnisse später als Klassifikationskennzahl (z. B. F1‑Score) zusammenzufassen, müssen alle wahren/falschen Ergebnisse manuell dokumentiert werden
  - Daher wurde entschieden, dass es unmöglich ist, alle 50 Fälle an einem Tag abzuschließen; das heutige Ziel ist, nur **5** Fälle zu bearbeiten
  - Nach den 5 Fällen soll nicht einfach die Testanzahl erhöht werden, sondern zunächst das bisherige `Ja`/`Nein`‑Antwortmuster analysiert werden
  - Tatsächlich wurden 5 von 50 Fällen bearbeitet
  - Auch bei nur 5 Fällen zeigte sich, dass die Antwortflüsse für JSONL, die nach Godot 3‑Standards erstellt wurden, von denen abweichen, die nach Godot 4‑Standards erstellt wurden
  - Insbesondere bei versionsabhängigem Code kann ein JSONL nach Godot 3‑Standard beim Prüfen von Godot 4‑Code wegen gemeinsamer Zeichenketten oder Migrationsbelegen ein `Ja` ergeben, und umgekehrt kann ein Godot 4‑JSONL beim Prüfen von Godot 3‑Code ein uneindeutiges Ergebnis liefern, wenn Quell‑/Ziel‑Zeichenketten gemischt sind
  - Deshalb soll ab dem nächsten Test nicht nur geprüft werden, ob die 6 Antworten `Ja`/`Nein` korrekt sind, sondern zunächst zwischen gemeinsamer Syntax und Versionsunterschieden unterschieden werden; anschließend werden die `JSONL‑Erstellungs‑Version` und die `zu prüfende Code‑Version` getrennt erfasst und die Rohantworten dokumentiert
  - Dabei wird klar, dass nicht nur der Validierungs‑Prompt angepasst werden muss, sondern auch die Prompt‑Strategie und die Datensatz‑Erfassungs‑Strategie überarbeitet werden sollten
  - Künftig sollte bereits bei der Erstellung von JSONL darauf geachtet werden, dass gemeinsame Syntax, Godot 3‑spezifische Belege, Godot 4‑spezifische Belege und bidirektionale Migrationsbelege getrennt gesammelt/erstellt werden
  - Gleichzeitig wird die Konvertierung von offizieller Dokumentation Markdown → JSONL fortgesetzt; zum jetzigen Stand wurden von insgesamt 1 570 Markdown‑Dateien etwa 600 in JSONL umgewandelt
  - Test‑Protokoll: [Qwen Godot Code JSONL Evidence Matching Test Checklist](docs/de/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Schemas zur Referenz: [Qwen Test‑JSONL Schema und Verwendungszweck](docs/de/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Recherche‑Notizen: [Retriever‑Such‑Alternative ChatGPT Notizen](docs/de/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Beispiel‑Dokument zur Aufschlüsselung: [Retriever‑Such‑Alternative Aufschlüsselungs‑Dokument](docs/de/observations/2026-06-28-retrieval-alternatives/README.md)
  - Detail‑Dokumente pro Alternative: [A aktuelle Volltextsuche](docs/de/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B nur BM25](docs/de/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C nur Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + Embedding](docs/de/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen‑Abfrage‑Profil](docs/de/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F Reranker + Validator](docs/de/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Rückblick: [docs/retrospectives/2026-06-28.md](docs/de/retrospectives/2026-06-28.md)

### 27. Juni 2026

- Am 26. Juni erstellte ich erneut die [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md) und stellte fest, dass dem gesamten Dokument Konsistenz fehlt
  - Statt den Inhalt nur zu ergänzen, ist ein Dokument nötig, das das gleiche Thema am 27. Juni neu strukturiert
  - Deshalb habe ich die [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md) neu erstellt
- Das am 27. Juni zuerst erstellte Dokument enthielt viele Objekt‑ und Strukturbeschreibungen, sodass das eigentliche Eingabefluss‑Tracking schwer nachzuvollziehen war
  - Auf Basis des PR‑Feedbacks wurde die Dokumentationsrichtung neu ausgerichtet
  - Die Formulierung wurde geändert zu einer konkreten Angabe, welche Datei und welche Zeile in den AST‑Parser eingehen, indem man `# <relativer Pfad>` verwendet
  - Wie bei `player.gd` von E020‑E034 wird der tatsächliche Zeilenbereich als Basis genommen und der entsprechende Textabschnitt, der durch Retriever‑Suche und LLM‑Bewertung weiterverarbeitet wird, dokumentiert
  - Dateipfade dienen nur der Nachverfolgung; für die Retriever‑Suche wird ausschließlich das `chunkText` des Code‑/Textabschnitts verwendet – diese Annahme wurde erneut fixiert
- `docs_chunks`, `api_mapping` und `label_prototypes` werden ohne Sonderbehandlung auf dieselbe Weise durchsucht, wobei die LLM die gefundenen Kandidaten erneut validiert
- Das Ziel der heutigen Arbeit war, vor der eigentlichen Implementierung sicherzustellen, dass KI nicht willkürlich den Umfang ändert oder nur abstrakte Strukturbeschreibungen liefert, sondern dass Eingabe und Ausgabe klar dokumentiert sind, wo und wie sie zusammenhängen
  - Roadmap: [Verfolgung des Linienflusses von der Quelleneingabe bis zu AST und Retriever](docs/de/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Um den dokumentierten Ablauf zu prüfen, habe ich das Web‑Tool **Source Flow Debugger** implementiert
  - Lokal unter `http://127.0.0.1:8010/` gestartet, um die Godot‑Projekteingabe direkt zu inspizieren
  - Das mit `# <relativer Pfad>` expandierte Projekteingabe wird dateiweise wieder aufgeteilt; `.gd`‑Dateien werden zu AST‑Chunks, `.godot` und `.tscn` zu Direct‑Chunks
  - Mit einem kleinen Godot‑Projekt bestätigte ich die Aufteilung in `5 Dateien`, `14 Chunks`, `AST 9`, `Direct 5`
  - Dokumentationsdateien wie [README.md](README.md) werden im source‑analysis‑Modus ausgeschlossen und der Ausschluss samt Grund wird im UI angezeigt
- UI für Chunk‑Debugging hinzugefügt
  - Unter jedem Chunk wurden Buttons für `docs_chunks Suche`, `api_mapping Suche`, `label_prototypes Suche` und `Validate JSONL` platziert
  - Statt einer globalen Tabellen‑Checkbox erfolgt die Suche jeweils direkt unter dem jeweiligen Chunk
  - Der Retriever‑Input zeigt nur `{ "chunkText": "…" }` an, ohne Dateipfad, Zeilennummer oder Prompt
  - Die Qwen‑Validierung wird ausschließlich im Schritt `prompt + chunkText + retrieved JSONL` verwendet
- Während der praktischen Nutzung des Web‑Debuggers wurden Probleme behoben
  - Das automatische Laden von Beispiel‑Godot‑Code beim Seitenaufruf wurde entfernt
  - Auch nach erneutem Hochladen derselben Datei/Ordners wird das Browser‑`change`‑Event erneut ausgelöst, indem der Upload‑Input‑Wert beim Klick zurückgesetzt wird
  - Um veraltetes JavaScript während der Entwicklung zu vermeiden, wurde `cache-control: no-store` zu den statischen Datei‑Antworten hinzugefügt
  - Beim PostgreSQL‑Suchpfad wird ein möglicher Fehler beim Erzeugen/Verbinden des Clients durch ein geschütztes `client.end()`‑Aufrufen abgefangen, sodass das Aufräumen sicher funktioniert
- Das Ergebnis der Implementierung wurde mit Screenshots in einem separaten Dokument festgehalten
  - Implementierungsprotokoll: [Source Flow Debugger Implementierungsprotokoll](docs/de/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Screenshot: [Source Flow Debugger Godot‑Analyse‑Ansicht](docs/de/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Nach aktuellem Stand ist die Chunk‑weise Zerlegung weitgehend erfolgreich; das nächste Kernziel ist, wie die DB‑Suche tatsächlich durchgeführt wird
  - Es muss geprüft werden, welche JSONL‑Kandidaten aus `docs_chunks`, `api_mapping` und `label_prototypes` allein anhand von `chunkText` zurückkommen
  - Außerdem muss im Qwen‑Validierungsschritt entschieden werden, ob das gefundene JSONL zum aktuellen Chunk passt und ob es verworfen werden soll
- Vor der DB‑Integration habe ich mit GPT Demo‑Chunks für Godot sowie zugehörige bzw. nicht zugehörige JSONL erstellt, um Prompt‑Matching zu testen
  - Zunächst fragte ich: „Enthält dieses JSONL Code, ja/nein?“ – sowohl zugehörige als auch nicht zugehörige JSONL wurden mit „ja“ beantwortet
  - Danach wurde die Regel eingeführt, dass mindestens einer der Felder `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` oder `before_code` exakt mit dem tatsächlichen SOURCE_CODE‑String/API‑Aufruf übereinstimmen muss, um „ja“ zu erhalten
  - Durch reine Wortähnlichkeit oder das Vorwissen des LLM über Godot soll nicht entschieden werden; nur die im JSONL angegebene Zeichenkette wird geprüft – zugehörige JSONL erhalten „ja“, nicht zugehörige „nein“
  - Dieses Experiment zeigte, dass die Qwen‑Validierung nach der DB‑Suche nicht auf einer vagen semantischen Ähnlichkeit beruhen darf, sondern prüfen muss, ob das gefundene JSONL eine direkte Text‑Begründung für das aktuelle Chunk enthält
  - Beobachtungslogbuch: [Auswahl des Test‑Repositories basierend auf JSONL‑Sammlungsstatus](docs/de/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Beobachtungslogbuch: [Beobachtungen zum JSONL‑Begründungs‑Matching‑Prompt](docs/de/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Rückblick: [docs/retrospectives/2026-06-27.md](docs/de/retrospectives/2026-06-27.md)
- Morgen werde ich mehrere Demo‑Sets von Godot‑Chunks mit zugehörigen bzw. nicht zugehörigen JSONL erstellen und wiederholt testen, welche Begründungen Qwen für „ja“ bzw. „nein“ liefert

### 26. Juni 2026

- Basierend auf [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) habe ich den Fluss dokumentiert, wie Prompt‑ und Quellcode‑Eingaben an den AST‑Parser übergeben werden
  - Der Prompt ist kein Ziel der AST‑Syntaxanalyse, sondern dient der Analyse‑Intention und der Richtung für Retriever/LLM‑Entscheidungen
  - Der AST‑Parser erhält Quellcode, Dateipfad, Dateityp und Original‑Hash als Metadaten
  - Der Retriever soll nicht nach Dateipfaden, sondern nach aus Code‑Fragments extrahierten APIs, Symbolen, Identifiern und Prompt‑Intentionen suchen und diese im Vektor‑DB abgleichen
  - Das heute erstellte Dokument muss morgen erneut geprüft werden, insbesondere ob die Grenzen zwischen AST‑Fragments, Direct‑Chunks, Retriever‑Query und Trace‑Metadaten im Dokument konsistent bleiben
  - Roadmap: [Fluss der Quellcode‑Eingabe zur AST‑Analyse](docs/de/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Rückblick: [docs/retrospectives/2026-06-26.md](docs/de/retrospectives/2026-06-26.md)

### 25. Juni 2026

- In der Godot‑Quellcode‑Analyse‑Pipeline wurden die Rollen von `docs_chunks`, `api_mapping` und `label_prototypes` erneut zusammengefasst
  - `docs_chunks` wird im Datenfluss zur Erstellung von Code‑Erklärungen verwendet. Offizielle Dokumentations‑Chunks werden anhand von AST/Code‑Fragmenten und Prompt gesucht, nicht relevante Belege werden verworfen und anschließend ein Erklär‑JSONL erzeugt.
  - `api_mapping` ist das Ziel, in dem gespeichert wird, wie Funktionsnamen, Klassennamen und Symbolnamen von Godot 3 zu Godot 4 geändert wurden.
  - `label_prototypes` ist das Ziel, in dem Umwandlungsmuster gespeichert werden, wenn nicht nur der Name, sondern die gesamte Funktionsweise, Parameterstruktur und Aufrufmuster einer Funktion geändert wurden.
- Das Projekt auf GitHub oder das lokale Dateisystem wird in AST‑/Code‑Fragment‑Einheiten analysiert, danach wird der erforderliche Retriever aufgerufen und Qwen 3.6 on‑demand gestartet; die Struktur wurde dokumentiert
  - Offizielle Dokumentations‑Markdown wird je nach Inhaltstyp in `docs_chunks` (Erklärungstext), `api_mapping` (Namens‑/Symbol‑Änderungen) oder `label_prototypes` (Änderungen der Nutzungs‑/Aufrufmuster) eingeteilt und als JSONL gespeichert.
  - Die Retriever‑Suchergebnisse, LLM‑Validierungsergebnisse und Validator‑Durchläufe werden als JSONL/Score‑DB‑Fluss gespeichert.
  - Spalten, Aggregationsmethoden und Klassifizierungs‑Labels der Score‑DB sind noch nicht festgelegt; derzeit dient sie nur als Speicher für die Vor‑Klassifizierungs‑Ergebnisse des Dateisystems.
  - Auf Basis des klassifizierten Dateisystems soll später Quellcode für SFT und DPO erstellt werden.
  - Während der Dokumentation der LLM‑Klassifizierung wurde festgestellt, dass das LLM entgegen der ursprünglichen Anforderung nur die ersten 3000 Zeichen des gesamten Markdown‑Texts übermittelte; dies wurde korrigiert, sodass nun das komplette Markdown gesendet wird.
  - Dieser Vorgang hat erneut bestätigt, dass Dokumentation nicht nur eine einfache Aufzeichnung, sondern ein Prozess zur Verifizierung des tatsächlichen Verhaltens des Codes ist.
  - Beim Konvertieren von Markdown → JSONL stoppte der RunPod‑Server unerwartet; nach erneutem Start der Streamlit‑App wurde beobachtet, dass der vorherige Fortschritt nicht zurückgesetzt, sondern fortgesetzt wurde.
  - Nach dem Neustart der App wurde die noch zu bearbeitende Datei auf `pending` zurückgesetzt; ein erneuter Start nutzte die bereits vorhandenen Klassifizierungsergebnisse und setzte die Verarbeitung ab derselben Datei fort.
  - Für langwierige Konvertierungsaufgaben ist eine Benachrichtigung nötig, die frühzeitig über das Beenden bzw. Nicht‑Erreichen des RunPod‑Servers informiert.
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/de/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/de/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/de/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Beobachtungs‑Logbuch: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/de/observations/2026-06-25-qwen-markdown-classification-observation.md)

- Rückblick: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/de/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22. Juni 2026

- Godot‑Offizielle Dokumentation: Lokale PostgreSQL‑Einrichtung für RAG‑Klassifikator hinzugefügt
  - Auf Docker‑Compose‑Basis so organisiert, dass ein `pgvector/pgvector:pg16`‑Container gestartet wird
  - DB‑Payload‑Spalten wurden an die Feldnamen von `docs_chunks.jsonl`, `api_mapping.jsonl` und `label_prototypes.jsonl` angepasst
  - Tabellen `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` sowie Indizes für Keyword‑/Exact‑Suche definiert
  - Embedding‑Spalte bleibt offen; der eigentliche Vektor‑Index wird nach Festlegung der Dimension des Embedding‑Modells in einer separaten Migration erstellt
  - DB‑Einrichtungsdokument: [docs/database/2026-06-22-local-postgres-setup.md](docs/de/database/2026-06-22-local-postgres-setup.md)
- Rückblick auf den Prozess zur Vorbereitung des Markdown‑→‑JSONL‑Konverters und des Imports in die lokale DB
  - Statt das offizielle Markdown direkt in die DB zu laden, wird es zuerst in ein Zwischen‑JSONL‑Ergebnis konvertiert, um Vorschau und Validierung zu ermöglichen
  - Das Konverter‑Ergebnis wird in `docs_chunks`, `api_mapping` und `label_prototypes` aufgeteilt und in einer Struktur abgelegt, die das Einspielen in die lokale PostgreSQL erleichtert
  - Rückblick: [docs/retrospectives/2026-06-22.md](docs/de/retrospectives/2026-06-22.md)
- Gründe für das kurzzeitige Veröffentlichen und anschließende Zurückziehen des Repositories sowie Überlegungen zur Veröffentlichung
  - Aufgrund von Unsicherheit über das aktuelle Können war das öffentliche Bereitstellen belastend, aber das Teilen von Aufzeichnungen könnte anderen als Sprungbrett dienen und das eigene Wachstum beschleunigen
  - Es war geplant, einen lokalen LLM‑Endpoint in einer Oracle‑Cloud‑Umgebung mit 24 GB VRAM zu betreiben und diesen in GitHub‑Workflows/PR‑Review‑Automatisierung zu integrieren
  - Da das Oracle‑Cloud‑Konto verloren ging und die RunPod‑Einrichtung umständlich war, wird die LLM‑basierte PR‑Review‑Automatisierung später erneut angegangen
- Die verbleibende Aufgabe für heute ist, etwa 1 500 offizielle Dokumentations‑Markdown‑Dateien in JSONL zu konvertieren und in die lokale DB zu laden
  - Da die Konvertierung einer Datei mehr Zeit beansprucht als erwartet, ist noch unklar, ob alle 1 500 Dateien heute fertig werden
  - Nach aktuellem Log wurden in etwa 1 Stunde 9 Minuten `done` 39 Dateien + `deferred` 4 Dateien, insgesamt also 43 Dateien verarbeitet
  - Die durchschnittliche Geschwindigkeit liegt bei ca. 1,6 Minuten pro Datei; für die gesamten 1 570 Dateien wird rechnerisch etwa 42 Stunden benötigt
- Für morgen und übermorgen ist die Zeit voraussichtlich knapp, daher wird der weitere Validierungsplan festgehalten
  - Das bereits erzeugte JSONL wird in die lokale PostgreSQL importiert und geprüft, ob es durchsuchbar ist
  - Entsprechend dem Workflow in [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) wird in einem Python‑Skript die Kette **Source Code → AST‑Parser → Retriever → Evidence‑JSONL → Qwen 3.6‑API‑Aufruf** in kleinerem Umfang getestet
  - Zwischendurch wird überprüft, wie Qwen 3.6 basierend auf den Retriever‑Belegen antwortet.

### 21. Juni 2026

- Das gesamte Godot LLM/RAG/SWE‑Agent‑Architektur muss neu geschrieben werden
  - Bisher wurden Teilaufgaben und Ergebnisse zuerst erstellt, wodurch die Gesamtrahmenbedingungen wankten
  - Es wird entschieden, zuerst die gesamte Architektur einmal zusammenzufassen und anschließend die einzelnen Schritt‑Architekturen separat zu entwerfen
  - Der Ablauf von Datensammlung, Analyse der offiziellen Dokumentation, Chunking, RAG, Labeling, SFT/DPO bis zum SWE‑Agent wird schrittweise getrennt und neu strukturiert
- Das RAG‑Klassifikatorschema und die Architektur der offiziellen Godot‑Dokumentation wurden im Haupt‑Roadmap‑Dokument zusammengefasst
  - Definition der Kriterien zur Umwandlung der Markdown‑Originale in `outputs/godot_docs_full/pages` nach JSONL
  - Dokumentation des Entwurfs der PostgreSQL‑Tabellen `docs_chunks`, `api_mapping`, `label_prototypes` sowie der Index‑Strategie
  - Aufzeichnung der Verantwortlichkeits‑ und Injektionsreihenfolge von AST‑Parser, Retriever, Validator und Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/de/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)

- Ich habe die Fragen zur Implementierungsrichtung des Markdown → JSONL Konverters für Qwen als Rückblick festgehalten.  
- Ich habe zusammengefasst, dass über einen einfachen CLI‑Konverter hinaus Web‑Upload, API‑Key‑Eingabe, Überprüfung des Transformations‑Diffs, Schema‑Validierung und Routing mehrerer Tabellen erforderlich sind.  
- Ich habe angegeben, dass eine Markdown‑Datei gleichzeitig auf `docs_chunks`, `api_mapping` und `label_prototypes` abgebildet werden kann.  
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

- `main`-Verlauf's author/committer zu `yyeongjin <appsky1888@gmail.com>` vereinheitlichen und auf Remote anwenden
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
  - Dabei stellte sich die Frage, ob man den gesamten Projektkontext und die gefundenen Dokumentations‑Snippets gleichzeitig in den Modelleingabekontext einbringen kann
- Überlegungen zu den Eingabekontext‑Grenzen beim Bau eines RAG‑Chatbots
  - Ein einzelnes GitHub‑Projekt enthält README, Verzeichnisstruktur, mehrere `.gd`‑Dateien, Szenendateien und Ressourcen‑Pfade
  - Wenn man noch die per RAG gefundenen offiziellen Dokumente anhängt, wird die Eingabe sehr groß; daher ist es wichtiger, zu planen, welche Dateien und Dokumentenschnipsel ausgewählt werden, als einfach nur viele Dokumente zu sammeln
- Fragen zur Form des Frage‑/Antwort‑Datensatzes
  - Anfragen wie „Erstelle eine Karte“ enden nicht immer nur mit einem einzelnen Code‑Snippet
  - In der Praxis müssen mehrere Schlussfolgerungsschritte durchlaufen werden: Projektstruktur erfassen, benötigte Assets prüfen, bestehenden Code‑Stil analysieren, Godot‑4‑Syntax überprüfen, zu ändernde Dateien bestimmen usw.
  - Deshalb stellt sich die Frage, ob es ausreicht, im Instruction‑Datensatz nur den finalen Code zu hinterlegen, oder ob auch die Such‑ und Entscheidungsprozesse als Daten gespeichert werden sollten
- Bedenken, dass bei der Chunk‑Verarbeitung Python‑Gewichte wieder stärker hervortreten könnten
  - Auch wenn man „Erstelle eine Karte mit Godot 4“ verlangt, könnte das Modell beim Lesen der Projekt‑ und Dokumenten‑Chunks wieder stark auf vortrainierte Python‑Gewichte zurückgreifen
  - Es ist nötig, den Godot‑4‑Kontext zu Beginn des Prompts stark zu betonen und im Daten‑Pre‑Processing sicherzustellen, dass Godot‑3‑Code oder Python‑artige Antworten nicht mehr vorkommen, indem man strenger filtert
- Zusammenfassung des Tages
  - RAG oder Crawling allein sind keine Lösung; entscheidend ist, zu entwerfen, welchen Kontext das Modell aus der Anfrage liest und welche Entscheidungen es trifft
  - Der Projekt‑Kontext soll nach Datei/Rolle/Abhängigkeit aufgeteilt werden, und im Instruction‑Datensatz sollen nicht nur die finalen Antworten, sondern bei Bedarf auch die Such‑ und Entscheidungsabläufe enthalten sein
  - Damit der Godot‑4‑Kontext im Inferenz‑Prozess nicht verwässert wird, müssen Prompt, Tags, Filter und Präferenz‑Daten stärker gestaltet werden
- Entwicklungs‑Rückblick: [docs/retrospectives/2026-06-14.md](docs/de/retrospectives/2026-06-14.md)

### 12. Juni 2026

- Nach langer Zeit habe ich beschlossen, das Entwicklungs‑Retrospektive erneut zu schreiben
  - Dabei habe ich mich zuvor zu sehr darauf konzentriert, nur perfekte Aufzeichnungen zu hinterlassen, was mich letztlich davon abgehalten hat, etwas zu dokumentieren
  - Um die Versuche und Überlegungen der letzten etwa 10 Tage sinnvoll festzuhalten, habe ich den Recherche‑ und Architektur‑Design‑Prozess für ein Godot‑spezifisches Codierungs‑Modell zusammengefasst
- Ich habe ein Experiment durchgeführt, um die RunPod‑Kosten zu senken, indem ich Qwen‑Modelle auf meinem lokalen PC bereitstelle
  - Ich wollte ein 9 B‑Modell unter WSL auf einer RTX 3060‑Umgebung ausführen
  - Allerdings waren Netzwerk‑Durchsatz und Latenz problematisch, und bereits die Vorverarbeitungsphase dauerte über 5 Minuten, sodass das lokale Ausführungs‑Experiment abgebrochen wurde
- Für das Training eines Godot‑spezifischen Modells habe ich zunächst die Methode zur Datensatz‑Erfassung untersucht
  - Das Dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) von Hugging Face wurde als Referenz‑Datensatz identifiziert
  - Mit Gemini habe ich analysiert, wie dieses Dataset erstellt wurde
  - Der Kern bestand darin, für jedes GitHub‑Repository die Dateien [README.md](README.md), `.gd`‑Dateien und die Projektstruktur zu einem einzigen Text zusammenzuführen und anhand der `project.godot`‑Konfigurationsdatei sowie GDScript‑Syntax‑Unterschieden zwischen Godot 3/4 die Version zu bestimmen
  - Insbesondere zeigte sich, dass man durch Hinweise wie `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D` Versionsinformationen extrahieren kann, sodass selbst nicht‑mainstream‑Sprachen ohne JSON‑Abhängigkeitsdateien gefiltert werden können
- Um den Fine‑Tuning‑Ablauf zu verstehen, habe ich ein Video zum Fine‑Tuning der klassischen Programmiersprache OPL angesehen
  - Quelle: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Dabei wurde deutlich, dass das Sammeln von Daten und das Aufbereiten in ein tatsächlich trainierbares Format getrennte Aufgaben sind
- Ich habe den SSAFY‑Coach gefragt, wie man effektiv Daten von weniger verbreiteten Sprachen einer bestimmten Version sammelt
  - Die aktuelle Godot‑Datensammlung ähnelt eher einem rohen Code‑Datensatz als einem Q&A‑Datensatz für das Training eines Assistenten
  - Für ein Chat‑Bot‑Produkt sollte man nicht nur Rohdaten einspeisen, sondern mit einem LLM Frage‑Antwort‑Paare generieren und daraus einen Instruction‑Datensatz erstellen
  - Ohne diesen Schritt würde das Modell bei Anfragen wie „Entwirf eine Karte“ wahrscheinlich stark python‑zentrierte Antworten liefern, die es bereits intensiv gelernt hat
- Als Kandidaten für einen Instruction‑Datensatz habe ich [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) geprüft
  - Da er überwiegend Python‑basiert ist, ist er nicht direkt für reines Godot‑4‑Training geeignet
  - Ich fragte mich, ob man ein Modell dazu bringen kann, Godot‑Antworten zu geben, ohne Godot explizit zu erwähnen, kam jedoch zu dem Schluss, dass das klare Setzen des Kontextes „Godot“ die Wahrscheinlichkeit einer korrekten Antwort erhöht, weil das vorhandene Modell stark auf Python gewichtet ist
- Ich habe einen älteren Studenten um Rat zu RAG‑ und Prompt‑Strategien gebeten
  - Statt alle Daten dem Modell zuzuführen, könnte es realistischer sein, eine Vektor‑Such‑Struktur auf Basis von Markdown‑Dokumenten zu bauen und das Modell gezielt nach benötigten Informationen zu fragen
  - Da das erneute Indizieren großer Dokumentmengen kosten- und zeitintensiv ist, erscheint in der aktuellen Phase ein auf Suche/Prompting basierender Ansatz geeigneter als reines Training
- Ich habe die anfängliche Architektur für ein Godot‑spezifisches Codierungs‑Modell entworfen

- Anfangs dachte ich an eine einfache Struktur wie `Datensatzsammlung -> Frage/Antwort-Datensatz erstellen -> Modelltraining`
  - Es stellte sich jedoch das Problem, dass man die Änderungen von Godot 3 zu 4 gut kennen muss, um eine genaue Filterung und Erstellung von Antwortdaten zu ermöglichen
  - Da bei falscher Handhabung Godot‑3‑Code, Python‑Code und veraltete APIs in den Antwortdaten vermischt werden könnten, wurde die Architektur neu überdacht
- Für die Klassifizierung und Konvertierung von Godot 3/4‑Versionen wurde ein RAG‑Chatbot auf Basis der offiziellen Dokumentation an der Front platziert
  - Man stellte sich vor, die offiziellen Godot‑Migrationsdokumente und die Godot 4‑Dokumentation zu crawlen, einen RAG‑Chatbot zu bauen und diesen zu nutzen, um gesammelte Daten als Godot 3 oder 4 zu klassifizieren
  - Anschließend wurde ein Workflow entworfen, bei dem nur als Godot 4 erkannte Daten zu einem Instruction‑Datensatz verarbeitet werden
- Durch ChatGPT wurden zusätzliche Einblicke in SFT/DPO‑Lernansätze gewonnen
  - Bei SFT können Aufgaben wie Godot 3/4‑Klassifizierung, Godot 3 → 4‑Konvertierung, Godot 4‑Code‑Generierung, Godot 4‑Fehlerbehebung und Godot‑3‑API‑Ablehnung/Korrektur erstellt werden
  - Bei DPO/Preference kann man Präferenzdaten zusammenstellen, indem man `schlechte Antwort = Antwort mit gemischtem Godot 3‑Code` und `gute Antwort = reine Godot 4‑Code‑Antwort` definiert
- Mit [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) wurde das Crawlen der offiziellen Godot‑Dokumentation durchgeführt
  - Startdokument: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Etwa 1 500 Seiten wurden aus der Godot 4‑Dokumentation, den Godot 3 → 4‑Migrationsdokumenten, der Godot 4‑Klassenreferenz und den Godot 4‑Tutorials gecrawlt und dokumentiert
  - Obwohl das Volumen größer wirkte, schätzte man es auf etwa 3 % des gesamten Modell‑Kontexts ein
- Zusätzliche Beratung von einem Senior an der Hochschule zu Disk‑I/O‑Engpässen in Daten‑Speicher‑ und Lern‑Pipelines
  - Statt das Fine‑Tuning in Echtzeit laufen zu lassen, wurde geraten, Datensammlung und Vor‑/Nachverarbeitung nahezu in Echtzeit zu erledigen und das Training batch‑weise durchzuführen
  - Man entschied, bei Erreichen einer bestimmten Datenmenge Reinforcement‑Learning oder Fine‑Tuning batch‑basiert nach Metriken auszuführen
  - Da die Kosten für Re‑Indexierung strukturell nicht vollständig eliminiert werden können, wurde festgehalten, dass die Stabilität der Daten‑ und Verarbeitungs‑Pipeline wichtiger ist als Echtzeit‑Training
- Der aktuelle, zusammengefasste Gesamtplan
  - Offizielle Dokumente crawlen, um eine RAG‑Wissensbasis für Godot 4 aufzubauen
  - Godot‑Projekte von GitHub sammeln und pro Repository README, Projektstruktur und GDScript‑Dateien zusammenführen
  - `project.godot`‑Einstellungen und Godot 3/4‑Syntaxunterschiede für die erste Filterung nutzen
  - Mit dem RAG‑Chatbot prüfen, ob es sich um Godot 3/4 handelt, ob veraltete APIs verwendet werden und ob die Daten für Godot 4 geeignet sind
  - Aus den als Godot 4 bereinigten Daten Instruction/Response‑Paare erzeugen
  - Mit SFT‑ und DPO/Preference‑Daten ein Godot 4‑Coding‑Modell trainieren
- Rückblick
  - In den letzten zehn Tagen wollte ich nur das Endergebnis festhalten, sodass ich den Prozess nicht dokumentierte
  - Ich erkannte jedoch, dass gescheiterte Experimente, blockierte Punkte und geänderte Entscheidungen genau die Aufzeichnungen sind, die für die nächste Richtung wichtig sind
  - Künftig will ich nicht nur perfekte Ergebnisse festhalten, sondern kontinuierlich den Verlauf von Versuchen und Entscheidungen dokumentieren und mich weiterentwickeln

- Entwicklungsrückblick: [docs/retrospectives/2026-06-12.md](docs/de/retrospectives/2026-06-12.md)

### 2. Juni 2026

- Als Hilfsmodell für Godot‑Arbeiten versuchen wir das Modell [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) neu.
  - Da dieses Modell jedoch schwache Bildinterpretationsfähigkeiten hat, soll Codex die Rolle übernehmen, Asset‑Bilder direkt zu prüfen und zu interpretieren.
  - Codex speichert in [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) den Asset‑Pfad, die Pixelgröße, den Verwendungszweck, Duplikate und Hinweise in englischer Beschreibung.
  - Qwen soll beim Schreiben von Godot‑Code die dokumentierten Asset‑Beschreibungen heranziehen, anstatt PNG‑Dateien direkt zu öffnen.
- Qwen verwendet `web-search-mcp`, um Reddit‑MCP‑Kandidaten zu untersuchen und fügt [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) hinzu
  - Der Reddit‑Such‑/Untersuchungs‑Workflow wird als MCP angebunden, um Community‑Beispiele oder Godot‑Problemlösungen leichter zu finden.
- Als Referenzprojekt, das das lokale Ausführen des Modells erleichtert, wird [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) geprüft.

- Überprüfen, ob es nützlich sein könnte, die Konfiguration für die Ausführung von Modellen in einer lokalen GPU/Server-Umgebung zu vereinfachen
- Als Kandidaten für Fine‑Tuning‑/Trainingsexperimente [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) prüfen
  - Falls in Zukunft Godot‑Arbeitsmuster oder Fehlerszenarien eine Modellanpassung/‑Tuning erfordern, soll dies ausprobiert werden
- `qwen2.5-coder` zeigte unterschiedliche Antwortverhalten je nach Ausführung mit vLLM oder llama.cpp
  - In llama.cpp wurde das Tool‑Calling von Qwen Code nicht korrekt verbunden, wodurch Texte wie `<function=glob>` ausgegeben wurden
  - Bei vLLM ist das Tool‑Calling aufgrund der Ausführungsweise wahrscheinlicher, aber in den bisherigen Experimenten führte beides letztlich nicht zu stabilen Code‑Korrekturen
  - Die aktuelle Modell‑/Serving‑Kombination konnte den Gesamtkontext des Projekts erfassen und reparieren, jedoch wird dies nicht aufgegeben, sondern als Fine‑Tuning‑/Umgebungs‑Alignments‑Aufgabe gesehen, um ein Godot‑Coding‑Tool zu schaffen
  - Ziel ist, Qwen nicht nur als eingeschränktes Hilfsmittel, sondern als Coding‑Agenten zu entwickeln, der echte Code‑Änderungen vornimmt
- Weitere Einblicke zu AlphaEvolve, die vom Coach genannt wurden, recherchieren und entscheiden, ob sie in den Experiment‑/Optimierungs‑Workflow des Projekts integriert werden sollen.

- Entwicklungsrückblick: [docs/retrospectives/2026-06-02.md](docs/de/retrospectives/2026-06-02.md)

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
  - Ohne das genaue Tuning nach der Dokumentation wird das Qwen‑Code‑Modell wahrscheinlich das Wiederholungsproblem nicht leicht beheben, egal welches Modell verwendet wird
  - Godot‑Arbeiten lassen sich nur schwer als abgeschlossen betrachten, wenn keine tatsächliche Ausführung und Bildschirmenvalidierung erfolgt
  - Ich habe das Gefühl, dass dieses Gebiet nicht gut zu mir passt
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
- Spiel‑Assets gesammelt und heruntergeladen (132 PNG)
  - GitHub‑Repo geklont: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Quellen: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - Asset‑Kategorien: characters (26 Stücke), tiles (19 Stücke), objects (36 Stücke), ui (31 Stücke)
  - Alle kommerziell nutzbar
- CI/CD‑Pipeline eingerichtet: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9‑Flat‑Config‑Migration (`.eslintrc.json` → `eslint.config.js`)
  - reviewdog‑`fail_level`‑Bug behoben (`errors` → `error`)
  - CodeRabbit AI‑PR‑Review — alle Checks bestanden (5/5 ✅)
  - CodeFactor‑Integration abgeschlossen — Code‑Bewertung (A‑F) automatisiert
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
