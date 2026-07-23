<!-- multilingual-docs: source=README.md lang=pt-BR hash=ba164f2e360bf7dc143866d83e4bcf3cd9963ed5df04b606215da23c98aa875c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Eu queria implementar cenas que eu desejava experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que expliquem, corrijam e transformem código Godot. No final, quero usar essa experiência e essas ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório está mais próximo de um `idea_world_lab`. Não é apenas um local para despejar ideias que surgem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos que são necessários para construir o `idea_world`.

Não se trata de um repositório que parece um produto finalizado. Ele inclui experimentos falhos e decisões instáveis, servindo como um registro de como eu pensei e corrigi as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo RAG que copia a documentação do Godot. Ele coleta material baseado na documentação oficial, preserva o texto original, separa funções de tabela, faz correspondência de evidências, adiciona validadores e registra fluxos de depuração para confirmar falhas.

A documentação oficial do Godot e os assets externos dentro do repositório seguem suas licenças originais e são devidamente notificadas. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem de explicação e registros de design de ferramentas são trabalhos produzidos por mim.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes de materiais externos são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Jogo que eu originalmente queria criar

O primeiro jogo que imaginei foi uma simulação de agricultura. Eu queria capturar a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente, dentro de um jogo.

Agora estou criando primeiro modelos e ferramentas Godot que me ajudem a fazer esse jogo melhor, em vez de focar diretamente na produção do jogo. Não é que a direção tenha desaparecido, mas que se ampliou para trabalhos de base necessários ao desenvolvimento do jogo.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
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

### 23 de julho de 2026

- Alteramos a página raiz do domínio para uma página fixa que exibe a introdução do README, evitando que o arquivo de arquivo de data mais recente apareça como a página principal do site nos resultados de pesquisa
- Organizamos os dados estruturados do nome do site, canonical, hreflang por idioma e favicon na raiz do domínio, para que a origem e a identidade do site fiquem mais claras nos resultados de pesquisa
- Excluímos o arquivo de data dos índices de pesquisa e do sitemap, e configuramos para que cada postagem individual gere automaticamente metadados de pesquisa a partir do título lido no documento, da categoria e do resumo do conteúdo
- Adicionamos um script de auditoria de metadados de pesquisa que verifica todas as postagens individuais e o sitemap em nove idiomas, sem registrar manualmente os caminhos dos documentos
- Separámos a implantação de produção no Vercel da tarefa de tradução auto-hospedada em Mac, passando a executá‑la nas Actions hospedadas no GitHub
- O `main` com apenas alterações de código é implantado imediatamente; quando o README ou a documentação são alterados, o pipeline de tradução multilíngue finaliza e então o `main` mais recente é compilado e implantado automaticamente
- Revalidamos o SHA‑256 de 1.570 arquivos Markdown originais e do SQLite comprometido, comparando três tabelas e o número de linhas FTS5, e verificamos a pesquisa JSONL real usando consultas geradas automaticamente a partir do conteúdo dos registros
- Os 60 itens de `docs_chunks`, 60 itens de `api_mapping` e 2 itens de `label_prototypes` foram novamente pesquisados como os primeiros resultados BM25; o item de `api_mapping` com SHA‑256 declarado incorretamente foi excluído dos candidatos de pesquisa
- A partir do commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` do repositório MIT‑licensed `godotengine/godot-demo-projects`, importamos o projeto `2d/hexagonal_map` e, no Source Flow Debugger GUI, dividimos 6 arquivos reais em 134 blocos para testar a pesquisa SQLite JSONL
- Verificamos se as evidências dos blocos de configuração do projeto `Manually editing project.godot`, dos blocos de movimento 2D e `CharacterBody2D`, e dos blocos de cena `TileMapLayer` aparecem nos resultados superiores
- Melhoramos a tabela de estrutura para excluir registros que contenham apenas padrões negativos ou palavras comuns fragmentadas, retornando apenas quando houver correspondência direta com o bloco original e houver evidência de `source_api`, `target_api` ou protótipo
- O endpoint Qwen está temporariamente suspenso; nesta execução verificamos apenas os resultados de pesquisa SQLite, e o reteste de avaliação da versão Qwen será realizado após a retomada do endpoint
- Como `record_embeddings` atualmente tem 0 itens, validamos até a pesquisa lexical/BM25 no SQLite; a estratégia completa F de E2E que conecta embedding, reranker e validador Qwen será verificada após a criação real do índice
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/pt-BR/retrospectives/2026-07-23.md)

### 21 de julho de 2026

- Concluí a coleta de documentos oficiais JSONL com o Markdown → JSONL Converter, avançando de 1.550 para 1.422 itens
- Continuei a execução do `Qwen Validation Debugger` do item 46 ao 50, verificando o código gerado, a inspeção dos motores Godot 3/4 e os resultados da validação JSONL
- No log de depuração do item 50, finalizei o código comum e a validação JSONL; o carregamento dinâmico de recursos da cena 48 ainda falha porque o modelo gera um caminho de recurso fixo inexistente, que o motor rejeita continuamente
- Ao re‑tentar, transmiti o diagnóstico anterior do motor e melhorei o depurador para usar uma semente estável diferente a cada rodada de geração, sem registrar manualmente gramática ou respostas por item
- Carreguei o JSONL atual do coletor 8501 em `outputs/godot-rag-sqlite/godot-rag.sqlite3` e comparei os 1.570 URLs, domínios, SHA‑256 e fontes dos registros em `pages.zip`
- Configurei as tabelas `docs_chunks`, `api_mapping`, `label_prototypes`, a proveniência dos documentos e o índice de busca FTS5 no SQLite, permitindo criar instantâneos adicionais com o mesmo builder antes da coleta terminar
- Comparei o dump do SQLite e do banco vetorial com o formato de upload para o Git, preservando registros originais e proveniência, e optei por usar SQLite que pode ser recriado e compartilhado sem servidor externo
- Inicialmente, adicionei apenas o SQLite como artefato de entrega ao Git e mantive a estratégia F do Source Flow Debugger apontando para PostgreSQL, o que gerou inconsistências ao precisar refletir o mesmo JSONL separadamente em SQLite e PostgreSQL
- Para eliminar a dupla gestão, consolidei os dados de referência e o repositório de execução da estratégia F em um único SQLite comitado, removendo as configurações de conexão e rotas de migração do PostgreSQL
- Os candidatos BM25 são lidos do FTS5 do SQLite, calculados como Okapi BM25 no Node, e os embeddings são armazenados em `record_embeddings` do mesmo SQLite junto com modelo, dimensão, SHA‑256 do conteúdo do registro e vetor Float32, reindexando apenas os registros modificados
- O Source Flow Debugger agora verifica diretamente a revisão, contagem de registros e número de embeddings do SQLite comitado, sem URL de DB separada, e os vetores armazenados são consultados no Node via similaridade de cosseno
- Como o dump do banco vetorial depende do modelo de embedding, dimensão e implementação do índice, ele não é tratado como dado de referência separado; quando necessário, ele é regenerado como um índice derivado no próprio SQLite

### 18 de julho de 2026

- Concluí a coleta de documentos oficiais JSONL com o Markdown → JSONL Converter, avançando de 1.550 para 1.383 itens
- Configurei a estratégia F no Source Flow Debugger que conecta `BM25 + embedding + reranker + Qwen direct-evidence validator`
- Adicionei migração do esquema de busca PostgreSQL e script de indexação de embeddings, permitindo visualizar candidatos de busca e resultados do reranker no depurador
- Executei testes E2E de dados sintéticos no `Qwen Validation Debugger` do item 36 ao 45
- Os candidatos de código comum só permanecem se passarem em todas as inspeções dos motores Godot 3/4; caso contrário, são separados por versão
- Verifiquei imediatamente o código gerado e os JSONL `docs_chunks`, `api_mapping`, `label_prototypes` em cada chunk, confirmando que os resultados esperados da validação cruzada Godot 3/4 coincidem com as respostas reais
- Gerei JSONL irrelevante nos itens de teste com menor sobreposição de tokens de título e melhorei a inspeção para rejeitar comentários explicativos e símbolos de justificativa que não aparecem no código
- Mesmo que a documentação da API inclua descrições de parâmetros, a inspeção agora se baseia nos identificadores e na estrutura de chamada do código alvo
- Não registro gramática ou respostas por item no prompt; utilizo apenas a estrutura observada no código gerado e nos JSONL como critério de inspeção
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/pt-BR/retrospectives/2026-07-18.md)

### 17 de julho de 2026

- Concluí a coleta de documentos oficiais JSONL com o Markdown → JSONL Converter, avançando para 1.328 itens
- Gerei o favicon
- Aprimorei o algoritmo de SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/pt-BR/retrospectives/2026-07-17.md)

### 15 de julho de 2026

- Hoje continuei o trabalho no ônibus que subia para Seul.
- Revisitei do início o fluxo de classificação, geração de código composto, geração de JSONL e validação, com base no documento de análise de código `Qwen Validation Debugger` escrito em 13 de julho.
- Ao analisar, identifiquei os seguintes problemas:
  - A explicação da fase de classificação `common`/`separate` foi copiada diretamente para a entrada de geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes.
  - O código composto gerado não foi verificado se era realmente analisado pelo motor Godot, de modo que sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar para a próxima etapa.
  - Era difícil garantir que códigos gerados independentemente para cada versão mantivessem a mesma funcionalidade, fluxo de entrada, alvo e resultado.
  - O tipo de campo e a estrutura aninhada das respostas JSONL não foram suficientemente restritos, permitindo a criação de formatos diferentes do esquema original.
  - Ao gerar JSONL negativo, o código atual podia ser incluído, fazendo com que o modelo reutilizasse diretamente a evidência do código atual.
  - Quando não havia evidência direta anterior ou slots de versão diferentes, o modelo podia decidir erroneamente um `sim`.
  - Falta de restrição de nova tentativa e de respostas estruturadas ao distinguir HTTP 429, 502, 503, 504, encerramento de conexão e timeout de requisição.
- Decidi que, em vez de corrigir apenas prompts parciais, devemos redefinir o fluxo fundamental, criando um novo documento que define a ordem de entrada, geração, inspeção, esquema e julgamento para dados sintéticos E2E.
- Reafirmei o objetivo do `Qwen Validation Debugger`: validar o E2E com dados sintéticos antes de criar o Retriever e o validador reais.
- Separei a explicação do modelo de classificação da entrada de geração de código composto, para que não se misture com a geração de código Godot 3/4.
- Melhoramos o processo: o código composto gerado agora é imediatamente verificado com `--check-only --script` nos motores Godot 3/4, em vez de depender apenas do julgamento interno do Qwen.
- Para JSONL negativo, evitamos copiar o código atual selecionando dinamicamente outros itens de teste e, após a geração, verificamos se há sobreposição com a evidência do código atual.
- Mantemos a verificação do esquema JSONL existente para campos obrigatórios, tipos, enum e presença de campos adicionais; decisões que podem ser confirmadas apenas por versão e evidência textual são tratadas antes da chamada ao modelo.
- Projeto e registro de testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação DNS e a emissão do certificado HTTPS.
- Configurei a base SEO/GEO para que páginas extraídas do README e da documentação fossem refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual.
- Registrei um sitemap dinâmico contendo coreano, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1 074 páginas de `ideaworldlab.com` foram reconhecidas corretamente.
- Registrei o site no Google, Bing, Naver e Yandex.
- O Baidu foi excluído porque requer número de telefone chinês e informações regionais chinesas para registro.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 260 para 1 281 JSONL.
- Continuei o registro no `Qwen Validation Debugger` do ponto 33 até o ponto 35.
- O registro em mecanismos de busca, a correção do programa de depuração, o cansaço e a insatisfação com o design do site se combinaram, provocando um burnout intenso e me fizeram perceber a necessidade de mudar o espaço e o modo de trabalho.
- Redigi um documento de análise de estrutura de código para distinguir se os problemas do `Qwen Validation Debugger` eram de prompt, de código ou de geração: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje apenas organizei o `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção.
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e depois substituí o link oficial por um domínio personalizado.
- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 230 para 1 260 JSONL.
- No dia 11, introduzi um pipeline de tradução automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Concluí a coleta de documentos oficiais JSONL de 1 180 para 1 230 usando o conversor Markdown → JSONL.
- Verifiquei que o pipeline de tradução multilíngue está atrasado mais do que o esperado, podendo levar mais tempo para estabilizar.
- Testei o pipeline de sincronização de documentos multilíngues em um repositório privado e, durante o processo, estabeleci os seguintes critérios.

Critérios de estrutura de documentos:

- Use o documento em coreano como documento de referência.
- Documentos em outros idiomas devem ficar em `docs/<lang>/...`.
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos de referência em coreano e devem ser movidos para `docs/ko/...`.
- O código de idioma deve seguir padrões como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`.
- O `README.md` na raiz permanece como documento raiz.
- Traduções do README também são tratadas a partir da raiz.
- Evite que alterações no `README.md` sejam propagadas erroneamente como alterações em arquivos dentro de `docs/`.
- Pastas de idioma já existentes como `docs/en`, `docs/ja` não devem ficar aninhadas como `docs/ko/en`.
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças.

Critérios de links e caminhos:

- Links internos no README e em `docs` devem ser ajustados para o idioma de destino. Por exemplo, o link `docs/ko/...` no README em coreano deve mudar para `docs/en/...` no README em inglês.
- Caminhos relativos entre documentos dentro de `docs` também devem ser alterados conforme o idioma de destino.
- Garanta que caminhos de imagens, links de subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização.
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para o documento naquele idioma.

Critérios de sincronização automática:

- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas.
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas.
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação.
- Não traduza tudo do zero a cada execução.
- Arquivos/idiomas que já foram traduzidos com sucesso não são traduzidos novamente.
- Mesmo que ocorram falhas, não exclua os resultados já bem‑sucedidos.
- Remova apenas os arquivos de destino que falharam e, na próxima execução, gere apenas esses arquivos novamente.
- Se a pasta de idioma já estiver correta com base na contagem de arquivos ou em um simples arquivo de versão, pule-a.
- Use arquivos de versão simples como `v1` ou um número, em vez de JSON/hashes complexos.

Critérios de processamento de tradução:

- Teste a tradução com a API real.
- Não use tratamento de sucesso simulado (mock).
- Defina o tamanho dos chunks com base nos limites de contexto/saída oficiais do modelo.
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens` em relação ao contexto de entrada.
- Verifique imediatamente após traduzir cada chunk.
- Áreas que falharem na verificação imediata são colocadas em fila.
- Re‑divida apenas as áreas em fila, aumentando a profundidade, para re‑tradução e re‑verificação.
- Evite a estrutura de verificar tudo apenas uma vez ao final, após juntar todos os chunks.

Critérios de verificação:

- Confirme se ainda há texto em coreano no resultado da tradução.
- Verifique se os espaços em branco foram preservados.
- Verifique se a estrutura Markdown foi mantida.
- Verifique se fences de código, links, imagens e headings foram preservados.
- Não julgue apenas pelo comprimento para idiomas que tendem a ficar mais curtos, como o chinês.
- Leia o produto final e confirme que não há partes estranhas em relação ao original.

Critérios de registro de falhas:

- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo da resposta, tempo de execução, nome do modelo, tamanho da entrada e uso de tokens.
- Garanta que uma única falha não interrompa todo o pipeline nem faça desaparecer os resultados.
- Se as falhas se repetirem, analise a causa primeiro.

Critérios de uso da API NVIDIA:

- Teste o pipeline de tradução com a API NVIDIA.
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens.
- Mesmo que seja possível inserir muito texto, a limitação de saída pode cortar a tradução; portanto, baseie o tamanho dos chunks no limite de saída de 4 096 tokens.
- Tente até 40 chamadas por minuto; se houver erros, aplique política de espera/repetição.

Critérios de hard‑coding:

- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código.
- Não altere ou remova palavras arbitrariamente.
- Não remova `example.com` arbitrariamente.
- Não registre cada arquivo de documento individualmente por caminho.
- Não force substituições de expressões ou palavras específicas.

Critérios operacionais:

- Revise tanto GitHub Actions quanto runners auto‑hospedados em Mac.
- Quando executado em Mac, mantenha o fluxo de commit/push automático após a conclusão.
- Permita visualização de progresso como em GitHub Actions.
- Registre quais idiomas/arquivos/chunks estão em processamento.
- Deixe claros o nome da branch, URL da execução, causa da falha e progresso atual.

Além da tradução, descobri recentemente um documento interessante.

- Verifiquei o [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- É possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens.
- Parece ser uma boa forma de experimentar sem criar chave de API nem se preocupar com cobrança.
- Fiz um protótipo divertido com isso e pretendo usar mais antes de publicar.

- Reorganizei a estrutura de slots JSONL da separação de versões do **Qwen Validation Debugger**
  - `docs_chunks` serve como base explicativa de código, então mantive slots separados para código Godot 3 e Godot 4.
  - Em vez de criar JSONLs distintos `api_mapping` e `label_prototypes` para Godot 3 e Godot 4, passei a incluir ambos os códigos em um único JSONL que serve como base de conversão `3 → 4`.
  - O valor esperado de validação para o JSONL de conversão `3 → 4` é `Sim` para código Godot 3 e `Não` para código Godot 4.
  - O valor esperado de validação para o JSONL de conversão irrelevante é `Não` tanto para Godot 3 quanto para Godot 4.
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)

### 8 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e discutimos filosofia de IA, astronomia e várias hipóteses, o que ampliou bastante minha perspectiva
- Em conversa com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei aprendizado de IA e aprendizado humano lado a lado  
  - O processo de um bebê aprender o mundo pelos sentidos (visão, audição, olfato etc.) parece um SFT, e a correção dos pais ao repetir a mesma frase poderia ser visto como um DPO  
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir eventos como IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos  
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e habilidades distintas  
  - O declínio de memória na velhice ou a demência podem ser comparados a alucinações de IA, e atividades como diário, leitura e compreensão de contexto são, para humanos, aprendizado contínuo e correção de memória  
- Verifiquei rapidamente o material de referência compartilhado pelo colega do SSAFY  
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador  
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA  
- À medida que o README cresce, percebi que a revisão de PR do Qwen pode ficar presa lendo o corpo do README e não captar o contexto real do código  
- Alterei o workflow de revisão de PR do Qwen para excluir `README.md` da entrada de revisão  
- Registrei até o item 32 usando o `Qwen Validation Debugger` após o 23º  
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu a ideia: e se eu publicasse minhas retrospectivas, registros de falhas e processos de pensamento em um site multilíngue no estilo Vercel, com 9 idiomas?  
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como anotação de ideia  
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 040 para 1 074 itens  
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do 22  
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)  
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 950 para 1 040 itens  
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando após o item 10  
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limitamos por cota e tempo de processamento, então migrei para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebemos respostas vazias, então a implantação foi temporariamente adiada  
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após colocar uma licença rígida em 4 de julho, passei a noite sem dormir e fiquei inquieto, então organizei meus pensamentos  
- Criei o repositório `idea_world` como um espaço de hobby, mas sinto que a forte advertência não combina com a natureza do repositório  
- Decidi escrever uma retrospectiva como forma de auto‑reflexão  
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 850 para 950 itens  
- A maioria dos modelos de endpoint gratuito da NVIDIA tem um limite de `max_tokens` em torno de 4 096, o que limitou nossos testes de pipeline de tradução  
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código, documentação e dados do repositório  
- A licença raiz se aplica ao meu trabalho original; a documentação do Godot e assets externos mantêm suas licenças originais, com avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)  
- Na época, temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição e avisos a partir de 5 de julho  
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação em um único documento massivo  
- Baseado no fluxo de tradução da documentação oficial do GitHub, posicionei links de README em 9 idiomas como candidatos temporários  
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo  
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem para 4 idiomas; para expandir aos 9, serão necessários testes adicionais  
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via Instagram Reels, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`  
  - No dia de hoje, o filtro “Free Endpoint” lista 78 endpoints gratuitos  
  - É necessário confirmar o escopo real de uso gratuito, limites de chamadas e condições específicas por modelo  
  - Avaliarei como integrar isso ao fluxo de documentação e processamento de dados do Godot  
- Como há muita documentação acumulada, planejamos construir um sistema de tradução automática  
  - Primeiro, precisamos definir um fluxo para organizar documentos oficiais, retrospectivas e especificações em múltiplos idiomas  
  - Esse fluxo automático já está sendo testado em um repositório privado  
  - O pipeline de tradução usando a API de modelos gratuitos da NVIDIA já funciona parcialmente com segredos do workflow do GitHub  
  - Quando estiver totalmente estabilizado, será adotado; porém, tradução e sincronização ainda demandam tempo considerável  
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 737 para 850 itens  
- Usando o `Qwen Validation Debugger` criado em 30 de junho, verifiquei 10 dos 50 itens de teste  
  - No item 1, o validador considerou como “sim” uma alternativa de explicação de código em `docs_chunks` que eu havia usado como evidência  
  - Nos itens 3, 4 e 7, justificativas de migração de Godot 3 foram marcadas como “sim” mesmo em código já convertido para Godot 4  
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi aceito como “sim” apesar de divergir do comportamento real do código  
  - Em vez de bloquear strings específicas, estamos refinando o prompt de validação para que ele avalie com mais precisão a relação entre o código atual e as propostas JSONL  
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/pt-BR/retrospectives/2026-07-03.md)

### 2 de julho de 2026

- Não há retrospectiva separada
- Convertemos a documentação oficial de Markdown → JSONL de 655 para 737 itens coletados
- Por enquanto, pretendo publicar apenas registros curtos de coleta diária, em vez de grandes implementações
- A coleta ocorre apenas quando o RunPod está em execução

</details>

<details>
<summary>Junho de 2026</summary>

### 30 de junho de 2026

- Como era temporada da Copa do Mundo, passei muito tempo assistindo e não consegui dormir bem, então não consegui trabalhar muito
- A conversão de Markdown → JSONL em `localhost:8501` está atualmente em cerca de 655 itens
- Hoje concentrei-me em criar e refinar uma ferramenta simples de depuração de testes de validação, em vez de grandes coletas/treinamentos
- Definimos a estratégia da ferramenta de depuração de testes de validação e implementamos a ferramenta web separada `Qwen Validation Debugger`
  - O caminho de execução é `tools/qwen-validation-debugger`
  - O comando local é `npm run validation-debug:debug`
  - O endereço padrão é `http://127.0.0.1:8520/`
- Em 28 de junho, usei o chatbot Qwen para criar manualmente trechos de código Godot e JSONL e fiz a validação “sim”/“não” à mão
  - Esse método provou ser viável, mas à medida que os itens aumentam, a cópia/colagem e a comparação de resultados se tornam excessivas
  - Especialmente, precisamos testar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`; se for sintaxe comum são 6 slots, se houver separação por versão são 12 slots, tornando o gerenciamento manual rapidamente complexo
- A ferramenta carrega como amostra 50 itens de teste Godot e, para cada item, faz o Qwen rotular se é sintaxe comum ou separação Godot 3/4
  - Se for sintaxe comum, gera um único código comum
  - Se houver diferença de versão, gera separadamente o código Godot 3 e o código Godot 4
  - Em seguida, compõe automaticamente os slots JSONL por tabela
- Confirmamos novamente que não podemos agrupar `docs_chunks`, `api_mapping` e `label_prototypes` apenas como “sim/não”
  - `docs_chunks` serve como base de explicação de código, então se o código corresponde, a resposta é “sim”
  - `api_mapping` e `label_prototypes` são bases de migração; muitas vezes, códigos já aplicados ao Godot 4 ou sintaxe comum recebem “não”
  - Por isso, dividimos os nomes dos slots em `Base de Explicação`, `Explicação Irrelevante`, `Necessita Conversão`, `Já Aplicado`, `Comum/Desnecessário`, `Conversão Irrelevante`
- O maior ajuste ao criar a ferramenta foi separar o `Código Base de Geração JSONL` do `Código Alvo da Validação`
  - Inicialmente, JSONL gerado a partir de código Godot 3 era validado apenas contra código Godot 3, e o JSONL de Godot 4 apenas contra código Godot 4
  - Mas, na prática, precisamos verificar se um JSONL baseado em Godot 3 gera “não” quando aplicado ao código Godot 4
  - Assim, adicionamos botões separados de `Validação de Código Godot 3` e `Validação de Código Godot 4` para cada slot, salvando os resultados individualmente
- Após criar a ferramenta, a produtividade de desenvolvimento mudou bastante
  - Antes, eu precisava solicitar a cada vez ao Qwen o código e o JSONL, colar novamente no prompt para validar e comparar mentalmente a resposta esperada
  - Agora, a seleção de itens, rotulação, geração de código, criação de JSONL, validação cruzada Godot 3/4 e visualização de prompt/resposta bruta acontecem em uma única tela
  - Em vez de apenas produzir rápido e em volume, agora consigo rastrear claramente quais critérios foram usados e em quais códigos a validação foi feita, evitando confusão
  - Ao repetir os 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente
- Com a ferramenta, é possível ver diretamente na tela quais prompts são enviados, a ordem de chamadas para geração/validação em lote de JSONL e como os prompts de validação e de solicitação são compostos
  - A resposta esperada é fixa conforme a rotulação e o tipo de slot, mantendo o critério “sim/não” claro
  - Os resultados aparecem imediatamente por slot, facilitando a identificação rápida de combinações de código/JSONL que falharam
  - Mesmo que haja casos de falha devido ao prompt, o prompt usado permanece visível, facilitando ajustes posteriores
- Como a ferramenta já está razoavelmente avançada, pretendo reduzir o ritmo, focando em refinar lentamente os critérios de validação ao invés de aumentar a quantidade de forma forçada
- Documento de registro: [Estratégia e Registro de Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, não havia um design definitivo; apenas reunimos os prós e contras de cada método de busca obtidos via ChatGPT e os fluxos de respostas “sim”/“não” como material de avaliação
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, decidimos adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens de cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas “sim” e “não” se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova direta do trecho de código
  - Como estamos fazendo tudo manualmente, a quantidade de testes necessários acabou sendo muito maior do que o esperado
  - Criamos 50 itens de teste para o Godot e, para cada um, precisamos verificar as três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um único trecho de código Godot, geramos os dados esperados “sim”/“não” para `docs_chunks`, `api_mapping` e `label_prototypes`, e então inserimos prompt + código de teste + os 6 dados para observar como o padrão de resposta varia
  - Caso não seja uma função comum, precisamos criar códigos separados para Godot 3 e Godot 4, dobrando efetivamente a carga de trabalho
  - Para consolidar os resultados posteriormente em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de todos os casos
  - Concluímos que terminar os 50 itens em um único dia é inviável; portanto, hoje reduzimos a meta para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de respostas “sim”/“não” obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em particular, para código que possui diferenças de versão, o JSONL de Godot 3 pode gerar “sim” ao validar código de Godot 4 devido a strings comuns ou evidências de migração, e vice‑versa, quando strings source/target se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, não vamos apenas checar se as 6 respostas são “sim” ou “não”; primeiro vamos distinguir se a questão é de sintaxe comum ou diferença de versão, e então registrar separadamente a “versão de referência para geração do JSONL” e a “versão do código avaliado”
  - Esse processo revelou que não basta apenas ajustar o prompt de validação; também precisamos mudar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao gerar JSONL, devemos separar claramente os critérios de coleta/geração para: sintaxe comum, evidência exclusiva de Godot 3, evidência exclusiva de Godot 4 e evidência bidirecional de migração
  - Enquanto isso, a conversão de documentação oficial de Markdown → JSONL continua, e até agora foram convertidos cerca de 600 dos 1 570 documentos Markdown
  - Registro de testes: [Checklist de teste de correspondência de código JSONL do Qwen Godot](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Esquema de referência: [Esquema e uso de JSONL para testes do Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memorando do ChatGPT sobre alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição das alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, concluí que a consistência geral do documento estava insuficiente
  - Em vez de apenas acrescentar conteúdo, acredito que seja necessário um novo documento, revisado em 27, que reorganize o mesmo tema
  - Por isso, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento de 27, escrito inicialmente, continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui
  - Em seguida, ajustei a direção do documento com base no feedback do PR
  - Modifiquei para que, a partir da entrada expandida com `# <caminho relativo>`, seja descrito especificamente em qual linha de qual arquivo o código entra no AST Parser
  - Como em `player.gd` (E020‑E034), usei intervalos de linhas reais para organizar o fluxo que leva parte do texto ao Retriever e à avaliação do LLM
  - O caminho do arquivo serve apenas para rastreamento; para a busca do Retriever, apenas o `chunkText` do trecho de código/texto é considerado
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM revalida os candidatos encontrados
- O objetivo do trabalho de hoje foi fixar, antes da implementação real, a forma como a entrada e a saída se conectam, evitando que a IA altere intervalos ou use descrições abstratas
  - Roteiro: [Fluxo de rastreamento de linhas do source input ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo descrito, implementei a ferramenta web **Source Flow Debugger**
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspeção direta da entrada do projeto Godot
  - A entrada do projeto, expandida com `# <caminho relativo>`, é dividida novamente por arquivo; arquivos `.gd` tornam‑se chunks de tipo AST, enquanto `.godot` e `.tscn` são chunks diretos
  - Testei com um pequeno projeto Godot e verifiquei a divisão em `5 files`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como o [README.md](README.md) são excluídos no modo source‑analysis, e a exclusão e seu motivo permanecem visíveis na tela
- Adicionei UI de depuração por chunk
  - Sob cada chunk, posicionei botões de `docs_chunks 검색`, `api_mapping 검색`, `label_prototypes 검색` e `Validate JSONL`
  - Em vez de usar uma caixa de seleção global, a busca por tabela ocorre imediatamente abaixo do chunk atual
  - A entrada para o Retriever exibe apenas `{ "chunkText": "..." }`, omitindo caminho, número da linha e prompt
  - A validação Qwen é usada apenas na etapa `prompt + chunkText + retrieved JSONL`
- Corrigi problemas encontrados ao usar o depurador web
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador é disparado ao limpar o valor do input de upload no clique
  - Para evitar que scripts JS antigos permaneçam, adicionei `cache-control: no-store` nas respostas de arquivos estáticos
  - No caminho de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo se a criação/conexão do cliente falhar
- Documentei o resultado da implementação com capturas de tela em um documento separado
- Registro da implementação: [Source Flow Debugger registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot tela de análise](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a decomposição por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL retornam de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca ao DB, experimentei prompts de correspondência usando GPT para gerar chunks Godot de demonstração e JSONL relevantes ou irrelevantes
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas sim/não”, tanto JSONL relevantes quanto irrelevantes retornavam “sim”
  - Depois, restrinhei a resposta “sim” apenas quando um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string do SOURCE_CODE ou chamada de API
  - Evitamos julgamentos baseados em similaridade semântica ampla ou conhecimento prévio do LLM sobre Godot; a decisão depende exclusivamente da evidência textual presente no JSONL – relevantes recebem “sim”, irrelevantes “não”
  - Esse experimento mostrou que, após a busca, a etapa Qwen deve primeiro verificar “há evidência textual no JSONL que corresponde diretamente ao chunk atual?” em vez de confiar em similaridade plausível
- Diário de observação: [Diário de observação baseado no status de coleta JSONL para seleção de repositório de teste](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [Observação de correspondência de evidência de prompt](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã, criarei vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen decide “sim” ou “não” com base nas evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST; ele é separado para orientar a intenção da análise e a direção da avaliação Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original
  - O Retriever deve buscar no banco vetorial usando APIs, símbolos, identificadores e a intenção do prompt extraídos do trecho de código, não pelo caminho do arquivo
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo de passagem do código‑fonte para análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot
  - `docs_chunks` é usado no fluxo de geração de descrições de código. Busca trechos da documentação oficial com base em AST/fragmentos de código e prompts, descarta evidências irrelevantes e cria JSONL de descrições.
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas todo o modo de uso da função, a composição de argumentos e o padrão de chamada foram alterados.
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/padrões), e salva em JSONL.
  - Os resultados da busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados em fluxo JSONL/score DB.
  - Ainda não defini as colunas, a forma de agregação ou os rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório de resultados preliminares antes da classificação por sistema de arquivos.
  - Futuramente, usaremos o sistema de arquivos classificado como base para criar fontes para SFT e DPO.
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3000 caracteres do Markdown; corrigi para que todo o Markdown seja transmitido.
  - Esse trabalho reforçou que a documentação não é apenas um registro, mas um processo de verificação do comportamento real do código.
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e a execução continuou.
  - Após reiniciar o app, o arquivo em processamento voltou ao status `pending`; ao retomar, o app reutilizou os resultados de classificação existentes e continuou a partir do mesmo arquivo.
  - Para tarefas de conversão longas, concluí que é necessário configurar alertas que avisem cedo sobre encerramento ou indisponibilidade do servidor RunPod.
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
  - Deixei a coluna de embedding vazia; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.
  - Documentação da configuração do DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)
- Registrei em retrospectiva o processo de conversão de Markdown → JSONL e a preparação para inserção no DB local
  - Em vez de inserir o Markdown diretamente no DB, converto primeiro para JSONL intermediário, permitindo pré‑visualização e validação.
  - Expliquei por que separamos o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e estruturamos para fácil ingestão no PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)
- Documentei as razões para tornar o repositório privado novamente e as reflexões sobre a publicação
  - Embora eu me sentisse inseguro sobre minhas habilidades e a publicação fosse intimidante, acredito que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar automação de workflows/PR reviews no GitHub.
  - Decidi adiar a automação de revisão de PR baseada em LLM devido à perda da conta Oracle Cloud e à complexidade da configuração do RunPod.
- O trabalho restante para hoje será focar na conversão de cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e sua ingestão no DB local
  - Cada arquivo leva mais tempo que o esperado, então ainda não sei se conseguirei concluir todos os 1 500 hoje.
  - Até agora, com base nos logs, processamos 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em 1 hora 9 minutos.
  - A velocidade média é de ~1,6 minutos por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação que será feito posteriormente
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.
  - Em seguida, seguirei o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) para validar, em pequena escala, o fluxo: código‑fonte → AST Parser → Retriever → evidence JSONL → chamada à API Qwen 3.6.
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências retornadas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo o padrão geral oscilar
  - Decidi que devemos primeiro organizar toda a arquitetura de uma vez e, em seguida, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Planejo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a pergunta feita ao Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter caracteres ASCII modificados, símbolos Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos pensar em como detectá‑los e normalizá‑los já na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado temporariamente

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me senti muito mal, não consegui programar adequadamente
- Removi completamente os artefatos de chunking/processamento posterior do Godot RAG criados em 17 de junho
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts preliminares de chunking/processamento posterior/validação e o rascunho inicial do chat/índice RAG
  - O diretório `work/godot_rag/` foi deixado vazio para que artefatos incorretos não sirvam de referência
- Registrei o motivo da limpeza como retrospectiva
  - Concluí que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pela LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou gerou novos artefatos assumindo que já havia respostas antes da conclusão da etapa
  - Decidi que, quando a proveniência de geração da LLM, candidatos regex, base documental oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática fraca
  - Falta de validação baseada em AST/parsers de GDScript
  - Grafo de dependências do projeto Godot insuficiente
  - Validação de execução/sintaxe fraca
  - Taxonomia de rótulos ainda grosseira
  - Distinção de proveniência entre geração da LLM e respostas verificadas fraca
  - Projeto de prevenção de vazamento e remoção de duplicatas fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a referência de classe, migração e tutoriais são estruturados em Markdown
  - De acordo com a estrutura da documentação oficial do Godot, devemos decidir novamente qual granularidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir critérios de relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto, como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Listei casos de referência: SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Documentei todo o roadmap de desenvolvimento do Godot LLM em imagens e texto
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e operação/re‑treinamento
  - O ponto central é transformar primeiro o chatbot RAG de 1ª fase em um especialista em documentação do Godot e, usando‑o, rotular/processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final de rótulo ao LLM, a rotulagem e validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que parte de DB de mapeamento de API, DB vetorial de documentação oficial e DB de protótipos de rótulo, passando por extração de símbolos, busca, pontuação de rótulo e montagem/validação de JSONL
  - Classifiquei os oito tipos de conjuntos de dados a serem gerados: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei separadamente o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o caminho desde a preparação do documento original `godot_docs_full.zip`, chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, índice de palavras‑chave, reranker, DB de mapeamento de API e DB de protótipos de rótulo para que o sistema decida os rótulos
  - Estruturei os papéis: após estruturar os dados do GitHub e executar o julgador RAG, o LLM só auxilia na geração de código/modificações, explicações ou amostras de QA
  - No SFT inicial do Qwen 3.6, foquei em priorizar Godot 4, saída básica de GDScript e rejeição de APIs do Godot 3; depois, o fluxo segue para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança ao remoto
  - O estado antes da reescrita foi preservado na branch de backup local `backup/before-author-email-rewrite-2026-06-17`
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
  - Cada projeto do GitHub inclui README, estrutura de diretórios, múltiplos arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona a documentação oficial recuperada via RAG, o tamanho da entrada cresce, tornando mais crítico projetar quais arquivos e trechos de documento devem ser selecionados, em vez de simplesmente acumular tudo
- Levantei dúvidas sobre o formato do conjunto de dados de perguntas/respostas
  - Uma solicitação como “crie um mapa” pode não se resumir a um único trecho de código de resposta
  - Na prática, são necessárias várias etapas de inferência: entender a estrutura do projeto, identificar assets a usar, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, questionei se basta colocar apenas o código final no conjunto de instruções ou se também devemos registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar chunks
  - Mesmo ao pedir “faça um mapa no Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos pré‑treinados centrados em Python
  - Concluí que é necessário injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código do Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e que julgamentos ele fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso reforçar o design de prompts, tags, filtragem e critérios de dados preferenciais para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento após tanto tempo
  - Por muito tempo, o desejo de deixar apenas registros perfeitos acabou adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos ~10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimento para reduzir custos do RunPod: implantar um modelo da série Qwen localmente no PC
  - Tentei rodar um modelo de 9B no WSL em um ambiente RTX 3060
  - Porém, a velocidade de conexão de rede e a latência foram problemáticas; antes mesmo de gerar a resposta, a fase de raciocínio levava mais de 5 min, então interrompi o experimento local
- Investigação sobre como coletar datasets para treinamento de modelo especializado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) no Hugging Face como referência
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Percebi que, ao explorar pistas de versão como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, até linguagens menos populares sem arquivos de dependência JSON podem ser filtradas por versão
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning usando a linguagem clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são tarefas distintas
- Perguntei ao coach da SSAFY como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando se assemelha mais a um dataset bruto de código do que a um Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta com um LLM e convertê‑los em um dataset de instruções, em vez de usar o código bruto diretamente
  - Sem esse passo, o modelo tenderia a responder a solicitações como “desenhe um mapa” usando respostas centradas em Python, que foram muito mais treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte está focada em Python, então não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso do Python nos modelos existentes, fornecer o contexto “Godot” na pergunta aumenta a chance de respostas corretas
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, ao invés de injetar todo o corpus no modelo, seria mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Como reindexar grandes volumes de texto é custoso e demorado, concluí que, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Esbocei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de pares pergunta/resposta → treinamento do modelo`
  - Porém, percebi que, para filtrar e gerar respostas corretas, era necessário entender bem as mudanças de Godot 3 para 4
  - Caso contrário, códigos de Godot 3, Python ou APIs antigas poderiam se misturar nos dados de resposta, então reavaliei a arquitetura
- Projetei uma estrutura onde um chatbot RAG baseado na documentação oficial fica na frente para classificar e converter versões Godot 3/4
  - A ideia é rastrear a documentação oficial de migração e a documentação de Godot 4, criar um chatbot RAG e usar esse chatbot para determinar se os dados coletados são de Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam transformados em dataset de instruções
- Obtive insights adicionais sobre SFT/DPO via ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4 e rejeição/correção de APIs Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência onde `resposta ruim = resposta contendo código Godot 3` e `resposta boa = resposta contendo apenas código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total que um modelo pode consumir
- Recebi conselhos adicionais de um veterano sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Em vez de fazer fine‑tuning em tempo real, é melhor processar coleta, pré‑ e pós‑processamento de dados quase em tempo real e deixar o treinamento em modo batch
  - Decidi adotar um processamento batch baseado em métricas, disparando RL ou fine‑tuning quando o dataset ultrapassar um certo tamanho
  - Como o custo de reindexação não pode ser eliminado completamente, a estabilidade do pipeline de coleta e preparação de dados é mais crítica que a latência de treinamento
- Direção geral consolidada até agora
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG focada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Aplicar filtragem inicial usando as configurações `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Usar o chatbot RAG para determinar se o conteúdo é Godot 3 ou 4, se usa APIs antigas e se é adequado para Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar o modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “completos”, acabei não registrando o processo
  - Percebi que os experimentos falhos, os bloqueios e as mudanças de decisão ao longo do caminho são os registros mais valiosos para orientar os próximos passos
  - A partir de agora, em vez de buscar apenas resultados perfeitos, pretendo registrar continuamente tentativas e decisões para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então vamos organizar para que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens de assets  
  - O Codex salvará em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, uso, duplicidade e observações em inglês  
  - Planejamos que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG  
- O Qwen investigou candidatos a Reddit MCP via `web-search-mcp` e adicionou [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Experimento para anexar o fluxo de busca/investigação do Reddit como MCP, facilitando a localização de casos da comunidade ou material de solução de problemas relacionados ao Godot  
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo  
  - Avaliaremos se pode ser usado para simplificar a configuração de execução do modelo em GPU/local ou em ambiente de servidor  
- Como candidato a fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Caso no futuro seja necessário adaptar ou afinar o modelo com base em padrões de trabalho ou falhas do Godot, pretendemos experimentar essa ferramenta  
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp  
  - No llama.cpp, o tool calling do Qwen Code não foi conectado corretamente, gerando textos como `<function=glob>`  
  - No vLLM a chamada de ferramentas tem maior probabilidade de funcionar, mas nos experimentos atuais nenhum dos dois resultou em correções de código estáveis  
  - A combinação atual de modelo/serviço mostrou falta de capacidade para entender o contexto geral do projeto e consertar problemas, mas decidimos encará‑la como tarefa de fine‑tuning/alinhamento de ambiente para transformar o Qwen em uma ferramenta de codificação completa, não apenas um auxílio limitado  
  - O objetivo é transformar o Qwen em um agente de codificação que realmente execute correções de código  
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo coach e decidir, se necessário, se o incorporamos ao fluxo de experimentação/otimização do projeto  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

### 1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa  
  - O trabalho prático de hoje foi rodar o Godot e observar o estado do mapa  
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, ficou difícil decidir melhorias no mapa  
- Customização do web‑search MCP em repositório privado  
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados  
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP foi inferior ao esperado, gerando frustração  
- Teste comparativo entre Qwen Code, Codex e OpenCode  
  - Qwen Code costuma repetir respostas e reiniciar planos com frequência  
  - Codex e OpenCode mostraram limitações na compreensão do contexto Godot e na interpretação de imagens  
  - Algumas ferramentas falham ao montar um plano, e sub‑agentes de pesquisa consultam o sistema de arquivos de forma inesperada, quebrando o fluxo  
- Experimento com modelo especializado para Godot  
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` rodado no RunPod  
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot; por isso testamos um modelo especializado  
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado  
- Reflexão sobre o uso de ferramentas de IA  
  - Sem tuning adequado, Qwen Code provavelmente continuará apresentando problemas recorrentes, independentemente do modelo usado  
  - O trabalho no Godot é difícil de considerar concluído sem validação visual da execução  
  - Deixei a impressão de que essa área não combina bem comigo  
  - Decidi que a partir de amanhã irei coletar os padrões de trabalho necessários no Godot e tentar fine‑tuning  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)  
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code  
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do repositório original `qwen-code` ao branch `test/ci-verify`  
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar sua inclusão  
  - Verificamos a configuração de GitHub Actions para revisão de PRs do Qwen, triagem de issues e bot de follow‑up  
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual  
- Documentação da integração da API Qwen auto‑hospedada no RunPod  
  - Conforme os Secrets do GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo  
- Limpeza de CI  
  - Removemos o workflow de verificação SDK Python e testes E2E que pressupõem a estrutura original do Qwen Code  
  - Nosso projeto não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`; manter o CI original faria falhar  
  - O `Idea World CI` foi simplificado para `npm ci` + `npm run lint`, adequado ao repositório atual  
  - No PR #3, após sucesso nas verificações de lint mais recentes e execução manual da revisão de PR do Qwen, concluímos o squash merge  
- Investigação de MCP de busca web  
  - Verificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`  
  - Referência: https://github.com/mrkrsl/web-search-mcp  
  - Planejamos forkar e customizar o formato de resultados e o fluxo do Qwen Code conforme necessário  
- Problema encontrado ao usar o modelo Qwen 3.6  
  - Interpretei erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`  
  - Confirmei que, quanto mais simples for a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro  
  - A capacidade de buscar resultados na web melhorou, mas ainda precisa de validação separada para interpretar esses resultados no contexto de tarefas de código  
- Após as 14h, uma falha de internet interrompeu o servidor Qwen no RunPod, suspendendo as verificações automáticas adicionais  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-29.md](docs/pt-BR/retrospectives/2026-05-29.md)

### 28 de maio de 2026

- Criação do projeto
- Organização do conceito do jogo de agricultura
- Coleta e download de assets do jogo (132 PNGs)
  - Clone do repositório GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fonte: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licença Gratuita)
  - Classificação dos assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponíveis para uso comercial
- Configuração do pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migração do ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Correção do bug `fail_level` do reviewdog (`errors` → `error`)
  - Revisão de PR pelo CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
  - Integração com CodeFactor concluída — pontuação automática do código (A~F)
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (auto-hospedado no RunPod)
- LLM: Qwen 3.6 35B (RunPod) utilizado no desenvolvimento
- Retrospectiva do desenvolvimento: [docs/retrospectives/2026-05-28.md](docs/pt-BR/retrospectives/2026-05-28.md)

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
