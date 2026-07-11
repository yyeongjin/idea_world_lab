<!-- multilingual-docs: source=docs/ko/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md lang=ru hash=598709049593ead182861fbc8ec97ccd5de844a08fcffa01bba92f5fa485fa60 -->

# Вариант B: только BM25

## Поток
```text
raw chunkText
  -> tokenizer
  -> BM25
  -> top JSONL возврат
```
## Что видит BM25

BM25 примерно рассчитывает оценку на основе следующих элементов.
```text
TF: сколько раз слово встречается в этом документе  
IDF: насколько редким является слово во всём корпусе  
Length normalization: корректировка, чтобы длинный документ не был автоматически выгоднее
```
Так что следующие слова в базовом чанке становятся важными.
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
## Почему это работает в базовом chunk

В симуляции оригинальной заметки следующая документация появляется выше.
```text
outputs/godot_docs_full/pages/getting_started__first_2d_game__03.coding_the_player__161d377b.md
```
Непосредственно соответствующий токен следующий.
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
Особенно следующий токен редок в корпусе, поэтому сильно влияет на оценку.
```text
animatedsprite2d
move_left
move_right
is_action_pressed
screen_size
clamp
```
## Кандидаты на неудачу

В BM25 only также могут появляться документы о 3D movement.

Это происходит из‑за следующих общих токенов.
```text
Input.is_action_pressed
move_right
move_left
normalized
speed
```
Однако базовый чанк является 2D, и следующая подсказка важна.
```text
AnimatedSprite2D
Vector2
position.clamp
screen_size
```
BM25 основан на оценке слов, поэтому он не может полностью понять 2D/3D контекст.

## Симуляция PoC

Базовый chunk вставляется в запрос BM25.

Ввод:
```text
func _process(delta):
  Input.is_action_pressed(...)
  velocity.normalized() * speed
  $AnimatedSprite2D.play()
  position.clamp(Vector2.ZERO, screen_size)
```
Токены, которые дают высокий балл BM25:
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
Ожидаемые кандидаты:

| Ранг | Кандидат | Почему появляется | Оценка |
| --- | --- | --- | --- |
| 1 | `first_2d_game / coding_the_player` | `Input.is_action_pressed`, `move_left`, `move_right`, `velocity.normalized`, `AnimatedSprite2D.play/stop` это напрямую правильно | accept |
| 2 | `first_2d_game / clamp/screen section` | `position.clamp`, `Vector2.ZERO`, `screen_size`, `AnimatedSprite2D` правильны | accept |
| 3 | `first_3d_game / player_movement_code` | `Input.is_action_pressed`, `move_left`, `move_right`, `normalized`, `speed` пересекаются | false positive |

Причина повышения кандидата №1:
```text
animatedsprite2d:
  Весь документ содержит редкий токен, поэтому IDF велик

move_left / move_right:
  Появляется непосредственно в коде ввода учебного пособия

is_action_pressed:
  Точно совпадает с кодом обработки ввода

velocity.normalized:
  Точно соответствует процессу нормализации вектора перемещения
```
Причина, по которой кандидат третьего места появляется вместе:
```text
Документ **3D movement** также описывает обработку ввода и нормализованный поток перемещения.
Поэтому с точки зрения BM25, перекрытие токенов запроса довольно велико.
Однако это не соответствует ключевому элементу базового чанка — AnimatedSprite2D, Vector2, screen_size, position.clamp.
```
## Логи, которые нужно проверить в PoC

В BM25 PoC важно показывать вклад токенов для каждого кандидата.

*(No content to translate.)*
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
Видимый вывод:
```text
BM25 хорошо извлекает релевантные документы.  
Но также поднимает похожие входные/перемещающие коды.  
Поэтому на следующем этапе после BM25 нужен reranker или validator.
```
## Преимущества

- Принцип прозрачен.
- Отладка проста.
- Нет затрат на модель.
- Можно использовать raw chunk как есть.
- Сильный в точном поиске строк кода/API.

## Недостатки

- Слаб в синонимах и описаниях.
- Можно пропустить, если имя API не указано явно.
- Подобный код, как 3D movement, может попасть в ложные срабатывания.

## Оценка
```text
Необходимо обязательно проверить поиск первого кандидата  
Однако использование в одиночку недостаточно
```
