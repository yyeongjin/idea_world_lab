<!-- multilingual-docs: source=docs/ko/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md lang=ja hash=598709049593ead182861fbc8ec97ccd5de844a08fcffa01bba92f5fa485fa60 -->

# 代替 B: BM25 のみ

## フロー
```text
raw chunkText
  -> tokenizer
  -> BM25
  -> top JSONL 返却
```
## BM25が見ること

BM25は大まかに次の要素でスコアを作ります。
```text
TF: このドキュメント内で単語が何回出現したか  
IDF: 全体コーパスでこの単語がどれほど稀であるか  
Length normalization: 長いドキュメントが必ず有利にならないように補正
```
したがって、基準チャンクの次の単語が重要になります。
```text
animatedsprite2d
is_action_pressed
move_left
move_right
normalized
clamp
screen_size
vector2
zero
```
## 基準チャンクで成功する理由

原文メモのシミュレーションでは、次の文書が上位に出てくる。
```text
outputs/godot_docs_full/pages/getting_started__first_2d_game__03.coding_the_player__161d377b.md
```
直接合致するトークンは次のとおりです。
```text
animatedsprite2d
is_action_pressed
move_left
move_right
normalized
play
stop
input
speed
length
velocity
vector2
zero
```
特に次のトークンはコーパスで稀な方なので、スコアに強く寄与する。
```text
animatedsprite2d
move_left
move_right
is_action_pressed
screen_size
clamp
```
## 失敗候補

BM25 onlyでは3D movement 文書も上がってくる可能性があります。

理由は次の共通トークンによるものです。
```text
Input.is_action_pressed
move_right
move_left
normalized
speed
```
しかし、基準チャンクは2Dであり、次の手がかりが重要です。
```text
AnimatedSprite2D
Vector2
position.clamp
screen_size
```
BM25は単語スコアベースのため、2D/3D コンテキストを完全に理解できません。

## PoC シミュレーション

基準チャンクを BM25 クエリとして入力します。

入力:
```text
func _process(delta):
  Input.is_action_pressed(...)
  velocity.normalized() * speed
  $AnimatedSprite2D.play()
  position.clamp(Vector2.ZERO, screen_size)
```
BM25が高いスコアを与えるトークン:
```text
animatedsprite2d
is_action_pressed
move_left
move_right
normalized
clamp
screen_size
vector2
zero
```
予想候補:

| 順位 | 候補 | なぜ上がるか | 判定 |
| --- | --- | --- | --- |
| 1 | `first_2d_game / coding_the_player` | `Input.is_action_pressed`、`move_left`、`move_right`、`velocity.normalized`、`AnimatedSprite2D.play/stop` が直接一致 | accept |
| 2 | `first_2d_game / clamp/screen section` | `position.clamp`、`Vector2.ZERO`、`screen_size`、`AnimatedSprite2D` が一致 | accept |
| 3 | `first_3d_game / player_movement_code` | `Input.is_action_pressed`、`move_left`、`move_right`、`normalized`、`speed` が重複 | false positive |

1位の候補が上がる理由:
```text
animatedsprite2d:
  文書全体で稀なトークンなのでIDFが大きい

move_left / move_right:
  チュートリアルの入力コードに直接登場

is_action_pressed:
  入力処理コードと直接一致

velocity.normalized:
  移動ベクトルの正規化フローと直接一致
```
3位候補が一緒に上がってくる理由：
```text
3D movement 文書も入力処理と正規化された移動フローを説明します。  
だから BM25 の観点では query token overlap がかなり大きいです。  
しかし、基準チャンクの核心である AnimatedSprite2D、Vector2、screen_size、position.clamp とは合致しません。
```
## PoCで確認するログ

BM25 PoCでは各候補ごとにトークン貢献度を示すことが重要です。

例:
```text
candidate: first_2d_game / coding_the_player
matched_terms:
  animatedsprite2d   high
  is_action_pressed  high
  move_left          high
  move_right         high
  normalized         medium
  play               medium
  stop               medium

candidate: first_3d_game / player_movement_code
matched_terms:
  is_action_pressed  high
  move_left          high
  move_right         high
  normalized         medium
missing_terms:
  animatedsprite2d
  screen_size
  position.clamp
```
目に見える結論:
```text
BM25は関連文書をうまく引き上げる。  
しかし、似たような入力/移動コードも一緒に上げる。  
そのため、BM25の次の段階でrerankerまたはvalidatorが必要になる。
```
## 利点

- 原理が透明である。
- デバッグが容易である。
- モデルコストがかからない。
- raw chunk をそのまま使用できる。
- コード/API の正確な文字列検索に強い。

## 欠点

- 同義語や説明文に弱い。
- API 名が直接出てこないと見逃す可能性がある。
- 3D movement のように似たコードが false positive として混入することがある。

## 判定
```text
必ず検討すべき一次候補検索  
しかし単独使用では不十分
```
