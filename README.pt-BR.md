<!-- multilingual-docs: source=README.md lang=pt-BR hash=922eb1c9f8975c4bd3e384d0199da658054730beedb01acd172bfccd8c55a592 -->

# Idea World Lab

[Coreano](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar o `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Eu queria implementar cenas que eu gostaria de experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que expliquem, corrijam e transformem código Godot. No final, com base nessa experiência e nas ferramentas, quero também criar o `idea_world` que desejo.

Portanto, este repositório se assemelha a um `idea_world_lab`. Não é apenas um local para deixar ideias surgirem, mas um espaço de trabalho onde registro experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelos e direções de desenvolvimento de jogos necessários para construir o `idea_world`.

Entretanto, não é um repositório que deve parecer um produto finalizado. Inclui experimentos fracassados e decisões vacilantes, servindo como um registro de como eu penso e faço ajustes.

## Natureza do Projeto

Este projeto não quer terminar como um exemplo de RAG que simplesmente copia a documentação do Godot. Ele registra um fluxo de produção que coleta material baseado na documentação oficial, preserva o texto original, separa funções de tabela, combina evidências, adiciona validadores e verifica falhas com depuradores.

A documentação oficial do Godot e os assets externos no repositório seguem a licença original e são devidamente indicados. As reflexões, diagramas, capturas de tela, fluxos de validação, ordem das explicações e registros de design de ferramentas são trabalhos criados diretamente por mim.

Este projeto não busca monopolizar o conceito abstrato de RAG. Dentro do ecossistema de código aberto, queremos aprender e compartilhar, mas deixar claro a origem e o contexto das falhas e dos fluxos de design que experimentei.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O Jogo que Eu Originalmente Queria Criar

O primeiro jogo que imaginei foi uma simulação de agricultura familiar. Queria reproduzir a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente, dentro de um jogo.

Agora, em vez de focar na produção do jogo em si, estou primeiro criando modelos e ferramentas Godot para fazer esse jogo melhor. Não é que a direção tenha desaparecido; ela se expandiu para trabalhos de base necessários para criar o jogo.

## Interesses Atuais

- Coleta da documentação oficial do Godot e conversão para JSONL  
- Organização de evidências para migração do Godot 3 → Godot 4  
- Projeto de dataset para explicação/transformação de código Godot  
- Experimentos com fluxos de chamada de Retriever, Validator e LLM  
- Criação de ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos no futuro

## Desenvolvimento/Automação de Fluxo

- **LLM**: Experimento baseado no Qwen 3.6 35B. Verificando fluxo de classificação de documentos Godot, explicação de código e geração de dados de migração.
- **Revisão de PR com IA**: Separado do GitHub App CodeRabbit, trazendo o workflow do qwen-code e personalizando para deixar comentários nas PRs.
- **API de Revisão de PR com IA**: Inicialmente interrompido por questões de custo, mas agora reativado usando o caminho gratuito do OpenRouter com openai/gpt-oss-120b:free.
- **CI Estático**: GitHub Actions + ESLint
- **Pontuação de Código**: Avaliação automática CodeFactor de A a F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diário de Desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 10 de julho de 2026

- Conduzimos a coleta de conversão de documentos oficiais JSONL de 1 180 para 1 230 usando o **Markdown → JSONL Converter**.  
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar.  
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e estabelecemos os seguintes critérios.

**Critérios de estrutura de documentos:**  
- O documento em coreano será a referência.  
- Documentos em outros idiomas ficarão em `docs/<idioma>/...`.  
- Caminhos que antes estavam diretamente sob `docs/` serão considerados documentos coreanos e movidos para `docs/ko/...`.  
- O código de idioma deve seguir padrões (ex.: `ja`, `zh`, `pt-BR`) e não códigos arbitrários como `jp` ou `ch`.  
- O `README.md` na raiz permanece como documento raiz.  
- Traduções do README também são tratadas a partir da raiz.  
- Alterações no `README.md` não devem ser propagadas erroneamente como alterações em arquivos dentro de `docs/`.  
- Pastas de idioma já existentes (`docs/en`, `docs/ja`, etc.) não devem ficar aninhadas como `docs/ko/en`.  
- Ao testar arquivos compactados, apenas `README` e `docs` são extraídos e refletidos.

**Critérios de links e caminhos:**  
- Links no README e dentro de `docs` são ajustados para o idioma de destino. Por exemplo, um link `docs/ko/...` no README coreano deve virar `docs/en/...` no README em inglês.  
- Caminhos relativos entre documentos dentro de `docs` também são convertidos conforme o idioma de destino.  
- Caminhos de imagens, subdiretórios e caminhos relativos não devem quebrar durante a tradução/sincronização.  
- Links de idioma no README devem permitir que o usuário perceba que está navegando ou alternando para a versão no idioma correspondente.

**Critérios de sincronização automática:**  
- Quando um arquivo é adicionado em `docs/ko`, arquivos correspondentes são criados nos demais idiomas.  
- Quando um arquivo é removido de `docs/ko`, os arquivos correspondentes são removidos nos demais idiomas.  
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação.  
- Não traduzimos tudo do zero a cada execução.  
- Arquivos/idiomas que já foram traduzidos com sucesso não são retrabalhados.  
- Falhas não removem os artefatos já bem‑sucedidos.  
- Apenas os arquivos falhos são removidos e recriados na próxima execução.  
- Comparações de contagem de arquivos ou arquivos de versão simples evitam recriar pastas de idioma que já estejam corretas.  
- Arquivos de versão devem ser simples (`v1` ou um número), não JSON/hashes complexos.

**Critérios de processamento de tradução:**  
- As traduções são testadas com a API real.  
- Não usamos “mock” para indicar sucesso.  
- Definimos o tamanho dos chunks com base nos limites de contexto/saída da API.  
- Priorizamos truncar a saída para que não ultrapasse `max_tokens`, mesmo que isso signifique cortar antes do limite de entrada.  
- Cada chunk é verificado imediatamente após a tradução.  
- Áreas que falham na verificação são enfileiradas.  
- Apenas os chunks enfileirados têm sua profundidade aumentada, são subdivididos e re‑traduzidos/re‑verificados.  
- Evitamos a estratégia de verificar tudo apenas uma vez ao final.

**Critérios de verificação:**  
- Confirmar que nenhum texto em coreano permaneceu na tradução.  
- Verificar se espaços em branco foram preservados.  
- Garantir que a estrutura Markdown foi mantida.  
- Checar se fences de código, links, imagens e headings permanecem intactos.  
- Para idiomas como chinês, que podem encurtar, não usamos apenas comparação de comprimento.  
- Revisar o artefato final para garantir que não há partes estranhas em relação ao original.

**Critérios de registro de falhas:**  
- Diferenciar falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length` ou respostas vazias.  
- Logar cabeçalhos de resposta, corpo, tempo de resposta, modelo, tamanho da entrada e uso de tokens.  
- Garantir que uma única falha não interrompa todo o pipeline nem apague artefatos.  
- Se falhas se repetirem, analisar a causa primeiro.

**Critérios de uso da API NVIDIA:**  
- O pipeline de tradução será testado com a API da NVIDIA.  
- `gpt-oss-120b` aceita até 128 k de contexto, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens.  
- Mesmo que possamos enviar grandes entradas, a limitação de saída pode truncar a tradução; portanto, usamos 4 096 tokens como limite de saída ao definir os chunks.  
- Tentamos até 40 chamadas por minuto; em caso de erro, aplicamos política de espera/re‑tentativa.

**Critérios de hard‑coding:**  
- Utilizamos regras estruturais como `docs/<idioma>`, marcadores, expressões regulares de links e parsing de fences de código.  
- Não alteramos ou removemos palavras arbitrariamente.  
- Não removemos `example.com` arbitrariamente.  
- Não registramos cada arquivo de documento individualmente por caminho.  
- Não forçamos substituições de expressões ou palavras específicas.

**Critérios operacionais:**  
- Revisar tanto GitHub Actions quanto runners auto‑hospedados em Mac.  
- Mesmo em execução local no Mac, o fluxo deve concluir com commit/push automático.  
- Fornecer visualização de progresso semelhante ao GitHub Actions.  
- Logs devem indicar quais idiomas/arquivos/chunks estão em processamento.  
- Registrar nome da branch, URL da execução, causa da falha e progresso atual de forma clara.

**Além da tradução, encontrei um documento interessante recentemente.**

- Verifiquei o **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.  
- É possível chamar a API com `curl` sem chave e receber respostas de texto, além de gerar imagens.  
- Parece ser um bom ponto de partida para experimentos leves sem preocupação de cobrança.  
- Já fiz algo divertido com isso e pretendo usar mais antes de publicar.

- Refatorei a estrutura de slots JSONL da **`Qwen Validation Debugger`**:  
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3 e Godot 4.  
  - Em vez de criar JSONL separados para `api_mapping` e `label_prototypes` (Godot 3 vs 4), agora incluímos ambos nos mesmos arquivos, gerando um JSONL de referência de conversão `3 → 4`.  
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é **“sim”** para código Godot 3 e **“não”** para código Godot 4.  
  - Para JSONL de conversão irrelevante, o valor esperado é **“não”** tanto para Godot 3 quanto para Godot 4.  
- Retrospectiva: **[docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)**.

### 8 de julho de 2026

- Conduzimos a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e discutimos filosofia de IA, astronomia e várias hipóteses, sentindo que minha mente se expandiu bastante
- Em conversa com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei aprendizado de IA e aprendizado humano lado a lado
  - O processo de um bebê aprendendo o mundo pelos sentidos (visão, audição, olfato etc.) parece um SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como um DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e atributos diferentes
  - O declínio de memória ou demência na velhice pode ser comparado à alucinação de IA, e diário/leituras/compreensão de contexto lembram aprendizado contínuo e correção de memória humana
- Verifiquei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser bem compreendido e usado por agentes de codificação de IA
- À medida que o README cresce, concluí que a revisão de PR do Qwen pode ficar presa lendo o corpo do README e não captar o contexto real do código
- Alterei o workflow de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger`, continuando a partir do 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu uma ideia: e se eu publicasse minhas retrospectivas, registros de falhas e processos de pensamento como sites em 9 idiomas no Vercel?
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como nota de ideia
- Conduzimos a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 040 para 1 074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Conduzimos a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 950 para 1 040 itens
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando a partir do 10
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limites de uso e tempo de processamento longo nos forçaram a mudar para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebemos respostas vazias, então a implantação foi temporariamente adiada
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- No dia 4 de julho, após aplicar uma licença rígida, passei a noite sem conseguir descansar; organizei meus pensamentos
- Criei `idea_world` como um repositório de hobby, mas sinto que avisos fortes não combinam com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre mim mesmo
- Conduzimos a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 850 para 950 itens
- A maioria dos modelos de endpoint gratuito da NVIDIA tem um limite de `max_tokens` em torno de 4 096, o que restringe o pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz se aplica ao meu trabalho original; a documentação Godot e assets externos mantêm suas licenças originais, com aviso separado em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição e avisos a partir de 5 de julho
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Inspirado no fluxo de tradução da documentação oficial do GitHub, posicionei links de README em 9 idiomas como candidatos temporários
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funciona razoavelmente bem para quatro idiomas; expandir para os nove requer mais testes
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via Instagram Reels, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, há 78 endpoints gratuitos listados no filtro “Free Endpoint”
  - É necessário confirmar o escopo real de oferta gratuita, limites de chamadas e condições de uso por modelo
  - Avaliarei como integrar isso ao fluxo de documentação e processamento de dados do Godot
- Como há muita documentação acumulada, planejamos construir um sistema de tradução automática
  - Primeiro, precisamos definir um fluxo para organizar documentos oficiais, retrospectivas e especificações em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelo gratuito da NVIDIA já funciona parcialmente via segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado, embora traduções e sincronizações ainda levem tempo considerável
- Conduzimos a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 737 para 850 itens
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei até o item 10 de 50 testes
  - No item 1, detectei um caso em que o `docs_chunks` julgava como “sim” uma alternativa de explicação de código usada como evidência
  - Nos itens 3, 4 e 7, a justificativa de migração de Godot 3 aparecia como “sim” também em código já convertido para Godot 4
  - No item 8, um candidato `docs_chunks` de tema semelhante era aceito como “sim” apesar de divergir do comportamento real do código
  - Em vez de bloquear strings específicas, estamos refinando o prompt de validação para que ele avalie com mais precisão a relação entre o código atual e as candidatas JSONL
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/pt-BR/retrospectives/2026-07-03.md)

### 2 de julho de 2026

- Nenhuma retrospectiva separada
- Convertemos a documentação oficial de Markdown → JSONL de 655 para 737 itens usando o Markdown → JSONL Converter
- Por enquanto, pretendo publicar apenas registros curtos de coleta diária, em vez de grandes implementações
- A coleta ocorre somente quando o RunPod está em execução

</details>

<details>
<summary>Junho de 2026</summary>

### 30 de junho de 2026

- Como era temporada de Copa do Mundo, assisti aos jogos e não consegui dormir bem, portanto não consegui trabalhar muito
- A conversão de Markdown → JSONL em `localhost:8501` está atualmente em cerca de 655 itens
- Hoje concentrei-me em criar e refinar rapidamente uma ferramenta de depuração de testes de validação, em vez de grandes coletas/treinamentos
- Definimos a estratégia da ferramenta de depuração de testes de validação e implementamos a ferramenta web separada `Qwen Validation Debugger`
  - O caminho de execução é `tools/qwen-validation-debugger`
  - O comando local é `npm run validation-debug:debug`
  - O endereço padrão é `http://127.0.0.1:8520/`
- Em 28 de junho, usei o chatbot Qwen para gerar manualmente trechos de código Godot e JSONL e fiz a validação “sim”/“não” à mão
  - Esse método provou ser viável, mas à medida que os itens aumentam, a cópia/colagem e a comparação de resultados se tornam excessivas
  - Em particular, é necessário testar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`; se for sintaxe comum são 6 slots, se houver separação por versão são 12 slots, tornando a gestão manual rapidamente complexa
- A ferramenta carrega como amostra 50 itens de teste Godot e, para cada item, o Qwen rotula se é sintaxe comum ou separação Godot 3/4
  - Se for sintaxe comum, gera um único código comum
  - Se houver diferença de versão, gera código Godot 3 e código Godot 4 separadamente
  - Em seguida, compõe automaticamente os slots JSONL por tabela
- Reafirmamos que não podemos agrupar `docs_chunks`, `api_mapping` e `label_prototypes` apenas como “sim/não”
  - `docs_chunks` serve como base de explicação de código, portanto, se corresponder ao código, a resposta é “sim”
  - `api_mapping` e `label_prototypes` são bases de migração; frequentemente, códigos já aplicados ao Godot 4 ou sintaxe comum recebem “não”
  - Por isso, dividimos os nomes dos slots em `Base de Explicação`, `Explicação Irrelevante`, `Conversão Necessária`, `Já Aplicado`, `Comum/Desnecessário`, `Conversão Irrelevante`
- A maior mudança ao criar a ferramenta foi separar o `Código Base de Geração JSONL` do `Código Alvo de Validação`
  - Inicialmente, JSONL gerado a partir de código Godot 3 era validado apenas contra código Godot 3, e o de Godot 4 apenas contra Godot 4
  - Contudo, precisamos também verificar se um JSONL baseado em Godot 3 gera “não” quando aplicado ao código Godot 4
  - Assim, adicionamos botões separados `Validação Código Godot 3` e `Validação Código Godot 4` para cada slot, armazenando os resultados individualmente
- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante
  - Antes, eu precisava solicitar a cada vez ao Qwen o código e o JSONL, colar no prompt, validar e comparar mentalmente a resposta esperada
  - Agora, seleção de itens, rotulação, geração de código, geração de JSONL, validação cruzada Godot 3/4 e visualização de prompt/resposta bruta acontecem em uma única tela
  - Mais importante que rapidez é não confundir quais critérios foram usados e em qual código a validação ocorreu
  - Ao repetir 50 itens de teste, a carga cognitiva diminui, permitindo identificar padrões de falha mais rapidamente
- Com a ferramenta, é possível ver diretamente na tela:
  - Qual prompt foi enviado
  - Em que ordem a geração/validação em lote de JSONL foi chamada
  - Como o prompt de validação e o prompt de solicitação são estruturados
  - As respostas esperadas são fixadas de acordo com a rotulação e o tipo de slot, evitando confusão entre “sim”/“não”
  - Os resultados aparecem imediatamente por slot, facilitando a identificação rápida de combinações de código/JSONL que falharam
  - Mesmo que a falha seja causada por um prompt, o prompt usado permanece visível, facilitando ajustes posteriores
- Como a ferramenta já está razoavelmente desenvolvida, pretendo reduzir o ritmo, focando em refinar lentamente os critérios de validação ao invés de aumentar a quantidade de forma forçada
- Documento de registro: [Estratégia e Registro de Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, em vez de um design definitivo, reunimos os prós e contras de cada método de busca obtidos via ChatGPT e respostas de fluxo `sim`/`não` como material de avaliação
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens de cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas `sim` e `não` se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como justificativa direta para o trecho de código
  - Como o trabalho está sendo feito manualmente, a quantidade real de testes é muito maior do que o esperado
  - Criamos 50 itens de teste para Godot, e cada item requer verificação nas três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Para funções/sintaxe comuns, criamos um trecho de código Godot, geramos dados esperados `sim`/`não` para as três tabelas, e então inserimos prompt + código de teste + 6 dados para observar como o padrão de resposta varia
  - Se a função não for comum, precisamos criar códigos separados para Godot 3 e Godot 4, dobrando efetivamente a carga de trabalho
  - Para resumir os resultados posteriormente em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de todos os casos
  - Concluímos que terminar os 50 itens em um único dia é inviável; portanto, hoje reduzimos a meta para **5 itens**
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de respostas `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado para Godot 3 e o gerado para Godot 4
  - Em códigos com diferenças de versão, o JSONL de Godot 3 pode gerar `sim` ao validar código de Godot 4 devido a strings comuns ou justificativas de migração, e vice‑versa, quando strings de origem/alvo se misturam, o resultado pode ficar ambíguo
  - Portanto, nos próximos testes, não verificaremos apenas se as 6 respostas são `sim`/`não`; primeiro distinguiremos se a questão é sintaxe comum ou diferença de versão, e então registraremos respostas brutas separando **versão de geração do JSONL** e **versão do código avaliado**
  - Esse processo revela que não basta apenas ajustar o prompt de validação; também precisamos mudar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao criar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, justificativas exclusivas de Godot 3, justificativas exclusivas de Godot 4 e justificativas de migração bidirecional
  - Enquanto isso, a conversão de Markdown da documentação oficial para JSONL continua; até hoje, cerca de 600 dos 1.570 documentos Markdown foram convertidos
  - Registro de testes: [Checklist de teste de correspondência de evidência JSONL de código Godot Qwen](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória de alternativas de busca Retriever no ChatGPT](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, percebi que a consistência geral do documento estava insuficiente  
  - Em vez de apenas acrescentar conteúdo, concluí que era necessário um novo documento, reorganizado até o dia 27, sobre o mesmo tema  
  - Por isso criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- O documento inicial do dia 27 continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui  
  - Usei o feedback do PR para redefinir a direção do documento  
  - Modifiquei para que, a partir de `# <caminho relativo>` expandido, fosse especificado exatamente em qual linha de qual arquivo o AST Parser recebe a entrada  
  - Como em `player.gd` (E020‑E034), organizei o fluxo com base em intervalos reais de linhas, mostrando como trechos do texto são encaminhados para a busca do Retriever e para a avaliação do LLM  
  - O caminho do arquivo serve apenas para rastreamento; a busca do Retriever recebe apenas o `chunkText` do trecho de código/texto  
- `docs_chunks`, `api_mapping` e `label_prototypes` são tratados da mesma forma, sem tratamento especial, e o LLM valida novamente as candidatas encontradas  
- O objetivo do trabalho de hoje foi fixar, por meio de documentação, como a entrada e a saída se conectam em cada ponto, evitando que a IA altere intervalos arbitrariamente ou descreva apenas estruturas abstratas antes da implementação real  
  - Roteiro: [Fluxo de rastreamento de linhas do input de código até o AST e o Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- Para validar o fluxo documentado, implementei a ferramenta web **Source Flow Debugger**  
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspecionar diretamente a entrada de um projeto Godot  
  - O input do projeto, expandido por `# <caminho relativo>`, é dividido novamente por arquivo; arquivos `.gd` são transformados em chunks de tipo AST, enquanto `.godot` e `.tscn` são convertidos em chunks diretos  
  - Testei com um pequeno projeto Godot e obtive a divisão em `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Arquivos de documentação como o [README.md](README.md) são excluídos no modo *source‑analysis* e a exclusão, bem como o motivo, permanecem visíveis na tela  
- Adicionei UI de depuração por chunk  
  - Sob cada chunk, posicionei botões **docs_chunks busca**, **api_mapping busca**, **label_prototypes busca** e **Validate JSONL**  
  - Em vez de usar uma caixa de seleção global, a busca por tabela ocorre imediatamente abaixo do chunk atual  
  - A entrada para o Retriever exibe apenas `{ "chunkText": "..." }`, omitindo caminho do arquivo, número da linha e prompt  
  - A validação Qwen é usada somente na etapa `prompt + chunkText + retrieved JSONL`  
- Corrigi problemas descobertos ao usar o depurador web  
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página  
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador dispara ao limpar o valor do input de upload no clique  
  - Para evitar que scripts JS antigos permaneçam, adicionei o cabeçalho `cache-control: no-store` nas respostas de arquivos estáticos  
  - No caminho de busca PostgreSQL, protegi a chamada `client.end()` para garantir que a limpeza ocorra mesmo se a criação/conexão do cliente falhar  
- Documentei o resultado da implementação com capturas de tela em um documento separado  
  - Registro da implementação: [Source Flow Debugger implementação registro](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - Captura: [Tela de análise Godot do Source Flow Debugger](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)  
- Até o momento, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados  
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`  
  - Também precisamos definir, na etapa de validação Qwen, como determinar se o JSONL retornado está realmente relacionado ao chunk atual e quando descartá‑lo  
- Antes de integrar a busca no DB, experimentei prompts de correspondência de evidência com GPT, usando chunks de Godot de demonstração e JSONL relevantes ou irrelevantes  
  - Inicialmente perguntei algo como “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas Sim/Não”, mas tanto JSONL relevantes quanto irrelevantes retornavam “Sim”  
  - Depois restrinquei a condição: pelo menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` deve coincidir exatamente com a string **SOURCE_CODE** ou chamada de API no código para que a resposta seja “Sim”  
  - Evitamos que a similaridade semântica ampla ou o conhecimento prévio do LLM sobre Godot influenciem; o modelo deve olhar apenas para a evidência textual presente no JSONL. Assim, JSONL relevantes recebem “Sim” e os irrelevantes “Não”  
  - Essa experiência mostrou que, após a busca no DB, a etapa de validação Qwen deve primeiro checar: “Existe uma evidência textual no JSONL que corresponde exatamente ao chunk atual?” e não apenas uma similaridade plausível  
  - Diário de observação: [Seleção de repositório de teste baseada no status de coleta de JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - Diário de observação: [Prompt de correspondência de evidência JSONL](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)  
- Amanhã pretendo criar vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, e testar repetidamente como o Qwen decide “Sim” ou “Não” com base nas evidências  

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que leva prompts e código‑fonte ao AST Parser  
  - O prompt não é analisado pela gramática AST, mas separado para indicar a intenção da análise e orientar a busca do Retriever/LLM  
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e hash original como metadados de origem  
  - O Retriever deve buscar no banco vetorial usando APIs, símbolos, identificadores e palavras‑chave de intenção extraídas do trecho de código, e não pelo caminho do arquivo  
  - O documento escrito hoje precisa ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto  
  - Roteiro: [Fluxo que encaminha a entrada de código‑fonte para a análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot  
  - `docs_chunks` é usado no fluxo de geração de explicações de código. Busca trechos da documentação oficial com base em fragmentos de AST/código e prompts, descarta evidências irrelevantes e cria JSONL de explicações.  
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.  
  - `label_prototypes` guarda padrões de conversão para casos em que não só o nome mudou, mas também a forma de uso da função, a composição de argumentos e o padrão de chamada.  
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e invocando o Qwen 3.6 sob demanda  
  - A documentação Markdown oficial é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/padrões) e salva em JSONL.  
  - Resultados de busca do Retriever, validações do LLM e aprovações do Validator são armazenados em fluxo JSONL/score DB.  
  - Ainda não defini colunas, agregações ou rótulos da score DB; por enquanto, ela serve apenas como repositório de resultados preliminares antes da classificação do sistema de arquivos.  
  - Futuramente, usaremos o sistema de arquivos classificado como base para projetar SFT e DPO.  
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3000 caracteres do Markdown; corrigi para que todo o documento fosse transmitido.  
  - Esse episódio reforçou que a documentação não é apenas registro, mas parte da verificação do comportamento real do código.  
  - Durante a conversão Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e a execução continuou.  
  - Após a reinicialização, o arquivo em processamento voltou ao status `pending`; ao retomar, o app reutilizou os resultados de classificação existentes e continuou a partir do mesmo arquivo.  
  - Concluí que trabalhos de conversão longos precisam de alertas que indiquem cedo a indisponibilidade ou encerramento do servidor RunPod.  
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot  
  - Documentei como iniciar o contêiner `pgvector/pgvector:pg16` via Docker Compose.  
  - Alinhei a coluna `payload` do banco com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.  
  - Defini tabelas `docs_chunks`, `api_mapping`, `label_prototypes` e `ingest_reports`, além de índices para buscas por palavra‑chave/exata.  
  - Mantive a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.  
  - Documentação da configuração: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)  
- Registrei em retrospectiva o fluxo de conversão Markdown → JSONL e a preparação para inserção no DB local  
  - Em vez de inserir a documentação Markdown diretamente no DB, converto primeiro para JSONL intermediário, permitindo pré‑visualização e validação.  
  - Divido o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e organizo a estrutura para facilitar a carga no PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)  
- Documentei por que tornei o repositório privado novamente e minhas reflexões sobre a divulgação  
  - A insegurança quanto ao meu nível atual tornou a publicação desconfortável, mas acredito que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.  
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar à automação de revisões de PR via workflow do GitHub.  
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração no RunPod, adiei a automação de revisão de PR baseada em LLM para um futuro próximo.  
- O trabalho restante hoje será converter cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e carregá‑los no DB local  
  - A conversão de um único arquivo está levando mais tempo que o esperado, então ainda não sei se concluirei todos os 1 500 hoje.  
  - Até o momento, com base nos logs, processei 39 arquivos como `done` e 4 como `deferred`, totalizando 43 arquivos em aproximadamente 1 hora e 9 minutos.  
  - A velocidade média é de ~1,6 minutos por arquivo; para converter os 1 570 arquivos estimados, calculo cerca de 42 horas de processamento.  
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação a ser continuado posteriormente  
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.  
  - Em seguida, seguindo o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), testarei em pequeno escala o fluxo: script Python → parser de código fonte → AST Parser → Retriever → evidence JSONL → chamada à API Qwen 3.6.  
  - Pretendo observar periodicamente como o Qwen 3.6 responde com base nas evidências retornadas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura do Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo com que a referência geral ficasse instável
  - Decidi que devemos primeiro organizar toda a arquitetura como um todo e, só então, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Pretendo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini os critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a pergunta feita ao Qwen sobre a direção de implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, visualização de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter transformações de ASCII, caracteres Unicode confusos, caracteres de controle invisíveis, strings ofuscadas etc., precisamos pensar em como detectá‑los e normalizá‑los já na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado temporariamente

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje acordei muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/pós‑processamento do Godot RAG criadas em 17 de junho da linha de base
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catálogos/índices/mapeamentos foram excluídos
  - Scripts de rascunho de chunking/pós‑processamento/validação e o rascunho inicial de chat/index RAG também foram apagados
  - `work/godot_rag/` foi deixado vazio para que não seja usado como referência de saída incorreta
- Registrei o motivo da limpeza como retrospectiva
  - Julguei que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pela LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou gerou saídas subsequentes assumindo que já havia resposta antes da etapa terminar
  - Concluí que, quando a proveniência de criações da LLM, candidatos regex, bases da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores/classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - Validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda está grosseira
  - A distinção de proveniência entre criações da LLM e respostas verificadas é fraca
  - O design de prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise do original `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogos, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classes, migrações e tutoriais está estruturada em Markdown
  - De acordo com a estrutura da documentação oficial do Godot, devemos redesenhar qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir os critérios do relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que, apenas com pequenas instruções de Q&A, é difícil atender a solicitações de nível de projeto como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração do repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training` e `SWE-agent trajectory training`
  - Como casos de referência, organizei SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do LLM para Godot em imagens e texto
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e operação/re‑treinamento
  - O ponto chave é primeiro transformar o chatbot RAG de 1ª fase em um especialista em documentação do Godot e, usando‑o, rotular/processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final do rótulo ao LLM, a rotulagem e a validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulos, montagem/validação de JSONL, usando DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados a serem gerados em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei em nota separada o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o caminho desde a preparação do documento original `godot_docs_full.zip`, chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot, até a construção da infraestrutura de busca local
  - Combinei Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB para que o sistema decida os rótulos
  - Após estruturar os dados do GitHub, executei o julgador RAG e separei o papel do LLM para apenas auxiliar na geração de código/modificações, explicações e amostras de QA
  - No SFT inicial do Qwen 3.6, foquei em priorizar Godot 4, saída básica de GDScript e rejeição de APIs do Godot 3; depois, registrei a continuação para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre localhost, Naver, GitHub noreply etc.
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança para o remoto
  - O estado antes da reescrita foi guardado na branch local de backup `backup/before-author-email-rewrite-2026-06-17`
- Documentos de registro
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava rastrear a documentação oficial do Godot, converter projetos do GitHub para formatos `md` e `jsonl`, e usar um chatbot RAG para determinar se o projeto era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona ainda a documentação oficial retornada pelo RAG, o tamanho da entrada cresce, tornando mais importante projetar quais arquivos e trechos de documento devem ser selecionados, em vez de simplesmente acumular documentos
- Questionei o formato do conjunto de dados de perguntas/respostas
  - Uma solicitação como “crie um mapa” pode não se resumir a um único trecho de código de resposta
  - Na prática, são necessárias várias etapas de inferência: entender a estrutura do projeto, identificar assets, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, me pergunto se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar por chunks
  - Mesmo ao pedir “crie um mapa com Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, priorizar novamente os pesos de pré‑treinamento centrados em Python
  - Senti a necessidade de injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e quais julgamentos ele fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, quando necessário, não só a resposta final, mas também o fluxo de exploração e decisão nos dados de instrução
  - É preciso reforçar o design de prompts, tags, filtros e critérios de dados preferenciais para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento depois de muito tempo
  - Enquanto queria deixar apenas registros perfeitos, acabei adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos ~10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimento para reduzir custos do RunPod colocando um modelo da série Qwen no PC local
  - Tentei rodar um modelo 9B no WSL em um ambiente RTX 3060
  - Porém a velocidade da conexão de rede e a latência eram problemáticas; antes mesmo de gerar a resposta, a fase de raciocínio levava mais de 5 min, então interrompi o experimento local
- Investigação de como coletar datasets para treinamento de modelo especializado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) no Hugging Face
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Percebi que, ao usar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, é possível filtrar versões mesmo em linguagens menos populares que não possuem arquivos de dependência baseados em JSON
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning usando a linguagem de programação clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são problemas distintos
- Perguntei ao coach da SSAFY como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando se assemelha mais a um dataset de código bruto do que a um dataset de Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta usando um LLM e convertê‑los em um dataset de instruções, em vez de inserir o código bruto diretamente
  - Sem esse passo, o modelo tenderia a responder a solicitações como “desenhe um mapa” usando respostas centradas em Python, que foram muito treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maioria dos exemplos é focada em Python, então não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”; concluí que, devido ao grande peso do Python nos modelos, inserir claramente o contexto “Godot” na pergunta aumenta a chance de resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, ao invés de injetar todo o conteúdo no modelo, pode ser mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar os dados necessários
  - Re‑indexar documentos massivos é caro e demorado; portanto, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Projetando a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de dataset de perguntas/respostas → treinamento do modelo`
  - Contudo, percebi que para filtrar e gerar respostas corretas é preciso entender bem as mudanças de Godot 3 para 4
  - Caso contrário, código de Godot 3, código Python ou APIs antigas poderiam se misturar nos dados de resposta, então reavaliamos a arquitetura
- Estrutura proposta: colocar um chatbot RAG baseado em documentação oficial na frente para classificar e converter versões Godot 3/4
  - Crawlear a documentação oficial de migração de Godot e a documentação de Godot 4, usar o chatbot RAG para determinar se os dados coletados são de Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam transformados em dataset de instruções
- Obtive insights adicionais sobre treinamento SFT/DPO via ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4, rejeição/correção de API Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência onde “resposta ruim = resposta contendo código Godot 3” e “resposta boa = resposta contendo apenas código puro Godot 4”
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para crawlear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Crawlei e documentei quase 1 500 páginas, incluindo a documentação oficial do Godot 4, guias de migração 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total que um modelo pode manejar
- Consultei novamente o veterano da universidade sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Recomendaram processar coleta, pré‑processamento e pós‑processamento de dados quase em tempo real, enquanto o treinamento deve ser batch‑oriented
  - Decidimos adotar um processamento em lote baseado em métricas, disparando RL ou fine‑tuning quando o dataset atingir um tamanho específico
  - Como o custo de re‑indexação não pode ser eliminado totalmente, a estabilidade do pipeline de coleta e preparação de dados é mais crítica que a latência de treinamento
- Direção geral consolidada
  - Crawlear a documentação oficial e montar uma base de conhecimento RAG focada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Filtrar inicialmente usando as configurações `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Usar o chatbot RAG para determinar se o conteúdo é Godot 3 ou 4, se usa APIs antigas e se é adequado para Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados como Godot 4
  - Treinar um modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “completos”, acabei não registrando o processo
  - Percebi que experimentos falhos, pontos de bloqueio e mudanças de decisão são registros valiosos para orientar os próximos passos
  - A partir de agora, ao invés de buscar apenas resultados perfeitos, vou continuar registrando fluxos de tentativa e decisão para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então será usado como suporte para que o Codex verifique e interprete diretamente as imagens dos assets  
  - O Codex salvará em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, finalidade, duplicidade e observações, tudo em inglês  
  - Planejamos que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir o PNG diretamente  
- No Qwen, investigamos candidatos a Reddit MCP via `web-search-mcp` e adicionamos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Experimento para anexar o fluxo de busca/investigação do Reddit ao MCP, facilitando a localização de casos da comunidade ou material de solução de problemas relacionados ao Godot  
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo  
  - Avaliaremos se pode servir de guia para simplificar a configuração de execução do modelo em GPUs/servidores locais  
- Avaliamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) como candidato a fine‑tuning/treinamento  
  - Caso, no futuro, seja necessário adaptar ou ajustar o modelo a partir de padrões de trabalho ou falhas no Godot, testaremos essa ferramenta  
- O `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp  
  - No llama.cpp, a chamada de ferramentas do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`  
  - No vLLM a chamada de ferramentas tem maior probabilidade de funcionar, mas nos testes atuais nenhum dos dois conduziu a correções de código estáveis  
  - A combinação atual de modelo/serviço mostrou dificuldade em captar o contexto geral do projeto e corrigir problemas; porém, decidimos encará‑lo como tarefa de fine‑tuning/alinhamento de ambiente, não como desistência  
  - O objetivo é transformar o Qwen de uma ferramenta de apoio limitada em um agente de codificação capaz de efetuar correções reais de código  
- Investigaremos mais insights sobre o AlphaEvolve mencionado pelo coach e decidiremos se o incorporamos ao fluxo de experimentação/otimização do projeto  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

### 1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa  
  - O trabalho prático de hoje consistiu em rodar o Godot e observar o estado do mapa  
  - O modelo não conseguiu interpretar de forma confiável as imagens e a tela, dificultando a avaliação de melhorias no mapa  
- Customização do MCP de pesquisa web em repositório privado  
  - Ajustamos o `web-search-mcp` para atender ao fluxo de busca e à saída desejada  
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração  
- Teste comparativo entre Qwen Code, Codex e OpenCode  
  - Qwen Code repete respostas e tenta refazer planos com frequência  
  - Codex e OpenCode mostraram limitações na compreensão do contexto Godot e na interpretação de imagens  
  - Algumas ferramentas falham ao montar um plano, e sub‑agentes de pesquisa acabam acessando o sistema de arquivos de forma inesperada, quebrando o fluxo  
- Experimento com modelo especializado para Godot  
  - Utilizamos o modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` no RunPod  
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot; por isso testamos um modelo especializado  
  - Contudo, esse modelo tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado  
- Reflexão sobre o uso de ferramentas de IA  
  - Sem ajuste fino, Qwen Code parece repetir problemas independentemente do modelo usado  
  - O trabalho no Godot só pode ser considerado concluído com validação visual da execução  
  - Senti que essa área não combina bem comigo  
  - Decidi que, a partir de amanhã, reunirei os padrões de trabalho necessários no Godot e tentarei fine‑tuning  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)  
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code  
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do repositório original `qwen-code` ao branch `test/ci-verify`  
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão  
  - Verificamos a configuração de GitHub Actions para revisão de PRs do Qwen, triagem de issues e bot de follow‑up  
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual  
- Documentação da integração da API Qwen auto‑hospedada no RunPod  
  - Secrets necessários: `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo  
- Limpeza de CI  
  - Removemos verificações de SDK Python e workflow de testes E2E que pressupõem a estrutura original do Qwen Code  
  - Nosso projeto não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`; manter o CI original causaria falhas  
  - O “Idea World CI” foi simplificado para `npm ci` + `npm run lint`, adequado ao repositório atual  
  - No PR #3, após sucesso nas verificações de lint e execução manual da revisão de PR do Qwen, concluímos o squash merge  
- Investigação do MCP de pesquisa web  
  - Identificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`  
  - Referência: https://github.com/mrkrsl/web-search-mcp  
  - Planejamos forkar e customizar o formato de resultados e o fluxo do Qwen Code no futuro  
- Problemas encontrados ao usar o modelo Qwen 3.6  
  - Interpretamos erroneamente a necessidade de copiar arquivos `.qwen` como se fosse apenas sincronizar o workflow `.github`  
  - Constatamos que, quanto mais simples a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro  
  - A capacidade de buscar resultados na web melhorou, mas ainda requer validação separada para interpretar esses resultados no contexto de tarefas de código  
- Após as 14h, falha de conexão à internet interrompeu o servidor Qwen no RunPod, pausando as validações automáticas adicionais  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-29.md](docs/pt-BR/retrospectives/2026-05-29.md)

### 28 de maio de 2026

- Criação do projeto
- Organização do conceito do jogo de agricultura
- Coleta e download de assets do jogo concluídos (132 PNG)
  - Clone do repositório GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fonte: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licença Gratuita)
  - Classificação dos assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponíveis para uso comercial
- Configuração do pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migração do ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Correção do bug `fail_level` do reviewdog (`errors` → `error`)
  - Revisão de PR pelo CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
  - Integração com CodeFactor concluída — avaliação automática da pontuação do código (A~F)
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (auto-hospedado no RunPod)
- LLM: desenvolvimento com Qwen 3.6 35B (RunPod)
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-28.md](docs/pt-BR/retrospectives/2026-05-28.md)

</details>

## Estrutura dos assets
```
assets/
├── characters/    - personagens, sprites de animais
├── tiles/         - tileset (solo, água, edifícios, ambiente)
├── objects/       - móveis, culturas, árvores, ferramentas
├── ui/            - botões, caixas de diálogo, ícones, cursor do mouse
├── music/         - BGM (não organizado)
└── sfx/           - efeitos sonoros (não organizado)
```
## Preparação de Dados RAG da Documentação Oficial do Godot

Para treinar o detector Godot 3/4 e, futuramente, um modelo de codificação Godot baseado em Qwen, construímos dados RAG separados baseados na documentação oficial. O objetivo é que o LLM não decida rótulos arbitrariamente, mas crie candidatos de rótulo a partir de trechos de evidência e regras do sistema extraídos da documentação oficial, deixando ao LLM apenas a tarefa de auxiliar na explicação, correção de código e geração de dados de treinamento.

Os documentos relacionados são reunidos nos seguintes locais:

- [docs/README.md](docs/pt-BR/README.md): índice do diretório de documentos
- `docs/research-notes/`: notas de design e estrutura de geração de dados
- `docs/roadmaps/`: roadmap completo de desenvolvimento
- `docs/retrospectives/`: retrospectivas por data
- `work/godot_rag/`: atualmente vazio. Os artefatos de chunking/post‑processamento RAG foram removidos
- `outputs/godot_docs_full/`: resultados do rastreamento da documentação oficial do Godot

Retrospectivas relacionadas:

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### Dados de Origem

A documentação original que será usada no RAG está no seguinte caminho.
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` é uma pasta de recuperação intermediária e não deve ser usada como dados de referência para RAG.

Verificação final da coleta:
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
O motivo de haver duas a mais é que os aliases de URL codificada de `@GDScript` e `@GlobalScope` foram coletados junto.

### Status do Chunking

Os artefatos de chunking/pós‑processamento/catálogo do RAG criados em 17 de junho foram removidos da linha de base em 18 de junho.

Escopo removido:
```text
v1 docs_chunks.jsonl  
v2 docs_chunks_v2.jsonl  
v3/v3.1 catalog/index/mapping produto  
chunking/pós-processamento/verificação script de rascunho  
rascunho inicial chat/index
```
Razão da remoção:
```text
Realizamos o chunking sem analisar suficientemente a estrutura da documentação original.  
Ao delegar o chunking e o pós‑processamento ao LLM, o julgamento intermediário ficou opaco.  
Alguns APIs foram tratados como MVP central ou codificados de forma rígida, o que fez o objetivo geral de RAG baseado em documentos vacilar.  
Como resultado, tornou‑se difícil validar separadamente a qualidade dos chunks, metadados e a confiabilidade do catálogo.
```
A próxima tarefa não é criar um novo chunk imediatamente, mas analisar primeiro a estrutura real do documento original em `outputs/godot_docs_full/pages`.
