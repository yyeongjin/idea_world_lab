<!-- multilingual-docs: source=README.md lang=pt-BR hash=2b1c7d23e7b326b028dcfd7308c19be14218e9008cf821e80df87b254b1016b5 -->

# Idea World Lab

[Coreano](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar o `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Eu queria implementar cenas que eu gostaria de experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que expliquem, corrijam e transformem código Godot. No final, com base nessa experiência e nas ferramentas, quero também criar o `idea_world` que desejo.

Portanto, este repositório se assemelha a um `idea_world_lab`. Não é apenas um local para deixar ideias surgirem, mas um espaço de trabalho onde registro experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelos e direções de desenvolvimento de jogos necessários para construir o `idea_world`.

Entretanto, não é um repositório que deve parecer um produto finalizado. Inclui experimentos fracassados e decisões vacilantes, servindo como um registro de como eu penso e faço ajustes.

## Natureza do Projeto

Este projeto não quer terminar como um exemplo de RAG que simplesmente copia a documentação do Godot. Estamos coletando material baseado na documentação oficial, preservando o texto original, separando funções de tabela, correspondendo evidências, adicionando validadores e registrando fluxos de produção que verificam falhas com depuradores.

Os documentos oficiais do Godot e os assets externos no repositório seguem suas licenças originais e são indicados separadamente. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem das explicações e registros de design de ferramentas são trabalhos criados diretamente por nós.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que vivenciamos.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O Jogo que Eu Originalmente Queria Criar

O primeiro jogo que imaginei foi uma simulação de agricultura familiar. Queria reproduzir a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente, dentro do jogo.

Agora, em vez de focar na produção do jogo em si, estou primeiro criando o modelo e as ferramentas do Godot que ajudarão a fazer esse jogo melhor. Não é que a direção tenha desaparecido; ela se expandiu para trabalhos de base necessários à criação do jogo.

## Interesses Atuais

- Coleta da documentação oficial do Godot e conversão para JSONL  
- Organização de evidências para migração do Godot 3 → Godot 4  
- Projeto de dataset para explicação e conversão de código Godot  
- Experimentos com fluxos de chamada de Retriever, Validator e LLM  
- Criação de ferramentas e modelos que, mais tarde, possam ser reconectados à produção de jogos  

## Fluxo de Desenvolvimento/Automação

- **LLM**: Experimento baseado no Qwen 3.6 35B. Validando fluxos de classificação da documentação do Godot, explicação de código e geração de dados de migração.  
- **AI PR Review**: Separado do CodeRabbit GitHub App, trazendo o workflow qwen-code e customizando‑o ao meu gosto para deixar comentários nas PRs.  
- **AI PR Review API**: Inicialmente interrompido por questões de custo, mas agora refeito usando o caminho que utiliza openai/gpt-oss-120b:free no tier gratuito do OpenRouter.  
- **Static CI**: GitHub Actions + ESLint  
- **Pontuação de Código**: Avaliação automática CodeFactor de A~F  
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.  

## Diário de Desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 30 de julho de 2026

- Nos últimos dois meses, parece que só observei a coleta de dados e a busca por chunks, o que me mergulhou em um profundo sentimento de frustração quanto ao progresso; além disso, como passei a maior parte do tempo apenas coletando, nesta semana assisti principalmente aos vídeos da AWS MLA Udemy.
- No dia 24, alterei a tela inicial do site, que estava vazia, para uma lista de registros de desenvolvimento por data e ajustei a estrutura da tela para que a lista mensal no modo móvel não se estendesse lateralmente, mas sim dobrasse.
- De 28 a 29, dividi o arquivo real `hexagonal_map` em 134 chunks para testar a busca em SQLite JSONL, e elaborei um relatório comparando os resultados de retorno BM25 com o texto original em SQLite.
- Hoje continuei analisando os resultados de busca em SQLite baseados na coleta de dados e nos chunks de código-fonte reais, verificando se o JSONL encontrado corresponde ao texto original em SQLite.
- Retrospectiva: [docs/retrospectives/2026-07-30.md](docs/pt-BR/retrospectives/2026-07-30.md)

### 23 de julho de 2026

- Alterado para que o arquivo fixo da raiz do domínio mostre a introdução do README em vez de exibir o arquivo de arquivo de data mais recente como página representativa do site nos resultados de pesquisa
- Organizados os dados estruturados do nome do site na raiz do domínio, canonical, hreflang por idioma e favicon para que a origem e a identidade do site fiquem mais claras nos resultados de pesquisa
- Excluído o arquivo de data dos índices de pesquisa e sitemap, e configurado para que os artigos individuais gerem automaticamente metadados de pesquisa a partir do título lido no documento, categorias e resumo do conteúdo
- Adicionado script de auditoria de metadados de pesquisa que verifica todos os artigos individuais e o sitemap em nove idiomas, sem registrar manualmente os caminhos dos documentos
- Separada a implantação de produção no Vercel do trabalho de tradução auto-hospedado em Mac e configurada para ser executada nas Actions hospedadas no GitHub
- Configurado para que o `main` com apenas alterações de código seja implantado imediatamente, e que, quando README ou docs forem alterados, o pipeline de tradução multilíngue construa e implante automaticamente o `main` mais recente após a conclusão
- Recomparados o SHA‑256 de 1.570 arquivos Markdown originais e o SQLite comprometido, três tabelas e contagens de linhas FTS5, e verificado a pesquisa JSONL real usando consultas geradas automaticamente a partir do conteúdo dos registros
- Os 60 registros de `docs_chunks`, 60 de `api_mapping` e 2 de `label_prototypes` foram novamente pesquisados como os primeiros em BM25; o registro `api_mapping` com SHA‑256 declarado incorretamente foi excluído dos candidatos de pesquisa
- Importado o projeto `2d/hexagonal_map` do commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` do repositório MIT‑licensed `godotengine/godot-demo-projects`, dividindo 6 arquivos reais em 134 fragmentos para testar a pesquisa SQLite JSONL no Source Flow Debugger GUI
- Verificado se os fragmentos de configuração do projeto “Manually editing project.godot”, os fragmentos de movimento 2D e `CharacterBody2D`, e os fragmentos de cena `TileMapLayer` aparecem nos resultados superiores
- Melhorada a tabela de estrutura para excluir registros que contenham apenas padrões negativos ou palavras genéricas fragmentadas, retornando apenas quando houver correspondência direta com `source_api`, `target_api` ou evidência de protótipo nos fragmentos originais
- Como o endpoint Qwen está temporariamente suspenso, nesta execução foram verificados apenas os resultados de pesquisa SQLite; a reavaliação da versão Qwen será retomada após a restauração do endpoint
- Atualmente `record_embeddings` está vazio, então apenas a pesquisa lexical/BM25 do SQLite foi validada; a estratégia F completa E2E que conecta embedding, reranker e validador Qwen será testada após a criação real do índice
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/pt-BR/retrospectives/2026-07-23.md)

### 21 de julho de 2026

- O conversor Markdown → JSONL avançou a coleta de documentos oficiais de 1.550 para 1.422 JSONL
- Continuou a execução do `Qwen Validation Debugger` dos itens 46 a 50, verificando código gerado, inspeção do motor Godot 3/4 e resultados de validação JSONL
- O item de log de depuração 50 completou o código comum e a validação JSONL; o carregamento dinâmico de recursos de cena 48 gerou um caminho de recurso fixo inexistente, que o motor continuou rejeitando
- Ao re‑tentar, o diagnóstico do motor anterior é passado e o depurador foi aprimorado para usar uma semente estável diferente a cada rodada, sem registrar manualmente gramática ou respostas por item
- Carregado o JSONL atual do coletor 8501 em `outputs/godot-rag-sqlite/godot-rag.sqlite3` e comparado os 1.570 URLs originais, domínios e SHA‑256 com as fontes dos registros
- Configurados no SQLite os índices `docs_chunks`, `api_mapping`, `label_prototypes`, a proveniência original e o índice de busca FTS5, permitindo criar instantâneos adicionais com o mesmo builder antes da coleta completa
- Comparado o dump do SQLite e do banco vetorial para gerar um formato pronto para Git; preservada a proveniência dos registros originais e escolhido o SQLite como solução reutilizável sem servidor adicional
- Inicialmente, o SQLite foi adicionado apenas como artefato de saída para Git, enquanto a estratégia F do Source Flow Debugger continuava apontando para PostgreSQL, gerando inconsistências ao refletir o mesmo JSONL em ambos os bancos
- Consolidado a estratégia F unificando os dados de referência e o repositório de execução em um único SQLite comprometido, removendo as configurações de conexão e caminhos de migração do PostgreSQL
- Os candidatos BM25 são lidos do SQLite FTS5, calculados em Node com Okapi BM25; embeddings são armazenados em `record_embeddings` do mesmo SQLite junto com modelo, dimensão, SHA‑256 do conteúdo do registro e vetor Float32, reindexando apenas os registros modificados
- O Source Flow Debugger agora verifica diretamente a revisão, contagem de registros e embeddings do SQLite comprometido, e os vetores armazenados são pesquisados em Node via similaridade cosseno
- Dumps de bancos vetoriais dependem do modelo de embedding, dimensão e implementação do índice, portanto não são mantidos como dados de referência separados; quando necessário, são gerados novamente como índices derivados no mesmo SQLite

### 18 de julho de 2026

- O conversor Markdown → JSONL avançou a coleta de documentos oficiais de 1.550 para 1.383 JSONL
- Configurada a estratégia F no Source Flow Debugger que conecta `BM25 + embedding + reranker + validador Qwen direct-evidence`
- Adicionados migrações de esquema de busca PostgreSQL e script de indexação de embeddings, permitindo visualizar candidatos de busca e resultados do reranker no depurador
- Executados testes E2E de dados sintéticos do `Qwen Validation Debugger` dos itens 36 a 45
- Garantido que candidatos de código comum passem em todas as inspeções do motor Godot 3/4 para permanecerem comuns; caso contrário, são separados por versão
- Verificado diretamente em cada fragmento os códigos gerados e os JSONL de `docs_chunks`, `api_mapping`, `label_prototypes`, confirmando que os resultados esperados da validação cruzada Godot 3/4 coincidam com as respostas reais
- Gerado JSONL irrelevante nos itens de teste com menor sobreposição de tokens de título, e aprimorado para rejeitar símbolos de evidência e comentários explicativos ausentes no código durante a inspeção estrutural
- Melhorada a verificação de anotações de API para que, mesmo contendo descrições de parâmetros, a inspeção se baseie nos identificadores e na estrutura de chamada do código alvo
- Não registrando gramática ou respostas por item no prompt; usando apenas a estrutura observada nos códigos gerados e nos JSONL como critério de inspeção
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/pt-BR/retrospectives/2026-07-18.md)

### 17 de julho de 2026

- O conversor Markdown → JSONL avançou a coleta de documentos oficiais para 1.328 JSONL
- Gerado favicon
- Melhorado algoritmo de SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/pt-BR/retrospectives/2026-07-17.md)

### 15 de julho de 2026

- Hoje trabalhei no ônibus que vai para Seul.
- Revisei do início o fluxo de classificação, geração de código sintético, criação de JSONL e validação, com base no documento de análise de código `Qwen Validation Debugger` escrito em 13 de julho.
- Ao analisar, identifiquei os seguintes problemas:
  - A explicação da fase de classificação `common`/`separate` foi passada diretamente para a entrada de geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes.
  - Como não verifiquei se o código sintético gerado era realmente analisado pelo motor Godot, sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar para a próxima etapa.
  - Era difícil garantir que códigos gerados independentemente para cada versão mantivessem a mesma funcionalidade, fluxo de entrada, alvo e resultado.
  - Não restrições suficientemente os tipos de campo e a estrutura aninhada das respostas JSONL, permitindo a criação de formatos diferentes do esquema original.
  - Ao gerar JSONL negativo, o código atual podia ser incluído, fazendo com que o modelo reutilizasse diretamente a evidência do código atual.
  - Quando não havia evidência direta pré‑alteração ou slots de versão diferentes, o modelo podia decidir erroneamente um `sim`.
  - Falta de restrições de re‑tentativa limitada e respostas estruturadas para diferenciar HTTP 429, 502, 503, 504, encerramento de conexão e timeout de solicitação.
- Decidi que, em vez de corrigir apenas prompts parciais, devemos redefinir o fluxo fundamental, criando um novo documento que define a ordem de entrada, geração, inspeção, esquema e julgamento para dados sintéticos E2E.
- Reorganizei o objetivo do `Qwen Validation Debugger` para validar o E2E com dados sintéticos antes de criar o Retriever e o verificador reais.
- Separei a explicação do modelo de classificação da entrada de geração de código sintético, evitando mistura indevida de código Godot 3/4.
- Melhoramos o processo para que o código sintético gerado seja imediatamente verificado com `--check-only --script` do motor Godot 3/4, em vez de depender apenas do auto‑julgamento do Qwen.
- Para JSONL negativo, agora selecionamos dinamicamente outros itens de teste para gerar, evitando copiar o código atual, e verificamos se há sobreposição de evidência direta após a geração.
- Verificamos campos obrigatórios, tipos, enums e presença de campos adicionais conforme o esquema JSONL existente, e tratamos julgamentos que podem ser confirmados apenas por versão e evidência textual antes da chamada ao modelo.
- Design e registro de testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação DNS e a emissão do certificado HTTPS.
- Configurei a base SEO/GEO para que páginas extraídas de README e docs sejam refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual.
- Registrei um sitemap dinâmico contendo coreano, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1 074 páginas de `ideaworldlab.com` foram reconhecidas corretamente.
- Registrei nos motores Google, Bing, Naver e Yandex.
- O Baidu foi excluído, pois requer número de telefone e informações regionais chinesas para registro de site.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 260 para 1 281 JSONL.
- Continuei o registro no `Qwen Validation Debugger` do item 33 até o item 35.
- O registro em motores de busca, ajustes no programa de depuração, cansaço e insatisfação com o design do site se combinaram, gerando um burnout intenso; percebi a necessidade de mudar o espaço de trabalho e o método.
- Para distinguir se o problema do `Qwen Validation Debugger` era de prompt, código ou geração, escrevi um documento de análise da estrutura de código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje apenas organizei o `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção.
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e depois substituí o link oficial por um domínio personalizado.
- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 230 para 1 260 JSONL.
- No dia 11, introduzi um pipeline de tradução automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Concluímos a coleta de documentos oficiais JSONL no **Markdown → JSONL Converter**, aumentando de 1 180 para 1 230 arquivos.
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar.
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, durante o processo, estabeleci os seguintes critérios.

**Critérios de estrutura de documentos:**

- O documento em coreano será a referência.
- Documentos em outros idiomas ficarão em `docs/<lang>/...`.
- Caminhos que antes estavam diretamente sob `docs/` serão considerados documentos de referência em coreano e serão movidos para `docs/ko/...`.
- Os códigos de idioma devem ser padrões, como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`.
- O `README.md` na raiz permanece como documento raiz.
- As traduções do README também são tratadas a partir da raiz.
- As alterações no `README.md` não devem ser propagadas erroneamente como alterações em arquivos dentro de `docs/`.
- Pastas de idioma já existentes, como `docs/en` ou `docs/ja`, não devem ficar aninhadas (ex.: `docs/ko/en`).
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças.

**Critérios de links e caminhos:**

- Links internos do README e de `docs` devem ser ajustados ao idioma de destino. Por exemplo, um link `docs/ko/...` no README coreano deve ser `docs/en/...` no README em inglês.
- Caminhos relativos entre documentos dentro de `docs` também devem ser alterados conforme o idioma de destino.
- Garanta que caminhos de imagens, subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização.
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para o documento no idioma escolhido.

**Critérios de sincronização automática:**

- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas.
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas.
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação.
- Não traduza todo o conteúdo do zero a cada execução.
- Arquivos ou idiomas que já foram traduzidos com sucesso não são retraduzidos.
- Mesmo que ocorram falhas, não exclua os artefatos já bem‑sucedidos.
- Remova apenas os arquivos que falharam e, na próxima execução, gere‑os novamente.
- Compare a quantidade de arquivos ou use um simples arquivo de versão para pular pastas de idioma que já estejam corretas.
- Use arquivos de versão simples, como `v1` ou um número, ao invés de JSON/hashes complexos.

**Critérios de processamento de tradução:**

- Teste a tradução com a API real.
- Não utilize “mock” para sucessos.
- Defina o tamanho dos chunks com base nos limites de contexto/saída da API.
- Priorize truncar a saída de tradução para que não ultrapasse `max_tokens`, mesmo que isso signifique cortar antes do limite de contexto de entrada.
- Verifique cada chunk imediatamente após traduzi‑lo.
- Chunks que falharem na verificação são enfileirados.
- Re‑traduza e re‑verifique apenas os chunks enfileirados, aumentando a profundidade para dividir ainda mais.
- Evite a estratégia de concatenar todos os chunks e fazer uma única verificação ao final.

**Critérios de verificação:**

- Certifique‑se de que nenhum texto em coreano permaneça na tradução.
- Verifique se os espaços em branco não foram removidos.
- Garanta que a estrutura Markdown seja preservada.
- Preserve fences de código, links, imagens e headings.
- Não baseie a avaliação apenas em contagem de caracteres para idiomas que tendem a ficar mais curtos, como o chinês.
- Leia o artefato final e confirme que não há partes estranhas em relação ao original.

**Critérios de registro de falhas:**

- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo, tempo de execução, modelo, tamanho da entrada e uso de tokens.
- Assegure que uma única falha não interrompa todo o pipeline nem cause perda de artefatos.
- Se as falhas se repetirem, investigue a causa primeiro.

**Critérios de uso da API NVIDIA:**

- O pipeline de tradução será testado com a API NVIDIA.
- Embora o modelo `gpt-oss-120b` aceite até 128 k de contexto de entrada, a política da NVIDIA limita a saída a cerca de 4 096 tokens.
- Mesmo que seja possível enviar grandes entradas, a limitação de saída pode truncar a tradução; portanto, baseie o tamanho dos chunks no limite de 4 096 tokens de saída.
- Tente até 40 chamadas por minuto; em caso de erro, aplique política de espera/re‑tentativa.

**Critérios de hard‑coding:**

- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código.
- Não altere ou remova palavras arbitrariamente.
- Não remova `example.com` arbitrariamente.
- Não registre cada arquivo de documento individualmente por caminho.
- Não force substituições de expressões ou palavras específicas.

**Critérios operacionais:**

- Revise tanto GitHub Actions quanto runners auto‑hospedados em Mac.
- Mesmo em execução local no Mac, o fluxo deve concluir com commit/push automático.
- Permita visualização de progresso como em GitHub Actions.
- Registre em logs quais idiomas/arquivos/chunks estão em processamento.
- Anote claramente nome da branch, URL da execução, causa da falha e progresso atual.

**Além da tradução, descobri um documento interessante recentemente.**

- Verifiquei o **[Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)**
- É possível chamar a API com `curl` sem chave e receber respostas de texto, além de gerar imagens.
- Parece uma boa oportunidade para experimentar sem se preocupar com cobrança de chave de API.
- Fiz um protótipo divertido e pretendo usá‑lo mais antes de publicar.

- Reorganizei a estrutura de slots JSONL da **`Qwen Validation Debugger`**:
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3, Godot 4 e explicações neutras.
  - Em vez de criar JSONL distintos para `api_mapping` e `label_prototypes` (Godot 3 vs. Godot 4), incluí ambos os códigos em um único JSONL de referência de conversão `3 → 4`.
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é **“sim”** para código Godot 3 e **“não”** para código Godot 4.
  - Para o JSONL de conversão neutra, o valor esperado é **“não”** tanto para Godot 3 quanto para Godot 4.
- Retrospectiva: **[docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)**

### 8 de julho de 2026

- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1074 para 1180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, sentindo que minha mente se expandiu bastante
- Enquanto conversava com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei o aprendizado de IA e o aprendizado humano lado a lado
  - O processo de um bebê aprender o mundo através de visão/audição/olfato parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir eventos de IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra/evolução/meteoritos/terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; portanto, um ecossistema de IAs com filosofias e atributos diferentes seria necessário
  - O declínio de memória na velhice ou demência pode ser comparado à alucinação de IA, e diário/leitura/compreensão de contexto são, para humanos, aprendizado contínuo e correção de memória
- Verifiquei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- Concluí que, à medida que o README cresce, a revisão de PR do Qwen pode ficar ocupada lendo o corpo do README e não captar o contexto real do código
- Alterei o workflow de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger` após o 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu a ideia de publicar meus registros de retrospectiva, falhas e processos de pensamento como sites em 9 idiomas no Vercel
- Ainda é uma ideia para ser considerada após a adoção de um programa de tradução; por enquanto, deixei como anotação de ideia
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1040 para 1074 itens
- Prossigo apenas até o item 23 usando o `Qwen Validation Debugger` após o 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, com base nele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 950 para 1040 itens
- Continuei o registro no `Qwen Validation Debugger` do item 11 ao 22, após o 10
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limitamos por cota e tempo de processamento, então migrei para execução local no MacBook. Contudo, ao traduzir por chunk, às vezes recebemos respostas vazias, então a implementação foi temporariamente adiada
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após colocar uma licença rígida em 4 de julho, fiquei inquieto e organizei meus pensamentos
- Criei o repositório `idea_world` como um espaço de hobby, mas sinto que avisos fortes não combinam com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre mim mesmo
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 850 para 950 itens
- Muitos modelos de endpoint gratuito da NVIDIA têm limite de `max_tokens` em torno de 4096, o que percebi ao testar o pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código/documentação/dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação Godot e assets externos seguem suas licenças originais, com avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição/avisos em 5 de julho
- Planejo fazer uma grande limpeza de documentos, reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Baseado no fluxo de tradução da documentação oficial do GitHub, posicionei temporariamente links de README em 9 idiomas
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente para 4 idiomas; para expandir aos 9 idiomas, mais testes são necessários
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi nos Reels do Instagram que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No momento, há 78 endpoints gratuitos filtrados como “Free Endpoint”
  - É necessário confirmar o escopo real de oferta gratuita, limites de chamadas e condições de uso por modelo
  - Avaliarei como integrar isso ao fluxo de processamento de documentação/dados do Godot
- Como há muita documentação acumulada, pretendo construir um sistema de tradução automática
  - Primeiro, preciso definir um fluxo para organizar documentação oficial, retrospectivas e documentos de design em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelo gratuito da NVIDIA já funciona parcialmente com segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado; traduções/sincronizações costumam levar tempo
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 737 para 850 itens
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei 10 dos 50 itens de teste
  - No item 1, observei um caso onde o `docs_chunks` considerou outra explicação de código como “sim” baseada em evidência direta
  - Nos itens 3, 4 e 7, a justificativa de migração de Godot 3 ainda era aceita como “sim” mesmo para código já em formato Godot 4
  - No item 8, um candidato `docs_chunks` de tema semelhante foi marcado “sim” apesar de divergir do comportamento real do código
  - Em vez de bloquear strings específicas, estou refinando o prompt de validação para avaliar com mais precisão a relação entre o código atual e as propostas JSONL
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
- Contudo, na prática é necessário confirmar se, ao usar o JSONL baseado em Godot 3 no código Godot 4, o resultado também deve ser **não**.  
- Por isso, adicionamos botões separados de **validação de código Godot 3** e **validação de código Godot 4** para cada slot, e salvamos os resultados de forma independente.  

- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante  
  - Antes, era preciso solicitar ao Qwen o código e o JSONL a cada vez, colar novamente no prompt para validar e comparar mentalmente a resposta esperada.  
  - Agora, a seleção de itens, rotulagem, geração de código, geração de JSONL, validação cruzada Godot 3/4 e a visualização do prompt/resposta bruta acontecem em uma única tela.  
  - Mais importante que produzir rapidamente em grande volume foi evitar confusão sobre quais critérios foram usados para gerar e validar cada código.  
  - Ao repetir 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente.  

- Com essa ferramenta, é possível ver diretamente na tela  
  - Qual prompt foi enviado, em que ordem a geração/validação em lote de JSONL foi chamada, e como o prompt de validação e o prompt de solicitação são construídos.  
  - A resposta esperada é fixa de acordo com a rotulagem e o tipo de slot, garantindo que os critérios **sim**/**não** não causem dúvidas.  
  - Os resultados são exibidos imediatamente por slot, facilitando a identificação rápida de combinações de código e JSONL que falharam.  
  - Mesmo quando a falha ocorre por causa do prompt, o prompt usado permanece visível, facilitando ajustes posteriores.  

- Agora que a ferramenta está em um estágio avançado, pretendo reduzir o ritmo, focando em refinar lentamente os critérios de validação em vez de forçar um aumento de volume.  

- Documento de registro: [Registro de Estratégia e Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, não havia um design definitivo; reunimos os prós e contras de cada método de busca obtidos via ChatGPT e os fluxos de respostas `sim`/`não` como material de avaliação
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando `docs_chunks`, `api_mapping` e `label_prototypes`, 50 itens por tabela
  - Em cada tabela, dividiremos aproximadamente 50 amostras entre casos relevantes e não relevantes, verificando como as respostas `sim` e `não` se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como justificativa direta para o trecho de código
  - Como estamos fazendo tudo manualmente, a quantidade real de testes é muito maior do que o esperado
  - Criamos 50 itens de teste para o Godot, e cada item exige a verificação das três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um trecho de código Godot, os dados esperados `sim`/`não` para `docs_chunks`, `api_mapping` e `label_prototypes`, e então inserimos prompt + código de teste + 6 dados para observar como o padrão de resposta varia
  - Caso não seja comum, precisamos gerar códigos separados para Godot 3 e Godot 4, dobrando efetivamente o volume de trabalho
  - Para consolidar os resultados em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de todos os casos
  - Concluímos que terminar os 50 itens em um dia é inviável; o objetivo de hoje foi reduzir para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar a quantidade de testes, vamos analisar primeiro os padrões de respostas `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em particular, para códigos com diferenças de versão, o JSONL de Godot 3 pode gerar `sim` ao validar código de Godot 4 devido a strings comuns ou justificativas de migração, e vice‑versa, quando strings source/target se misturam, o resultado pode ficar ambíguo
  - Portanto, nos próximos testes, não vamos apenas checar se as 6 respostas são `sim`/`não`; primeiro distinguiremos se a questão é de sintaxe comum ou diferença de versão, e então registraremos separadamente a `versão de referência para geração do JSONL` e a `versão do código avaliado`
  - Esse processo revelou que não basta apenas ajustar o prompt de validação; também precisamos revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao criar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, justificativas exclusivas de Godot 3, justificativas exclusivas de Godot 4 e justificativas bidirecionais de migração
  - Enquanto isso, a conversão de documentação oficial Markdown → JSONL continua; até hoje, cerca de 600 dos 1.570 documentos Markdown foram convertidos
  - Registro de testes: [Checklist de teste de correspondência de código JSONL do Qwen Godot](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes do Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória de alternativas de busca Retriever ChatGPT](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B somente BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C somente embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, concluí que a consistência geral do documento está insuficiente
  - Em vez de apenas acrescentar conteúdo, acredito que seja necessário um novo documento, revisado em 27, que reorganize o mesmo tema
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento de 27, escrito inicialmente, continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui
  - A partir do feedback do PR, redefini a direção do documento
  - Modifiquei para que, nos inputs expandidos como `# <caminho relativo>`, seja especificado exatamente em qual linha de qual arquivo o AST Parser recebe
  - Como em `player.gd` de E020‑E034, baseei‑me em intervalos de linhas reais, organizando o fluxo que leva parte do conteúdo ao Retriever e à avaliação do LLM
  - O caminho do arquivo serve apenas para rastreamento; para a busca do Retriever, apenas o `chunkText` do código/conteúdo é considerado, conforme padrão fixado
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM valida novamente os candidatos encontrados
- O objetivo do trabalho de hoje foi, antes da implementação real, garantir que a IA não altere arbitrariamente o escopo nem descreva estruturas abstratas, fixando documentalmente como a entrada e a saída se conectam em cada ponto
  - Roteiro: [Fluxo de rastreamento de linhas do source input ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo documentado, implementei a ferramenta web **Source Flow Debugger**
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspeção direta da entrada do projeto Godot
  - Divide a entrada do projeto, expandida como `# <caminho relativo>`, por arquivo; arquivos `.gd` são transformados em chunks de tipo AST, enquanto `.godot` e `.tscn` são divididos em chunks diretos
  - Testei com um pequeno projeto Godot, confirmando a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como o [README.md](README.md) são excluídos no modo source‑analysis, e a exclusão e seu motivo permanecem visíveis na tela
- Anexei UI de depuração por chunk
  - Sob cada chunk, posicionei botões **pesquisar docs_chunks**, **pesquisar api_mapping**, **pesquisar label_prototypes** e **Validate JSONL**
  - Em vez de usar caixas de seleção globais, a busca por tabela ocorre imediatamente abaixo do chunk atual
  - A entrada para o Retriever exibe apenas `{ "chunkText": "..." }`, omitindo caminho, número da linha e prompt
  - A validação Qwen é usada apenas na etapa `prompt + chunkText + retrieved JSONL`
- Corrigi problemas descobertos ao usar o depurador web
  - Removi o carregamento automático de código Godot de exemplo ao abrir a página
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador dispara ao limpar o valor do input de upload no clique
  - Para evitar que scripts JS antigos permaneçam, adicionei `cache-control: no-store` nas respostas de arquivos estáticos
  - No caminho de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo se a criação/conexão do cliente falhar
- Registrei os resultados da implementação em documento separado com capturas de tela
- Registro de implementação: [Registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot tela de análise](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunks está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca ao DB, experimentei prompts de correspondência usando GPT para gerar chunks Godot de demonstração e JSONL relevantes ou irrelevantes
  - Inicialmente, ao perguntar “Este JSONL contém o conteúdo correspondente ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam “Sim”
  - Depois, restrinquei a resposta a “Sim” somente se um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string/API do SOURCE_CODE
  - Evitei que a similaridade semântica ampla ou o conhecimento prévio do LLM sobre Godot influenciassem a decisão; apenas a evidência textual presente no JSONL conta. Assim, JSONL relevantes dão “Sim” e os irrelevantes “Não”
  - Esse experimento mostrou que, após a busca, a etapa Qwen deve primeiro checar “Existe evidência textual no JSONL que corresponda diretamente ao chunk atual?” em vez de confiar em similaridade de sentido plausível
- Diário de observação: [Diário de observação da seleção de repositório de teste baseado no status de coleta JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [JSONL correspondência de base do prompt observação](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã pretendo criar vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen gera “Sim” ou “Não” com base nas evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST, mas separado para orientar a intenção da análise e a direção da avaliação Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e hash original como metadados de origem
  - O Retriever deve buscar no banco vetorial usando APIs, símbolos, identificadores e palavras‑chave de intenção extraídas do trecho de código, não pelo caminho do arquivo
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo de passagem da entrada de código‑fonte para análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot
  - `docs_chunks` é usado no fluxo de geração de descrições de código. Busca trechos da documentação oficial com base em fragmentos de AST/código e prompts, descarta evidências irrelevantes e cria JSONL de descrições.
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas a forma de uso da função, a composição de argumentos e o padrão de chamada foram alterados integralmente.
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/chamada), e salva em JSONL.
  - Os resultados de busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados em fluxo JSONL/score DB.
  - Ainda não defini as colunas, o método de agregação ou os rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório de resultados preliminares antes da classificação por sistema de arquivos.
  - Planejo usar o sistema de arquivos classificado como fonte para projetar SFT e DPO.
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3000 caracteres do Markdown; corrigi para enviar o Markdown completo.
  - Essa tarefa reforçou que a documentação não é apenas registro, mas um processo de verificação do comportamento real do código.
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e continuou.
  - Após reiniciar o app, o arquivo em processamento voltou ao estado `pending`; ao retomar, o resultado de classificação anterior foi reutilizado e o processamento continuou a partir do mesmo arquivo.
  - Para tarefas de conversão longas, concluí que é necessário configurar alertas que avisem cedo sobre encerramento ou indisponibilidade do servidor RunPod.
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot
  - Documentei a execução do contêiner `pgvector/pgvector:pg16` via Docker Compose.
  - Alinhei a coluna de payload do DB com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, `ingest_reports` e índices para buscas por palavra‑chave/exata.
  - Deixei a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.
  - Documentação da configuração do DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)
- Registrei em retrospectiva o processo de preparação do conversor Markdown → JSONL e da inserção no DB local
  - Em vez de inserir o Markdown da documentação diretamente no DB, converto para JSONL intermediário para pré‑visualização e validação.
  - Divido o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e organizo a estrutura para facilitar a ingestão no PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)
- Documentei por que tornei o repositório público e depois privado, e reflito sobre a decisão de publicar
  - Embora me sentisse inseguro quanto ao meu nível atual, percebi que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar automação de workflow/PR review no GitHub.
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração do RunPod, adiei a automação de revisão de PR baseada em LLM para um momento futuro.
- O trabalho restante hoje será converter cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e carregá‑los no DB local
  - A conversão de um único arquivo está levando mais tempo do que eu esperava, então ainda não sei se conseguirei concluir os 1 500 hoje.
  - Até agora, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora e 9 minutos.
  - A velocidade média é de ~1,6 min por arquivo; para converter os 1 570 arquivos, estimo cerca de 42 horas de processamento.
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação para a continuação
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.
  - Em seguida, seguindo o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), testarei em pequeno escala o fluxo: script Python → parser de código fonte → AST → Retriever → evidence JSONL → chamada à API Qwen 3.6.
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura do Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo o padrão geral oscilar
  - Decidi que devemos primeiro reorganizar toda a arquitetura como um todo e, em seguida, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Pretendo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a pergunta feita ao Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, são necessários upload web, inserção de chave de API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos pensar em critérios de defesa para evitar a coleta de dados maliciosos durante o processo de coleta
  - Como códigos ou documentos gerados por IA podem conter variações de código ASCII, caracteres Unicode confusos, caracteres de controle invisíveis, strings ofuscadas etc., precisamos definir como detectá‑los e normalizá‑los na fase de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado um pouco nas próximas semanas

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me senti muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/pós‑processamento do Godot RAG criadas em 17 de junho da linha de base
  - v1 `docs_chunks.jsonl`, v2 `docs_chunks_v2.jsonl`, v3/v3.1 catálogos/índices/mapeamentos foram excluídos
  - Scripts preliminares de chunking/pós‑processamento/validação e o rascunho inicial de chat/index RAG também foram removidos
  - `work/godot_rag/` foi deixado vazio para que saídas incorretas não sirvam de referência
- Registrei o motivo da limpeza como retrospectiva
  - Julguei que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API central MVP” escolhida arbitrariamente pelo LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou assumiu que havia resposta antes do término da etapa, gerando saídas subsequentes indevidamente
  - Concluí que, quando a proveniência de criações do LLM, candidatos regex, bases da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - Validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda é grosseira
  - A distinção de proveniência entre criações do LLM e respostas verificadas é fraca
  - O design para prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise do original `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogos, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classes, migrações e tutoriais está estruturada em Markdown
  - Conforme a estrutura da documentação oficial do Godot, devemos decidir novamente qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir critérios de relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, passando de aprendizado simples de Q&A para a perspectiva de aprendizado de trajetória de agente SWE
  - Concluí que apenas pequenas instruções de Q&A não são suficientes para lidar com solicitações de nível de projeto, como “crie um mapa”
  - O agente de codificação real precisa de uma trajetória que inclua exploração do repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave relacionadas `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Como casos de referência, organizei SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do LLM para Godot em imagens e textos
  - Estruturei o fluxo geral em etapas `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulação de dados, treinamento do modelo, desenvolvimento do agente SWE e operação/retro‑treinamento
  - O ponto central é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot e, usando‑o, rotular e processar os dados do GitHub antes de expandir para treinamento do modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final da rotulagem ao LLM, a rotulagem e a verificação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins de DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulos, montagem/validação de JSONL, usando DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados a serem gerados em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei separadamente o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o caminho desde a preparação do documento original `godot_docs_full.zip` até o chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, índice de palavras‑chave, reranker, DB de mapeamento de API e DB de protótipos de rótulo para que o sistema decida os rótulos
  - Após estruturar os dados do GitHub, o julgador RAG é executado e o LLM permanece apenas como assistente de geração (código corrigido, explicação, amostras de QA)
  - Na primeira fase SFT com Qwen 3.6, o objetivo é priorizar Godot 4, gerar saída básica de GDScript e rejeitar a API do Godot 3; depois segue para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e o noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança ao remoto
  - O estado antes da reescrita foi preservado na branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava um fluxo que rastreava a documentação oficial do Godot, convertia projetos do GitHub para formatos `md` e `jsonl`, e usava um chatbot RAG para determinar se o projeto era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Cada projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona a documentação oficial recuperada via RAG, o tamanho da entrada cresce, tornando mais importante projetar como selecionar quais arquivos e trechos de documento incluir, em vez de simplesmente acumular documentos
- Levantei questões sobre o formato do conjunto de dados de perguntas/respostas
  - Uma solicitação como “crie um mapa” pode não ser resolvida apenas com um trecho de código de resposta
  - Na prática, são necessárias etapas de inferência como entender a estrutura do projeto, identificar assets a usar, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, questionei se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que, ao processar em unidades de chunk, o peso pré‑treinado em Python volte a dominar
  - Mesmo pedindo “faça um mapa no Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com vieses de pré‑treinamento em Python
  - Concluí que é necessário injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código de Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e quais julgamentos fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso reforçar o design de prompts, tags, filtros e critérios de dados preferenciais para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento depois de muito tempo
  - Por querer deixar apenas registros perfeitos, acabei adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos ~10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimentei colocar um modelo da série Qwen no PC local para reduzir custos do RunPod
  - Tentei rodar um modelo 9B no WSL em um ambiente RTX 3060
  - Porém, a velocidade de conexão de rede e a latência eram problemáticas, e só a fase de raciocínio antes de gerar a resposta levava mais de 5 minutos, então interrompi o experimento local
- Investiguei como coletar datasets para treinar um modelo especializado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) no Hugging Face como referência
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Observei que, ao usar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, é possível filtrar versões mesmo em linguagens menos populares que não possuem arquivos de dependência baseados em JSON
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning usando a linguagem de programação clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Percebi que coletar o dataset e transformá‑lo em um formato treinável são problemas distintos
- Perguntei ao coach da SSAFY como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando é mais um dataset bruto de código do que um Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta com LLM e convertê‑los em um dataset de instruções, em vez de usar os dados brutos diretamente
  - Sem esse passo, ao receber solicitações como “desenhe um mapa”, o modelo provavelmente responderá com soluções centradas em Python, que foram muito treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte é focada em Python, então não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso dos pesos de Python nos modelos existentes, fornecer o contexto “Godot” na pergunta aumenta a chance de resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, em vez de injetar todos os dados no modelo, pode ser mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Como reindexar documentos massivos é custoso em tempo e recursos, concluí que, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Desenhei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de dataset Q&A → treinamento do modelo`
  - Contudo, percebi que seria necessário entender bem as mudanças de Godot 3 para 4 para filtrar corretamente e gerar dados de resposta precisos
  - Se não houver cuidado, códigos de Godot 3, Python ou APIs antigas podem se misturar nos dados de resposta, então reavaliei a arquitetura
- Planejei colocar um chatbot RAG baseado em documentação oficial na frente para classificar e converter versões Godot 3/4
  - A ideia é rastrear a documentação oficial de migração e a documentação de Godot 4, criar um chatbot RAG e usá‑lo para determinar se os dados coletados são de Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam então transformados em dataset de instruções
- Obtive insights adicionais do ChatGPT sobre direções de treinamento SFT/DPO
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4, rejeição/correção de API Godot 3, etc.
  - No DPO/Preference, pode‑se montar dados de preferência onde `resposta ruim = resposta contendo código Godot 3` e `resposta boa = resposta contendo código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total de um modelo típico
- Recebi mais conselhos de um veterano sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Em vez de fazer fine‑tuning em tempo real, é melhor coletar e pré‑processar os dados o mais próximo possível de tempo real, e executar o treinamento em batch
  - Decidi adotar um processamento em lote baseado em métricas, disparando RL ou fine‑tuning quando o dataset atingir um certo tamanho
  - Como o custo de reindexação não pode ser eliminado completamente, a estabilidade do pipeline de coleta e processamento de dados é mais crítica que a latência de treinamento
- Direção geral consolidada até agora
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG focada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Aplicar filtragem inicial usando as configurações `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Usar o chatbot RAG para determinar se o conteúdo é Godot 3/4, se usa APIs antigas e se é adequado para Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar um modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “completos”, acabei não registrando o processo
  - Percebi que experimentos falhos, pontos de bloqueio e mudanças de decisão são registros valiosos para orientar os próximos passos
  - A partir de agora, em vez de buscar apenas resultados perfeitos, vou continuar registrando fluxos de tentativa e decisão para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Como modelo auxiliar para tarefas no Godot, decidiu‑se experimentar novamente [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então será usado como apoio para que o Codex verifique e interprete diretamente as imagens de assets
  - O Codex salvará em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, uso, duplicação e observações em inglês
  - Planeja‑se que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG
- No Qwen, investigou‑se candidatos a Reddit MCP via `web-search-mcp` e adicionou‑se [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimento para anexar o fluxo de busca/investigação no Reddit como MCP, facilitando a localização de casos da comunidade ou material de solução de problemas relacionados ao Godot
- Verificou‑se o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo
  - Avaliará se pode ser usado como guia para simplificar a configuração de execução do modelo em GPU/servidor local
- Como candidato a fine‑tuning/treinamento, revisou‑se [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Caso, no futuro, seja necessário adaptar ou afinar o modelo a partir de padrões de trabalho ou falhas no Godot, será testado
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp
  - No llama.cpp, a chamada de ferramentas do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`
  - No vLLM a chamada de ferramentas tem maior probabilidade de funcionar, mas nos experimentos atuais nenhum dos dois conduziu a correções de código estáveis
  - A combinação atual de modelo/serviço mostrou dificuldade em compreender o contexto geral do projeto para corrigir, mas decidiu‑se encará‑la como tarefa de fine‑tuning/alinhamento de ambiente, em vez de desistir
  - O objetivo é transformar o Qwen de uma ferramenta de apoio limitada em um agente de codificação capaz de efetuar correções reais de código
- Seguirá investigando insights adicionais sobre o AlphaEvolve mencionado pelo mentor, avaliando se deve ser incorporado ao fluxo de experimentação/otimização do projeto
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

1 de junho de 2026

- Executou‑se o projeto Godot e verificou‑se o resultado da geração do mapa
  - O trabalho prático de hoje consistiu em rodar o Godot e observar o estado do mapa
  - Como o modelo não conseguiu interpretar de forma confiável as imagens e a tela, foi difícil decidir sobre melhorias no mapa
- Customização do MCP de pesquisa web em repositório privado
  - Ajustou‑se `web-search-mcp` para atender ao fluxo de busca e à saída desejados
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração
- Teste comparativo entre Qwen Code, Codex e OpenCode
  - Qwen Code tende a repetir respostas e a reiniciar planos com frequência
  - Codex e OpenCode mostraram limitações na compreensão do contexto Godot e na interpretação de imagens
  - Algumas ferramentas falham ao elaborar um plano, e sub‑agentes de pesquisa consultam o sistema de arquivos de forma inesperada, quebrando o fluxo
- Experimento com modelo especializado para Godot
  - Utilizou‑se o modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` no RunPod
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot, por isso testou‑se um modelo especializado
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto o esperado
- Reflexão sobre o uso de ferramentas de IA
  - Sem ajuste fino conforme a documentação, Qwen Code provavelmente continuará apresentando problemas recorrentes, independentemente do modelo usado
  - Trabalhos no Godot são difíceis de considerar concluídos sem verificação visual da execução
  - Sentiu‑se que essa área pode não ser a mais adequada para mim
  - Decidiu‑se que, a partir de amanhã, reunirá os padrões de trabalho necessários no Godot e tentará fine‑tuning
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

29 de maio de 2026

- Organização do ambiente de automação do Qwen Code
  - Alinhou‑se o workflow `.github` e o caminho de configuração `.qwen` do repositório original `qwen-code` ao branch `test/ci-verify`
  - O diretório `.qwen` está ignorado, portanto foi incluído à força com `git add -f .qwen`
  - Verificou‑se a configuração de GitHub Actions para revisão de PRs do Qwen, triagem de issues e bot de follow‑up
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual
- Organização da integração da API Qwen auto‑hospedada no RunPod
  - Conforme os Secrets do GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso de PAT do GitHub, não chaves de API do modelo
- Limpeza de CI
  - Removido o workflow de verificação SDK Python e E2E Tests que pressupõe a estrutura original do Qwen Code
  - O projeto atual não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, portanto manter o CI original causaria falhas
  - O `Idea World CI` foi simplificado para `npm ci` + `npm run lint`, adequando‑se ao repositório presente
  - No PR #3, após sucesso na verificação de lint atualizada e execução manual da revisão de PR do Qwen, o squash merge foi concluído
- Investigação de MCP de pesquisa web
  - Verificou‑se o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`
  - Referência: https://github.com/mrkrsl/web-search-mcp
  - Planeja‑se forkar e customizar o formato de resultados e o fluxo do Qwen Code futuramente
- Problema encontrado ao usar o modelo Qwen 3.6
  - Interpretou‑se erroneamente que a sincronização do workflow `.github` poderia ser feita copiando alguns arquivos de `.qwen`
  - Constatou‑se que, quanto mais simples for a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro
  - A capacidade de buscar resultados na web melhorou, porém ainda é necessário validar separadamente a interpretação desses resultados no contexto de tarefas de código
- Após as 14h, falha de internet interrompeu o servidor Qwen no RunPod, suspendendo verificações automáticas adicionais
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
  - Correção de bug do `fail_level` do reviewdog (`errors` → `error`)
  - Revisão de PR pelo CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
  - Integração com CodeFactor concluída — avaliação automática da pontuação de código (A~F)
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
