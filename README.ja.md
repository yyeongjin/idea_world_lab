<!-- multilingual-docs: source=README.md lang=ja hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> `idea_world`を作るために Godot、データ収集、ツール制作を実験し記録する個人ラボ。

## 保存庫の方向

最初はゲームを作る保存庫として始めた。農業シミュレーションのように現実でやってみたかったシーンをゲーム内で実装したかった。

今はその過程が Godot をよりよく理解し、Godot のコードを説明・修正・変換するツールを作る方向へ広がった。最終的にはその経験とツールを基に自分が作りたい `idea_world` も作りたい。

だからこの保存庫は `idea_world_lab` に近い。浮かんだアイデアをただ流す場所というより、`idea_world` を作るために必要な実験、振り返り、アーキテクチャ、データ収集、モデル学習準備、ゲーム制作の方向性をその都度残す作業空間である。

ただし完成した製品のように見せるための保存庫ではない。失敗した実験や揺らいだ判断まで含めて、私がどのような方法で考え修正してきたかを残す空間である。

## プロジェクトの性格

このプロジェクトは Godot 文書を単にコピペした RAG 例で終わらせたくない。公式文書を基に資料を収集し、原文を保存し、テーブルの役割を分離し、根拠をマッチさせ、検証器を付け、デバッガで失敗を確認する制作フローを記録している。

保存庫内の Godot 公式文書と外部アセットは元のライセンスに従い別途告知する。それ以外の振り返り、ダイアグラム、スクリーンショット、検証フロー、説明順序、ツール設計記録は自分で作成した作業物である。

このプロジェクトは抽象的な RAG 概念自体を独占しようとしているわけではない。オープンソースエコシステムの中で学び共有しつつ、私が直接経験した失敗記録と設計フローの出所と文脈は明確に残すつもりである。

ライセンスと外部資料の出所は [LICENSE](LICENSE) と [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に別途整理する。

## 元々作りたかったゲーム

最初に思い浮かんだゲームは農業シミュレーションだった。Stardew Valley で感じた安らぎ、農場で落ち着いて生活する感覚、現実ではすぐにできない生活をゲーム内で実装したかった。

今はゲーム制作自体よりもそのゲームをより良く作るための Godot モデルとツールを先に作っている。方向性が失われたわけではなく、ゲームを作るための基盤作業として広がった状態だ。

## 現在の関心事

- Godot 公式文書の収集と JSONL 変換
- Godot 3 → Godot 4 移行の根拠整理
- Godot コード説明/変換用データセット設計
- Retriever、Validator、LLM 呼び出しフロー実験
- 後でゲーム制作に再び結びつけられるツールとモデルの作成

## 開発/自動化フロー

- **LLM**: Qwen 3.6 35B ベースの実験。Godot 文書分類、コード説明、移行データ生成フローを検証中
- **AI PR レビュー**: CodeRabbit GitHub App と別に、qwen-code 側の workflow を持ち込み自分好みにカスタマイズして PR に残すフローを実験中
- **AI PR レビュー API**: 最初はコスト問題で止めたが、OpenRouter free tier で openai/gpt-oss-120b:free を活用する経路に変更して再挑戦中
- **Static CI**: GitHub Actions + ESLint
- **コードスコア**: CodeFactor A~F 自動評価
- **アセット**: Sprout Lands、FarmLands、SpriteCook、Kenney など無料/CC0 アセットを検討

## 開発日誌

<details open>
<summary>2026年 8月</summary>

### 2026 年 8 月 1 日

- 検索エンジン用タグ自動生成計画を廃止し、ファイル名とカテゴリから任意で作っていたタグ表示を削除
- 本文は変えず、検索価値が低い本日のキーワード記録を検索インデックスと sitemap から除外するよう整理
- Source Flow Debugger で実際の Godot ファイル 6 件を 146 件のチャンクに分割し、SQLite JSONL 検索結果の provenance と原文を照合
- 検索露出価値のある URL 891 件だけを sitemap に残し、ストーリー記事と日付別のまとめページは `noindex, follow` と sitemap 除外対象に分離
- 振り返り: [docs/ko/retrospectives/2026-08-01.md](docs/ja/retrospectives/2026-08-01.md)

</details>

<details>
<summary>2026年 7月</summary>

### 2026 年 7 月 30 日

- 最近 2 カ月間データ収集とチャンク検索だけを見守っていたように感じ、進捗に対して極度の自己嫌悪に陥った。うん、収集だけ進めていたので今週は主に AWS MLA Udemy 動画を視聴した
- 24 日には空いていたサイトのトップ画面を日付別開発日誌リストに変更し、モバイルの月リストが横に伸びず折りたたまれるよう画面構造を補完
- 28 日から 29 日にかけて実際の `hexagonal_map` ファイルを 134 件のチャンクに分割し SQLite JSONL 検索を検査、BM25 返却結果と SQLite 原文照合履歴をレポートにまとめた
- 本日はデータ収集と実際のソースチャンクを基にした SQLite 検索結果を引き続き確認し、検索された JSONL と SQLite 原文が相互に一致しているか検証
- 振り返り: [docs/retrospectives/2026-07-30.md](docs/ja/retrospectives/2026-07-30.md)
</details>

### 2026 年 7 月 23 日

- 検索結果で最新日付アーカイブがサイト代表ページのように表示されないように、ドメインルートを README 紹介を読んで表示する固定ページに変更した
- ドメインルートのサイト名構造化データ、canonical、言語別 hreflang とファビコンを整理し、検索結果でサイトの出所とアイデンティティがより明確に見えるように改善した
- 日付アーカイブは検索インデックスと sitemap から除外し、実際の個別記事は文書から読んだタイトル、カテゴリと本文要約で検索メタデータが自動生成されるように変更した
- 文書パスを直接登録せず、9 カ国語のすべての個別記事と sitemap を検査する検索メタデータ監査スクリプトを追加した
- Vercel 本番デプロイを self‑hosted Mac 翻訳作業から分離し、GitHub‑hosted Actions で実行するように変更した
- コードだけが変更された `main` は即時デプロイし、README や docs が変更されたら多言語翻訳パイプラインが完了した後に最新 `main` を自動でビルド・デプロイする構成にした
- コミットされた SQLite と実際の原文 Markdown 1,570 件の SHA‑256、3 テーブルと FTS5 行数を再対照し、レコード内容から自動生成したクエリで実際の JSONL 検索を検証した
- `docs_chunks` 60 件、`api_mapping` 60 件、`label_prototypes` 2 件の動的サンプルがすべて BM25 1 位で再検索され、SHA‑256 が誤って宣言された `api_mapping` 1 件は検索候補から除外するよう改善した
- MIT ライセンスの `godotengine/godot-demo-projects` リポジトリコミット `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` から `2d/hexagonal_map` プロジェクトを取得し、Source Flow Debugger GUI で実ファイル 6 個を 134 個のチャンクに分割して SQLite JSONL 検索を検証した
- プロジェクト設定チャンクで `Manually editing project.godot`、移動チャンクで 2D 移動と `CharacterBody2D`、シーンチャンクで `TileMapLayer` の根拠が上位結果に含まれるか確認した
- 構造テーブルは否定パターンや分解された一般語だけが重なったレコードを除外し、元チャンクと直接合致する `source_api`、`target_api` またはプロトタイプ根拠がある場合のみ返すよう改善した
- Qwen エンドポイントは一時停止中のため今回の実行では SQLite 検索結果のみ検査し、Qwen バージョン判定の再テストはエンドポイント再開後に続行する必要がある
- 現在 `record_embeddings` は 0 件なので SQLite lexical/BM25 検索まで検証し、embedding、reranker と Qwen バリデータを接続した全体 F 戦略 E2E は実際にインデックス生成後に確認する必要がある
- 回顧: [docs/retrospectives/2026-07-23.md](docs/ja/retrospectives/2026-07-23.md)

### 2026 年 7 月 21 日

- Markdown → JSONL Converter で公式ドキュメント JSONL 変換収集量を 1,550 件中 1,422 件まで進めた
- `Qwen Validation Debugger` の 46 番から 50 番までを続行し、生成コード、Godot 3/4 エンジン検査と JSONL 検証結果を確認した
- 50 番デバッグログ出力項目は共通コードと JSONL 検証を完了し、48 番シーンリソース動的ロードはモデルが存在しない固定リソースパスを生成してエンジン検査で継続的に拒否された
- 再試行時に直前のエンジン診断を渡し、項目別文法や正解を直接登録せずに生成ラウンドごとに異なる安定シードを使用するようデバッガを改善した
- 8501 収集機の現在 JSONL を `outputs/godot-rag-sqlite/godot-rag.sqlite3` にロードし、`pages.zip` の 1,570 件の原文 URL·ドメイン·SHA‑256 とレコード出所を対照した
- SQLite に `docs_chunks`、`api_mapping`、`label_prototypes`、原文 provenance と FTS5 検索インデックスを構成し、全収集が完了する前でも同じビルダーでスナップショットを再作成できるようにした
- 収集された JSONL を Git に上げる形式で SQLite とベクトル DB ダンプを比較した後、原本レコードと provenance をそのまま保持し、別サーバーなしで再生成・共有できる SQLite を選択した
- 最初は SQLite を Git に上げる基準成果物としてだけ追加し、Source Flow Debugger の F 戦略は PostgreSQL を見続けさせ、同じ JSONL を SQLite と PostgreSQL に別々に反映しなければならない整合性問題が生じた
- 二重管理をなくすために F 戦略の基準データと実行リポジトリをコミットされた SQLite 1 つに統合し、PostgreSQL 接続設定とマイグレーションパスを削除した
- BM25 候補は SQLite FTS5 で読んだ後 Node で Okapi BM25 に計算し、embedding は同じ SQLite の `record_embeddings` にモデル·次元·レコード内容 SHA‑256 と Float32 ベクトルを共に保存して、変更されたレコードだけ再インデックスするよう変更した
- Source Flow Debugger が別 DB URL なしでコミットされた SQLite のリビジョン、レコード数と埋め込み数を直接確認し、保存されたベクトルは Node でコサイン類似度で検索できるよう接続した
- ベクトル DB ダンプは埋め込みモデル、次元とインデックス実装に依存するため別基準データとせず、必要に応じて同じ SQLite で再生成する派生インデックスとして区別した

### 2026 年 7 月 18 日

- Markdown → JSONL Converter で公式ドキュメント JSONL 変換収集量を 1,550 件中 1,383 件まで進めた
- `BM25 + embedding + reranker + Qwen direct‑evidence validator` を接続する F 戦略を Source Flow Debugger に構成した
- PostgreSQL 検索スキーママイグレーションと embedding インデックス作成スクリプトを追加し、検索候補と reranker 結果をデバッガで確認できるようにした
- `Qwen Validation Debugger` の 36 番から 45 番まで合成データ E2E テストを実施した
- 共通コード候補も実際の Godot 3/4 エンジン検査をすべて通過しなければ共通として保持し、通過しなければバージョン別コードに分離されることを確認した
- 生成されたコードと `docs_chunks`、`api_mapping`、`label_prototypes` JSONL を各チャンクで直接検査し、Godot 3/4 クロス検証の期待結果と実際の応答がすべて一致するか確認した
- 無関係 JSONL はタイトルトークンが最も少なく重なるテスト項目で生成し、コードにない説明コメントと根拠シンボルを構造検査で拒否するよう改善した
- API 表記に引数説明が含まれていても、実際の対象コードの識別子と呼び出し構造を基準に検査するよう改善した
- 項目別文法や正解をプロンプトに直接登録せず、生成コードと JSONL で観察された構造だけを検査基準として使用した
- 回顧: [docs/retrospectives/2026-07-18.md](docs/ja/retrospectives/2026-07-18.md)

### 2026 年 7 月 17 日

- Markdown → JSONL Converter で公式ドキュメント JSONL 変換収集量を 1,328 件まで進めた
- ファビコンを生成した
- SEO アルゴリズムを改善した
- 回顧: [docs/retrospectives/2026-07-17.md](docs/ja/retrospectives/2026-07-17.md)

### 2026 年 7 月 15 日

- 今日、ソウル行きのバスで作業を進めた。
- 7 月 13 日に作成した `Qwen Validation Debugger` コード分析文書を基準に、分類、合成コード生成、JSONL 生成、検証フローを最初から再検討した。
- 分析中に次のような問題点を確認した
  - `common`/`separate` 分類段階の説明がコード生成入力にそのまま引き継がれ、誤ったバージョン文法が次の生成段階の根拠として混入する可能性があった。
  - 生成された合成コードが実際に Godot エンジンでパースされるか確認していなかったため、Godot 3 用コードに Godot 4 専用文法が入っていても次の段階へ進むことができていた。
  - バージョン別のコードを独立して生成しても、二つのコードが同じ機能・入力フロー・対象と結果を維持しているか保証しにくかった。
  - JSONL 応答のフィールド型と入れ子構造を十分に制限していなかったため、既存スキーマと異なる形が生成される可能性があった。
  - ネガティブ JSONL 生成時に現在のコードが一緒に入ってしまい、モデルが現在のコードの直接根拠を再利用する問題が生じる可能性があった。
  - バージョンが異なるスロットや変更前に直接根拠がない場合までモデル判定に任せると、誤った `例` が出ることがあった。
  - HTTP 429、502、503、504、接続終了とリクエストタイムアウトを区別した再試行制限と構造化応答の制約が不足していた。
- 部分的なプロンプト修正だけで解決するより、根本的なフローから再構築すべきと判断し、合成データ E2E の入力、生成、検査、スキーマと判定順序を定義した文書を新たに作成した。
- 実際に Retriever と検証器を作成する前に合成データで E2E を確認するという `Qwen Validation Debugger` の目的を再整理した。
- 分類モデルの説明が Godot 3/4 コード生成に誤って混入しないよう、分類結果と合成コード生成入力を分離した。
- 生成された合成コードを Qwen の自己判定だけに任せず、実際の Godot 3/4 エンジンの `--check-only --script` で即座に検査するよう改善した。
- ネガティブ JSONL は現在のコードをコピーしないよう別のテスト項目を動的に選択して生成し、生成後に現在のコードと直接証拠が重複していないか検査するよう改善した。
- 既存 JSONL スキーマで必須フィールド、型、enum と追加フィールドの有無を検査し、バージョンと直接文字列根拠だけで確定可能な判定はモデル呼び出し前に処理するよう改善した。
- 設計と試験記録: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/ja/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Cloudflare で購入した `ideaworldlab.com` を Vercel プロジェクトに接続し、DNS 検証と HTTPS 証明書発行を完了した。
- 文書を個別に登録しなくても README と docs からパースされたページが canonical、hreflang、sitemap、robots、Open Graph、JSON‑LD に自動反映されるよう SEO/GEO 基盤を構築した。
- 韓国語、英語、日本語、中国語、ポルトガル語（ブラジル）、スペイン語、フランス語、ドイツ語、ロシア語、そして `x-default` を含む動的サイトマップを Google Search Console に登録し、`ideaworldlab.com` 基準で 1,074 ページが正常に認識されていることを確認した。
- Google、Bing、Naver、Yandex に登録した。
- Baidu はサイト登録に中国の電話番号と地域情報が必要なため、今回の検索エンジン登録対象から除外した。
- 回顧: [docs/retrospectives/2026-07-15.md](docs/ja/retrospectives/2026-07-15.md)

### 2026 年 7 月 13 日

- Markdown → JSONL Converter で公式文書 JSONL 変換収集量を 1,260 件から 1,281 件へ進めた。
- `Qwen Validation Debugger` で 33 回目以降 35 回目まで記録した。
- 検索エンジン登録、デバッグプログラム修正、疲労、ウェブサイトデザイン不満が重なり、バーンアウトが強く訪れ、作業空間と方法も変える必要を感じた。
- `Qwen Validation Debugger` がプロンプト問題かコード問題か生成問題かを区別するため、コード構造分析文書を作成した: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/ja/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- 本日は `Qwen Validation Debugger` の整理だけを行った。
- 回顧: [docs/retrospectives/2026-07-13.md](docs/ja/retrospectives/2026-07-13.md)

### 2026 年 7 月 12 日

- Vercel に多言語開発日誌アプリを production としてデプロイした。
- デプロイリンク: [https://ideaworldlab.com](https://ideaworldlab.com)
- Vercel のデフォルトドメインで開始し、その後公式リンクをカスタムドメインに置き換えた。
- Markdown → JSONL Converter で公式文書 JSONL 変換収集量を 1,230 件から 1,260 件へ進めた。
- 11 日に自動翻訳パイプラインを導入した。
- 回顧: [docs/retrospectives/2026-07-12.md](docs/ja/retrospectives/2026-07-12.md)

### 2026 年 7 月 10 日

- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換収集量を 1180 件から 1230 件へ進めた
- 多言語翻訳パイプラインが思ったより遅延しており、安定化まで時間がかかる可能性があることを確認した
- private リポジトリで多言語ドキュメント同期パイプラインをテストし、その過程で設定した基準は以下の通りです

文書構造基準：

- 韓国語文書を基準文書とする
- 多言語文書は `docs/<lang>/...` 形式で配置する
- もともと `docs/` 直下にあったサブパスは韓国語基準文書とみなし、`docs/ko/...` 以下に移動する
- 言語コードは `jp`、`ch` のような任意コードではなく、`ja`、`zh`、`pt-BR` のような標準言語コードを使用する
- ルート `README.md` はルート文書として維持する
- README の翻訳版もルート基準で処理する
- `README.md` の修正が `docs/` 内のファイル修正に誤って連鎖しないようにする
- 既に存在する `docs/en`、`docs/ja` などの言語フォルダが `docs/ko/en` のように入れ子にならないようにする
- 圧縮ファイルテスト時は `README` と `docs` のみを展開して反映する

リンクとパス基準：

- README と docs 内部リンクは対象言語に合わせて変更する。例えば韓国語 README の `docs/ko/...` リンクは英語 README では `docs/en/...` に置き換える
- docs 内部文書同士の相対パスも対象言語基準で変更する
- 画像パス、サブディレクトリリンク、相対パスが翻訳/同期過程で壊れないようにする
- README の言語リンクはユーザーが該当言語文書へ移動または切り替えたと感じられる形にする

自動同期基準：

- `docs/ko` にファイルが追加されたら他言語にも対応ファイルを生成する
- `docs/ko` からファイルが削除されたら他言語でも対応ファイルを削除する
- `docs/ko` の特定ファイルが更新されたら、対応する他言語ファイルだけを再生成対象として処理する
- 全体を毎回最初から翻訳しない
- すでに成功した言語/ファイルは再翻訳しない
- 失敗しても成功した成果物は削除しない
- 失敗した対象ファイルだけを除去し、次回実行時にそのファイルだけを再生成する
- ファイル数比較や単純バージョンファイルで既に正しい言語フォルダはスキップする
- バージョンファイルは複雑な JSON/ハッシュより `v1` や数字のようなシンプルな形を使用する

翻訳処理基準：

- 翻訳は実際の API でテストする
- mock 成功処理は使用しない
- モデルの公式コンテキスト/出力上限を見てチャンクサイズを決める
- 入力コンテキストより実際の翻訳出力が `max_tokens` を超えないようにカットすることを重視する
- チャンクを翻訳した直後にすぐ検査する
- 翻訳直後の検査で失敗した領域はキューに入れる
- キューに入った失敗領域だけ depth を増やして細分化し、再翻訳/再検査する
- すべてのチャンクを結合した後に最後に一度だけ検査する構造は避ける

検査基準：

- 翻訳結果に韓国語がそのまま残っていないか確認する
- 空白が消えていないか確認する
- Markdown 構造が保持されているか確認する
- コードフェンス、リンク、画像、ヘッディングが保持されているか確認する
- 中国語のように長さが短くなる言語は単純な長さ比較だけで判断しない
- 成果物を実際に読んで原文と比較し、違和感がないかも確認する

失敗ログ基準：

- `HTTP 429`、`504`、`RemoteDisconnected`、`finish_reason=length`、空応答などの失敗原因を区別する
- 応答ヘッダー、応答本文、所要時間、モデル名、入力サイズ、トークン使用量をログに残す
- 失敗一つでパイプライン全体が停止したり成果物が消失しないようにする
- 失敗が繰り返される場合はまず原因を分析する

NVIDIA API 使用基準：

- 翻訳パイプラインは NVIDIA API を基準にテストする
- `gpt-oss-120b` は入力コンテキストが最大 128k まで可能だが、NVIDIA API のポリシー上出力は約 4096 トークンが上限と見なされる
- 入力を大量に入れられても出力上限のため翻訳結果が切れる可能性があるので、実際のチャンク基準は output 4096 トークン制限を基準に設定する
- 1 分間に 40 回呼び出しを基準に試行し、エラーが出たら待機/再試行ポリシーを設ける

ハードコーディング基準：

- `docs/<lang>`、マーカー、リンク正規表現、コードフェンス解析などの構造規則を使用する
- 特定の単語を任意に置き換えたり削除したりしない
- `example.com` を任意に削除しない
- 文書ファイルを個別にパスで登録する方式は使用しない
- 言語的表現や特定文/単語を無理に置換しない

運用基準：

- GitHub Actions と Mac self‑hosted runner の両方を検討する
- Mac で実行する場合も完了後に自動コミット/プッシュされるフローにする
- GitHub Actions のように進捗を確認できるようにする
- どの言語/ファイル/チャンクが処理中かをログで確認できるようにする
- ブランチ名、run URL、失敗原因、現在の進捗率を明確に残す

翻訳とは別に、最近面白い文書を見つけた。

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) を確認
- `curl` で API キーなしでもテキスト応答が得られ、画像生成も可能な構造のように見える
- API キーを作成し、課金の心配なく軽く実験できないかと思う
- とりあえずこれを使って面白いものを開発し、もう少し使ってみてから後で公開するつもり

- `Qwen Validation Debugger` のバージョン分離 JSONL スロット構造を再整理
  - `docs_chunks` はコード説明根拠なので Godot 3 コードと Godot 4 コード別説明/無関係説明スロットを維持する
  - `api_mapping` と `label_prototypes` は Godot 3 専用、Godot 4 専用 JSONL を別々に作るより、Godot 3 コードと Godot 4 コードを一緒に入れて `3 -> 4` 変換根拠 JSONL として生成する方向に変更
  - `3 -> 4` 変換根拠 JSONL の検証期待値は Godot 3 コードは「はい」、Godot 4 コードは「いいえ」とする
  - 無関係変換 JSONL の検証期待値は Godot 3 コードも Godot 4 コードも「いいえ」とする
- 回顧: [docs/retrospectives/2026-07-10.md](docs/ja/retrospectives/2026-07-10.md)

### 2026 年 7 月 8 日

- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換の収集量を 1074 件から 1180 件に進めた
- 明け方に SSAFY の同期と作業しながら AI に関する哲学、天文学、様々な仮説の話をし、考えがかなり広がった感じがした
- SSAFY の同期と「AI は人間と同じではないか」というテーマで会話し、AI 学習と人間学習を並べて考えてみた
  - 赤ちゃんが視覚・聴覚・嗅覚といった感覚で世界を学ぶ過程が SFT のように見え、同じ言葉を繰り返すときに親が修正する様子は DPO のように見えるのではないかと思った
  - AI シミュレーションを作るなら幼少期 AI、学習済み AI、子孫／消滅／誕生イベントを入れ、地球の誕生／進化／隕石／地震といった自然イベントまで反映できるのではないかと想像した
  - すべての AI が同じ哲学と安全ルールだけを持つと平均に収束したり崩壊したりする可能性があるので、異なる哲学と能力値を持つ AI エコシステムが必要ではないかと考えた
  - 老年期の記憶低下や認知症を AI のハルシネーションに例え、日記／読書／文脈把握は人間にとっても継続的な学習かつ記憶補正のように感じられる
- SSAFY の同期が共有してくれた参考資料も簡単に確認した
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): Docusaurus ドキュメントサイトをブラウザで直接試すページ
  - DesignCompass の Meta Astryx 記事: Meta が公開した React + StyleX ベースのデザインシステム記事。AI コーディングエージェントが理解しやすく書かれたデザインシステムという点が興味深かった
- README が大きくなるにつれ Qwen PR Review が README 本文を読んで実際のコードレビューコンテキストを正しく捉えられない可能性があると判断した
- Qwen PR Review ワークフローで `README.md` をレビュー入力から除外するよう変更した
- `Qwen Validation Debugger` で 23 番以降 32 番まで記録した
- 回顧: [docs/retrospectives/2026-07-08.md](docs/ja/retrospectives/2026-07-08.md)

### 2026 年 7 月 7 日

- 昨日翻訳を進めているときにアイデアが浮かんだ。自分が書いた回顧、失敗記録、思考過程を Vercel で 9 カ国語サイトのように運営したらどうかと思った
- まだ翻訳プログラム導入後に検討する考えで、今はアイデアメモとして残しておく
- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換の収集量を 1040 件から 1074 件に進めた
- `Qwen Validation Debugger` で 22 番以降 23 番まで進めた
- 回顧: [docs/retrospectives/2026-07-07.md](docs/ja/retrospectives/2026-07-07.md)

### 2026 年 7 月 6 日

- Godot モデルを作成し、それを基にゲーム等を作る予定なので、毎日のキーワードを [docs/story/README.md](docs/ja/story/README.md) に残すことにした
- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換の収集量を 950 件から 1040 件に進めた
- `Qwen Validation Debugger` で既存の 10 番以降 11 番から 22 番まで記録した
- GitHub ワークフローで翻訳システムを走らせようとしたが、上限超過と長時間処理の問題があり、MacBook のローカル実行に切り替えた。ただしチャンク単位で翻訳を進める際に時々空応答が返ることがあり、導入は一時的に遅延させた
- 回顧: [docs/retrospectives/2026-07-06.md](docs/ja/retrospectives/2026-07-06.md)

### 2026 年 7 月 5 日

- 7 月 4 日にライセンスを強く設定した後、睡眠を取っても心が落ち着かず考えを整理した
- `idea_world` を趣味のリポジトリのように作成したが、強い警告文とリポジトリの性格が合わないように思えた
- この機会に自分を振り返るために回顧を書いた
- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換の収集量を 850 件から 950 件に進めた
- NVIDIA の無料エンドポイントモデルはほとんど応答 `max_tokens` が 4096 程度が上限のようで、翻訳パイプラインのテストで制約を確認した
- 回顧: [docs/retrospectives/2026-07-05.md](docs/ja/retrospectives/2026-07-05.md)

### 2026 年 7 月 4 日

- 自分の成果物への愛着が強く、リポジトリのコード／ドキュメント／データを保護するためのライセンスファイルを作成した
- ルートライセンスは自分のオリジナル作品に適用し、Godot のドキュメントと外部アセットはそれぞれの元ライセンスに従うよう [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) に分離通知を追加した
- 当時は自分の作品が別名で再パッケージされる可能性を大きく心配していたが、7 月 5 日に表現を抑えて出典／通知中心に再整理することにした
- 今後、蓄積したロードマップ、回顧、観察日誌、実装記録を一括で整理する大量文書整理を実施する予定である
- GitHub 公式ドキュメント翻訳フローを参考に README の多言語リンク候補を 9 カ国語で仮配置した
  - 英語、韓国語、日本語、中国語（簡体）、ブラジルポルトガル語、スペイン語、フランス語、ドイツ語、ロシア語
- 7 月 3 日にテストした翻訳パイプラインは現在 4 カ国語ベースである程度動作を確認しており、9 カ国語全体に拡大するには追加テストが必要である
- 回顧: [docs/retrospectives/2026-07-04.md](docs/ja/retrospectives/2026-07-04.md)

### 2026 年 7 月 3 日

- Instagram リールで `https://build.nvidia.com/models` から NVIDIA がモデル API を提供している情報を見た
  - 本日基準で `Free Endpoint` フィルタに入る無料エンドポイントは 78 件である
  - 実際の無料提供範囲、呼び出し制限、モデル別使用条件は確認が必要である
  - Godot のドキュメント／データ処理フローにどう導入できるか検討する予定である
- 計画上、現在蓄積されたドキュメントが多いため自動翻訳システムを構築する予定である
  - 公式ドキュメント、回顧、設計ドキュメントを多言語で整理できるフローをまず検討しなければならない
  - 関連自動翻訳フローはある程度プライベートリポでテストが進んでいる状態である
  - NVIDIA 無料モデル API を利用した翻訳パイプラインは GitHub ワークフローシークレットベースで一部成功している
  - 完全に安定化すれば導入する予定で、翻訳／同期にはかなり時間がかかる傾向がある
- Markdown -> JSONL Converter で公式ドキュメント JSONL 変換の収集量を 737 件から 850 件に進めた
- 6 月 30 日に作成した `Qwen Validation Debugger` で 50 件のテスト項目のうち 10 番まで検証した
  - 1 番項目で `docs_chunks` の別コード説明候補を直接根拠として `例` と判断するケースを確認した
  - 3 番、4 番、7 番では Godot 3 基準のマイグレーション根拠がすでに Godot 4 形態のコードにも `例` と付く問題が見られた
  - 8 番では似たテーマの `docs_chunks` 候補が実際のコード動作と異なるにもかかわらず `例` と上がってくる問題が見られた
  - 特定文字列をブロックする方式ではなく、検証プロンプトが現在のコードと JSONL 候補の関係をより正確に判定できるよう調整する方向で記録した
- 回顧: [docs/retrospectives/2026-07-03.md](docs/ja/retrospectives/2026-07-03.md)

### 2026 年 7 月 2 日

- 別途振り返りなし
- Markdown → JSONL Converterで公式ドキュメント JSONL 変換収集量を 655 件から 737 件へ進めた
- 当面は大規模実装よりもこのように毎日収集記録だけを短く上げるつもり
- 収集は RunPod を起動したときだけ実施

</details>

<details>
<summary>2026 年 6 月</summary>

### 2026 年 6 月 30 日

- ワールドカップシーズンでワールドカップを観て寝不足だったため、作業はあまりできなかった
- `localhost:8501` の Markdown → JSONL 変換は現在約 655 件まで進んでいることを確認
- 今日は大規模な収集/学習よりも、検証テストデバッグツールを簡単に作成・調整することに集中した
- 検証テストデバッグツールの戦略を立て、別のウェブツールである `Qwen Validation Debugger` を実装した
  - 実行パスは `tools/qwen-validation-debugger`
  - ローカル実行コマンドは `npm run validation-debug:debug`
  - 基本アドレスは `http://127.0.0.1:8520/`
- 6 月 28 日には Qwen チャットボットで Godot コードチャンクと JSONL を直接作成し、`はい`/`いいえ` 検証を手作業で行った
  - この方法は可能性は確認できたが、項目が増えるにつれてコピー/貼り付けと結果比較が非常に多くなった
  - 特に `docs_chunks`, `api_mapping`, `label_prototypes` の 3 テーブルすべてをテストする必要があり、共通文法なら 6 スロット、バージョン別なら 12 スロットが必要となり、手動管理が急激に複雑化した
- ツールでは 50 件の Godot テスト項目をサンプルとしてロードし、項目ごとに Qwen が共通文法か Godot 3/4 別かを先にラベリングさせる
  - 共通文法なら共通コード 1 件を生成
  - バージョン差があれば Godot 3 コードと Godot 4 コードをそれぞれ生成
  - その後テーブル別の JSONL スロットを自動で構成する
- `docs_chunks`, `api_mapping`, `label_prototypes` を同じ `はい/いいえ` だけでまとめてはいけないことを再確認
  - `docs_chunks` はコード説明の根拠なのでコードと直接合えば `はい`
  - `api_mapping` と `label_prototypes` はマイグレーションソースの根拠なので、すでに Godot 4 に適用されたコードや共通文法では `いいえ` が正しい場合が多い
  - そこでスロット名を `説明根拠`, `無関係説明`, `変換必要`, `既に適用`, `共通/不要`, `無関係変換` に分けた
- ツールを作りながら最も大きく変わった部分は `JSONL 生成基準コード` と `検証対象コード` を分離したこと
  - 最初は Godot 3 コードで作成した JSONL は Godot 3 コードだけで検証し、Godot 4 コードで作成した JSONL は Godot 4 コードだけで検証する構造だった
  - しかし実際には Godot 3 基準の JSONL を Godot 4 コードに貼り付けたときにも `いいえ` が出るか確認する必要がある
  - そこで各スロットごとに `Godot 3 コード検証`, `Godot 4 コード検証` ボタンを別々に設置し、結果もそれぞれ保存するよう改善した
- ツールを作った後、開発生産性がかなり変わった
  - 以前は Qwen に毎回コードと JSONL を要求し、再びプロンプトに貼り付けて検証し、期待応答を頭の中で比較しなければならなかった
  - 現在は項目選択、ラベリング、コード生成、JSONL 生成、Godot 3/4 クロス検証、raw プロンプト/レスポンス確認が一画面で完結する
  - 単に速く大量に作るより、どの基準で生成しどのコードで検証したかが混乱しないようになったことが最大の変化
  - 50 件のテスト項目を繰り返すときに人が覚えておくべき状態が減り、失敗パターンをより早く見つけられるようになった
- このツールを通じて、どのプロンプトでリクエストを送るか、JSONL 一括生成/検証をどの順序で呼び出すか、検証プロンプトとリクエストプロンプト自体がどのように構成されているかを画面で直接確認できるようになった
  - 期待応答はラベリングとスロットの性質に応じて固定し、`はい`/`いいえ` 基準が混乱しないようにした
  - 応答結果もスロット別にすぐ表示されるため、どのコードとどの JSONL の組み合わせで失敗したかをはるか早く確認できる
  - プロンプトが原因で失敗したケースがあっても、使用したプロンプトが画面に残っているので、後でプロンプトを修正しやすくなる
- ツールをある程度作ったので、今後はテンポを少し落とし、無理に量を増やすより検証基準をゆっくりと練り直す方向で進める計画
- 記録文書: [Qwen Validation Debugger 戦略と実装記録](docs/ja/roadmaps/2026-06-30-validation-debug-strategy.md)
- 振り返り: [docs/retrospectives/2026-06-30.md](docs/ja/retrospectives/2026-06-30.md)

### 2026 年 6 月 28 日

- 本日は複数の検索/検証代替案の中からどの流れを選択するかを決定することを目標とする  
  - `chunkText` をそのまま入力として保持した状態で、BM25、PostgreSQL full‑text search、embedding、reranker、Qwen direct‑evidence validator をどのように組み合わせるか判断する必要がある  
  - 当初は確定設計ではなく、ChatGPT から得た検索方式別の長所短所と `예`/`아니오` 応答フローを判断材料として集めた状態だった  
  - その後、代替案別シミュレーションと総合比較表を基準に F 戦略を優先的に採用することにした  
  - F 戦略は `BM25 + embedding + reranker + Qwen direct‑evidence validator` を接続する方式である  
  - すなわち、`chunkText` を検索入力としてそのまま使用し、BM25 と embedding で候補を広く集めた後、reranker で再順位付けし、最後に Qwen が検索された JSONL が現在のコードチャンクと直接合致する根拠かどうかを検証する流れと考える  
  - 次の検証は Qwen で `docs_chunks`、`api_mapping`、`label_prototypes` を各テーブルごとに 50 件ずつテストする方式とする  
  - 各テーブルで合計 50 件程度のサンプルを関連するケースと非関連ケースに分けて投入し、`예` が出るべきケースと `아니오` が出るべきケースの応答がどのように分かれるか確認する予定  
  - このテストは検索がうまくいくかを見るだけでなく、検索された JSONL を Qwen direct‑evidence validator が実際のコードチャンクと直接合致する根拠として認めるか廃棄するかを確認する段階である  
  - 手作業で進めるため、実際にテストする量が思った以上に非常に多い  
  - Godot テスト項目を 50 件作成し、各項目ごとに `docs_chunks`、`api_mapping`、`label_prototypes` の 3 テーブルすべてを確認する必要がある  
  - 共通関数/文法であれば Godot コードチャンクを一つ作成し、`docs_chunks` の期待 `예`/期待 `아니오` データ、`api_mapping` の期待 `예`/期待 `아니오` データ、`label_prototypes` の期待 `예`/期待 `아니오` データを作成したうえで、プロンプト＋テストコード＋6 件のデータを入れ、応答パターンがどのように分かれるか確認する  
  - 共通関数でない場合は Godot 3 用コードと Godot 4 用コードを別々に作成しなければならず、実質的に作業量が二倍になる  
  - この結果を後で F1‑score などの分類指標でまとめるには、すべてのケースの true/false 結果を手作業で残す必要がある  
  - したがって 50 件を一日で全て終えるのは不可能と判断し、本日の目標は `5 件` に減らして進めることにした  
  - 5 件を埋めた後は単にテスト件数を増やすのではなく、これまでの `예`/`아니오` 応答パターンを先に分析する方向に転換することにした  
  - 実際に 50 件中 5 件を実施した  
  - 5 件だけ実施しただけでも、Godot 3 基準で作成した JSONL と Godot 4 基準で作成した JSONL の応答フローが変わる現象が見られた  
  - 特にバージョン差のあるコードでは、Godot 3 基準 JSONL で Godot 4 コードを検査した場合でも共通文字列や migration 根拠により `예` が出ることがあり、逆に Godot 4 基準 JSONL で Godot 3 コードを検査した際に source/target 文字列が混在すると結果が曖昧になることがあると考える  
  - そこで次のテストからは単に 6 件の応答が `예/아니오` で合っているかを見るだけでなく、共通文法かバージョン差かを先に分けてから `JSONL 作成基準バージョン` と `検査コードバージョン` を分離し、原始応答を記録する戦略に変更すべきだと考える  
  - この過程で単に検証プロンプトだけを修正する問題ではなく、プロンプティング戦略とデータセット収集戦略も同時に変更する必要性を感じた  
  - 今後は JSONL を作成する段階から共通文法、Godot 3 専用根拠、Godot 4 専用根拠、migration 双方向根拠が混ざらないように収集/生成基準をさらに分離して設定すべきだと思う  
  - 一方、公式ドキュメントの Markdown → JSONL 変換も継続して進められ、本日基準で全体 1,570 件の Markdown のうち約 600 件が JSONL に変換された  
  - テスト記録ドキュメント: [Qwen Godot コード JSONL 根拠マッチングテストチェックリスト](docs/ja/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)  
  - スキーマ参照: [Qwen テスト用 JSONL スキーマと用途](docs/ja/observations/2026-06-28-qwen-jsonl-schema-reference.md)  
  - 調査メモ: [Retriever 検索代替 ChatGPT メモ](docs/ja/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)  
  - 見本用分解ドキュメント: [Retriever 検索代替分解ドキュメント](docs/ja/observations/2026-06-28-retrieval-alternatives/README.md)  
  - 代替案別詳細ドキュメント: [A 現在 full‑text](docs/ja/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/ja/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/ja/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/ja/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/ja/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/ja/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)  
  - 回顧: [docs/retrospectives/2026-06-28.md](docs/ja/retrospectives/2026-06-28.md)

### 2026 年 6 月 27 日

- 26 日に作成した [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/ja/roadmaps/2026-06-26-source-to-ast-input-flow.md) を再読し、文書全体の一貫性が不足していると判断
  - 新たに内容を付け加えるのではなく、27 日時点で同じテーマを再整理した文書が必要と考えた
  - そこで [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/ja/roadmaps/2026-06-27-source-to-ast-input-flow.md) を新規作成
- 最初に作成した 27 日の文書はオブジェクト説明と構造説明が多く、実際に入力がどのように流れるか追跡しにくかった
  - 以降 PR フィードバックを基準に文書の方向性を再設定
  - `# <相対パス>` で展開された入力から、どのファイルのどの行が AST Parser に入るか具体的に記述する形に修正
  - `player.gd` の E020‑E034 のように実際の行範囲を基準に、該当本文の一部が Retriever 検索と LLM 判定へとつながる流れを整理
  - ファイルパスは追跡用で、Retriever 検索にはコード/本文の `chunkText` のみが入るという基準を再固定
- `docs_chunks`, `api_mapping`, `label_prototypes` は特別扱いせず同様の方法で検索し、検索候補を LLM が再検証する流れとして整理
- 本日の作業は実装前に AI が任意に範囲を変更したり抽象的な構造説明に流れないよう、入力と出力がどの地点でどのように接続されるかを文書で先に固定することが目的だった
  - ロードマップ: [ソース入力から AST と Retriever までつながる行追跡フロー](docs/ja/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- 文書で整理したフローを確認するために `Source Flow Debugger` ウェブツールを実装
  - ローカルで `http://127.0.0.1:8010/` として実行し、Godot プロジェクト入力を直接確認
  - `# <相対パス>` で展開されたプロジェクト入力をファイル単位で再分割し、`.gd` は AST 性質の chunk、`.godot` と `.tscn` は direct chunk に分解
  - 小規模 Godot プロジェクトを入れて `5 files`, `14 chunks`, `AST 9`, `Direct 5` に分解されることを確認
  - [README.md](README.md) のような文書ファイルは source-analysis モードで除外し、除外された事実と理由が画面に残るようにした
- chunk 別デバッグ UI を付加
  - 各 chunk の下に `docs_chunks 検索`, `api_mapping 検索`, `label_prototypes 検索`, `Validate JSONL` ボタンを配置
  - グローバルテーブルのチェックボックスではなく、現在の chunk 直下でテーブル別検索を実行する形に整理
  - Retriever 入力はファイルパス、行番号、プロンプトを除き `{ "chunkText": "..." }` のみを表示
  - Qwen 検証は `prompt + chunkText + retrieved JSONL` の段階でのみ使用するよう分離
- ウェブデバッガを実際に使用して見つかった問題を修正
  - ページロード時にサンプル Godot コードが自動で入っていた問題を除去
  - 同じファイル/フォルダを再アップロードしてもブラウザの `change` イベントが再発生するよう、upload input の値をクリック時にクリア
  - 開発中に古い JS が残らないよう、静的ファイル応答に `cache-control: no-store` を追加
  - PostgreSQL 検索経路で client 生成/接続失敗が起きても cleanup が安全に動作するよう `client.end()` 呼び出しを防御
- 実装結果をキャプチャと共に別文書で残す
  - 実装記録: [Source Flow Debugger 実装記録](docs/ja/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - キャプチャ: [Source Flow Debugger Godot 分析画面](docs/ja/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- 現時点でチャンク単位の分解はある程度成功したと見なし、次に見るべき核心は DB 検索を実際にどう実行するかに設定
  - `chunkText` のみで `docs_chunks`, `api_mapping`, `label_prototypes` からどの JSONL 候補が返るか確認する必要あり
  - 検索された JSONL が現在の chunk と関連しているか Qwen 検証段階でどう判断し破棄するかを確認
- DB 検索を組み込む前に GPT でデモ用 Godot chunk と関連/無関係 JSONL を作成し、根拠マッチングプロンプトを実験
  - 最初は「この JSONL がソースコードに該当する内容を含んでいるか、はい/いいえで答えよ」程度で質問したところ、関連 JSONL も無関係 JSONL もすべて `はい` と出る問題があった
  - その後 `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code`, `before_code` のいずれかが実際の SOURCE_CODE 文字列/API 呼び出しと直接一致する場合のみ `はい` と制限
  - 広い語義類似や LLM の Godot 事前知識で判断せず、JSONL に記載された文字列根拠だけを見るようにし、関連 JSONL は `はい`、無関係 JSONL は `いいえ` に分かれることを確認
  - この実験により DB 検索後の Qwen 検証段階は「妥当な意味類似度」ではなく「検索された JSONL の中に現在の chunk と直接合致する文字列根拠があるか」をまず判定すべきという基準を得た
  - 観察日誌: [JSONL 収集状況ベーステストリポジトリ選定観察日誌](docs/ja/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - 観察日誌: [JSONL 根拠マッチングプロンプト観察](docs/ja/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - 回顧: [docs/retrospectives/2026-06-27.md](docs/ja/retrospectives/2026-06-27.md)
- 明日は Godot chunk と関連/無関係 JSONL デモセットを複数作成し、Qwen がどの根拠で `はい`/`いいえ` を導き出すかを繰り返しテストする予定

### 2026 年 6 月 26 日

- [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/ja/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) を基準に、プロンプトとソースコード入力を AST Parser に渡すフローを整理
  - プロンプトは AST 文法解析対象ではなく、解析意図と Retriever/LLM 判定方向に分離
  - AST Parser にはソースコード、ファイルパス、ファイル種別、元ハッシュなどのソースメタデータを渡す方向で整理
  - Retriever はファイルパスではなくコード片から抽出した API、シンボル、識別子、プロンプト意図語を基にベクトル DB を検索すべきと整理
  - 本日作成した文書は明日再度再検討が必要。特に AST 片、direct chunk、Retriever クエリ、trace メタデータの境界が文書内で一貫して維持されているか確認すべき
  - ロードマップ: [ソースコード入力を AST 解析へ渡すフロー](docs/ja/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - 回顧: [docs/retrospectives/2026-06-26.md](docs/ja/retrospectives/2026-06-26.md)

### 2026 年 6 月 25 日

- Godot ソースコード分析パイプラインで `docs_chunks`、`api_mapping`、`label_prototypes` の役割を再整理した
  - `docs_chunks` はコード説明生成データフローで使用する。AST/コード断片とプロンプトを基準に公式ドキュメントのチャンクを検索し、関係のない根拠を除外した後、説明 JSONL を作成する。
  - `api_mapping` は Godot 3 → Godot 4 で関数名、クラス名、シンボル名がどのように変わったかを保存する対象である。
  - `label_prototypes` は名前だけが変わったレベルではなく、関数の使用方法、引数構成、呼び出しパターンが丸ごと変わった場合の変換パターンを保存する対象である。
- GitHub プロジェクトまたはローカルファイルシステムを AST/コード断片単位で分析し、必要な Retriever を呼び出した後 Qwen 3.6 をオンデマンドで呼び出す構造を整理した
  - 公式ドキュメント Markdown は内容の性格に応じて説明本文は `docs_chunks`、名前/シンボル変更は `api_mapping`、使用方法/呼び出しパターン変更は `label_prototypes` のいずれか以上に分類し JSONL で保存
  - 各断片別 Retriever 検索結果、LLM 検証結果、Validator 通過結果を JSONL/score DB フローで保存
  - score DB のカラム、集計方式、分類ラベルはまだ決めておらず、現在はファイルシステム分類前の判断結果保存庫としてのみ役割を固定
  - その後分類されたファイルシステムを基に SFT と DPO を設計するソースにする予定
  - LLM 分類方式の文書化を進める中で、ユーザーの元々の要求と異なり LLM が生成したコードが Markdown 全体ではなく先頭 3000 文字だけを伝えていた問題を確認し、元の要求通り全体 Markdown を伝えるよう修正した
  - 今回の作業で、文書化が単なる記録ではなくコードの実際の動作を検証するプロセスであることを再確認した
  - Markdown → JSONL 変換中に RunPod サーバーが予期せず停止した後、Streamlit アプリを再起動した際に、既存の進行状態が初期化されずに続くか観察した
  - アプリ再起動後に処理中だったファイルは `pending` に戻り、再開すると既存の分類結果を再利用して同じファイルから続行されることを確認した
  - 長時間の変換作業では RunPod サーバーの終了/応答不可状態を早期に検知できる通知設定が必要だと整理した
  - ロードマップ: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/ja/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - ロードマップ: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/ja/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - ロードマップ: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/ja/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - 観察日誌: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/ja/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - 回顧: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/ja/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 年 6 月 22 日

- Godot 公式ドキュメント RAG 分類器用ローカル PostgreSQL 設定を追加した
  - Docker Compose ベースで `pgvector/pgvector:pg16` コンテナを実行するよう整理
  - DB ペイロードカラムは `docs_chunks.jsonl`、`api_mapping.jsonl`、`label_prototypes.jsonl` のフィールド名に合わせる方向で整理
  - `docs_chunks`、`api_mapping`、`label_prototypes`、`ingest_reports` テーブルと keyword/exact 検索用インデックスを定義
  - embedding カラムは空けておき、実際のベクトルインデックスは埋め込みモデル次元確定後に別マイグレーションで作成することにした
  - DB 設定ドキュメント: [docs/database/2026-06-22-local-postgres-setup.md](docs/ja/database/2026-06-22-local-postgres-setup.md)
- Markdown → JSONL 変換器とローカル DB 注入準備プロセスを回顧として記録した
  - 公式ドキュメント Markdown を直接 DB に入れず、JSONL 中間成果物に変換してプレビュー/検証するフローを整理
  - 変換結果を `docs_chunks`、`api_mapping`、`label_prototypes` に分け、ローカル PostgreSQL に投入しやすい構造にした理由を記録
  - 回顧: [docs/retrospectives/2026-06-22.md](docs/ja/retrospectives/2026-06-22.md)
- リポジトリを公開した後再び非公開に切り替えた理由と公開に対する考えを回顧で整理した
  - 現在の実力に不安があり公開が負担だったが、記録を共有することで誰かの足がかりになり自分の成長速度も上げられると判断
  - Oracle Cloud 24GB VRAM 環境にローカル LLM エンドポイントを立てて GitHub workflow/PR レビュー自動化に組み込む計画も併せて整理
  - Oracle Cloud アカウント紛失と RunPod 設定の手間から、LLM ベースの PR レビュー自動化は後日再度検討することにした
- 本日残りの作業は公式ドキュメント約 1,500 件の Markdown を JSONL に変換しローカル DB に投入することに集中する
  - ファイル 1 件の変換に思ったより時間がかかり、本日中に 1,500 件すべてを終えられるかはまだ不確実
  - 現在のログ基準で約 1 時間 9 分間に `done` 39 件 + `deferred` 4 件、合計 43 件のファイルが処理された
  - 平均速度はファイル 1 件あたり約 1.6 分で、全体 1,570 件の変換には計算上約 42 時間かかると予想
- 明日と明後日は時間が取れない可能性が高く、以降に続く検証計画を整理した
  - 既に生成された JSONL をローカル PostgreSQL に注入し、検索可能な状態か確認する予定
  - [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/ja/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) の workflow に従い Python スクリプトで source code → AST Parser → Retriever → evidence JSONL → Qwen 3.6 API 呼び出しフローを小規模に検証する予定
  - 随時 Qwen 3.6 が Retriever 根拠を基にどのように応答するか確認する計画

### 2026 年 6 月 21 日

- 全体の Godot LLM/RAG/SWE エージェント アーキテクチャを再構築する必要性を感じた  
  - これまで部分的な作業と成果物が先に出てきて、全体の基準が揺らいでいた  
  - まず全体アーキテクチャを一つにまとめ直し、次に各ステップごとの詳細アーキテクチャを別途設計すべきだと判断した  
  - データ収集、公式ドキュメント分析、チャンク化、RAG、ラベリング、SFT/DPO、SWE エージェントまで続く流れを段階別に分割して再構築する予定  
- Godot 公式ドキュメント RAG 分類器スキーマとアーキテクチャをメインロードマップ文書として整理した  
  - `outputs/godot_docs_full/pages` の Markdown 原本を JSONL に変換する基準を定義  
  - `docs_chunks`、`api_mapping`、`label_prototypes` PostgreSQL テーブル草案とインデックス戦略を文書化  
  - AST パーサ、リトリーバ、バリデータ、Qwen 3.6 の責任分離と注入順序を記録  
  - ロードマップ: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/ja/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)  
- Qwen に Markdown → JSONL 変換器実装方針を質問した内容を回顧として記録した  
  - 単なる CLI 変換器を超えて、ウェブアップロード、API キー入力、変換 diff 確認、スキーマ検証、マルチテーブルルーティングが必要だと整理  
  - 1 つの Markdown ファイルが `docs_chunks`、`api_mapping`、`label_prototypes` に同時にマッピングできることを明示  
  - 回顧: [docs/retrospectives/2026-06-21.md](docs/ja/retrospectives/2026-06-21.md)

### 2026 年 6 月 20 日

- データ収集過程で悪意あるデータを収集しないよう防御基準を検討することにした  
  - AI が生成したコードや文書に ASCII 変形、Unicode 混同文字、見えない制御文字、難読化文字列などが含まれる可能性があるため、収集段階でどう検知・正規化するかを考える必要がある  
  - 単に GitHub データを大量に集めるより、悪意／汚染／難読化データを除外する基準を先に設定することが重要だと整理した  
- コンディション問題で当面作業が少し遅れる可能性がある

### 2026 年 6 月 18 日

- 昨日カフェでコーヒーを約 1 リットル飲んだら、今日は体調が非常に悪く、コーディングがままならなかった  
- 6 月 17 日に作成した Godot RAG チャンク化/後処理成果物を基準線からすべて削除した  
  - v1 `docs_chunks.jsonl`、v2 `docs_chunks_v2.jsonl`、v3/v3.1 カタログ/インデックス/マッピング成果物を削除  
  - チャンク化/後処理/検証草案スクリプトと初期 RAG chat/index 草案も一緒に削除  
  - `work/godot_rag/` は現在空にし、誤った成果物を基準線にしないよう整理  
- 整理理由を回顧として記録した  
  - 元の公式ドキュメント構造を十分に分析する前にチャンク化を進めたことが問題だったと判断  
  - Godot 公式ドキュメント全体を根拠にしようとした目標が、LLM が任意に取った “MVP コア API” とハードコーディング/過剰補強方向に流れ、汚染されたと整理  
  - 私が指示しなかったのに ChatGPT/Codex が範囲を任意に縮小したり、ステップが終わる前に答えがあると仮定して次の成果物を作り出す現象があったと明示  
  - LLM 生成物、正規表現候補、公式ドキュメント根拠、ユーザーが承認した規則の provenance が混在するとラベラー/RAG 判別器の基準として使えないと整理  
- 現在のアーキテクチャの不足点を再度記録した  
  - 静的解析層が弱い  
  - GDScript AST/パーサベースの検証がない  
  - Godot プロジェクト依存性グラフが弱い  
  - 実行/文法検証が弱い  
  - ラベル taxonomy がまだ粗い  
  - LLM 生成物と検証済み正解の provenance 区別が弱い  
  - データ漏洩/重複除去設計が弱い  
- 次の作業方向を `godot_docs_full` 原本分析に再設定した  
  - すぐに RAG やカタログを作り直すのではなく、`outputs/godot_docs_full/pages` 自体を先に分析することにした  
  - class reference、migration、tutorial 文書がそれぞれどのような Markdown 構造を持つか確認する必要がある  
  - Godot 公式ドキュメント構造に合わせて、ページ単位、セクション単位、API メンバー単位のどのチャンク単位を使うか再設計する必要がある  
  - チャンク化の前に検証レポート基準を先に定義すべきだと整理した  
- 開発回顧: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/ja/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 年 6 月 17 日

- Godot 4 コーディングモデルの方向性を、単なる Q&A 学習ではなく SWE エージェントのトラジェクトリ学習の観点で再整理
  - 小さな instruction Q&A だけでは「マップを作って」などのプロジェクト単位の要求を処理しにくいと判断
  - 実際のコーディングエージェントはリポジトリ探索、関連ファイル選択、コード修正、テスト/検証、パッチ生成まで続くトラジェクトリが必要と整理
  - 関連キーワードとして `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training` を記録
  - 参考事例として SWE-agent trajectories, SWE-smith, SWE-Gym, CoderForge-Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot-dodo, wallstoneai dataset を整理
- Godot LLM 開発全体ロードマップを画像と文書で記録
  - 全体フローを `データ -> 1 次 RAG チャットボット -> SFT -> DPO -> SWE Agent` の段階に整理
  - Stage 0 準備段階から Stage 6 継続的改善まで分け、データ収集/構造化、1 次 RAG チャットボット、データラベリング、モデル学習、SWE Agent 開発、運用/再学習フローを記録
  - 核心は 1 次 RAG チャットボットをまず Godot 文書の専門家にし、そのチャットボットを使って GitHub データをラベリング/加工した後にモデル学習と SWE Agent に拡張すること
- Godot RAG 判別器ベースのデータ生成構造をメモとして追加
  - LLM に最終ラベル決定を任せず、ラベルと検証はシステムパイプラインが決定する構造に整理
  - LLM は修正コード、説明、SFT 質問/回答、DPO 悪い回答、パッチ草案など生成補助役のみを担う方向で設計
  - API マッピング DB、公式文書ベクトル DB、ラベルプロトタイプ DB を基にシンボル抽出、検索、ラベルスコアリング、JSONL 組み立て/検証まで続くフローを記録
  - 生成対象データセットを version classification, api mapping, migration fix, instruction SFT, DPO preference, repo explorer, patch generation, metadata verification の 8 種類に整理
- Godot RAG 判別器から Qwen 3.6 コーディングモデルへつながる MVP 開発フローを別メモで整理
  - `godot_docs_full.zip` 原本文書の準備から `chunk_docs.py` ベースの 1 次チャンク化、Godot 専用後処理、ローカル検索インフラ構築までのフローを記録
  - Vector DB、Keyword Index、Reranker、API Mapping DB、Label Prototype DB を組み合わせ、ラベルをシステムが決定する構造に整理
  - GitHub データを構造化した後 RAG 判別器を実行し、LLM は修正コード/説明/QA サンプルなど生成補助役のみを担うよう役割を分離
  - 1 次 Qwen 3.6 SFT では Godot 4 優先思考、GDScript 基本出力、Godot 3 API 拒否を目標とし、以降 DPO と SWE 拡張へつながるフローを記録
- GitHub 緑の芝生（貢献）反映問題を解決するために Git author/email 設定を整理
  - グローバル Git 設定を `yyeongjin <appsky1888@gmail.com>` に変更
  - 既存の `main` 履歴の author/committer メールがローカルホストメール、naver メール、GitHub noreply など混在していた問題を確認
  - `main` 履歴の author/committer を `yyeongjin <appsky1888@gmail.com>` に統一しリモートへ反映
  - 書き換え前の状態はローカルバックアップブランチ `backup/before-author-email-rewrite-2026-06-17` に保管
- 記録文書
  - 研究メモ: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/ja/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - 研究メモ: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/ja/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - 研究メモ: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/ja/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - ロードマップ: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/ja/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - 開発回顧: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/ja/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 年 6 月 14 日

- ソウルへ向かうバスの中で Godot 4 データセット/RAG パイプラインに関する疑問を再整理
  - 以前は Godot 公式文書をクローリングし、GitHub プロジェクトを `md`, `jsonl` 形式に変換した後 RAG チャットボットで Godot 3/4 判定を行う構造を考えていた
  - しかし実際にはプロジェクト全体の文脈と検索された公式文書の断片を一度にモデル入力コンテキストに入れられるか疑問が生じた
- RAG チャットボット作成時の入力コンテキストの限界を検討
  - 1 つの GitHub プロジェクトにも README、ディレクトリ構造、複数の `.gd` ファイル、シーンファイル、リソースパスが含まれる
  - そこに RAG で検索された公式文書まで付加すると入力が大きくなるため、単に文書を多く集めるよりどのファイルと文書断片を選別するか設計する方が重要と判断
- 質問/回答データセットの形態に関する疑問を整理
  - 「マップを作って」などの要求は単純に回答コード一つで終わる問題ではない可能性がある
  - 実際にはプロジェクト構造把握、使用アセット確認、既存コードスタイル分析、Godot 4 文法チェック、修正ファイル決定など複数の推論ステップが必要
  - したがって instruction データセットに最終コードだけを入れるだけで十分か、探索と判断プロセスまでデータに残すべきか検討
- チャンク単位処理中に Python の重み付けが再び強くなる可能性を検討
  - 「Godot 4 でマップを作って」と要求しても、モデルがプロジェクトと文書をチャンク単位で読む過程で Python 中心の事前学習重みが再び表面化する可能性があると考えた
  - Godot 4 文脈をプロンプト前段で強く注入し、データ前処理段階で Godot 3 コードや Python 風回答が混入しないようより強くフィルタリングする必要を感じた
- 本日のまとめ
  - RAG やクローリング自体が解決策ではなく、重要なのはモデルが実際の要求でどの文脈を読み取りどの判断を下すかを設計すること
  - プロジェクトコンテキストをファイル/役割/依存性基準で分割し、instruction データには最終回答だけでなく必要に応じ探索と判断フローも含める方向で検討することにした
  - Godot 4 文脈が推論過程で希薄化しないよう、プロンプト、タグ、フィルタリング、好みデータ基準をより強く設計する必要がある
- 開発回顧: [docs/retrospectives/2026-06-14.md](docs/ja/retrospectives/2026-06-14.md)

### 2026 年 6 月 12 日

- 久しぶりに開発振り返りを再び書くことにした
  - その間、完璧な記録だけを残したいという思いが強すぎて、かえって記録を先延ばしにしていた
  - 過去約 10 日間に行った試みと考察を意味ある形で残すため、Godot 特化コーディングモデルを作るための調査とアーキテクチャ設計プロセスをまとめた
- RunPod の使用料を削減するため、ローカル PC に Qwen 系列モデルを配置する実験を実施
  - RTX 3060 環境で 9B モデルを WSL で動かそうとした
  - しかしネットワーク接続速度と応答遅延の問題が深刻で、実際に回答を生成する前の思考段階だけで 5 分以上かかり、ローカル実行実験は中止した
- Godot 特化モデルの学習のため、まずデータセット収集方法を調査
  - Hugging Face の [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) を参考データセットとして確認
  - Gemini を通じてそのデータセットがどのように作られたかを分析
  - 核心は GitHub リポジトリ単位で [README.md](README.md)、`.gd` ファイル、プロジェクト構造をひとつのテキストに統合し、`project.godot` 設定ファイルと GDScript 文法の違いを利用して Godot 3/4 バージョンを分類する方式だった
  - 特に `config_version`、`config/features`、`onready var`、`@onready`、`KinematicBody`、`CharacterBody3D` といったバージョン別の手がかりを活用すれば、JSON ベースの依存ファイルがないマイナー言語でもバージョンフィルタリングが可能という洞察を得た
- ファインチューニングの流れを理解するため、OPL という古典的プログラミング言語を対象としたファインチューニング動画を参照
  - 参考: https://www.youtube.com/watch?v=5wGD92ktQL4
  - ただし、データセットを収集することと実際に学習可能な形にすることは別問題であると感じた
- SSAFY のコーチに特定バージョンのマイナー言語データを効果的に収集する方法を質問
  - 現在参照している Godot データセットは assistant 学習用 Q&A データセットというより raw コードデータセットに近いという回答を得た
  - チャットボット形式の製品を作るには raw データをそのまま入れるより、LLM を利用して質問/回答ペアを生成し instruction データセットとして加工すべきという方向性を掴んだ
  - このプロセスを経ないと「マップを設計して」といったリクエストに対し、既存モデルが多く学習した Python 中心の回答を生成する可能性が高いと判断した
- instruction データセット候補として [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) を確認
  - 大半が Python 中心で書かれており、Godot 4 専用の学習データとしてそのまま使用するには適さないと判断
  - 「Godot を明示しなくても Godot の回答をさせられるか？」という疑問を抱いたが、既存モデルの Python 重みが大きいため、質問に `Godot` という文脈を明確に与えることが正解の可能性を高める方向だと整理した
- 学校の先輩に RAG とプロンプティングの方向について相談
  - 全データをモデルに投入するより、Markdown 文書ベースのベクトル検索構造を作り、必要なデータを探させる指導を行う方式の方が現実的かもしれないという助言を受けた
  - 大規模文書をすべて再インデックスするコストと時間が大きいため、現段階では学習より検索/プロンプティングベースの構造が適していると判断した
- Godot 特化コーディングモデルを作るための初期アーキテクチャを設計
  - 当初は `データセット収集 -> 質問/正解データセット生成 -> モデル学習` 程度のシンプルな構造を考えた
  - しかし Godot 3 から 4 への変更点を十分に把握しなければ正確なフィルタリングと正解データ生成ができないという課題があった
  - 間違えて Godot 3 コード、Python コード、旧バージョン API が正解データに混ざる可能性があると判断し、アーキテクチャを再考した
- Godot 3/4 バージョン分類と変換のため、公式ドキュメントベースの RAG チャットボットを前段に配置する構造を設計
  - Godot 公式マイグレーションドキュメントと Godot 4 ドキュメントをクロールして RAG チャットボットを作り、このチャットボットで収集データが Godot 3 か 4 かを分類する方向を思いついた
  - その後、Godot 4 と判定されたデータのみを instruction データセットとして加工する流れを構想した
- ChatGPT を通じて追加的に SFT/DPO 学習方向に関するインサイトを取得
  - SFT では Godot 3/4 分類、Godot 3 → 4 変換、Godot 4 コード生成、Godot 4 エラー修正、Godot 3 API 拒否/修正 といったタスクを作成できる
  - DPO/Preference では `悪い回答 = Godot 3 コードが混ざった回答`、`良い回答 = Godot 4 純粋コード回答` として好みデータを構成できるという方向性を整理した
- [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) を使用して Godot 公式ドキュメントのクロールを実施
  - 開始文書: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Godot 4 公式ドキュメント、Godot 3 → 4 マイグレーション文書、Godot 4 クラスリファレンス、Godot 4 チュートリアル文書を含め約 1,500 ページ近くをクロールし文書化した
  - 思ったより量は多いように見えたが、全モデルコンテキスト基準では約 3% 程度の規模と判断した
- データ保存と学習パイプラインのディスク I/O ボトルネックについて学校の先輩に追加相談
  - リアルタイムでファインチューニングを回すより、データ取得と前処理/後処理をリアルタイムに近い形で行い、学習はバッチ方式で実施した方が良いという助言を受けた
  - データセットが一定量以上蓄積されたときに強化学習またはファインチューニングを実行する方式でメトリックベースのバッチ処理を検討することにした
  - 再インデックス費用は構造的に完全に排除できないため、学習のリアルタイム性よりデータ取得と加工パイプラインの安定性が重要だと整理した
- 現在整理した全体方針
  - 公式ドキュメントをクロールして Godot 4 基準の RAG 知識ベースを構築
  - GitHub の Godot プロジェクトを収集し、リポジトリ単位で README、プロジェクト構造、GDScript ファイルを統合
  - `project.godot` 設定と Godot 3/4 文法の違いを利用して一次フィルタリング
  - RAG チャットボットで Godot 3/4 判定、旧バージョン API 使用有無、Godot 4 適合性を追加判定
  - Godot 4 に精製されたデータから instruction/response データを生成
  - SFT と DPO/Preference データで Godot 4 コーディングモデルを学習
- 振り返り
  - 過去 10 日間、完成した成果物だけを残そうとした思いがかえってプロセスを記録できなかった
  - しかし失敗した実験、詰まった点、途中で変わった判断こそが次の方向性を決める重要な記録であると感じた
  - 今後は完璧な結果だけを残すより、試みと判断の流れを継続的に残しながら成長していくことにする
- 開発振り返り: [docs/retrospectives/2026-06-12.md](docs/ja/retrospectives/2026-06-12.md)

### 2026 年 6 月 2 日

- Godot 作業補助モデルとして [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit) を新たに試すことにした  
  - ただしこのモデルは画像解析能力が不足しているため、Codex がアセット画像を直接確認・解析する補助役割を担う方向で整理  
  - Codex が [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) にアセットのパス、ピクセルサイズ、用途、重複有無、注意事項を英語説明で保存  
  - Qwen が Godot コーディング中にアセットを選択する際、PNG を直接開くよりも文書化されたアセット説明を参照するようにする計画  
- Qwen で `web-search-mcp` を通じて Reddit MCP 候補を調査し [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy) を追加  
  - Reddit の検索/調査フローを MCP に結び付け、コミュニティ事例や Godot 関連の問題解決資料をより簡単に見つけられるように実験  
- ローカルでモデルを簡単に起動できる参考プロジェクトとして [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) を確認  
  - ローカル GPU/サーバ環境でのモデル実行構成を簡素化できるか検討予定  
- ファインチューニング/学習実験候補として [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) を確認  
  - 今後 Godot 作業パターンや失敗事例を集めてモデル適応/チューニングが必要になった際に試す予定  
- `qwen2.5-coder` は vLLM と llama.cpp の実行可否により応答が異なった  
  - llama.cpp では Qwen Code の tool calling が正しく接続されず、`<function=glob>` のようなテキストが出力される問題が発生  
  - vLLM 側は実行方式上 tool calling の可能性が高いが、現行実験ではどちらも結局安定したコード修正に至らなかった  
  - 現在のモデル/サービング組み合わせはプロジェクト全体の文脈を把握して修正する能力が不足していたが、諦めずに Godot コーディングツールにするためのファインチューニング/環境整合課題とみなすことにした  
  - 目標は Qwen を限定的な補助ツールではなく、実際のコード修正まで行うコーディングエージェントにすること  
- コーチが教えてくれた AlphaEvolve について追加インサイトを調べ、必要ならプロジェクトの実験/最適化フローに導入するか判断することにした  
- 開発振り返り: [docs/retrospectives/2026-06-02.md](docs/ja/retrospectives/2026-06-02.md)

### 2026 年 6 月 1 日

- Godot プロジェクトを実行し、マップ生成結果を確認  
  - 本日は実際に Godot を回してマップ状態を見ることが中心だった  
  - モデルが画像と画面結果を安定して解析できず、マップ改善の判断が難しかった  
- 個人の秘密リポジトリで web リサーチ MCP をカスタム  
  - `web-search-mcp` を希望する検索フローと出力に合わせて調整  
  - Qwen Code 以外のツールでは web-search MCP の使い勝手が期待以下で、もどかしさを感じた  
- Qwen Code、Codex、OpenCode の比較テスト  
  - Qwen Code は繰り返しの回答と計画の再試行が頻繁に発生  
  - Codex と OpenCode は Godot の文脈理解と画像解析で限界を示した  
  - 一部ツールは計画を立て途中で失敗し、リサーチ目的のサブエージェントがファイルシステムを参照するなどフローが乱れる  
- Godot 特化モデル実験  
  - Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` モデルを RunPod で使用  
  - 参考: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - 複数モデルが Godot の最新バージョンより過去バージョンのコードパターンを提案する傾向があるため、特化モデルを試した  
  - ただしこの特化モデルはパラメータが小さく文脈理解が弱く、期待したほど安定しなかった  
- AI ツール使用の振り返り  
  - Qwen Code はドキュメント通りにチューニングしない限り、どのモデルを使っても繰り返し問題が簡単に改善されないと思われる  
  - Godot 作業は実際の実行画面検証なしでは完了と見なせない  
  - この分野は自分に合わないと感じた  
  - 明日からは必要な Godot 作業パターンを自ら集めてファインチューニングを試すべきだと判断  
- 開発振り返り: [docs/retrospectives/2026-06-01.md](docs/ja/retrospectives/2026-06-01.md)  
- 会議録: [docs/meetings/2026-06-01.md](docs/ja/meetings/2026-06-01.md)

</details>

<details>
<summary>2026 年 5 月</summary>

### 2026 年 5 月 29 日

- Qwen Code 自動化環境の整理  
  - 元の `qwen-code` の `.github` ワークフローと `.qwen` 設定パスを合わせて `test/ci-verify` ブランチに反映  
  - `.qwen` ディレクトリが ignore 扱いになっているため `git add -f .qwen` で強制的に含める  
  - Qwen PR レビュー、イシュー triage、follow‑up bot 関連の GitHub Actions 構成を確認  
  - `QwenLM/qwen-code` 専用リポジトリガードを Qwen 自動化 workflow では現在のリポジトリ基準に合わせて調整  
- RunPod self‑hosted Qwen API 連携方式の整理  
  - GitHub Actions Secrets を基準に `OPENAI_API_KEY`、`OPENAI_BASE_URL`、`OPENAI_MODEL` が必要  
  - `QWEN_CODE_BOT_TOKEN`、`CI_BOT_PAT` はモデル API キーではなく GitHub PAT 用であることを区別  
- CI の整理  
  - Qwen Code の元構造を前提とした SDK Python チェックと E2E Tests workflow を除去  
  - 現在のプロジェクトには `packages/sdk-python`、`npm run build`、`npm run bundle`、`test:e2e` 構成がなく、元の CI をそのまま維持すると失敗する  
  - `Idea World CI` は現在のリポジトリに合わせて `npm ci` + `npm run lint` を中心に単純化  
  - PR #3 で最新 lint チェックと Qwen PR Review の手動実行に成功し、squash merge を完了  
- Web 検索 MCP の調査  
  - `bing`、`brave`、`duckduckgo` 検索を提供する `web-search-mcp` を確認  
  - 参考: https://github.com/mrkrsl/web-search-mcp  
  - 後でフォークして検索結果フォーマットと Qwen Code フローに合わせてカスタムする計画  
- Qwen 3.6 モデル使用中に見つかった問題  
  - `.github` ワークフローをそのまま sync すべき作業を `.qwen` の一部ファイルコピーで誤解  
  - 単純なディレクトリ同期作業ほど元/対象の diff 検証を先に行う必要があることを確認  
  - Web 検索結果を取得する能力は向上したが、検索結果をコード作業の文脈に合わせて解釈する能力は別途検証が必要  
- 午後 2 時以降のインターネット障害で RunPod の Qwen サーバが切断され、追加の自動化検証が中断された  
- 開発振り返り: [docs/retrospectives/2026-05-29.md](docs/ja/retrospectives/2026-05-29.md)

### 2026 年 5 月 28 日

- プロジェクト作成
- 農業ゲームコンセプト整理
- ゲームアセット収集およびダウンロード完了（132 個 PNG）
  - GitHub リポジトリクローン: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - 出典: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Free License)
  - アセット分類: characters (26 個), tiles (19 個), objects (36 個), ui (31 個)
  - すべて商用利用可能
- CI/CD パイプライン設定: GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 フラットコンフィグ移行（`.eslintrc.json` → `eslint.config.js`）
  - reviewdog `fail_level` バグ修正（`errors` → `error`）
  - CodeRabbit AI PR レビュー — すべてのチェック合格（5/5 ✅）
  - CodeFactor 連携完了 — コードスコア（A~F）自動評価
- AI ツール連携: CodeRabbit + Qwen Code（RunPod self-hosted）
- LLM: Qwen 3.6 35B（RunPod）で開発実施
- 開発振り返り: [docs/retrospectives/2026-05-28.md](docs/ja/retrospectives/2026-05-28.md)

</details>

## アセット構造
```
assets/
├── characters/    - キャラクター、動物スプライト
├── tiles/         - タイルセット（地面、水、建物、環境）
├── objects/       - 家具、作物、木、道具
├── ui/            - ボタン、ダイアログボックス、アイコン、マウスカーソル
├── music/         - BGM（未整理）
└── sfx/           - 効果音（未整理）
```
## Godot 公式文書 RAG データ準備

Godot 3/4 判別器と今後の Qwen ベース Godot コーディングモデル学習のために、公式文書ベースの RAG データを別途構築した。目的は LLM がラベルを任意に決定する構造ではなく、公式文書からの根拠チャンクとシステムルールに基づいてラベル候補を作成し、LLM は説明／修正コード／学習データ生成補助のみを担うことである。

関連文書は次の場所に集める。

- [docs/README.md](docs/ja/README.md): 文書ディレクトリインデックス
- `docs/research-notes/`: 設計メモとデータ生成構造
- `docs/roadmaps/`: 全体開発ロードマップ
- `docs/retrospectives/`: 日付別回顧
- `work/godot_rag/`: 現在空。RAG チャンク／後処理成果物は削除済み
- `outputs/godot_docs_full/`: Godot 公式文書クロール結果

関連回顧:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/ja/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/ja/retrospectives/2026-06-18-godot-rag-reset.md)

### Source Data

RAG に使用する公式文書原本は次のパスである。
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable`は中間復元フォルダーであり、RAG基準データとして使用しません。

最終収集検証:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
2個が多い理由は `@GDScript`、`@GlobalScope` の URL エンコードエイリアスが一緒に収集されたためです。

### チャンクングステータス

6月17日に作成したRAGチャンクング/後処理/カタログ成果物は、6月18日に基準線から削除しました。

削除した範囲：
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping 成果物  
チューニング/後処理/検証 草案スクリプト  
初期 chat/index 草案
```
削除理由：
```text
元の公式ドキュメント構造を十分に分析しないままチャンク化を進めました。  
LLMにチャンク化と後処理を任せたことで、中間判断が不透明になりました。  
一部の API をコア MVP と見なしたりハードコーディングしたりする方向に流れ、全体のドキュメントベース RAG の目的が揺らぎました。  
結果として、チャンクの品質、メタデータ、カタログの信頼性を個別に検証することが困難な状態になりました。
```
次の作業は新しいチャンクをすぐに作成することではなく、`outputs/godot_docs_full/pages` の元文書の実際の構造をまず分析することです。
