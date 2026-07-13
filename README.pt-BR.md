<!-- multilingual-docs: source=README.md lang=pt-BR hash=aae611c205fe15290b7cd3281fb0790942b5f3616b11f783de0ed50a6633a69e -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Queria implementar cenas que eu gostaria de experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que explicam, corrigem e convertem código Godot. No final, quero usar essa experiência e ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório está mais próximo de um `idea_world_lab`. Não é apenas um lugar para deixar ideias surgirem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos necessários para criar o `idea_world`.

Não é um repositório que pretende parecer um produto finalizado. Inclui experimentos falhos e decisões vacilantes, servindo como registro de como penso e corrijo as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo RAG que copia a documentação do Godot. Coletamos material baseado na documentação oficial, preservamos o texto original, separamos funções de tabela, combinamos evidências, adicionamos validadores e registramos o fluxo de produção que verifica falhas com depuradores.

A documentação oficial do Godot e os assets externos no repositório seguem suas licenças originais e são devidamente indicados. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem de explicação e registros de design de ferramentas são trabalhos criados por mim.

Este projeto não busca monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes externas são listadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O jogo que eu originalmente queria fazer

O primeiro jogo que imaginei foi uma simulação de agricultura. Queria capturar a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de experimentar.

Agora, em vez de focar na produção do jogo, estou criando modelos e ferramentas Godot que facilitam fazer esse jogo. Não é que a direção desapareceu, mas que o trabalho de base para o jogo se expandiu.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
- Projeto de dataset para explicação/conversão de código Godot
- Experimentos com fluxo de chamada de Retriever, Validator, LLM
- Criar ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos no futuro

## Fluxo de desenvolvimento/automação

- **LLM**: Experimentos baseados no Qwen 3.6 35B. Verificando fluxo de classificação de documentos Godot, explicação de código e geração de dados de migração
- **AI PR Review**: Separado do CodeRabbit GitHub App, trazendo o workflow qwen-code e customizando para deixar comentários nas PRs
- **AI PR Review API**: Inicialmente interrompido por custos, agora reativado usando openai/gpt-oss-120b:free no tier gratuito do OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Pontuação de código**: Avaliação automática CodeFactor A~F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney

## Diário de desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 13 de julho de 2026

- Concluí a coleta de conversão JSONL da documentação oficial de 1260 para 1281 itens usando o Markdown → JSONL Converter
- Registrei até o item 35 no `Qwen Validation Debugger` após o 33
- O burnout chegou forte devido à sobrecarga de registro de mecanismo de busca, correção de depurador, cansaço e insatisfação com o design do site, sentindo a necessidade de mudar o espaço de trabalho e o método
- Escrevi um documento de análise da estrutura de código para distinguir se o problema do `Qwen Validation Debugger` era de prompt, código ou geração: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje apenas organizei o `Qwen Validation Debugger`
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o app de diário de desenvolvimento multilíngue no Vercel em produção
- Link de implantação: [https://ideaworldlab.vercel.app](https://ideaworldlab.vercel.app)
- Atualmente usando o domínio padrão do Vercel; quando um domínio customizado for conectado, substituirei o link oficial no README
- Concluí a coleta de conversão JSONL da documentação oficial de 1230 para 1260 itens usando o Markdown → JSONL Converter
- Introduzi pipeline de tradução automática no dia 11
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)
</details>

### 10 de julho de 2026

- Concluímos a coleta de documentos oficiais JSONL de 1 180 para 1 230 usando o Conversor Markdown → JSONL
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, durante o processo, estabeleci os seguintes critérios

Critérios de estrutura de documentos:
- Use o documento em coreano como documento base
- Documentos multilíngues ficam em `docs/<lang>/...`
- Caminhos que estavam diretamente sob `docs/` são considerados documentos base em coreano e são movidos para `docs/ko/...`
- O código de idioma deve ser padrão, como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`
- O `README.md` na raiz permanece como documento raiz
- Traduções do README também são tratadas como raiz
- Evite que alterações no `README.md` se propagarem erroneamente como alterações em arquivos dentro de `docs/`
- Pastas de idioma já existentes como `docs/en`, `docs/ja` não devem ficar aninhadas como `docs/ko/en`
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças

Critérios de links e caminhos:
- Atualize links internos de README e docs para o idioma de destino. Por exemplo, o link `docs/ko/...` no README coreano deve virar `docs/en/...` no README em inglês
- Links relativos entre documentos dentro de `docs/` também devem ser ajustados conforme o idioma de destino
- Garanta que caminhos de imagens, links de subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para o documento naquele idioma

Critérios de sincronização automática:
- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação
- Não traduza tudo do zero a cada execução
- Não traduza novamente arquivos ou idiomas que já foram traduzidos com sucesso
- Não exclua resultados bem‑sucedidos mesmo que ocorram falhas
- Remova apenas os arquivos que falharam e, na próxima execução, gere apenas esses novamente
- Pule pastas de idioma que já possuem arquivos corretos, usando comparação de contagem ou arquivos de versão simples
- Use arquivos de versão simples como `v1` ou números, em vez de JSON/hashes complexos

Critérios de processamento de tradução:
- Teste a tradução com a API real
- Não use tratamento de sucesso fictício (mock)
- Defina o tamanho dos blocos (chunks) com base nos limites de contexto/saída oficiais do modelo
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens` em relação ao contexto de entrada
- Verifique imediatamente após traduzir cada bloco
- Áreas que falharem na verificação imediata são enfileiradas
- Re‑traduza/re‑verifique apenas as áreas enfileiradas, aumentando a profundidade para dividir ainda mais
- Evite estruturas que só verificam tudo de uma vez ao final, depois de juntar todos os blocos

Critérios de verificação:
- Confirme que nenhum texto em coreano permaneça na tradução
- Verifique se os espaços em branco foram preservados
- Garanta que a estrutura Markdown seja mantida
- Preserve fences de código, links, imagens, headings, etc.
- Não julgue apenas pelo comprimento reduzido em idiomas como o chinês
- Leia o resultado final e assegure que não haja partes estranhas em relação ao original

Critérios de registro de falhas:
- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo, tempo de resposta, modelo, tamanho da entrada e uso de tokens
- Impedir que uma única falha interrompa todo o pipeline ou cause perda de resultados
- Se falhas se repetirem, analise a causa primeiro

Critérios de uso da API NVIDIA:
- Teste o pipeline de tradução usando a API NVIDIA
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens
- Mesmo que seja possível inserir muita entrada, a limitação de saída pode cortar a tradução; portanto, baseie os blocos no limite de saída de 4 096 tokens
- Tente até 40 chamadas por minuto, aplicando política de espera/re‑tentativa em caso de erro

Critérios de hard‑coding:
- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código
- Não altere ou remova palavras arbitrariamente
- Não remova `example.com` arbitrariamente
- Não registre cada arquivo de documento individualmente por caminho
- Não force substituições de expressões ou palavras específicas

Critérios operacionais:
- Revise tanto GitHub Actions quanto runners auto‑hospedados em Mac
- Quando executado em Mac, mantenha fluxo que faça commit/push automático ao final
- Permita visualização de progresso como em GitHub Actions
- Registre logs que mostrem quais idiomas/arquivos/blocos estão em processamento
- Anote claramente nome da branch, URL da execução, causa da falha e progresso atual

Além da tradução, descobri recentemente um documento interessante.

- Verifiquei o [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Parece que é possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens
- Acho que dá para experimentar levemente sem criar chave de API nem se preocupar com cobrança
- Fiz um protótipo divertido com isso e pretendo usar mais antes de publicar

- Reorganizei a estrutura de slots JSONL de versionamento do **Qwen Validation Debugger**
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3 e Godot 4
  - Em vez de criar JSONL separados para `api_mapping` e `label_prototypes` de Godot 3 e Godot 4, coloquei código de ambas versões em um único JSONL que serve como base de conversão `3 → 4`
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é `Sim` para código Godot 3 e `Não` para código Godot 4
  - O valor esperado de validação para o JSONL de conversão irrelevante é `Não` tanto para Godot 3 quanto para Godot 4
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)

### 8 de julho de 2026

- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1074 para 1180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, sentindo que minha mente se expandiu bastante
- Em diálogo com o colega do SSAFY sobre “IA poderia ser igual aos humanos?”, comparei o aprendizado de IA e o aprendizado humano lado a lado
  - O processo de um bebê aprender o mundo através de visão/audição/olfato parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir IA infantil, IA treinada, eventos de descendência/extinção/renascimento, além de eventos naturais como formação da Terra/evolução/meteoritos/terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e habilidades distintas
  - O declínio de memória ou demência na velhice pode ser comparado à alucinação de IA, e diário/leitura/compreensão de contexto lembram aprendizado contínuo e correção de memória nos humanos
- Revisei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que fosse um sistema de design projetado para ser bem compreendido e usado por agentes de codificação de IA
- À medida que o README cresce, percebi que a revisão de PR do Qwen pode ficar presa lendo o corpo do README e não captar o contexto real do código
- Modifiquei o fluxo de trabalho de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger` após o 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu uma ideia: e se eu publicasse minhas retrospectivas, registros de falhas e processos de pensamento como sites em 9 idiomas usando Vercel?
- Ainda é apenas uma ideia a ser considerada após a adoção do programa de tradução; por enquanto, deixei como anotação
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1040 para 1074 itens
- Prossiga até o item 23 usando o `Qwen Validation Debugger` após o 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 950 para 1040 itens
- Usei o `Qwen Validation Debugger` para continuar a partir do item 10, registrando do 11 ao 22
- Tentei rodar o sistema de tradução via workflow do GitHub, mas limites de uso e tempo de processamento longo forçaram a mudança para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes obtive respostas vazias, então a implantação foi temporariamente adiada
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após aplicar uma licença forte em 4 de julho, passei a noite sem conseguir descansar, então organizei meus pensamentos
- Criei `idea_world` como um repositório de hobby, mas sinto que avisos severos não combinam com a natureza do repositório
- Usei essa oportunidade para refletir e escrever uma retrospectiva
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 850 para 950 itens
- Os modelos de endpoint gratuito da NVIDIA geralmente têm um limite de `max_tokens` em torno de 4096, o que limitou os testes do pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código/documentação/dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação Godot e assets externos mantêm suas licenças originais, com avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição/avisos em 5 de julho
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Baseado no fluxo de tradução da documentação oficial do GitHub, posicionei temporariamente links multilíngues do README em 9 idiomas:
  - Inglês, Coreano, Japonês, Chinês Simplificado, Português do Brasil, Espanhol, Francês, Alemão, Russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem com 4 idiomas; expandir para os 9 requer mais testes
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Via Instagram Reels, vi que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, o filtro “Free Endpoint” lista 78 endpoints gratuitos
  - É necessário confirmar o escopo real de oferta gratuita, limites de chamadas e condições de uso por modelo
  - Avaliarei como integrar isso ao fluxo de documentação/dados do Godot
- Como há muita documentação acumulada, planejo construir um sistema de tradução automática
  - Primeiro, preciso definir um fluxo para organizar documentação oficial, retrospectivas e documentos de design em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelos gratuitos da NVIDIA funciona parcialmente via segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado; porém, tradução e sincronização ainda demandam tempo considerável
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 737 para 850 itens
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei 10 dos 50 itens de teste
  - No item 1, o validador considerou como “sim” um candidato de explicação de código em `docs_chunks` que eu usava como evidência
  - Nos itens 3, 4 e 7, justificativas de migração de Godot 3 foram marcadas como “sim” mesmo em código já adaptado para Godot 4
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi aceito como “sim” apesar de divergir do comportamento real do código
  - Em vez de bloquear strings específicas, estou refinando o prompt de validação para avaliar com mais precisão a relação entre o código atual e as propostas JSONL
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/pt-BR/retrospectives/2026-07-03.md)

### 2 de julho de 2026

- Nenhuma retrospectiva separada
- Convertemos a documentação oficial de Markdown → JSONL de 655 para 737 itens usando o Markdown -> JSONL Converter
- Por enquanto, pretendo publicar apenas registros curtos de coleta diária, em vez de grandes implementações
- A coleta é feita somente quando o RunPod está em execução

</details>

<details>
<summary>Junho de 2026</summary>

### 30 de junho de 2026

- Como era temporada da Copa do Mundo, passei a noite assistindo aos jogos e não consegui dormir bem, portanto não trabalhei muito
- A conversão de Markdown → JSONL em `localhost:8501` está atualmente em cerca de 655 itens
- Hoje concentrei-me em criar e refinar uma ferramenta simples de depuração de testes de validação, em vez de grandes coletas/treinamentos
- Definimos a estratégia da ferramenta de depuração de testes de validação e implementamos a ferramenta web separada `Qwen Validation Debugger`
  - O caminho de execução é `tools/qwen-validation-debugger`
  - O comando local para execução é `npm run validation-debug:debug`
  - O endereço padrão é `http://127.0.0.1:8520/`
- Em 28 de junho, usei o chatbot Qwen para criar manualmente trechos de código Godot e JSONL e fiz a validação “sim”/“não” à mão
  - Esse método provou ser viável, mas à medida que os itens aumentam, a cópia/colagem e a comparação de resultados se tornam excessivas
  - Em particular, é necessário testar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`; se for sintaxe comum são 6 slots, se houver separação por versão são 12 slots, tornando a gestão manual rapidamente muito complexa
- A ferramenta carrega como amostra 50 itens de teste Godot e, para cada item, faz o Qwen rotular se é sintaxe comum ou separação Godot 3/4
  - Se for sintaxe comum, gera um único código comum
  - Se houver diferença de versão, gera separadamente o código Godot 3 e o código Godot 4
  - Em seguida, compõe automaticamente os slots JSONL por tabela
- Reafirmamos que não se pode agrupar `docs_chunks`, `api_mapping` e `label_prototypes` apenas como “sim/não”
  - `docs_chunks` serve como base de explicação do código, portanto se corresponde ao código, a resposta é “sim”
  - `api_mapping` e `label_prototypes` são bases de migração; muitas vezes, códigos já aplicados ao Godot 4 ou sintaxe comum recebem “não”
  - Por isso, dividimos os nomes dos slots em `Base de explicação`, `Explicação irrelevante`, `Conversão necessária`, `Já aplicado`, `Comum/Desnecessário`, `Conversão irrelevante`
- A maior mudança ao criar a ferramenta foi separar o `código base de geração JSONL` do `código alvo de validação`
  - Inicialmente, JSONL gerado a partir de código Godot 3 era validado apenas contra código Godot 3, e JSONL de Godot 4 apenas contra código Godot 4
  - Contudo, é preciso verificar também se um JSONL baseado em Godot 3 gera “não” quando aplicado ao código Godot 4
  - Assim, adicionamos botões separados `Validação de código Godot 3` e `Validação de código Godot 4` para cada slot, armazenando os resultados individualmente
- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante
  - Antes, era necessário solicitar ao Qwen o código e o JSONL a cada vez, colar no prompt para validar e comparar mentalmente a resposta esperada
  - Agora, seleção de itens, rotulação, geração de código, geração de JSONL, validação cruzada Godot 3/4, e visualização de prompt/resposta bruta ocorrem em uma única tela
  - Mais importante que produzir rapidamente, agora sabemos exatamente sob quais critérios o código foi gerado e validado, evitando confusões
  - Ao repetir os 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente
- Com a ferramenta, é possível ver diretamente na tela quais prompts são enviados, a ordem de chamadas para geração/validação em lote de JSONL, e como os prompts de validação e de solicitação são estruturados
  - As respostas esperadas são fixadas de acordo com a rotulação e o tipo de slot, mantendo claro o critério “sim/não”
  - Os resultados aparecem imediatamente por slot, facilitando a identificação rápida de combinações de código e JSONL que falharam
  - Mesmo que a falha seja causada por um prompt, o prompt usado permanece visível, facilitando ajustes posteriores
- Como a ferramenta já está razoavelmente desenvolvida, pretendo reduzir o ritmo, focando em refinar lentamente os critérios de validação em vez de aumentar a quantidade de forma forçada
- Documento de registro: [Estratégia e registro de implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, em vez de um design definitivo, reunimos os prós e contras de cada método de busca obtidos via ChatGPT e respostas de fluxo `sim`/`não` como material de decisão
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens em cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos aproximadamente 50 amostras entre casos relevantes e não relevantes, verificando como as respostas `sim` e `não` se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova direta do trecho de código
  - Como o processo é manual, a quantidade real de testes é muito maior do que o esperado
  - Criamos 50 itens de teste para Godot e, para cada um, precisamos validar as três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/comando comum, criamos um trecho de código Godot, geramos os dados esperados `sim`/`não` para as três tabelas, e então inserimos prompt + código de teste + 6 conjuntos de dados para observar como o padrão de resposta varia
  - Caso não seja comum, devemos produzir códigos separados para Godot 3 e Godot 4, dobrando efetivamente o esforço
  - Para resumir os resultados posteriormente em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de todos os casos
  - Concluímos que terminar os 50 itens em um único dia é inviável; portanto, o objetivo de hoje foi reduzir para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar a quantidade de testes, vamos primeiro analisar os padrões de resposta `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, percebemos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em códigos com diferenças de versão, o JSONL de Godot 3 pode gerar `sim` ao validar código de Godot 4 devido a trechos comuns ou justificativas de migração, e vice‑versa, quando strings de origem/alvo se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, não vamos apenas checar se as 6 respostas são `sim`/`não`; primeiro distinguiremos se o caso se trata de sintaxe comum ou diferença de versão, e então registraremos separadamente a **versão de geração do JSONL** e a **versão do código avaliado** como estratégia de registro bruto
  - Esse processo revelou que não basta apenas ajustar o prompt de validação; também precisamos revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao criar JSONL, devemos separar claramente: sintaxe comum, justificativas exclusivas para Godot 3, justificativas exclusivas para Godot 4 e justificativas bidirecionais de migração, para evitar mistura nos critérios de coleta/geração
  - Paralelamente, a conversão de documentação oficial de Markdown → JSONL continua; até hoje, cerca de 600 dos 1 570 documentos Markdown foram convertidos em JSONL
- Registro de testes: [Qwen Godot código JSONL correspondência de evidência teste checklist](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
- Referência de esquema: [Esquema JSONL de teste do Qwen e seu uso](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
- Nota de pesquisa: [Retriever alternativa de busca ChatGPT nota](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
- Documento de decomposição para visualização: [Documento de decomposição da alternativa de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
- Documentos detalhados por alternativa: [A atual full-text](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, percebi que a consistência geral do documento estava insuficiente
  - Em vez de apenas acrescentar conteúdo, concluí que era necessário um novo documento, revisado em 27, que reorganizasse o mesmo tema
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento inicial de 27 continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente fluía
  - Ajustei a direção do documento com base no feedback do PR
  - Modifiquei para que, a partir de entradas expandidas com `# <caminho relativo>`, fosse descrito especificamente em qual linha de qual arquivo o conteúdo entra no AST Parser
  - Como em `player.gd` (E020‑E034), usei intervalos de linhas reais para organizar o fluxo que vai do trecho do documento à busca do Retriever e ao julgamento do LLM
  - Reafirmei que o caminho do arquivo serve apenas para rastreamento; a busca do Retriever recebe apenas o `chunkText` do código/trecho
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM revalida os candidatos encontrados
- O objetivo do trabalho de hoje foi fixar, antes da implementação real, a documentação que descreve exatamente onde e como a entrada e a saída se conectam, evitando que a IA altere intervalos ou use descrições abstratas
  - Roteiro: [Fluxo de rastreamento de linhas do código-fonte ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo documentado, implementei a ferramenta web **Source Flow Debugger**
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspecionar diretamente a entrada do projeto Godot
  - Divide a entrada do projeto expandida com `# <caminho relativo>` por arquivos; `.gd` são tratados como chunks de tipo AST, enquanto `.godot` e `.tscn` são chunks diretos
  - Testei com um pequeno projeto Godot e confirmei a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como [README.md](README.md) são excluídos no modo source-analysis, e a exclusão e sua razão permanecem visíveis na tela
- Adicionei UI de depuração por chunk
  - Sob cada chunk, posicionei botões de `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` e `Validate JSONL`
  - Em vez de usar caixas de seleção globais, a busca por tabela ocorre imediatamente abaixo do chunk atual
  - A entrada para o Retriever mostra apenas `{ "chunkText": "..." }`, omitindo caminho do arquivo, número da linha e prompt
  - A validação Qwen ocorre exclusivamente na etapa `prompt + chunkText + retrieved JSONL`
- Corrigi problemas encontrados ao usar o depurador web
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página
  - Mesmo ao reenviar o mesmo arquivo/pasta, o evento `change` do navegador é disparado novamente ao limpar o valor do input de upload no clique
  - Adicionei `cache-control: no-store` nas respostas de arquivos estáticos para evitar que scripts antigos permaneçam
  - Na rota de busca PostgreSQL, protegi a chamada `client.end()` para garantir que o cleanup ocorra mesmo se a criação/conexão do cliente falhar
- Documentei os resultados da implementação em um documento separado, com capturas de tela
- Registro da implementação: [Source Flow Debugger registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Tela de análise do Source Flow Debugger Godot](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunk está razoavelmente bem-sucedida; o próximo foco será como executar a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL retornam de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca no DB, experimentei prompts de correspondência de evidência com GPT, usando chunks de Godot e JSONL relevantes ou irrelevantes
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam “Sim”
  - Depois, restrinigi a resposta a “Sim” somente se ao menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string do código‑fonte ou chamada de API
  - Evitamos confiar em similaridade semântica ampla ou no conhecimento prévio do LLM sobre Godot; a decisão baseia‑se exclusivamente nas evidências textuais presentes no JSONL: relevantes → “Sim”, irrelevantes → “Não”
  - Esse experimento mostrou que, após a busca no DB, a validação Qwen deve primeiro checar “Existe evidência textual no JSONL que corresponda diretamente ao chunk atual?” em vez de avaliar apenas similaridade de sentido
- Diário de observação: [Diário de observação baseado no status de coleta JSONL para seleção de repositório de teste](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [Observação de correspondência de base de prompt](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã, criarei vários conjuntos de demo de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente quais evidências levam o Qwen a responder “Sim” ou “Não”

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST; ele serve apenas para direcionar a intenção da análise e o julgamento do Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original
  - O Retriever deve buscar no vetor DB usando APIs, símbolos, identificadores e palavras‑chave de intenção extraídas do trecho de código, não pelo caminho do arquivo
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo de passagem da entrada de código‑fonte para a análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot  
  - `docs_chunks` é usado no fluxo de geração de descrições de código. A partir de fragmentos de AST/código e prompts, busca trechos da documentação oficial, descarta evidências irrelevantes e cria JSONL de descrições.  
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.  
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas o modo de uso da função, a composição de argumentos e o padrão de chamada foram alterados como um todo.  
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda  
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/chamada), e salva em JSONL.  
  - Os resultados da busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados como fluxo JSONL/score DB.  
  - Ainda não defini as colunas, o modo de agregação e os rótulos de classificação do score DB; por enquanto, ele funciona apenas como repositório de resultados preliminares antes da classificação do sistema de arquivos.  
  - Planejo usar o sistema de arquivos classificado como fonte para projetar SFT e DPO.  
  - Ao documentar o método de classificação por LLM, descobri que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3 000 caracteres do Markdown em vez do documento completo; corrigi para que todo o Markdown seja transmitido.  
  - Esse trabalho reforçou que a documentação não é apenas um registro, mas um processo de verificação do comportamento real do código.  
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, observei que o estado anterior não foi reiniciado e a execução continuou.  
  - Após a reinicialização, o arquivo que estava em processamento voltou ao status `pending`; ao retomar, o app reutilizou os resultados de classificação existentes e continuou a partir do mesmo arquivo.  
  - Concluí que, em tarefas de conversão longas, é necessário configurar alertas que avisem precocemente sobre encerramento ou indisponibilidade do servidor RunPod.  
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot  
  - Documentei a execução de um contêiner `pgvector/pgvector:pg16` via Docker Compose.  
  - Alinhei a coluna de payload do DB com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.  
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` e índices para buscas por palavra‑chave/exata.  
  - Mantive a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.  
  - Documentação da configuração do DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)  
- Registrei em retrospectiva o processo de conversão de Markdown → JSONL e a preparação para ingestão no DB local  
  - Em vez de inserir o Markdown da documentação diretamente no DB, converto‑o primeiro em JSONL intermediário para pré‑visualização e validação.  
  - Divido o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e organizo a estrutura de forma que seja fácil de carregar no PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)  
- Documentei por que tornei o repositório privado novamente após tê‑lo tornado público e reflito sobre as implicações da abertura  
  - Embora eu me sentisse inseguro sobre meu nível de habilidade, percebi que compartilhar registros pode servir de base para outras pessoas e acelerar meu próprio crescimento.  
  - Também planejei hospedar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar automação de workflow/PR review no GitHub.  
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração no RunPod, adiei a automação de revisão de PR baseada em LLM para um futuro próximo.  
- O trabalho restante para hoje será focar em converter cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e carregá‑los no DB local  
  - Cada arquivo leva mais tempo que o esperado, então ainda não sei se conseguirei concluir todos os 1 500 hoje.  
  - Até agora, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora e 9 minutos.  
  - A velocidade média é de ~1,6 min por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.  
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação que será continuado depois  
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.  
  - Em seguida, seguindo o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), testarei em pequeno escala o fluxo: script Python → parser de código fonte → Retriever → evidence JSONL → chamada à API Qwen 3.6.  
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo o padrão geral oscilar
  - Decidi que devemos primeiro reorganizar toda a arquitetura como um todo e, só então, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Pretendo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a conversa com o Qwen sobre a direção de implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, visualização de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter caracteres ASCII modificados, caracteres Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos pensar em como detectá‑los e normalizá‑los já na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado temporariamente

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me sinto muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/processamento posterior do Godot RAG criadas em 17 de junho
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts preliminares de chunking/processamento posterior/validação e o rascunho inicial do chat/index RAG
  - O diretório `work/godot_rag/` foi deixado vazio para que artefatos incorretos não sirvam de referência
- Registrei o motivo da limpeza como retrospectiva
  - Julguei que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” arbitrariamente escolhida pelo LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou gerou novas saídas assumindo que já havia respostas antes da conclusão da etapa
  - Concluí que, quando a proveniência de produções LLM, candidatos regex, bases da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - A camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - A validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda é grosseira
  - A distinção de proveniência entre produções LLM e respostas verificadas é fraca
  - O design para prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a referência de classe, migração e tutoriais são estruturados em Markdown
  - Conforme a estrutura da documentação oficial do Godot, devemos decidir novamente qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir os critérios do relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Concluí que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto, como “crie um mapa”
  - O agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training` e `SWE-agent trajectory training`
  - Como casos de referência, organizei SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do Godot LLM em imagens e texto
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e fluxo de operação/re‑treinamento
  - O ponto central é transformar primeiro o chatbot RAG de 1ª fase em um especialista em documentação do Godot e, usando‑o, rotular/processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final de rótulo ao LLM, a rotulagem e a verificação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulo, montagem/verificação de JSONL, usando DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados a serem gerados em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei em nota separada o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o caminho desde a preparação do documento original `godot_docs_full.zip`, chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB para que o sistema decida os rótulos
  - Após estruturar os dados do GitHub, executei o julgador RAG e separei o papel do LLM para apenas auxiliar na geração de código corrigido, explicações e amostras de QA
  - No SFT inicial do Qwen 3.6, foquei em priorizar Godot 4, saída básica de GDScript e rejeição de API do Godot 3; depois, planejei a extensão para DPO e agente SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança para o remoto
  - O estado antes da reescrita foi preservado no branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos de registro
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava rastrear a documentação oficial do Godot, converter projetos do GitHub para formatos `md` e `jsonl` e, via chatbot RAG, determinar se o projeto era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um único projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adicionam ainda os trechos de documentação oficial buscados via RAG, o tamanho da entrada cresce, tornando mais crítico projetar quais arquivos e trechos devem ser selecionados em vez de simplesmente acumular documentos
- Questionei o formato do conjunto de dados de perguntas/respostas
  - Uma solicitação como “crie um mapa” pode não ser resolvida apenas com um trecho de código de resposta
  - Na prática, são necessárias etapas de inferência como entender a estrutura do projeto, identificar assets a usar, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, me pergunto se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar durante o processamento por chunks
  - Mesmo ao pedir “crie um mapa com Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos pré‑treinados de Python
  - Senti a necessidade de injetar fortemente o contexto de Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código de Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e quais julgamentos fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso reforçar o design de prompts, tags, filtros e critérios de dados preferenciais para que o contexto de Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento depois de um tempo
  - Enquanto isso, o desejo de deixar apenas registros perfeitos acabou adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos cerca de 10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimentei colocar um modelo da série Qwen no PC local para reduzir os custos do RunPod
  - Tentei rodar um modelo de 9B no WSL em um ambiente RTX 3060
  - Porém, a velocidade de conexão de rede e a latência eram problemáticas; antes mesmo de gerar a resposta, a fase de pensamento levava mais de 5 min, então interrompi o experimento local
- Investiguei como coletar datasets para treinar um modelo especializado em Godot
  - Verifiquei o dataset de referência do Hugging Face: [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório do GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e as diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Percebi que, ao usar pistas de versão como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, até linguagens menos populares sem arquivos de dependência JSON podem ser filtradas por versão
- Assisti a um vídeo de fine‑tuning sobre a linguagem clássica OPL para entender o fluxo de fine‑tuning
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são tarefas distintas
- Perguntei ao coach da SSAFY como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset de Godot que estou usando se assemelha mais a um dataset bruto de código do que a um Q&A para treinamento de assistente
  - Concluí que, para criar um produto de chatbot, é melhor gerar pares pergunta/resposta usando um LLM e convertê‑los em um dataset de instruções, em vez de inserir o código bruto diretamente
  - Sem esse passo, um pedido como “desenhe o mapa” provavelmente resultaria em respostas centradas em Python, que o modelo já aprendeu bastante
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maioria dos exemplos foca em Python, então não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso do Python nos modelos, incluir claramente o contexto “Godot” nas perguntas aumenta a chance de respostas corretas
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, ao invés de injetar todo o conteúdo no modelo, seria mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Re‑indexar documentos massivos é caro e demorado; portanto, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Esbocei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de dataset de perguntas/respostas → treinamento do modelo`
  - Contudo, percebi que, para filtrar corretamente e gerar respostas precisas, era necessário entender bem as mudanças de Godot 3 para 4
  - Caso contrário, códigos de Godot 3, Python ou APIs antigas poderiam se misturar nos dados de resposta, então reavaliei a arquitetura
- Projetei uma estrutura onde um chatbot RAG baseado na documentação oficial fica na frente para classificar e converter versões Godot 3/4
  - A ideia é rastrear a documentação oficial de migração e a documentação de Godot 4, criar um chatbot RAG e usá‑lo para determinar se os dados coletados são de Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam transformados em dataset de instruções
- Obtive insights adicionais sobre SFT/DPO conversando com o ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4 e rejeição/correção de APIs Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência onde “resposta ruim = resposta contendo código Godot 3” e “resposta boa = resposta contendo apenas código puro Godot 4”
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1 500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total de um modelo grande
- Recebi conselhos adicionais de um veterano sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Em vez de fazer fine‑tuning em tempo real, é melhor processar coleta, pré‑ e pós‑processamento de dados quase em tempo real e executar o treinamento em batch
  - Decidi adotar um processamento em lote baseado em métricas, disparando RL ou fine‑tuning quando o dataset atingir um tamanho específico
  - Como o custo de re‑indexação não pode ser eliminado completamente, priorizei a estabilidade do pipeline de coleta e processamento de dados sobre a latência de treinamento
- Direção geral consolidada
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG centrada no Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Aplicar filtragem inicial usando as configurações `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Usar o chatbot RAG para determinar se o conteúdo é Godot 3/4, se usa APIs antigas e se é adequado ao Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar o modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “perfeitos”, acabei não registrando o processo
  - Percebi que os experimentos falhos, os pontos de bloqueio e as mudanças de decisão ao longo do caminho são registros valiosos para orientar os próximos passos
  - A partir de agora, em vez de buscar apenas resultados impecáveis, pretendo registrar continuamente tentativas e decisões para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

2 de junho de 2026

- Como modelo auxiliar para tarefas no Godot, decidimos experimentar novamente [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então planejamos que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens dos assets
  - O Codex salvará em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, finalidade, se há duplicação e observações, tudo em descrição em inglês
  - Planejamos que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG
- No Qwen, investigamos candidatos a Reddit MCP via `web-search-mcp` e adicionamos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimento para anexar o fluxo de busca/investigação do Reddit como MCP, facilitando a localização de casos da comunidade ou materiais de solução de problemas relacionados ao Godot
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPUs locais/servidores
- Como candidato a fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Caso no futuro seja necessário adaptar ou ajustar o modelo com base em padrões de trabalho ou falhas no Godot, pretendemos experimentar essa ferramenta
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp
  - No llama.cpp, o tool calling do Qwen Code não foi conectado corretamente, resultando em textos como `<function=glob>`
  - No vLLM há maior probabilidade de tool calling, mas nos experimentos atuais nenhum dos dois conduziu a correções de código estáveis
  - A combinação atual de modelo/serviço mostrou falta de capacidade para entender e corrigir o contexto geral do projeto; porém, decidimos encará‑lo como tarefa de fine‑tuning/alinhamento de ambiente ao invés de desistir
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de realizar correções reais de código
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo coach e decidir se o incorporamos ao fluxo de experimentação/otimização do projeto
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa
  - O trabalho prático de hoje foi rodar o Godot e observar o estado do mapa
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, ficou difícil decidir melhorias no mapa
- Customização do web‑search MCP no repositório privado
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração
- Teste comparativo entre Qwen Code, Codex e OpenCode
  - Qwen Code tende a repetir respostas e reiniciar planos com frequência
  - Codex e OpenCode mostram limitações na compreensão do contexto Godot e na interpretação de imagens
  - Algumas ferramentas falham ao montar o plano, e sub‑agentes de pesquisa consultam o sistema de arquivos de forma inesperada
- Experimento com modelo especializado para Godot
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` rodado no RunPod
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot, por isso testamos um modelo especializado
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado
- Reflexão sobre uso de ferramentas de IA
  - Qwen Code parece que, sem ajuste fino conforme a documentação, continuará apresentando problemas recorrentes independentemente do modelo usado
  - Trabalhos no Godot são difíceis de considerar concluídos sem validação visual da execução
  - Deixei a impressão de que essa área pode não ser a melhor combinação para mim
  - Decidi que a partir de amanhã irei coletar padrões de trabalho necessários no Godot e iniciar um fine‑tuning
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)
- Ata da reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code
  - Alinhamos o workflow `.github` e o caminho de configuração `.qwen` do `qwen-code` original ao branch `test/ci-verify`
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão
  - Verificamos a configuração das GitHub Actions relacionadas a revisão de PRs do Qwen, triagem de issues e bot de follow‑up
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado nas workflows automáticas do Qwen conforme o repositório atual
- Resumo da integração da API Qwen auto‑hospedada no RunPod
  - Necessário definir nos Secrets do GitHub Actions `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso de PAT do GitHub, não chaves de API do modelo
- Limpeza de CI
  - Removemos o workflow de verificação SDK Python e E2E Tests que pressupõe a estrutura original do Qwen Code
  - O projeto atual não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, portanto manter o CI original causaria falhas
  - O `Idea World CI` foi simplificado para `npm ci` + `npm run lint`, adequado ao repositório atual
  - No PR #3, após sucesso nas verificações de lint mais recentes e execução manual da revisão de PR do Qwen, concluímos o squash merge
- Investigação do MCP de busca web
  - Verificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`
  - Referência: https://github.com/mrkrsl/web-search-mcp
  - Planejamos fazer um fork e customizar o formato de resultados e o fluxo do Qwen Code futuramente
- Problema encontrado ao usar o modelo Qwen 3.6
  - Interpretamos erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos de `.qwen`
  - Confirmamos que tarefas simples de sincronização de diretórios exigem verificação prévia de diff entre origem e destino
  - A capacidade de buscar resultados na web melhorou, mas ainda precisamos validar a interpretação desses resultados no contexto de tarefas de código
- Após as 14h, falha de internet interrompeu o servidor Qwen no RunPod, pausando verificações automáticas adicionais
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
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (RunPod auto-hospedado)
- LLM: Qwen 3.6 35B (RunPod) para desenvolvimento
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
