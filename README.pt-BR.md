<!-- multilingual-docs: source=README.md lang=pt-BR hash=8d55b7fba3f3991face81fcc8e8688e7f229aa734777a993fdf3fc0472456ce0 -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Eu queria implementar cenas que eu desejava experimentar na vida real, como uma simulação de agricultura familiar, dentro de um jogo.

Agora esse processo se expandiu para entender melhor o Godot, criar ferramentas que explicam, corrigem e convertem código Godot. No final, quero usar essa experiência e essas ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório está mais próximo de um `idea_world_lab`. Não é apenas um local para deixar ideias surgirem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos que são necessárias para criar o `idea_world`.

Não se trata de um repositório que parece um produto finalizado. Inclui experimentos falhos e decisões vacilantes, servindo como registro de como eu pensei e corrigi as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo RAG que copia a documentação do Godot. Ele coleta material baseado na documentação oficial, preserva o texto original, separa funções de tabela, faz correspondência de evidências, adiciona validadores e registra fluxos de depuração para confirmar falhas.

A documentação oficial do Godot e os assets externos dentro do repositório seguem suas licenças originais e são devidamente notificadas. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem de explicação e registros de design de ferramentas são trabalhos criados por mim.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O jogo que eu originalmente queria fazer

O primeiro jogo que imaginei foi uma simulação de agricultura familiar. Queria reproduzir a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente, dentro de um jogo.

Agora estou criando primeiro modelos e ferramentas Godot para fazer esse jogo melhor, em vez de focar diretamente na produção do jogo. Não é que a direção tenha desaparecido, mas que o trabalho de base para criar o jogo se expandiu.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
- Projeto de dataset para explicação/conversão de código Godot
- Experimentos com fluxos de chamada de Retriever, Validator, LLM
- Criar ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos no futuro

## Fluxo de desenvolvimento/automação

- **LLM**: Experimento baseado no Qwen 3.6 35B. Verificando classificação de documentos Godot, explicação de código e geração de dados de migração
- **AI PR Review**: Separado do CodeRabbit GitHub App, importando o workflow qwen-code e customizando para o meu gosto, experimentando fluxo de comentários em PRs
- **AI PR Review API**: Inicialmente interrompido por custo, agora reaberto usando o caminho openai/gpt-oss-120b:free no tier gratuito do OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Pontuação de código**: Avaliação automática CodeFactor A~F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney

## Diário de desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção
- Link de implantação: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Atualmente usa o domínio padrão do Vercel; quando um domínio customizado for conectado, substituirei o link oficial no README
- Convertei a coleta de documentação oficial de Markdown → JSONL, aumentando o número de itens de 1230 para 1260
- No dia 11 introduzi um pipeline de tradução automática
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Concluímos a coleta de documentos oficiais JSONL com o **Markdown → JSONL Converter**, aumentando a quantidade de arquivos de 1 180 para 1 230.
- O pipeline de tradução multilíngue atrasou mais do que o esperado, confirmando que a estabilização pode levar bastante tempo.
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, durante o teste, estabeleci os seguintes critérios.

**Critérios de estrutura de documentos:**
- O documento em coreano serve como documento base.
- Documentos em outros idiomas ficam em `docs/<lang>/...`.
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos base em coreano e são movidos para `docs/ko/...`.
- Os códigos de idioma devem ser padrões, como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`.
- O `README.md` na raiz permanece como documento raiz.
- As traduções do README também são tratadas a partir da raiz.
- Evitar que alterações no `README.md` se propaguem erroneamente como alterações em arquivos dentro de `docs/`.
- Pastas de idioma já existentes, como `docs/en` ou `docs/ja`, não devem ficar aninhadas (ex.: `docs/ko/en`).
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças.

**Critérios de links e caminhos:**
- Links no README e dentro de `docs` são ajustados para o idioma de destino. Por exemplo, um link `docs/ko/...` no README coreano deve ser `docs/en/...` no README em inglês.
- Caminhos relativos entre documentos dentro de `docs` também são ajustados conforme o idioma de destino.
- Garanta que caminhos de imagens, links de subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização.
- Links de idioma no README devem permitir que o usuário perceba que está navegando ou alternando para o documento no idioma escolhido.

**Critérios de sincronização automática:**
- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas.
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas.
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação.
- Não traduza todo o conteúdo do zero a cada execução.
- Arquivos ou idiomas que já foram traduzidos com sucesso não são retraduzidos.
- Mesmo que ocorram falhas, não exclua os resultados já bem‑sucedidos.
- Remova apenas os arquivos que falharam e, na próxima execução, gere apenas esses novamente.
- Compare a quantidade de arquivos ou use um simples arquivo de versão para pular pastas de idioma que já estejam corretas.
- Arquivos de versão devem ser simples, como `v1` ou um número, em vez de JSON/ hashes complexos.

**Critérios de processamento de tradução:**
- Teste a tradução com a API real.
- Não use “mock” de sucesso.
- Defina o tamanho dos chunks com base nos limites de contexto/saída da API.
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens`, mesmo que o contexto de entrada seja maior.
- Verifique imediatamente após traduzir cada chunk.
- Chunks que falharem na verificação são enfileirados.
- Re‑traduza e re‑verifique apenas os chunks enfileirados, aumentando a profundidade para dividir ainda mais.
- Evite a estratégia de juntar todos os chunks e fazer uma única verificação ao final.

**Critérios de verificação:**
- Certifique‑se de que não restou texto em coreano na tradução.
- Verifique se os espaços em branco foram preservados.
- Garanta que a estrutura Markdown permaneça intacta.
- Preserve fences de código, links, imagens e headings.
- Não baseie a avaliação apenas em comparação de comprimento para idiomas que tendem a ficar mais curtos, como o chinês.
- Leia o resultado final e confirme que não há partes estranhas em relação ao original.

**Critérios de registro de falhas:**
- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo da resposta, tempo de execução, nome do modelo, tamanho da entrada e uso de tokens.
- Evite que uma única falha interrompa todo o pipeline ou cause perda de resultados.
- Se as falhas se repetirem, investigue a causa primeiro.

**Critérios de uso da API NVIDIA:**
- O pipeline de tradução será testado com a API NVIDIA.
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens.
- Mesmo que seja possível inserir grandes quantidades de texto, a saída pode ser truncada; portanto, baseie o chunk na restrição de 4 096 tokens de saída.
- Tente até 40 chamadas por minuto; em caso de erro, aplique política de espera/re‑tentativa.

**Critérios de hard‑coding:**
- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código.
- Não altere ou remova palavras arbitrariamente.
- Não remova `example.com` arbitrariamente.
- Não registre cada arquivo de documento individualmente por caminho.
- Não force substituições de expressões ou palavras específicas.

**Critérios operacionais:**
- Considere tanto GitHub Actions quanto runners auto‑hospedados em Mac.
- Quando executado em Mac, o fluxo deve concluir com commit/push automático.
- Permita visualização de progresso semelhante ao GitHub Actions.
- Registre em logs quais idiomas/arquivos/chunks estão em processamento.
- Anote claramente o nome da branch, URL da execução, causa da falha e progresso atual.

**Além da tradução, descobri um documento interessante recentemente.**

- Verifiquei o **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**
- É possível chamar a API com `curl` sem chave e ainda receber respostas de texto e gerar imagens.
- Parece uma boa forma de experimentar levemente, sem criar chave de API nem se preocupar com cobrança.
- Fiz um protótipo divertido com isso e pretendo usá‑lo mais antes de publicar.

- Reorganizei a estrutura de slots JSONL da **`Qwen Validation Debugger`**:
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3 e Godot 4.
  - Em vez de criar JSONL separados para `api_mapping` e `label_prototypes` (Godot 3 vs. Godot 4), incluí ambos os códigos em um único JSONL de conversão `3 → 4`.
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é **“sim”** para código Godot 3 e **“não”** para código Godot 4.
  - Para o JSONL de conversão irrelevante, o valor esperado é **“não”** tanto para Godot 3 quanto para Godot 4.
- Retrospectiva: **[docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)**

### 8 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, o que ampliou bastante minha perspectiva
- Em diálogo com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei o aprendizado de IA com o aprendizado humano:
  - O processo de um bebê aprender o mundo através de visão, audição, olfato etc. parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir eventos como IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e capacidades distintas
  - O declínio de memória ou demência na velhice pode ser comparado à alucinação de IA, e atividades como diário, leitura e compreensão de contexto são, para humanos, aprendizado contínuo e correção de memória
- Revisei rapidamente o material de referência compartilhado pelo colega do SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- Observei que, à medida que o README cresce, a revisão de PRs do Qwen pode ficar presa na leitura do corpo do README e perder o contexto real do código
- Modifiquei o workflow de revisão de PRs do Qwen para excluir `README.md` das entradas de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger`, continuando a partir do item 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu uma ideia: e se eu publicasse minhas retrospectivas, registros de falhas e processos de pensamento em um site multilíngue no estilo Vercel com 9 idiomas?
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como nota de ideia
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 040 para 1 074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do item 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 950 para 1 040 itens
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando a partir do item 10
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limitamos por cota e tempo de processamento, então migramos para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebemos respostas vazias, o que atrasou temporariamente a adoção
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após colocar uma licença rígida em 4 de julho, passei a noite sem conseguir descansar e organizei meus pensamentos
- Criei o repositório `idea_world` como um espaço de hobby, mas percebi que a forte advertência não combina com a natureza do repositório
- Decidi escrever uma retrospectiva como forma de auto‑reflexão
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 850 para 950 itens
- Os modelos de endpoint gratuitos da NVIDIA geralmente têm um limite de `max_tokens` em torno de 4 096, o que limitou nossos testes de pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação do Godot e assets externos mantêm suas licenças originais; adicionei avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a linguagem e focar em atribuição e avisos a partir de 5 de julho
- Em breve, farei uma grande limpeza de documentos, reunindo roadmap, retrospectivas, diários de observação e registros de implementação em um único documento
- Seguindo o fluxo de tradução da documentação oficial do GitHub, posicionei links de README em 9 idiomas como candidatos temporários:
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem com 4 idiomas; ampliar para os 9 requer mais testes
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via reels do Instagram, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No momento, há 78 endpoints gratuitos filtrados como “Free Endpoint”
  - É necessário confirmar o escopo real de oferta gratuita, limites de chamadas e condições de uso por modelo
  - Avaliarei como integrar isso ao fluxo de documentação e dados do Godot
- Como há muita documentação acumulada, planejo construir um sistema de tradução automática:
  - Primeiro, preciso definir um fluxo para organizar documentação oficial, retrospectivas e documentos de design em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelos gratuitos da NVIDIA já funciona parcialmente com segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado, embora a tradução e sincronização ainda demandem tempo considerável
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 737 para 850 itens
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei até o item 10 de 50 testes:
  - No item 1, o validador considerou como “sim” uma alternativa de explicação de código em `docs_chunks` que eu havia usado como evidência
  - Nos itens 3, 4 e 7, justificativas de migração de Godot 3 ainda eram aceitas como “sim” mesmo para código já convertido para Godot 4
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi aceito como “sim” apesar de não corresponder ao comportamento real do código
  - Em vez de bloquear strings específicas, estou refinando o prompt de validação para que ele avalie com mais precisão a relação entre o código atual e as propostas em JSONL
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/pt-BR/retrospectives/2026-07-03.md)

### 2 de julho de 2026

- Nenhuma retrospectiva separada
- Convertemos a documentação oficial para JSONL usando o Markdown → JSONL Converter, aumentando a quantidade coletada de 655 para 737
- Por enquanto, pretendo publicar apenas registros curtos diários dessa forma, em vez de grandes implementações
- A coleta é feita somente quando o RunPod está em execução

</details>

<details>
<summary>Junho de 2026</summary>

### 30 de junho de 2026

- Como está a temporada da Copa do Mundo, não consegui dormir bem assistindo aos jogos e não pude fazer muito trabalho
- A conversão de Markdown → JSONL em `localhost:8501` está atualmente avançada até cerca de 655 itens
- Hoje concentrei-me em criar e refinar rapidamente uma ferramenta de depuração de testes de validação, em vez de fazer uma grande coleta/treinamento
- Defini a estratégia da ferramenta de depuração de testes de validação e implementei a ferramenta web separada `Qwen Validation Debugger`
  - O caminho de execução é `tools/qwen-validation-debugger`
  - O comando para execução local é `npm run validation-debug:debug`
  - O endereço padrão é `http://127.0.0.1:8520/`
- Em 28 de junho, usei o chatbot Qwen para criar manualmente trechos de código Godot e JSONL e fiz a validação “sim”/“não” à mão
  - Esse método comprovou a viabilidade, mas à medida que o número de itens aumenta, a cópia/colagem e a comparação de resultados se tornam excessivas
  - Em particular, é necessário testar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`; se for sintaxe comum são necessárias 6 slots, e se houver separação por versão, 12 slots, tornando a gestão manual rapidamente muito complexa
- A ferramenta carrega como amostra 50 itens de teste Godot e, para cada item, faz o Qwen rotular se é sintaxe comum ou separação Godot 3/4
  - Se for sintaxe comum, gera um único código comum
  - Se houver diferença de versão, gera separadamente o código Godot 3 e o código Godot 4
  - Em seguida, compõe automaticamente os slots JSONL para cada tabela
- Reafirmamos que não se pode agrupar `docs_chunks`, `api_mapping` e `label_prototypes` apenas como “sim/não”
  - `docs_chunks` serve como base de explicação do código, portanto, se corresponder diretamente ao código, a resposta é “sim”
  - `api_mapping` e `label_prototypes` são bases de migração; frequentemente, códigos já aplicados ao Godot 4 ou sintaxe comum recebem a resposta “não”
  - Por isso, os nomes dos slots foram divididos em `Base de explicação`, `Explicação irrelevante`, `Necessita conversão`, `Já aplicado`, `Comum/Desnecessário`, `Conversão irrelevante`
- O aspecto que mais mudou ao criar a ferramenta foi a separação entre o `código de geração de JSONL` e o `código alvo da validação`

- No início, o JSONL criado com código Godot 3 era validado apenas no código Godot 3, e o JSONL criado com código Godot 4 era validado apenas no código Godot 4
  - Porém, na prática, é necessário verificar se o JSONL baseado em Godot 3, quando usado no código Godot 4, também deve gerar “Não”
  - Por isso, adicionamos botões separados de “Validação de código Godot 3” e “Validação de código Godot 4” para cada slot, e salvamos os resultados de forma independente
- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante
  - Antes, era preciso solicitar ao Qwen o código e o JSONL a cada vez, colar novamente no prompt para validar e comparar mentalmente a resposta esperada
  - Agora, a seleção de itens, rotulagem, geração de código, geração de JSONL, validação cruzada Godot 3/4 e a visualização do prompt/resposta bruta acontecem em uma única tela
  - Mais importante que produzir rapidamente em grande quantidade foi evitar confusão sobre quais critérios foram usados na geração e em qual código a validação foi feita
  - Ao repetir 50 itens de teste, o número de estados que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente
- Com essa ferramenta, é possível ver diretamente na tela quais prompts são enviados, a ordem de chamada para geração/validação em lote de JSONL, e como os prompts de validação e de solicitação são construídos
  - A resposta esperada é fixada de acordo com a rotulagem e a natureza do slot, evitando confusão entre os critérios “Sim”/“Não”
  - Como o resultado da resposta aparece imediatamente por slot, fica muito mais rápido identificar em qual combinação de código e JSONL a falha ocorreu
  - Mesmo que haja casos de falha devido ao prompt, o prompt usado permanece na tela, facilitando a correção posterior
- Como a ferramenta já está razoavelmente desenvolvida, planejo reduzir o ritmo, focando em refinar lentamente os critérios de validação em vez de aumentar a quantidade de forma forçada
- Documento de registro: [Registro da estratégia e implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente não havia um design definitivo; reunimos os prós e contras de cada método de busca obtidos via ChatGPT e os fluxos de resposta `sim`/`não` como material de avaliação
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL retornado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens de cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas `sim` e `não` se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova válida para o trecho de código
  - Como o processo é manual, a quantidade de testes necessários acabou sendo muito maior do que o esperado
  - Criamos 50 itens de teste para o Godot e, para cada um, precisamos conferir as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um único trecho de código Godot, geramos os dados esperados de `sim`/`não` para as três tabelas, e então inserimos prompt + código de teste + os 6 dados para observar como o padrão de resposta varia
  - Caso não seja uma função comum, precisamos gerar códigos separados para Godot 3 e Godot 4, dobrando efetivamente o esforço
  - Para consolidar os resultados em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de cada caso
  - Concluímos que não seria viável concluir os 50 testes em um dia; portanto, o objetivo de hoje foi reduzir para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de resposta `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em códigos com diferenças de versão, o JSONL de Godot 3 pode gerar `sim` ao validar código de Godot 4 devido a trechos comuns ou evidências de migração, e vice‑versa, quando strings de origem/target se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, além de verificar se as 6 respostas são `sim`/`não`, devemos primeiro distinguir se a questão é sintaxe comum ou diferença de versão, e então registrar separadamente a **versão de referência do JSONL** e a **versão do código analisado**
  - Esse ajuste implica não só mudar o prompt de validação, mas também revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao gerar JSONL, devemos separar claramente sintaxe comum, evidências exclusivas de Godot 3, evidências exclusivas de Godot 4 e evidências de migração bidirecional, para evitar misturas na coleta/geração
  - Enquanto isso, a conversão de documentação oficial Markdown → JSONL continua; até hoje, cerca de 600 dos 1.570 arquivos Markdown foram convertidos
  - Documento de registro de testes: [Checklist de teste de correspondência de evidência de código JSONL do Qwen Godot](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Esquema de referência: [Esquema e uso de JSONL para testes do Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória do ChatGPT sobre alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição das alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, percebi que a consistência geral do documento estava insuficiente
  - Em vez de apenas acrescentar conteúdo, acredito que seja necessário um novo documento, revisado em 27, sobre o mesmo tema
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento de 27 inicialmente continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui
  - Depois, com base no feedback do PR, redefini a direção do documento
  - Modifiquei para que, a partir da entrada expandida com `# <caminho relativo>`, seja descrito especificamente em qual linha de qual arquivo o AST Parser recebe
  - Como em `player.gd` de E020‑E034, usei intervalos de linhas reais para organizar o fluxo que vai do trecho ao Retriever e ao julgamento do LLM
  - O caminho do arquivo serve apenas para rastreamento; estabeleci que, na busca do Retriever, apenas o `chunkText` do trecho/código entra
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM valida novamente as candidaturas
- O objetivo do trabalho de hoje foi fixar, antes da implementação real, a forma como a entrada e a saída se conectam, evitando que a IA altere intervalos ou use descrições abstratas
  - Roteiro: [Fluxo de rastreamento de linhas do código‑fonte ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo descrito, implementei a ferramenta web **Source Flow Debugger**
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspeção direta da entrada do projeto Godot
  - Divide a entrada do projeto expandida com `# <caminho relativo>` por arquivos; `.gd` são transformados em chunks de natureza AST, enquanto `.godot` e `.tscn` são divididos em chunks diretos
  - Testei com um pequeno projeto Godot e obtive a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como [README.md](README.md) são excluídos no modo source‑analysis, e a exclusão e seu motivo permanecem visíveis na tela
- Adicionei UI de depuração por chunk
  - Sob cada chunk, posicionei botões de `pesquisa docs_chunks`, `pesquisa api_mapping`, `pesquisa label_prototypes` e `Validar JSONL`
  - Em vez de usar caixas de seleção globais, a busca por tabela ocorre logo abaixo do chunk atual
  - A entrada para o Retriever mostra apenas `{ "chunkText": "..." }`, omitindo caminho do arquivo, número da linha e prompt
  - A validação Qwen é usada apenas na etapa `prompt + chunkText + retrieved JSONL`
- Corrigi problemas encontrados ao usar o depurador web
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador dispara ao limpar o valor do input de upload no clique
  - Para evitar que scripts JS antigos permaneçam, adicionei `cache-control: no-store` nas respostas de arquivos estáticos
  - No caminho de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo se a criação/conexão do cliente falhar
- Documentei o resultado da implementação com capturas de tela em um documento separado
  - Registro da implementação: [Registro da implementação do Source Flow Debugger](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Captura: [Tela de análise do Godot no Source Flow Debugger](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até agora, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL retornam de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir como o estágio de validação Qwen decide se o JSONL encontrado está relacionado ao chunk atual e se deve ser descartado
- Antes de integrar a busca no DB, experimentei prompts de correspondência de evidência com GPT, criando chunks Godot de demonstração e JSONL relevantes ou irrelevantes
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam “Sim”
  - Depois, restrinquei a resposta a “Sim” somente se ao menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string do código‑fonte ou chamada de API
  - Evitamos julgamentos baseados em similaridade semântica ampla ou conhecimento prévio do LLM sobre Godot; o modelo deve considerar apenas a evidência textual presente no JSONL. Assim, JSONL relevantes dão “Sim” e os irrelevantes “Não”
  - Esse experimento mostrou que, após a busca no DB, a etapa de validação Qwen deve primeiro checar “Existe evidência textual no JSONL que corresponda diretamente ao chunk atual?” em vez de confiar em “similaridade plausível”
  - Diário de observação: [Seleção de repositório de teste baseada no status de coleta de JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Diário de observação: [Prompt de correspondência de evidência JSONL](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã pretendo criar vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen gera “Sim” ou “Não” com base nas evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST, mas separado para orientar a intenção de análise e o julgamento do Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original, estruturados como metadados de origem
  - O Retriever deve buscar no vetor DB usando APIs, símbolos, identificadores e a intenção do prompt extraídos do trecho de código, não pelo caminho do arquivo
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo que encaminha a entrada de código‑fonte para análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot
  - `docs_chunks` é usado no fluxo de geração de explicações de código. Busca trechos de documentação oficial com base em fragmentos de AST/código e prompts, descarta evidências irrelevantes e cria o JSONL de explicação.
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas o modo de uso da função, a composição dos argumentos e o padrão de chamada foram alterados integralmente.
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/padrão de chamada) e salva em JSONL.
  - Os resultados da busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados em fluxo JSONL/score DB.
  - Ainda não defini as colunas, o modo de agregação ou os rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório dos resultados preliminares antes da classificação por sistema de arquivos.
  - Futuramente, o sistema de arquivos classificado servirá como fonte para projetar SFT e DPO.
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o código gerado pelo LLM estava sendo enviado apenas com os primeiros 3 000 caracteres do Markdown; corrigi para que todo o Markdown seja transmitido conforme solicitado.
  - Essa tarefa reforçou que a documentação não é apenas um registro simples, mas um processo de verificação do comportamento real do código.
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, observei que o estado anterior não foi reiniciado, mas continuou.
  - Após a reinicialização, o arquivo em processamento voltou ao status `pending`; ao retomar, o app reutilizou os resultados de classificação existentes e continuou a partir do mesmo arquivo.
  - Concluí que, em trabalhos de conversão longos, é necessário configurar alertas que avisem precocemente sobre encerramento ou indisponibilidade do servidor RunPod.
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot
  - Documentei a execução do contêiner `pgvector/pgvector:pg16` via Docker Compose.
  - Alinhei a coluna de payload do banco com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` e índices para buscas por palavra‑chave/exata.
  - Deixei a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.
  - Documentação da configuração: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)
- Registrei em retrospectiva o processo de conversão de Markdown → JSONL e a preparação da inserção no DB local
  - Em vez de inserir o Markdown da documentação diretamente no DB, converto primeiro para JSONL intermediário, permitindo pré‑visualização e validação.
  - Expliquei por que dividi o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e o organizei de forma que seja fácil de carregar no PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)
- Documentei as razões para tornar o repositório privado novamente após tê‑lo tornado público e as reflexões sobre a divulgação
  - Embora eu me sentisse inseguro quanto ao meu nível de habilidade, concluí que compartilhar registros pode servir de base para outras pessoas e acelerar meu próprio crescimento.
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar automação de revisão de PRs via workflow do GitHub.
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração no RunPod, adiei a automação de revisão de PRs baseada em LLM para um futuro próximo.
- O trabalho restante para hoje será focar na conversão de cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e sua inserção no DB local
  - Cada arquivo leva mais tempo que o esperado, então ainda não sei se conseguirei concluir todos os 1 500 hoje.
  - Até agora, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora 9 minutos.
  - A velocidade média é de ~1,6 minuto por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.
- Como é provável que não haja tempo amanhã e depois de amanhã, organizei o plano de validação que será continuado posteriormente
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.
  - Em seguida, seguindo o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), testarei em pequeno escala o fluxo: script Python → parser de código‑fonte → AST → Retriever → evidence JSONL → chamada à API Qwen 3.6.
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregas surgiram primeiro, fazendo o padrão geral vacilar
  - Decidi que devemos primeiro reorganizar toda a arquitetura como um todo e, só então, projetar as arquiteturas detalhadas de cada etapa separadamente
  - Planejo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulação, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a conversa com o Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos pensar em critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter caracteres ASCII modificados, símbolos Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos definir como detectá‑los e normalizá‑los na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é crucial estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado temporariamente

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje acordei muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/pós‑processamento do Godot RAG criadas em 17 de junho da linha de base
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts preliminares de chunking/pós‑processamento/validação e o rascunho inicial de chat/index RAG
  - Deixei `work/godot_rag/` vazio por enquanto, para não usar artefatos incorretos como referência
- Registrei o motivo da limpeza como retrospectiva
  - Concluí que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP central” arbitrariamente escolhida pelo LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou gerou novas saídas assumindo que já havia respostas antes da conclusão da etapa
  - Quando a proveniência de produções do LLM, candidatos regex, bases da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - A camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - A validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda é grosseira
  - A distinção de proveniência entre produções do LLM e respostas verificadas é fraca
  - O design de prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classes, migrações e tutoriais está estruturada em Markdown
  - Conforme a estrutura da documentação oficial do Godot, devemos decidir novamente qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir critérios de relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4 não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Como casos de referência, organizei SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do Godot LLM em imagens e texto
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → Agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), registrando coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do Agente SWE e fluxo de operação/re‑treinamento
  - O ponto chave é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot, usar esse chatbot para rotular/processar dados do GitHub e, então, expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final de rótulo ao LLM, a rotulagem e validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código modificado, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulo, montagem/validação JSONL, usando DB de mapeamento de API, DB vetorial de documentação oficial e DB de protótipos de rótulo
  - Classifiquei os oito tipos de conjuntos de dados alvo: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch, verificação de metadados
- Documentei separadamente o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o fluxo desde a preparação do documento original `godot_docs_full.zip`, chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot, até a construção da infraestrutura de busca local
  - Combinei Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB para que o sistema decida os rótulos
  - Após estruturar os dados do GitHub, executei o julgador RAG e separei o papel do LLM para apenas assistência de geração (código modificado, explicação, amostras QA)
  - No SFT inicial do Qwen 3.6, foquei em priorizar Godot 4, saída básica GDScript e rejeição da API Godot 3; depois, o fluxo segue para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei as mudanças ao remoto
  - O estado antes da reescrita foi preservado no branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava um fluxo que rastreava a documentação oficial do Godot, convertia projetos do GitHub para formatos `md` e `jsonl`, e usava um chatbot RAG para determinar se era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um único projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona a documentação oficial buscada via RAG, o tamanho da entrada cresce, tornando mais crítico projetar quais arquivos e trechos de documentos selecionar ao invés de simplesmente acumular tudo
- Questionei a forma dos conjuntos de dados de perguntas/respostas
  - Solicitações como “crie um mapa” podem não ser resolvidas apenas com um trecho de código de resposta
  - Na prática, são necessárias etapas de inferência como entender a estrutura do projeto, identificar assets a usar, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, me pergunto se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar por chunks
  - Mesmo pedindo “crie um mapa no Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos de pré‑treinamento centrados em Python
  - Senti a necessidade de injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e que julgamento ele fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso projetar prompts, tags, filtros e critérios de dados preferenciais de forma mais robusta para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente a retrospectiva de desenvolvimento depois de um tempo
  - Por muito tempo, o desejo de deixar apenas registros perfeitos acabou adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos cerca de 10 dias, organizei o processo de pesquisa e design de arquitetura para criar um modelo de codificação especializado em Godot
- Realizei um experimento para colocar modelos da série Qwen no PC local a fim de reduzir os custos do RunPod
  - Tentei executar um modelo de 9B no WSL em um ambiente RTX 3060
  - No entanto, a velocidade de conexão de rede e a latência foram problemáticas, levando mais de 5 minutos apenas na fase de raciocínio antes de gerar a resposta, o que fez o experimento local ser interrompido
- Investiguei o método de coleta de dataset para treinamento de modelo especializado em Godot
  - Verifiquei o dataset de referência do Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto central foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Em especial, ao usar pistas de versão como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, percebi que até linguagens menos populares, sem arquivos de dependência baseados em JSON, podem ser filtradas por versão
- Assisti a um vídeo de fine‑tuning sobre a linguagem de programação clássica OPL para entender o fluxo de fine‑tuning
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são questões distintas
- Perguntei ao coach da SSAFY como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset de Godot que estou usando se assemelha mais a um dataset bruto de código do que a um dataset de Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta usando um LLM e convertê‑los em um dataset de instruções, em vez de inserir os dados brutos diretamente
  - Sem esse passo, há alta probabilidade de que, ao receber solicitações como “desenhe o mapa”, o modelo responda principalmente com respostas centradas em Python, que foram amplamente treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte do conteúdo é focada em Python, o que o torna inadequado para uso direto como dataset de treinamento exclusivo para Godot 4
  - Perguntei-me se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso maior dos pesos de Python no modelo, fornecer claramente o contexto “Godot” na pergunta aumenta a chance de resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, em vez de injetar todos os dados no modelo, pode ser mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Como reindexar grandes volumes de documentos é custoso e demorado, concluí que, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Desenhei a arquitetura inicial para criar um modelo de codificação especializado em Godot

- No início, pensei em uma estrutura simples como `coleta de dataset -> criação de dataset de perguntas/respostas -> treinamento do modelo`
  - Porém, percebi que era necessário entender bem as mudanças do Godot 3 para 4 para conseguir filtragem precisa e geração de dados de resposta corretos
  - Concluí que, se não fosse cuidadoso, códigos do Godot 3, código Python e APIs antigas poderiam se misturar nos dados de resposta, então reavaliei a arquitetura
- Para classificação e conversão das versões Godot 3/4, projetei uma estrutura que coloca um chatbot RAG baseado na documentação oficial na frente
  - Imaginei criar um chatbot RAG a partir da documentação oficial de migração do Godot e da documentação do Godot 4, e usar esse chatbot para classificar se os dados coletados são do Godot 3 ou 4
  - Depois, planejei processar apenas os dados identificados como Godot 4 em um dataset de instruções
- Obtive insights adicionais sobre a direção de treinamento SFT/DPO através do ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros do Godot 4, rejeição/correção de APIs do Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência com `resposta ruim = resposta contendo código Godot 3`, `resposta boa = resposta com código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, documentos de migração Godot 3 → 4, referência de classes do Godot 4 e tutoriais do Godot 4
  - Embora parecesse muito, estimei que isso representa cerca de 3 % do tamanho total do contexto do modelo
- Consultei um veterano da escola sobre o gargalo de I/O de disco no pipeline de armazenamento e treinamento de dados
  - Recebi o conselho de que, em vez de fazer fine‑tuning em tempo real, é melhor processar coleta e pré/pós‑processamento de dados quase em tempo real e executar o treinamento em lote
  - Decidimos adotar um processamento em lote baseado em métricas, disparando reforço ou fine‑tuning quando o dataset atingir um certo tamanho
  - Como o custo de reindexação não pode ser eliminado completamente, concluímos que a estabilidade do pipeline de coleta e processamento de dados é mais importante que a latência do treinamento
- Direção geral atualmente organizada
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG baseada no Godot 4
  - Coletar projetos Godot do GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Usar as configurações `project.godot` e as diferenças de sintaxe entre Godot 3/4 para filtragem inicial
  - Utilizar o chatbot RAG para determinar se é Godot 3/4, se usa APIs antigas e se é adequado ao Godot 4
  - Gerar dados de instrução/resposta a partir dos dados refinados para Godot 4
  - Treinar um modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Reflexão
  - Nos últimos 10 dias, foquei em deixar apenas os resultados concluídos, o que acabou impedindo o registro do processo
  - Contudo, percebi que experimentos falhos, pontos de bloqueio e decisões intermediárias são registros valiosos para definir os próximos passos
  - A partir de agora, em vez de buscar apenas resultados perfeitos, pretendo registrar continuamente o fluxo de tentativas e decisões para evoluir gradualmente

- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então vamos organizar para que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens dos assets
  - O Codex salvará no [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, finalidade, duplicidade e observações em inglês
  - Planejamos fazer com que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG
- O Qwen investigará candidatos a MCP do Reddit via `web-search-mcp` e adicionará [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimento para anexar o fluxo de busca/investigação do Reddit como MCP, facilitando a localização de casos da comunidade ou materiais de solução de problemas relacionados ao Godot
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPU/local ou em ambiente de servidor
- Como candidato a fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Caso no futuro seja necessário adaptar ou ajustar o modelo com base em padrões de trabalho ou falhas do Godot, tentaremos essa abordagem
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp
  - No llama.cpp, a chamada de ferramenta do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`
  - No vLLM a chamada de ferramenta tem maior probabilidade de funcionar, mas nos experimentos atuais nenhum dos dois conduziu a correções de código estáveis
  - A combinação atual de modelo/serviço mostrou falta de capacidade para compreender e corrigir o contexto geral do projeto; porém, decidimos encará‑lo como um desafio de fine‑tuning/alinhamento de ambiente ao invés de desistir
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de efetuar correções reais de código
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo coach e decidir, se necessário, se o incorporamos ao fluxo de experimentação/otimização do projeto
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

### 1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa
  - O trabalho prático de hoje foi rodar o Godot e observar o estado do mapa
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, foi difícil decidir sobre melhorias no mapa
- Customização do MCP de pesquisa web no repositório privado
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração
- Teste comparativo entre Qwen Code, Codex e OpenCode
  - Qwen Code repete respostas e tenta refazer planos com frequência
  - Codex e OpenCode mostram limitações na compreensão do contexto Godot e na interpretação de imagens
  - Algumas ferramentas falham ao elaborar planos, e sub‑agentes de pesquisa consultam o sistema de arquivos de forma inesperada
- Experimento com modelo especializado para Godot
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` rodado no RunPod
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot; por isso testamos um modelo especializado
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado
- Reflexão sobre o uso de ferramentas de IA
  - Qwen Code parece não melhorar facilmente problemas recorrentes sem ajuste fino específico
  - Trabalhos no Godot são difíceis de considerar concluídos sem validação visual da execução
  - Deixei a impressão de que essa área não combina bem comigo
  - Decidi que, a partir de amanhã, reunirei os padrões de trabalho necessários no Godot e tentarei fine‑tuning
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)
- Ata da reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do `qwen-code` original ao branch `test/ci-verify`
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão
  - Verificamos a configuração das GitHub Actions relacionadas a revisão de PRs do Qwen, triagem de issues e bot de follow‑up
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado nas automações do Qwen conforme o repositório atual
- Resumo da integração da API Qwen auto‑hospedada no RunPod
  - Conforme os Secrets do GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo
- Limpeza de CI
  - Removemos o workflow de verificação SDK Python e testes E2E que pressupõem a estrutura original do Qwen Code
  - O projeto atual não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, portanto manter o CI original resultaria em falhas
  - O “Idea World CI” foi simplificado para `npm ci` + `npm run lint`, adequando‑se ao repositório atual
  - No PR #3, após sucesso nas verificações de lint mais recentes e execução manual da revisão de PR do Qwen, concluímos o squash merge
- Investigação de MCP de pesquisa web
  - Identificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`
  - Referência: https://github.com/mrkrsl/web-search-mcp
  - Planejamos forkar e customizar o formato de resultados e o fluxo do Qwen Code no futuro
- Problema encontrado ao usar o modelo Qwen 3.6
  - Interpretamos erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`
  - Constatamos que, quanto mais simples a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro
  - A capacidade de buscar resultados na web melhorou, mas ainda precisamos validar a interpretação desses resultados no contexto de tarefas de código
- Após as 14h, uma falha de internet interrompeu o servidor Qwen no RunPod, interrompendo verificações automáticas adicionais
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-29.md](docs/pt-BR/retrospectives/2026-05-29.md)

### 28 de maio de 2026

- Criação do projeto
- Organização do conceito do jogo de agricultura
- Coleta e download de assets do jogo concluídos (132 PNGs)
  - Clone do repositório GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fonte: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licença Gratuita)
  - Classificação dos assets: personagens (26), tiles (19), objetos (36), UI (31)
  - Todos disponíveis para uso comercial
- Configuração do pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migração do ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Correção de bug do `fail_level` do reviewdog (`errors` → `error`)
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
