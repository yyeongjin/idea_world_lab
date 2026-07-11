<!-- multilingual-docs: source=docs/ko/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md lang=pt-BR hash=4e6c154ee3fbf1c7556de0e70236079bafdefc338719a48639352afec6752fa4 -->

# Alternativa C: incorporação apenas

## Fluxo
```text
raw chunkText
  -> vetor de embedding
  -> docs_chunks/api_mapping/label_prototypes embedding e busca por cosseno
  -> retornar top JSONL
```
## Por que a incorporação é necessária

BM25 é forte em correspondência de strings exatas, mas pode ficar fraco quando a descrição e a representação do código são diferentes.

Por exemplo, o chunk contém o seguinte código.
```gdscript
position = position.clamp(Vector2.ZERO, screen_size)
```
O documento pode estar descrito da seguinte forma.
```text
prevent the player from leaving the screen
clamping a value means restricting it to a given range
```
Neste caso, o embedding pode capturar conexões semânticas.

## Sucesso esperado no chunk de referência

O embedding tem a possibilidade de encontrar o próximo tópico.
```text
2D player movement
moving inside screen
animation based on movement
player movement tutorial
```
## Falhas esperadas no chunk de referência

O embedding pode atribuir pontuações altas também a candidatos com significado semelhante.

Falso positivo esperado:
```text
3D player movement
scripting player input
vector math
animation player docs
```
Ou seja, se o significado de “player movement” for semelhante, a diferença entre 2D/3D pode ficar turva.

## Simulação PoC

Converte o chunk de referência em um vetor de embedding.

Significado da entrada:
```text
2D player movement
keyboard input
velocity normalization
animation while moving
keep player inside screen
```
candidatos com maior probabilidade de serem encontrados pelo embedding:

| Candidato | Por que aparece | Decisão |
| --- | --- | --- |
| `first_2d_game / coding_the_player` | Movimento do jogador 2D, entrada, animação, screen clamp têm significado próximo | accept |
| `first_2d_game / clamp explanation` | Significa que o player não pode sair da tela | accept |

| `first_3d_game / player_movement_code` | movimento do jogador, entrada, direção normalizada têm significado próximo | false positive |
| `Vector math / movement tutorial` | velocidade, vetor, normalizado têm significado próximo | maybe |
| `Animation player docs` | reproduzir/parar animação têm significado próximo | maybe |

Problemas notáveis no embedding only:
```text
Em vez de verificar se a string corresponde exatamente, verifica-se se o significado está próximo.  
Portanto, critérios que precisam ser divididos com precisão, como 2D/3D, Godot3/Godot4, ou se há migração, podem ficar nebulosos.
```
Por exemplo, os documentos de chunk de referência e de movimento 3D compartilham o mesmo significado.
```text
keyboard input
movement direction
normalized velocity
player movement
```
Mas o chunk de referência tem a seguinte pista direta.
```text
AnimatedSprite2D
Vector2.ZERO
position.clamp
screen_size
```
embedding only pode não ser capaz de explicar esta pista direta tão transparentemente quanto o BM25.

## Logs a serem verificados no PoC

No PoC de embedding, deve mostrar o seguinte.
```text
1. consulta chunkText  
2. Resumo do título/conteúdo do documento candidato  
3. similaridade cosseno  
4. Lista de strings que correspondem diretamente  
5. Exibir candidatos sem correspondência direta, mas com significado próximo
```
Conclusão visível:
```text
embedding complementa documentos descritivos que o BM25 deixou de fora.  
No entanto, é fraco na avaliação de evidências diretas, portanto não deve ser usado isoladamente.
```
## Vantagens

- Mesmo que a expressão seja diferente, encontra.
- É forte em conteúdo explicativo de documentos.
- É fácil inserir o chunk bruto como está.
- Pode servir como fallback quando o BM25 retorna 0 resultados.

## Desvantagens

- O julgamento da API exata é fraco.
- Pode misturar diferenças entre as versões Godot 3/Godot 4.
- Pode misturar contextos 2D/3D.
- É difícil explicar por que esse resultado foi obtido.
- No `api_mapping` há um grande risco de falsos positivos.

## Julgamento
```text
Uso exclusivo proibido  
Usado para complementar candidatos BM25
```
