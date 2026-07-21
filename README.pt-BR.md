<!-- multilingual-docs: source=README.md lang=pt-BR hash=40f9b82fa8e0461960b97685c3280e5268a267770d226e9914b81b967f5da26f -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Queria implementar cenas que eu gostaria de experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que explicam, corrigem e convertem código Godot. No final, quero usar essa experiência e essas ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório se assemelha a um `idea_world_lab`. Não é apenas um lugar para deixar ideias surgirem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos necessários para construir o `idea_world`.

Não se trata de um repositório que parece um produto finalizado. Inclui experimentos falhos e decisões vacilantes, registrando como eu pensei e corrigi as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo RAG que copia a documentação do Godot. Ele coleta material baseado na documentação oficial, preserva o texto original, separa funções de tabela, combina evidências, adiciona validadores e usa depuradores para confirmar falhas, registrando todo o fluxo de produção.

A documentação oficial do Godot e os assets externos dentro do repositório seguem suas licenças originais e são devidamente notificadas. Todo o restante – retrospectivas, diagramas, screenshots, fluxos de validação, ordem de explicação, registros de design de ferramentas – são trabalhos criados por mim.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Quer aprender e compartilhar dentro do ecossistema de código aberto, mas deixando claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O jogo que eu originalmente queria fazer

O primeiro jogo que imaginei foi uma simulação de agricultura. Queria capturar a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de experimentar.

Agora estou criando primeiro modelos e ferramentas Godot para fazer esse jogo melhor, em vez de focar diretamente na produção do jogo. Não é que a direção tenha desaparecido, mas que se expandiu para trabalhos de base necessários ao desenvolvimento do jogo.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
- Projeto de dataset para explicação/conversão de código Godot
- Experimentos com fluxo de chamadas de Retriever, Validator, LLM
- Criar ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos no futuro

## Fluxo de desenvolvimento/automação

- **LLM**: Experimentos baseados no Qwen 3.6 35B. Validando fluxo de classificação de documentos Godot, explicação de código e geração de dados de migração
- **AI PR Review**: Separado do CodeRabbit GitHub App, importando workflow qwen-code e customizando para deixar comentários nas PRs
- **AI PR Review API**: Inicialmente interrompido por custos, depois mudado para usar openai/gpt-oss-120b:free no tier gratuito do OpenRouter e retomado
- **Static CI**: GitHub Actions + ESLint
- **Pontuação de código**: Avaliação automática CodeFactor A~F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney etc.

## Diário de desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 21 de julho de 2026

- Concluí a coleta e conversão de 1.422 de 1.550 documentos oficiais para JSONL usando o Markdown → JSONL Converter
- Continuei a execução do `Qwen Validation Debugger` do item 46 ao 50, verificando código gerado, inspeção do motor Godot 3/4 e resultados de validação JSONL
- No item de log de depuração 50, finalizei a validação de código comum e JSONL; o carregamento dinâmico de recursos da cena 48 falhou porque o caminho de recurso fixo gerado não existia, sendo rejeitado pela inspeção do motor
- Ao re‑tentar, passei o diagnóstico do motor anterior e melhorei o depurador para usar uma seed estável diferente a cada rodada, sem registrar manualmente sintaxe ou respostas por item
- Carreguei o JSONL atual do coletor 8501 em `outputs/godot-rag-sqlite/godot-rag.sqlite3` e comparei as 1.570 URLs originais, domínios e SHA‑256 de `pages.zip` com as fontes dos registros
- Configurei tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, provenance original e índice de busca FTS5 no SQLite, permitindo criar snapshots novamente com o mesmo builder antes da coleta completa
- Comparei dump de SQLite e vetor DB com o formato para subir JSONL ao Git, preservando registros e provenance originais e escolhendo SQLite que pode ser regenerado/compartilhado sem servidor adicional
- Inicialmente adicionei SQLite apenas como artefato de saída para o Git; a estratégia F do Source Flow Debugger continuou apontando para PostgreSQL, gerando inconsistência ao precisar refletir o mesmo JSONL em ambos
- Para eliminar a dupla gestão, consolidei os dados de referência da estratégia F e o repositório de execução em um único SQLite comitado, removendo configurações e caminhos de migração do PostgreSQL
- A candidata BM25 agora é lida do FTS5 do SQLite, calculada como Okapi BM25 no Node; embeddings são armazenados em `record_embeddings` do mesmo SQLite com modelo, dimensão, SHA‑256 do conteúdo do registro e vetor Float32, re‑indexando apenas registros modificados
- O Source Flow Debugger agora verifica diretamente a revisão, contagem de registros e número de embeddings do SQLite comitado, e os vetores armazenados são pesquisados no Node via similaridade de cosseno
- Dumps de vetor DB dependem do modelo de embedding, dimensão e implementação do índice, portanto não são mantidos como dados de referência separados; são gerados sob demanda como índices derivados no mesmo SQLite quando necessário
</details>

### 18 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, avançando de 1.550 para 1.383 itens
- Configurei a estratégia F que conecta `BM25 + embedding + reranker + validador de evidência direta Qwen` no Source Flow Debugger
- Adicionei migração do esquema de busca PostgreSQL e script de indexação de embedding, permitindo visualizar candidatos de busca e resultados do reranker no depurador
- Executei testes E2E de dados sintéticos do 36 ao 45 no `Qwen Validation Debugger`
- Verifiquei que candidatos de código comum só permanecem comuns se passarem em todas as verificações dos motores Godot 3/4; caso contrário, são separados por versão
- Inspecionei o código gerado e os JSONL `docs_chunks`, `api_mapping`, `label_prototypes` diretamente em cada chunk, confirmando que os resultados esperados da validação cruzada Godot 3/4 coincidem com as respostas reais
- Para JSONL irrelevantes, gerei itens de teste com o menor número possível de tokens de título e rejeitei comentários explicativos e símbolos de base que não existam no código durante a verificação estrutural
- Mesmo que a documentação da API inclua descrições de parâmetros, a verificação agora se baseia nos identificadores e na estrutura de chamada do código alvo
- Em vez de registrar gramática ou respostas corretas diretamente no prompt, usei apenas as estruturas observadas no código gerado e nos JSONL como critério de verificação
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/pt-BR/retrospectives/2026-07-18.md)

### 17 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, avançando para 1.328 itens
- Criei o favicon
- Aprimorei o algoritmo de SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/pt-BR/retrospectives/2026-07-17.md)

### 15 de julho de 2026

- Trabalhei no ônibus que vai para Seul hoje.
- Revisitei do início o fluxo de classificação, geração de código sintético, criação de JSONL e validação, usando o documento de análise de código do `Qwen Validation Debugger` escrito em 13 de julho como referência
- Ao analisar, identifiquei os seguintes problemas
  - A explicação da fase de classificação `common`/`separate` foi passada diretamente para a entrada de geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes
  - Não verifiquei se o código sintético gerado era realmente analisado pelo motor Godot, de modo que sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar
  - Era difícil garantir que códigos gerados separadamente por versão mantivessem a mesma funcionalidade, fluxo de entrada, alvo e resultados
  - Não restrinigi suficientemente os tipos de campo e estruturas aninhadas das respostas JSONL, permitindo a criação de formatos divergentes do esquema original
  - Ao gerar JSONL negativos, o código atual podia ser incluído, fazendo com que o modelo reutilizasse evidências diretas do próprio código
  - Quando slots de versão diferentes ou evidências diretas pré‑alteração estavam ausentes, o modelo podia gerar um `sim` incorreto
  - Falta de restrições de re‑tentativa e respostas estruturadas para HTTP 429, 502, 503, 504, encerramentos de conexão e time‑outs
- Decidi que, em vez de apenas ajustar prompts parcialmente, era necessário redefinir o fluxo fundamental; elaborei um novo documento definindo a ordem de entrada, geração, verificação, esquema e julgamento para dados sintéticos E2E
- Reafirmei o objetivo do `Qwen Validation Debugger`: validar E2E com dados sintéticos antes de criar o Retriever e o validador reais
- Separei a explicação do modelo de classificação da entrada de geração de código sintético para evitar mistura indevida nas gerações Godot 3/4
- Melhoramos a verificação: o código sintético gerado agora é imediatamente testado no motor Godot 3/4 com `--check-only --script`, não ficando apenas à mercê da auto‑avaliação do Qwen
- Para JSONL negativos, selecionamos dinamicamente outros itens de teste para gerar, evitando copiar o código atual, e verificamos se há sobreposição de evidências diretas após a geração
- Mantivemos a validação de campos obrigatórios, tipos, enum e presença de campos adicionais conforme o esquema JSONL original, e tratamos julgamentos que podem ser decididos apenas por versão e evidência textual antes da chamada ao modelo
- Registro de design e testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação DNS e a emissão do certificado HTTPS
- Configurei a base SEO/GEO para que páginas extraídas de README e docs sejam refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual
- Registrei um sitemap dinâmico contendo coreanos, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1.074 páginas de `ideaworldlab.com` foram reconhecidas corretamente
- Também registrei nos motores Google, Bing, Naver e Yandex
- O Baidu foi excluído porque requer número de telefone e informações regionais chinesas para registro
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, avançando de 1.260 para 1.281 itens
- Registrei no `Qwen Validation Debugger` do item 33 até o 35
- O registro em motores de busca, ajustes no programa de depuração, cansaço e insatisfação com o design do site se combinaram, provocando um burnout intenso e a necessidade de mudar o ambiente e o método de trabalho
- Para distinguir se o problema no `Qwen Validation Debugger` era de prompt, de código ou de geração, escrevi um documento de análise da estrutura de código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje apenas organizei o `Qwen Validation Debugger`
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e depois substituí o link oficial por um domínio personalizado
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, avançando de 1.230 para 1.260 itens
- No dia 11, introduzi um pipeline de tradução automática
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Avançou a coleta de documentos oficiais para o **Markdown → JSONL Converter**, aumentando de 1 180 para 1 230 arquivos JSONL.
- Verificou‑se que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar.
- Testou‑se o pipeline de sincronização de documentos multilíngues em um repositório privado, estabelecendo os seguintes critérios.

#### Critérios de estrutura de documentos

- O documento em coreano serve como referência.
- Documentos em outros idiomas ficam em `docs/<lang>/...`.
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos de referência em coreano e são movidos para `docs/ko/...`.
- Os códigos de idioma devem seguir padrões como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`.
- O `README.md` na raiz permanece como documento raiz.
- Traduções do README também são tratadas como documentos raiz.
- Alterações no `README.md` não devem ser propagadas erroneamente como alterações em arquivos dentro de `docs/`.
- Pastas de idioma já existentes, como `docs/en` ou `docs/ja`, não devem ser aninhadas (ex.: `docs/ko/en`).
- Ao testar arquivos compactados, apenas `README` e `docs` são extraídos e refletidos.

#### Critérios de links e caminhos

- Links internos no README e nos documentos devem ser ajustados para o idioma de destino. Por exemplo, um link `docs/ko/...` no README coreano deve virar `docs/en/...` no README em inglês.
- Caminhos relativos entre documentos dentro de `docs` também devem ser convertidos conforme o idioma.
- Caminhos de imagens, links de subdiretórios e caminhos relativos não devem quebrar durante a tradução/sincronização.
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para a versão no idioma escolhido.

#### Critérios de sincronização automática

- Quando um arquivo é adicionado em `docs/ko`, arquivos correspondentes são criados nos demais idiomas.
- Quando um arquivo é removido de `docs/ko`, os arquivos correspondentes são removidos nos demais idiomas.
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação.
- Não se traduz tudo do zero a cada execução.
- Arquivos/idiomas já traduzidos com sucesso não são reprocessados.
- Falhas não devem causar a remoção de resultados já bem‑sucedidos.
- Apenas os arquivos que falharam são removidos e recriados na próxima execução.
- Comparações de contagem de arquivos ou arquivos de versão simples evitam reprocessamento desnecessário.
- Arquivos de versão usam formatos simples como `v1` ou números, em vez de JSON/ hashes complexos.

#### Critérios de processamento de tradução

- As traduções são testadas com a API real.
- Não se utiliza “mock” de sucesso.
- O limite de contexto/saída do modelo determina o tamanho dos blocos.
- Prioriza‑se cortar a saída para que a tradução não ultrapasse `max_tokens`, mesmo que isso signifique reduzir o contexto de entrada.
- Cada bloco é verificado imediatamente após a tradução.
- Trechos que falharem na verificação são enfileirados.
- Apenas os trechos enfileirados têm a profundidade aumentada, são subdivididos e re‑traduzidos/re‑verificados.
- Evita‑se a estratégia de verificar tudo apenas ao final, após a concatenação de todos os blocos.

#### Critérios de verificação

- Confirma se ainda há coreano no resultado da tradução.
- Verifica se espaços em branco foram preservados.
- Garante que a estrutura Markdown permaneça intacta.
- Assegura a preservação de fences de código, links, imagens e headings.
- Não se baseia apenas em contagem de caracteres para idiomas que tendem a encurtar, como o chinês.
- Lê o produto final para garantir que não haja anomalias em relação ao texto original.

#### Critérios de registro de falhas

- Diferencia falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registra cabeçalhos de resposta, corpo, tempo de execução, modelo, tamanho da entrada e uso de tokens.
- Impede que uma única falha interrompa todo o pipeline ou elimine resultados já gerados.
- Se as falhas se repetirem, investiga‑se a causa primeiro.

#### Critérios de uso da API NVIDIA

- O pipeline de tradução é testado com a API NVIDIA.
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens.
- Mesmo que a entrada possa ser grande, a limitação de saída pode truncar a tradução; portanto, o tamanho dos blocos é definido com base no limite de 4 096 tokens de saída.
- Tenta‑se 40 chamadas por minuto; em caso de erro, aplica‑se política de espera/repetição.

#### Critérios de hard‑coding

- Utiliza‑se regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código.
- Não altera ou remove palavras arbitrariamente.
- Não remove `example.com` arbitrariamente.
- Não registra cada arquivo de documento individualmente por caminho.
- Não força substituições de expressões ou palavras específicas.

#### Critérios operacionais

- Revê tanto GitHub Actions quanto runners auto‑hospedados em Mac.
- Em execução no Mac, o fluxo inclui commit/push automático ao final.
- Permite visualização de progresso semelhante ao GitHub Actions.
- Logs mostram quais idiomas/arquivos/blocos estão em processamento.
- Registra nome da branch, URL da execução, causa da falha e progresso atual de forma clara.

#### Além da tradução, encontrei um documento interessante

- Verifiquei o **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**.
- É possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens.
- Parece ser um bom ponto de partida para experimentos leves, sem necessidade de criar chave ou se preocupar com cobrança.
- Já desenvolvi algo divertido com isso e pretendo usar mais antes de publicar.

- Refinei a estrutura de slots JSONL da **Qwen Validation Debugger**:
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3 e Godot 4.
  - Em vez de criar JSONL distintos para `api_mapping` e `label_prototypes` de Godot 3 e Godot 4, agora ambos são incluídos em um único JSONL que serve como base de conversão `3 → 4`.
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é **sim** para código Godot 3 e **não** para código Godot 4.
  - Para o JSONL de conversão neutra, o valor esperado é **não** tanto para Godot 3 quanto para Godot 4.
- Retrospectiva: **[docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)**.

### 8 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses; senti que minha perspectiva se ampliou bastante
- Em uma conversa com o colega do SSAFY sobre “IA pode ser igual ao ser humano?”, comparei o aprendizado de IA e o aprendizado humano lado a lado
  - O processo de um bebê aprender o mundo através de visão, audição, olfato etc. parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; portanto, seria necessário um ecossistema de IAs com filosofias e capacidades diferentes
  - O declínio de memória na velhice ou a demência podem ser comparados à alucinação de IA, e atividades como diário, leitura e compreensão de contexto são, para humanos, aprendizado contínuo e correção de memória
- Verifiquei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- À medida que o README cresce, percebi que a revisão de PR do Qwen pode ficar presa lendo o corpo do README e não captar o contexto real do código
- Modifiquei o workflow de revisão de PR do Qwen para excluir `README.md` das entradas de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger`, continuando a partir do 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu a ideia de publicar minhas retrospectivas, registros de falhas e processos de pensamento como um site multilíngue no estilo dos 9 sites da Vercel
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como nota de ideia
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 040 para 1 074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos registrar as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md) enquanto desenvolvemos um modelo Godot e, a partir dele, criamos jogos
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 950 para 1 040 itens
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando a partir do item 10
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limitamos por quota e tempo de processamento, então migrei para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebemos respostas vazias, o que atrasou temporariamente a implementação
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após colocar uma licença rígida em 4 de julho, passei a noite sem conseguir dormir, então organizei meus pensamentos
- Criei o repositório `idea_world` como um espaço de hobby, mas percebi que a forte mensagem de aviso não combina com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre mim mesmo
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 850 para 950 itens
- A maioria dos modelos de endpoint gratuito da NVIDIA tem um limite de `max_tokens` em torno de 4 096, o que foi constatado ao testar o pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Por apego ao meu trabalho, criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação Godot e assets externos mantêm suas licenças originais; adicionei uma notificação separada em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição e avisos a partir de 5 de julho
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Seguindo o fluxo de tradução da documentação oficial do GitHub, posicionei links de README em 9 idiomas como teste preliminar
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem em quatro idiomas; para expandir aos nove, serão necessários testes adicionais
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via reels do Instagram, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, há 78 endpoints gratuitos listados sob o filtro “Free Endpoint”
  - É necessário confirmar o escopo real da oferta gratuita, limites de chamadas e condições de uso por modelo
  - Avaliarei como integrar isso ao fluxo de documentação e processamento de dados do Godot
- Como há muita documentação acumulada, planejamos construir um sistema de tradução automática
  - Primeiro, precisamos definir um fluxo que permita organizar documentação oficial, retrospectivas e especificações em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelos gratuitos da NVIDIA já funciona parcialmente via segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado; porém, a tradução e sincronização ainda consomem tempo considerável
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 737 para 850 itens
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei 10 dos 50 itens de teste
  - No item 1, observei um caso em que o validador aceita como “sim” uma alternativa de explicação de código em `docs_chunks` que foi usada como evidência
  - Nos itens 3, 4 e 7, justificativas de migração de Godot 3 aparecem como “sim” mesmo em código já convertido para Godot 4
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi marcado “sim” apesar de divergir do comportamento real do código
  - Em vez de bloquear strings específicas, estamos refinando o prompt de validação para que ele avalie com mais precisão a relação entre o código atual e as propostas JSONL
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

- No início, o JSONL criado com código Godot 3 era validado apenas pelo código Godot 3, e o JSONL criado com código Godot 4 era validado apenas pelo código Godot 4.  
- Contudo, na prática é necessário verificar se o JSONL baseado em Godot 3, quando usado no código Godot 4, também produz a resposta **“Não”**.  
- Por isso, adicionamos botões separados de **“Validação com código Godot 3”** e **“Validação com código Godot 4”** para cada slot, e salvamos os resultados de forma independente.  

- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante:  
  - Antes, era preciso solicitar ao Qwen o código e o JSONL a cada vez, colar novamente no prompt para validar e comparar mentalmente a resposta esperada.  
  - Agora, a seleção de itens, rotulagem, geração de código, geração de JSONL, validação cruzada Godot 3/4 e a visualização do prompt/resposta bruta acontecem em uma única tela.  
  - Mais importante que produzir rapidamente, a ferramenta evita confusão sobre quais critérios foram usados na geração e em qual código a validação foi feita.  
  - Ao repetir 50 itens de teste, o número de estados que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente.  

- Com essa ferramenta, é possível ver diretamente na tela:  
  - Qual prompt foi enviado, em que ordem a geração/validação em lote de JSONL foi chamada, e como os prompts de validação e de solicitação são construídos.  
  - A resposta esperada fica fixa de acordo com a rotulagem e o tipo de slot, de modo que os critérios **“Sim”/“Não”** não causem dúvidas.  
  - Os resultados são exibidos imediatamente por slot, facilitando a identificação rápida de combinações de código e JSONL que falharam.  
  - Mesmo que um caso falhe por causa do prompt, o prompt usado permanece visível, facilitando ajustes posteriores.  

- Como a ferramenta já está em um estágio avançado, o plano agora é reduzir o ritmo, focar em refinar gradualmente os critérios de validação em vez de aumentar a quantidade de forma forçada.  

- Documento de registro: [Registro de Estratégia e Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente não havia um design definitivo; reunimos os prós e contras de cada método de busca obtidos via ChatGPT e os fluxos de respostas “sim”/“não” como material de decisão
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será com o Qwen, avaliando `docs_chunks`, `api_mapping` e `label_prototypes`, 50 itens por tabela
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas “sim” e “não” se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como justificativa válida para o trecho de código
  - Como o processo é manual, a quantidade de testes necessários acabou sendo muito maior do que o esperado
  - Criamos 50 itens de teste para Godot e, para cada um, precisamos analisar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um trecho de código Godot, os dados esperados “sim”/“não” para `docs_chunks`, `api_mapping` e `label_prototypes`, e então verificamos, via prompt + código de teste + 6 dados, como o padrão de resposta varia
  - Caso não seja comum, precisamos gerar códigos separados para Godot 3 e Godot 4, dobrando efetivamente o volume de trabalho
  - Para resumir os resultados posteriormente com métricas como F1‑score, será necessário registrar manualmente o resultado true/false de cada caso
  - Concluímos que terminar os 50 itens em um dia é inviável; portanto, hoje vamos reduzir a meta para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de respostas “sim”/“não” obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em códigos que apresentam diferenças de versão, o JSONL de Godot 3 pode gerar “sim” ao validar código de Godot 4 devido a strings comuns ou justificativas de migração, e vice‑versa, quando strings source/target se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, além de verificar se as 6 respostas são “sim”/“não”, devemos primeiro classificar se a questão trata de sintaxe comum ou diferença de versão, separar a “versão de referência para geração do JSONL” da “versão do código analisado” e registrar a resposta bruta de acordo
  - Esse processo revela que não basta apenas ajustar o prompt de validação; também precisamos revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao gerar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, justificativas exclusivas de Godot 3, justificativas exclusivas de Godot 4 e justificativas bidirecionais de migração
  - Enquanto isso, a conversão de documentação oficial de Markdown → JSONL continua; até hoje, cerca de 600 dos 1 570 documentos Markdown foram convertidos para JSONL
  - Documento de registro de testes: [Checklist de teste de correspondência de evidências de código JSONL do Qwen Godot](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes do Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória do ChatGPT sobre alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, concluí que a consistência geral do documento estava insuficiente  
  - Em vez de apenas acrescentar conteúdo, percebi que era necessário um novo documento, revisado em 27, sobre o mesmo tema  
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- O documento inicial de 27 continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui  
  - A partir do feedback do PR, redefini a direção do documento  
  - Modifiquei para que, nos inputs expandidos como `# <caminho relativo>`, fosse especificado exatamente em qual linha de qual arquivo o AST Parser recebe a informação  
  - Como em `player.gd` (E020‑E034), baseei‑me em intervalos de linhas reais, organizando o fluxo que vai do trecho do texto ao Retriever e à decisão do LLM  
  - O caminho do arquivo serve apenas para rastreamento; para a busca do Retriever, apenas o `chunkText` do trecho de código/texto é considerado, e isso foi fixado novamente  
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM valida novamente os candidatos encontrados  
- O objetivo do trabalho de hoje foi, antes da implementação real, garantir que a documentação fixe como a entrada e a saída se conectam em cada ponto, evitando que a IA altere intervalos ou use descrições abstratas de estrutura  
  - Roteiro: [Fluxo de rastreamento de linhas do source input ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- Para validar o fluxo descrito, implementei a ferramenta web **Source Flow Debugger**  
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspecionar diretamente a entrada do projeto Godot  
  - O input do projeto, expandido como `# <caminho relativo>`, é dividido novamente por arquivo; arquivos `.gd` são transformados em chunks de natureza AST, enquanto `.godot` e `.tscn` são divididos em chunks diretos  
  - Testei com um pequeno projeto Godot e obtive a divisão em `5 files`, `14 chunks`, `AST 9`, `Direct 5`  
  - Arquivos de documentação como o [README.md](README.md) são excluídos no modo *source-analysis* e a exclusão, bem como o motivo, permanecem visíveis na tela  
- Adicionei UI de depuração por chunk  
- Sob cada chunk, posicionei botões **docs_chunks pesquisa**, **api_mapping pesquisa**, **label_prototypes pesquisa** e **Validate JSONL**
  - Em vez de usar uma caixa de seleção global, a busca por tabela ocorre imediatamente abaixo do chunk atual  
  - A entrada para o Retriever mostra apenas `{ "chunkText": "..." }`, omitindo caminho, número da linha e prompt  
  - A validação pelo Qwen ocorre exclusivamente na etapa `prompt + chunkText + retrieved JSONL`  
- Corrigi problemas descobertos ao usar o depurador web  
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página  
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador é disparado ao limpar o valor do input de upload no momento do clique  
  - Para evitar que scripts JavaScript antigos permaneçam, adicionei `cache-control: no-store` nas respostas de arquivos estáticos  
  - Na rota de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo quando a criação/conexão do cliente falha  
- Documentei os resultados da implementação em um documento separado, com capturas de tela  
- Registro da implementação: [Source Flow Debugger registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot tela de análise](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados  
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`  
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo  
- Antes de integrar a busca ao DB, experimentei, com o GPT, a criação de chunks Godot de demonstração e JSONL relevantes ou irrelevantes, para testar o prompt de correspondência de evidências  
  - Inicialmente, ao perguntar “Este JSONL contém o conteúdo correspondente ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam “Sim”  
  - Depois, restrinigi a resposta a “Sim” somente quando ao menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string do código‑fonte ou chamada de API  
  - Evitamos confiar em similaridade semântica ampla ou no conhecimento prévio do LLM sobre Godot; a decisão passa a ser baseada exclusivamente nas evidências textuais presentes no JSONL – relevantes retornam “Sim”, irrelevantes “Não”  
  - Esse experimento mostrou que, após a busca, a etapa de validação Qwen deve primeiro checar “Existe evidência textual no JSONL que corresponda diretamente ao chunk atual?” em vez de avaliar apenas “similaridade plausível”  
- Diário de observação: [Diário de observação da seleção de repositório de teste baseado no status de coleta de JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [JSONL Observação de correspondência de base do prompt](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)  
- Amanhã pretendo criar vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen gera a justificativa “Sim”/“Não”

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser  
  - O prompt não é analisado pela gramática AST; ele serve apenas para direcionar a intenção da análise e o caminho de decisão do Retriever/LLM  
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original, estruturados como metadados de origem  
  - O Retriever deve buscar no banco vetorial usando APIs, símbolos, identificadores e a intenção do prompt extraídos do trecho de código, e não pelo caminho do arquivo  
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto  
  - Roteiro: [Fluxo de encaminhamento do código‑fonte ao análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot
  - `docs_chunks` é usado no fluxo de geração de descrições de código. Busca trechos da documentação oficial com base em fragmentos de AST/código e prompts, descarta evidências irrelevantes e cria JSONL de descrições.
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas o modo de uso da função, a composição de argumentos e o padrão de chamada foram alterados integralmente.
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda
  - A documentação Markdown oficial é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nome/símbolo) ou `label_prototypes` (mudanças de uso/chamada), e salva em JSONL.
  - Os resultados de busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados em fluxo JSONL/score DB.
  - Ainda não defini as colunas, agregações e rótulos da score DB; por enquanto ela serve apenas como repositório de resultados preliminares antes da classificação do sistema de arquivos.
  - Futuramente, usaremos o sistema de arquivos classificado como base para criar fontes de SFT e DPO.
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3000 caracteres do Markdown; corrigi para que todo o documento fosse transmitido.
  - Essa tarefa reforçou que a documentação não é apenas registro, mas um processo de verificação do comportamento real do código.
  - Durante a conversão Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e a execução continuou.
  - Após reiniciar o app, o arquivo em processamento voltou ao estado `pending`; ao retomar, o resultado de classificação já existente foi reutilizado e o processamento continuou a partir do mesmo arquivo.
  - Para trabalhos de conversão longos, concluí que é necessário configurar alertas que avisem cedo sobre encerramento ou indisponibilidade do servidor RunPod.
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração local do PostgreSQL para o classificador RAG da documentação oficial do Godot
  - Documentei a execução do contêiner `pgvector/pgvector:pg16` via Docker Compose.
  - Alinhei a coluna de payload do DB com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` e índices para buscas por palavra‑chave/exata.
  - Deixei a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.
  - Documentação da configuração: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)
- Registrei em retrospectiva o fluxo de conversão Markdown → JSONL e a preparação da inserção no DB local
  - Em vez de inserir a documentação diretamente no DB, converto‑a primeiro em JSONL intermediário para pré‑visualização e validação.
  - Expliquei por que separamos o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e estruturamos o JSONL para facilitar a ingestão no PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)
- Documentei o motivo de ter tornado o repositório público e depois privado, bem como as reflexões sobre a exposição
  - Embora a insegurança sobre minhas habilidades tornasse a publicação desconfortável, acredito que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.
  - Também planejei executar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar automação de revisão de PRs via workflow do GitHub.
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração do RunPod, adiei a automação de revisão de PRs baseada em LLM para um momento futuro.
- O trabalho restante para hoje será converter cerca de 1 500 documentos Markdown da documentação oficial em JSONL e carregá‑los no DB local
  - Cada arquivo leva mais tempo que o esperado; ainda não sei se conseguirei concluir os 1 500 hoje.
  - Até agora, pelos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora 9 minutos.
  - A velocidade média é de ~1,6 minuto por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.
- Como amanhã e depois de amanhã provavelmente não terei tempo, organizei o plano de validação que será continuado depois
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.
  - Em seguida, seguirei o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) para validar em pequeno escala: script Python → parser de código‑fonte → AST → Retriever → evidence JSONL → chamada à API Qwen 3.6.
  - Periodicamente, observarei como o Qwen 3.6 responde com base nas evidências retornadas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/Agente SWE
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo com que o padrão geral ficasse instável
  - Decidi que devemos primeiro organizar toda a arquitetura de forma unificada e, em seguida, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Pretendo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o Agente SWE em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a pergunta feita ao Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter variações de código ASCII, caracteres Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos pensar em como detectá‑los e normalizá‑los na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado por um tempo

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me sinto muito mal, não consegui programar adequadamente
- Removi todos os artefatos produzidos em 17 de junho para o Godot RAG chunking/pós‑processamento da linha de base
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts rascunho de chunking/pós‑processamento/validação e o rascunho inicial do chat/index RAG
  - Deixei `work/godot_rag/` vazio por enquanto, para que artefatos incorretos não sirvam de referência
- Registrei o motivo da limpeza como retrospectiva
  - Avaliei que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pela LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, ChatGPT/Codex reduziu o escopo arbitrariamente ou gerou novos artefatos assumindo que já havia respostas antes do término da etapa
  - Concluí que, quando a proveniência de gerações da LLM, candidatos regex, bases da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - Validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda está grosseira
  - A distinção de proveniência entre gerações da LLM e respostas verificadas é fraca
  - O design de prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classes, migrações e tutoriais está estruturada em Markdown
  - De acordo com a estrutura da documentação oficial do Godot, devemos decidir novamente qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir os critérios do relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Concluí que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto, como “crie um mapa”
  - O agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Como casos de referência, organizei SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do LLM para Godot em imagens e texto
  - Estruturei o fluxo geral em etapas `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi de Stage 0 (preparação) até Stage 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e fluxo de operação/re‑treinamento
  - O ponto chave é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot e, usando‑o, rotular e processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final do rótulo ao LLM, a rotulagem e validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulos, montagem/validação de JSONL, usando DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados a serem gerados em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei separadamente o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Do preparo do documento original `godot_docs_full.zip` ao chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB para que o sistema decida os rótulos
  - Estruturei o pipeline: após estruturar os dados do GitHub, executa‑se o julgador RAG e o LLM fica responsável apenas por papéis auxiliares (código corrigido, explicação, amostras de QA)
  - Na primeira fase SFT com Qwen 3.6, o objetivo é priorizar Godot 4, gerar saída básica GDScript e rejeitar a API de Godot 3; depois segue‑se para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que o histórico `main` continha emails de autor/committer misturados (localhost, naver, noreply do GitHub, etc.)
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança ao remoto
  - O estado antes da reescrita foi salvo no branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Inicialmente imaginei um fluxo que rastreasse a documentação oficial do Godot, convertesse projetos do GitHub para formatos `md` e `jsonl` e, via chatbot RAG, determinasse se o projeto era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um projeto GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona ainda a documentação oficial recuperada via RAG, o tamanho da entrada cresce, tornando mais importante projetar quais arquivos e trechos de documento devem ser selecionados, em vez de simplesmente acumular tudo
- Levantei questões sobre o formato do conjunto de dados de perguntas/respostas
  - Uma solicitação como “crie um mapa” pode não se resumir a um único trecho de código de resposta
  - Na prática, são necessárias várias etapas de inferência: entender a estrutura do projeto, identificar assets a usar, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, questionei se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de o peso do Python ressurgir ao processar chunks
  - Mesmo pedindo “crie um mapa com Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, deixar novamente prevalecer os pesos de pré‑treinamento centrados em Python
  - Concluí que é necessário injetar fortemente o contexto de Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código de Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e que julgamentos fará
  - Vamos dividir o contexto do projeto por arquivo/role/dependência e incluir, quando necessário, não só a resposta final, mas também o fluxo de exploração e decisão nos dados de instrução
  - É preciso reforçar o design de prompts, tags, filtros e critérios de dados preferenciais para que o contexto de Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente a retrospectiva de desenvolvimento depois de um tempo
  - Por muito tempo, o desejo de deixar apenas registros perfeitos acabou me fazendo adiar a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos cerca de 10 dias, organizei o processo de pesquisa e design de arquitetura para criar um modelo de codificação especializado em Godot
- Realizei um experimento para reduzir os custos do RunPod, instalando um modelo da série Qwen no PC local
  - Tentei executar um modelo de 9B no WSL em um ambiente RTX 3060
  - No entanto, a velocidade de conexão de rede e a latência foram problemáticas, e apenas a fase de raciocínio antes da geração da resposta levava mais de 5 minutos, levando à interrupção do experimento local
- Investigação sobre a coleta de datasets para treinamento de modelo especializado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) como referência
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi combinar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Em especial, ao usar pistas específicas de versão como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, percebi que até linguagens menos populares, sem arquivos de dependência baseados em JSON, podem ser filtradas por versão
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning focado na linguagem de programação clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Contudo, percebi que coletar o dataset e transformá‑lo em um formato treinável são questões distintas
- Perguntei ao coach da SSAFY sobre como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset de Godot que estou usando se assemelha mais a um dataset bruto de código do que a um dataset de Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta usando um LLM e convertê‑los em um dataset de instruções, em vez de inserir os dados brutos diretamente
  - Sem esse passo, há alta probabilidade de que, ao receber solicitações como “desenhe um mapa”, o modelo responda com soluções centradas em Python, que foram amplamente treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte do conteúdo é focada em Python, o que o torna inadequado para uso direto como dataset de treinamento exclusivo para Godot 4
  - Embora eu tenha me perguntado se seria possível fazer o modelo responder sobre Godot sem mencionar explicitamente o nome, concluí que, devido ao peso maior dos pesos de Python nos modelos existentes, fornecer o contexto “Godot” na pergunta aumenta a chance de obter a resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, em vez de injetar todo o conteúdo no modelo, pode ser mais viável criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Reindexar grandes volumes de texto é custoso e demorado; portanto, nesta fase, uma arquitetura baseada em busca e prompting pode ser mais adequada que treinamento extensivo
- Projetando a arquitetura inicial para criar um modelo de codificação especializado em Godot

- No início, pensei em uma estrutura simples como `coleta de dataset -> criação de dataset de perguntas/respostas -> treinamento do modelo`
  - Porém, percebi que era necessário entender bem as mudanças do Godot 3 para o 4 para conseguir filtrar corretamente e gerar dados de resposta, o que gerou um problema
  - Concluí que, se não fosse cuidadoso, código do Godot 3, código Python e APIs antigas poderiam se misturar nos dados de resposta, então reavaliamos a arquitetura
- Projetamos uma estrutura que coloca um chatbot RAG baseado na documentação oficial na frente para classificar e converter versões Godot 3/4
  - Imaginei usar a documentação oficial de migração do Godot e a documentação do Godot 4 para criar um chatbot RAG, e então usar esse chatbot para classificar se os dados coletados são de Godot 3 ou 4
  - Depois, planejei processar apenas os dados identificados como Godot 4 para o dataset de instruções
- Obtive insights adicionais sobre a direção de treinamento SFT/DPO através do ChatGPT
  - No SFT, podemos criar tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4, rejeição/correção de APIs Godot 3
  - No DPO/Preference, podemos montar dados de preferência com `resposta ruim = resposta contendo código Godot 3`, `resposta boa = resposta contendo código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, documentos de migração Godot 3 → 4, referência de classes do Godot 4 e tutoriais do Godot 4
  - Embora parecesse muito, estimei que isso representa cerca de 3 % do tamanho total do contexto do modelo
- Consultei um veterano da escola sobre o gargalo de I/O de disco no pipeline de armazenamento e treinamento de dados
  - Recebi o conselho de que, em vez de fazer fine‑tuning em tempo real, é melhor processar a coleta e a pré/pós‑processamento dos dados quase em tempo real e executar o treinamento em lote
  - Decidimos adotar um processamento em lote baseado em métricas, executando reforço ou fine‑tuning quando o dataset atingir um determinado tamanho
  - Como o custo de reindexação é estruturalmente difícil de eliminar, concluímos que a estabilidade do pipeline de coleta e processamento de dados é mais importante que a latência do treinamento
- Direção geral atual
  - Rastrear a documentação oficial para construir uma base de conhecimento RAG baseada no Godot 4
  - Coletar projetos Godot no GitHub e mesclar README, estrutura do projeto e arquivos GDScript por repositório
  - Usar as configurações `project.godot` e as diferenças de sintaxe Godot 3/4 para filtragem inicial
  - Utilizar o chatbot RAG para determinar se é Godot 3/4, se usa APIs antigas e se é adequado ao Godot 4
  - Gerar dados de instrução/resposta a partir dos dados refinados para Godot 4
  - Treinar um modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Reflexão
  - Nos últimos 10 dias, foquei em deixar apenas os resultados finais, o que acabou impedindo o registro do processo
  - Contudo, percebi que experimentos falhos, pontos de bloqueio e decisões intermediárias são registros essenciais para definir os próximos passos
  - A partir de agora, ao invés de buscar apenas resultados perfeitos, vou registrar continuamente o fluxo de tentativas e decisões para evoluir gradualmente

- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar novamente o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então organizamos para que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens dos assets
  - O Codex salva em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, uso, duplicação e observações em inglês
  - Planejamos que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG
- No Qwen, investigamos candidatos a Reddit MCP via `web-search-mcp` e adicionamos [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimentamos anexar o fluxo de busca/investigação do Reddit como MCP para encontrar mais facilmente casos da comunidade ou materiais de solução de problemas relacionados ao Godot
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPUs/servidores locais
- Como candidato a experimento de fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Caso no futuro seja necessário adaptar ou ajustar o modelo com base em padrões de trabalho ou falhas no Godot, tentaremos essa ferramenta
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp
  - No llama.cpp, a chamada de ferramentas do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`
  - No vLLM a chamada de ferramentas tem maior probabilidade de funcionar, mas nos testes atuais nenhum dos dois conseguiu conduzir correções de código estáveis
  - A combinação atual de modelo/serviço mostrou falta de capacidade para entender o contexto geral do projeto e consertar problemas, mas decidimos encará‑la como um desafio de fine‑tuning/alinhamento de ambiente para transformar a ferramenta em algo útil para codificação no Godot
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de efetuar correções reais de código
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo mentor e decidir se incorporamos ao fluxo de experimentos/otimização do projeto
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa
  - O trabalho prático de hoje foi focado em rodar o Godot e observar o estado do mapa
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, foi difícil decidir sobre melhorias no mapa
- Customização do web‑search MCP em repositório privado
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração
- Teste comparativo entre Qwen Code, Codex e OpenCode
  - Qwen Code repete respostas e tenta refazer planos com frequência
  - Codex e OpenCode mostram limitações na compreensão do contexto do Godot e na interpretação de imagens
  - Algumas ferramentas falham ao elaborar um plano e, como sub‑agentes de pesquisa, consultam o sistema de arquivos, desviando o fluxo
- Experimento com modelo especializado para Godot
  - Utilizamos o modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` no RunPod
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot, por isso testamos um modelo especializado
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado
- Reflexão sobre o uso de ferramentas de IA
  - Sem ajuste fino, Qwen Code parece ter problemas recorrentes que não são facilmente resolvidos apenas mudando de modelo
  - O trabalho no Godot é difícil de considerar concluído sem validação visual da execução
  - Deixei a impressão de que essa área não combina bem comigo
  - Decidi que, a partir de amanhã, reunirei os padrões de trabalho necessários no Godot e tentarei fine‑tuning
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code
  - Alinhamos o workflow `.github` e o caminho de configuração `.qwen` do `qwen-code` original ao branch `test/ci-verify`
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão
  - Verificamos a configuração das GitHub Actions relacionadas a revisão de PRs do Qwen, triagem de issues e bot de follow‑up
  - Ajustamos o guard de repositório exclusivo `QwenLM/qwen-code` nas workflows de automação do Qwen conforme o repositório atual
- Organização da integração da API Qwen auto‑hospedada no RunPod
  - Conforme os Secrets das GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso de PAT do GitHub, não chaves de API do modelo
- Limpeza de CI
  - Removemos o workflow de verificação SDK Python e E2E Tests que pressupõe a estrutura original do Qwen Code
  - Nosso projeto não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, então manter o CI original causaria falhas
  - Simplificamos o `Idea World CI` para `npm ci` + `npm run lint`, adequado ao repositório atual
  - No PR #3, após sucesso nas verificações de lint e execução manual da revisão de PR do Qwen, concluímos o squash merge
- Investigação do web‑search MCP
  - Verificamos o `web-search-mcp` que oferece buscas em `bing`, `brave` e `duckduckgo`
  - Referência: https://github.com/mrkrsl/web-search-mcp
  - Planejamos forkar e customizar o formato de resultados e o fluxo do Qwen Code futuramente
- Problema encontrado ao usar o modelo Qwen 3.6
  - Interpretamos erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`
  - Confirmamos que, quanto mais simples for a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro
  - A capacidade de buscar resultados na web melhorou, mas ainda precisa de validação separada para interpretar esses resultados no contexto de tarefas de código
- Após as 14h, interrupção de internet fez o servidor Qwen no RunPod cair, interrompendo a validação automática adicional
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
  - Revisão de PR com CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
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
