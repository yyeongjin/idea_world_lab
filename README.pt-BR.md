<!-- multilingual-docs: source=README.md lang=pt-BR hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Queria implementar cenas que eu gostaria de experimentar na vida real, como uma simulação de agricultura, dentro de um jogo.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que explicam, corrigem e transformam código Godot. No final, quero usar essa experiência e essas ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório está mais próximo de um `idea_world_lab`. Não é apenas um local para deixar ideias surgirem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos necessários para construir o `idea_world`.

Não se trata de um repositório que parece um produto finalizado. Inclui experimentos falhos e decisões instáveis, servindo como registro de como eu penso e ajusto as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo de RAG copiado da documentação do Godot. Ele coleta material baseado na documentação oficial, preserva o texto original, separa funções de tabela, combina evidências, adiciona validadores e registra fluxos de depuração para confirmar falhas.

A documentação oficial do Godot e os assets externos dentro do repositório seguem suas licenças originais e são devidamente mencionados. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem de explicação e registros de design de ferramentas são trabalhos criados por mim.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O jogo que eu originalmente queria fazer

O primeiro jogo que imaginei foi uma simulação de agricultura. Queria capturar a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente, dentro de um jogo.

Agora estou criando primeiro modelos e ferramentas Godot para fazer esse jogo melhor, em vez de focar diretamente na produção do jogo. Não é que a direção tenha desaparecido, mas que se expandiu para trabalhos de base necessários ao desenvolvimento do jogo.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
- Projeto de dataset para explicação/transformação de código Godot
- Experimentos com fluxos de chamada de Retriever, Validator, LLM
- Futuramente criar ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos

## Fluxo de desenvolvimento/automação

- **LLM**: Experimento baseado no Qwen 3.6 35B. Verificando fluxos de classificação de documentos Godot, explicação de código e geração de dados de migração
- **AI PR review**: Separado do CodeRabbit GitHub App, importando o workflow qwen-code e customizando para meu gosto, testando fluxo de comentários em PRs
- **AI PR review API**: Inicialmente interrompido por custos, mas retomado usando o caminho que utiliza openai/gpt-oss-120b:free no tier gratuito do OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Pontuação de código**: Avaliação automática CodeFactor A~F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney

## Diário de desenvolvimento

<details open>
<summary>Agosto de 2026</summary>

### 1 de agosto de 2026

- Abandonei o plano de geração automática de tags para mecanismos de busca e removi a exibição de tags criadas arbitrariamente a partir de nomes de arquivos e categorias
- Mantive o corpo do texto intacto e organizei para que as palavras‑chave de baixo valor de busca de hoje fossem excluídas do índice de busca e do sitemap
- No Source Flow Debugger, dividi 6 arquivos reais do Godot em 146 blocos, comparando a proveniência dos resultados de busca SQLite JSONL com o texto original
- Mantive apenas 891 URLs de valor de exposição nos resultados no sitemap; artigos de história e páginas agrupadas por data foram marcados como `noindex, follow` e excluídos do sitemap
- Retrospectiva: [docs/ko/retrospectives/2026-08-01.md](docs/pt-BR/retrospectives/2026-08-01.md)

</details>

<details>
<summary>Julho de 2026</summary>

### 30 de julho de 2026

- Nos últimos dois meses, senti que só observei coleta de dados e busca de blocos, o que me trouxe uma profunda sensação de frustração; acabei passando a semana assistindo vídeos da AWS MLA Udemy
- No dia 24, troquei a página inicial vazia do site por uma lista de diários de desenvolvimento por data e ajustei a estrutura da tela para que a lista mensal em dispositivos móveis não se estendesse horizontalmente, mas dobrasse
- De 28 a 29 de julho, dividi o arquivo real `hexagonal_map` em 134 blocos, verifiquei a busca SQLite JSONL e compilei um relatório comparando os resultados BM25 com o texto original do SQLite
- Hoje continuei analisando os resultados de busca SQLite baseados na coleta de dados e nos blocos de origem, verificando a correspondência entre JSONL buscado e o texto original do SQLite
- Retrospectiva: [docs/retrospectives/2026-07-30.md](docs/pt-BR/retrospectives/2026-07-30.md)

</details>

### 23 de julho de 2026

- Alterado a página fixa da raiz do domínio para exibir a introdução do README em vez de mostrar o arquivo de data mais recente como página representativa nos resultados de pesquisa
- Organizados os dados estruturados do nome do site, canonical, hreflang por idioma e favicon na raiz do domínio, para que a origem e identidade do site fiquem mais claras nos resultados de pesquisa
- Excluídos os arquivos de data dos índices de pesquisa e sitemap; os artigos individuais agora geram automaticamente metadados de pesquisa a partir do título, categoria e resumo do conteúdo
- Adicionado script de auditoria de metadados de pesquisa que verifica todos os artigos individuais em 9 idiomas e o sitemap, sem necessidade de registrar manualmente os caminhos dos documentos
- Separada a implantação de produção no Vercel do trabalho de tradução auto-hospedado em Mac, passando a ser executada nas Actions hospedadas no GitHub
- O `main` com apenas alterações de código é implantado imediatamente; quando README ou docs são alterados, o pipeline de tradução multilíngue finaliza e então o `main` mais recente é compilado e implantado automaticamente
- Recomparados o SHA‑256 de 1.570 arquivos Markdown originais e o SQLite comprometido, bem como as contagens de três tabelas e linhas FTS5, e verificado a pesquisa JSONL real usando consultas geradas automaticamente a partir do conteúdo dos registros
- Os 60 itens de `docs_chunks`, 60 de `api_mapping` e 2 de `label_prototypes` foram todos re‑pesquisados como primeiro lugar no BM25; o único `api_mapping` com SHA‑256 declarado incorretamente foi excluído dos candidatos de pesquisa
- Importado o projeto `2d/hexagonal_map` do commit `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` do repositório `godotengine/godot-demo-projects` sob licença MIT, dividindo os 6 arquivos reais em 134 blocos para testar a pesquisa SQLite JSONL no Source Flow Debugger GUI
- Verificado se as evidências de “Manually editing project.godot” nos blocos de configuração do projeto, “2D movement” e `CharacterBody2D` nos blocos de movimento, e `TileMapLayer` nos blocos de cena aparecem nos resultados superiores
- Melhorada a tabela de estrutura para excluir registros que contenham apenas padrões negativos ou palavras genéricas fragmentadas, retornando apenas quando houver correspondência direta com `source_api`, `target_api` ou evidência de protótipo nos blocos originais
- O endpoint Qwen está temporariamente suspenso; nesta execução foram verificados apenas os resultados de pesquisa SQLite, e a reavaliação da versão Qwen será retomada após a restauração do endpoint
- Como `record_embeddings` está vazio, foi validada apenas a pesquisa lexical/BM25 do SQLite; a estratégia completa F que conecta embedding, reranker e validador Qwen será testada após a criação real do índice
- Retrospectiva: [docs/retrospectives/2026-07-23.md](docs/pt-BR/retrospectives/2026-07-23.md)

### 21 de julho de 2026

- Converter Markdown → JSONL avançou a conversão de documentos oficiais de 1.550 para 1.422 itens
- Continuou a execução do `Qwen Validation Debugger` do item 46 ao 50, verificando código gerado, inspeção dos motores Godot 3/4 e resultados de validação JSONL
- O log de depuração do item 50 completou o código comum e a validação JSONL; o carregamento dinâmico de recursos da cena no item 48 gera um caminho de recurso fixo inexistente, sendo rejeitado continuamente na inspeção do motor
- Ao re‑tentar, o diagnóstico do motor anterior é passado, e o depurador foi aprimorado para usar uma seed estável diferente a cada rodada, sem registrar manualmente gramática ou respostas por item
- Carregado o JSONL atual do coletor 8501 em `outputs/godot-rag-sqlite/godot-rag.sqlite3` e comparado os 1.570 URLs originais, domínios e SHA‑256 com a origem dos registros
- Configurados no SQLite `docs_chunks`, `api_mapping`, `label_prototypes`, a proveniência original e o índice de busca FTS5, permitindo criar snapshots adicionais com o mesmo builder antes da coleta completa
- Comparado o dump do SQLite e do banco vetorial para gerar um formato pronto para Git; preservada a proveniência dos registros originais e escolhido o SQLite que pode ser recriado e compartilhado sem servidor separado
- Inicialmente, o SQLite foi adicionado apenas como artefato de saída para Git, enquanto a estratégia F do Source Flow Debugger continuava apontando para PostgreSQL, gerando inconsistência ao precisar refletir o mesmo JSONL em ambos os bancos
- Consolidado a estratégia F unificando os dados de referência e o repositório de execução em um único SQLite comprometido, removendo configurações de conexão e caminhos de migração do PostgreSQL
- Os candidatos BM25 são lidos do SQLite FTS5, calculados no Node com Okapi BM25; embeddings são armazenados em `record_embeddings` no mesmo SQLite junto com modelo, dimensão, SHA‑256 do conteúdo e vetor Float32, re‑indexando apenas registros modificados
- O Source Flow Debugger agora verifica diretamente a revisão, contagem de registros e embeddings do SQLite comprometido, e os vetores armazenados são pesquisados no Node via similaridade cosseno
- Dumps de bancos vetoriais dependem do modelo de embedding, dimensão e implementação do índice, portanto não são mantidos como dados de referência separados; quando necessário, são gerados novamente como índices derivados no mesmo SQLite

### 18 de julho de 2026

- Converter Markdown → JSONL avançou a conversão de documentos oficiais de 1.550 para 1.383 itens
- Configurada a estratégia F no Source Flow Debugger que conecta `BM25 + embedding + reranker + Qwen direct‑evidence validator`
- Adicionados migrações de esquema de busca PostgreSQL e script de indexação de embeddings, permitindo visualizar candidatos de busca e resultados do reranker no depurador
- Executados testes E2E de dados sintéticos do `Qwen Validation Debugger` do item 36 ao 45
- Candidatos de código comum só permanecem se passarem em todas as inspeções do motor Godot 3/4; caso contrário, são segregados por versão
- Verificado diretamente nos blocos de `docs_chunks`, `api_mapping` e `label_prototypes` JSONL que o código gerado corresponde ao esperado e que os resultados esperados da validação cruzada Godot 3/4 coincidem com as respostas reais
- JSONL irrelevante é gerado a partir de itens de teste com menor sobreposição de tokens de título, e comentários explicativos ou símbolos de evidência ausentes no código são rejeitados na inspeção estrutural
- Melhorada a verificação de anotações de API para considerar identificadores e estrutura de chamada do código alvo, mesmo que a descrição do parâmetro esteja presente
- Em vez de registrar gramática ou respostas por item no prompt, utiliza‑se apenas a estrutura observada no código gerado e no JSONL como critério de validação
- Retrospectiva: [docs/retrospectives/2026-07-18.md](docs/pt-BR/retrospectives/2026-07-18.md)

### 17 de julho de 2026

- Converter Markdown → JSONL avançou a conversão de documentos oficiais para 1.328 itens
- Gerado favicon
- Melhorado algoritmo de SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/pt-BR/retrospectives/2026-07-17.md)

### 15 de julho de 2026

- Hoje continuei o trabalho no ônibus que vai para Seul.
- Revisitei do início o fluxo de classificação, geração de código sintético, criação de JSONL e validação, com base no documento de análise de código `Qwen Validation Debugger` escrito em 13 de julho.
- Ao analisar, identifiquei os seguintes problemas:
  - A explicação da fase de classificação `common`/`separate` foi copiada diretamente para a entrada da geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes.
  - Como não verifiquei se o código sintético gerado era realmente analisado pelo motor Godot, sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar para a próxima etapa.
  - Era difícil garantir que o código gerado independentemente para cada versão mantivesse a mesma funcionalidade, fluxo de entrada, alvo e resultado.
  - O tipo de campo e a estrutura aninhada das respostas JSONL não foram suficientemente restritos, permitindo a criação de formatos diferentes do esquema original.
  - Na geração de JSONL negativo, o código atual podia ser incluído, o que poderia fazer o modelo reutilizar a evidência direta do código atual.
  - Quando não havia evidência direta de versões diferentes ou de alterações anteriores, o modelo poderia decidir erroneamente um `sim`.
  - Falta de restrições de re‑tentativa e respostas estruturadas para distinguir HTTP 429, 502, 503, 504, encerramento de conexão e timeout de solicitação.
- Decidi que, em vez de corrigir apenas partes do prompt, devemos redefinir o fluxo desde o início; assim, elaborei um novo documento que define a ordem de entrada, geração, inspeção, esquema e julgamento para dados sintéticos E2E.
- Reafirmei o objetivo do `Qwen Validation Debugger`: validar o E2E com dados sintéticos antes de criar o Retriever e o validador reais.
- Separei a saída da classificação da entrada da geração de código sintético para que a descrição do modelo de classificação não se misture com a geração de código Godot 3/4.
- Melhoramos a inspeção: o código sintético gerado não é mais avaliado apenas pelo julgamento interno do Qwen, mas é imediatamente verificado com `--check-only --script` nos motores Godot 3/4.
- Para JSONL negativo, evitamos copiar o código atual; em vez disso, selecionamos dinamicamente outros itens de teste para gerar e, após a geração, verificamos se há sobreposição com a evidência direta do código atual.
- Mantemos a verificação do esquema JSONL existente para campos obrigatórios, tipos, enums e campos adicionais; julgamentos que podem ser confirmados apenas por versão e evidência textual direta são processados antes da chamada ao modelo.
- Projeto e registro de testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação de DNS e a emissão do certificado HTTPS.
- Configurei a base SEO/GEO para que páginas analisadas a partir de README e docs sejam refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual.
- Registrei um sitemap dinâmico contendo coreano, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1 074 páginas de `ideaworldlab.com` foram reconhecidas corretamente.
- Também registrei nos motores Google, Bing, Naver e Yandex.
- O Baidu exige número de telefone e informações regionais chinesas para registro de site, portanto foi excluído desta rodada de registro.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 260 para 1 281 JSONL.
- Continuei o registro no `Qwen Validation Debugger` do item 33 ao 35.
- O registro em motores de busca, a correção do programa de depuração, o cansaço e a insatisfação com o design do site se combinaram, provocando um burnout intenso e a necessidade de mudar o ambiente e o método de trabalho.
- Para distinguir se o problema do `Qwen Validation Debugger` era de prompt, de código ou de geração, escrevi um documento de análise da estrutura do código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje dediquei-me apenas à organização do `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção.
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e, posteriormente, substituí o link oficial por um domínio personalizado.
- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 230 para 1 260 JSONL.
- No dia 11, introduzi um pipeline de tradução automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Conduzimos a coleta de conversão de documentos oficiais JSONL de 1.180 para 1.230 usando o Markdown → JSONL Converter
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, nesse processo, estabeleci os seguintes critérios

Critérios de estrutura de documentos:

- Use o documento em coreano como documento base
- Documentos multilíngues ficam no formato `docs/<lang>/...`
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos base em coreano e são movidos para `docs/ko/...`
- Códigos de idioma devem ser padrões como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp`, `ch`
- O `README.md` na raiz permanece como documento raiz
- Traduções do README também são tratadas a partir da raiz
- Evite que alterações no `README.md` sejam propagadas erroneamente como alterações em arquivos dentro de `docs/`
- Pastas de idioma já existentes como `docs/en`, `docs/ja` não devem ficar aninhadas como `docs/ko/en`
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças

Critérios de links e caminhos:

- Links internos do README e de `docs` são ajustados ao idioma de destino. Por exemplo, o link `docs/ko/...` no README coreano deve ser `docs/en/...` no README em inglês
- Caminhos relativos entre documentos dentro de `docs` também são alterados conforme o idioma de destino
- Garanta que caminhos de imagens, links de subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para o documento naquele idioma

Critérios de sincronização automática:

- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas
- Quando um arquivo específico em `docs/ko` é modificado, apenas o arquivo correspondente nos outros idiomas deve ser marcado para recriação
- Não traduza todo o conteúdo do zero a cada execução
- Não traduza novamente idiomas/arquivos que já foram traduzidos com sucesso
- Não exclua resultados bem‑sucedidos mesmo que ocorram falhas
- Remova apenas os arquivos de destino que falharam e, na próxima execução, gere apenas esses arquivos novamente
- Pule pastas de idioma que já estejam corretas ao comparar contagem de arquivos ou arquivos de versão simples
- Arquivos de versão devem ser simples, como `v1` ou um número, em vez de JSON/hashes complexos

Critérios de processamento de tradução:

- Teste a tradução com a API real
- Não use tratamento de sucesso “mock”
- Defina o tamanho dos chunks com base nos limites de contexto/saída oficiais do modelo
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens` em relação ao contexto de entrada
- Verifique cada chunk imediatamente após traduzi‑lo
- Áreas que falharem na verificação imediata são enviadas para uma fila
- Re‑traduza/re‑verifique apenas as áreas falhas da fila, aumentando a profundidade e dividindo‑as em partes menores
- Evite estruturas que só verificam tudo de uma vez ao final, depois de juntar todos os chunks

Critérios de verificação:

- Confirme que nenhum texto em coreano permaneça na tradução
- Verifique se os espaços em branco foram preservados
- Verifique se a estrutura Markdown foi mantida
- Verifique se fences de código, links, imagens e headings foram preservados
- Não julgue apenas pelo comprimento ao lidar com idiomas que tendem a ficar mais curtos, como o chinês
- Leia o resultado final e assegure‑se de que não há partes estranhas em relação ao original

Critérios de registro de falhas:

- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo da resposta, tempo de execução, nome do modelo, tamanho da entrada e uso de tokens
- Garanta que uma única falha não interrompa todo o pipeline nem faça com que os resultados desapareçam
- Se as falhas se repetirem, analise a causa primeiro

Critérios de uso da API NVIDIA:

- Teste o pipeline de tradução usando a API NVIDIA como referência
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens
- Mesmo que seja possível inserir grandes quantidades, a limitação de saída pode cortar a tradução; portanto, baseie o tamanho dos chunks no limite de saída de 4 096 tokens
- Tente até 40 chamadas por minuto; se houver erros, aplique política de espera/re‑tentativa

Critérios de hard‑coding:

- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código
- Não altere ou remova palavras arbitrariamente
- Não remova `example.com` arbitrariamente
- Não registre cada arquivo de documento individualmente por caminho
- Não force substituições de expressões ou palavras específicas

Critérios operacionais:

- Revise tanto GitHub Actions quanto runners auto‑hospedados em Mac
- Quando executado em Mac, mantenha o fluxo de commit/push automático após a conclusão
- Permita visualização de progresso como em GitHub Actions
- Registre quais idiomas/arquivos/chunks estão em andamento
- Deixe claros o nome da branch, URL da execução, causa da falha e progresso atual

Separadamente da tradução, descobri um documento interessante recentemente.

- Verifiquei o [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Parece que é possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens
- Acho que podemos experimentar livremente sem nos preocupar com cobrança de chave de API
- Primeiro desenvolvi algo divertido com isso e pretendo usar mais antes de publicar

- Reorganizei a estrutura de slots JSONL da divisão de versão do **Qwen Validation Debugger**
  - `docs_chunks` serve como base de explicação de código, então mantemos slots separados para explicações de código Godot 3 e Godot 4
  - Em vez de criar JSONL separados para `api_mapping` e `label_prototypes` de Godot 3 e Godot 4, incluímos ambos nos mesmos arquivos e geramos um JSONL de referência de conversão `3 -> 4`
  - O valor esperado de validação para o JSONL de conversão `3 -> 4` é `Sim` para código Godot 3 e `Não` para código Godot 4
  - O valor esperado de validação para o JSONL de conversão irrelevante é `Não` tanto para Godot 3 quanto para Godot 4
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)

### 8 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, o que ampliou bastante minha perspectiva
- Em diálogo com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei o aprendizado de IA com o aprendizado humano
  - O processo de um bebê aprendendo o mundo por visão/ audição/olfato parece com SFT, e a correção dos pais ao repetir frases poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir eventos como IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e capacidades distintas
  - O declínio de memória ou demência na velhice pode ser comparado à “alucinação” de IA, e atividades como diário, leitura e compreensão de contexto lembram aprendizado contínuo e correção de memória humana
- Revisei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- Observei que, à medida que o README cresce, a revisão de PR do Qwen pode ficar presa na leitura do corpo do README e perder o contexto real do código
- Alterei o workflow de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger`, continuando a partir do item 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu a ideia de publicar minhas retrospectivas, registros de falhas e processos de pensamento em um site multilíngue no estilo dos 9 sites da Vercel
- Ainda é apenas uma ideia a ser considerada após a adoção do programa de tradução; por enquanto, deixei como nota de ideia
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1 040 para 1 074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do item 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidi criar um modelo Godot e, a partir dele, desenvolver jogos; registrarei as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 950 para 1 040 itens
- Continuei o registro no `Qwen Validation Debugger` do item 11 ao 22, após o item 10
- Tentei rodar o sistema de tradução via workflow do GitHub, mas encontrei limites de cota e tempos de processamento longos, então migrei para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebo respostas vazias, o que atrasou temporariamente a implementação
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após aplicar uma licença rígida em 4 de julho, passei a noite sem conseguir descansar; organizei meus pensamentos sobre isso
- Criei o repositório `idea_world` como um espaço de hobby, mas percebi que a forte mensagem de aviso não combina com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre esse ponto
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 850 para 950 itens
- A maioria dos modelos de endpoint gratuito da NVIDIA tem um limite de `max_tokens` em torno de 4 096, o que restringe o pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Por apego ao meu trabalho, criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação do Godot e assets externos mantêm suas licenças originais, com avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, eu temia que meu trabalho fosse reembalado sob outro nome; decidi, em 5 de julho, suavizar a redação e focar em atribuição e avisos
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Seguindo o fluxo de tradução da documentação oficial do GitHub, adicionei links de README em 9 idiomas como candidatos temporários:
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem em quatro idiomas; será necessário mais teste para expandir aos nove
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via reels do Instagram, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, 78 endpoints gratuitos aparecem ao filtrar por “Free Endpoint”
  - É preciso confirmar o escopo real de uso gratuito, limites de chamadas e condições específicas por modelo
  - Avaliarei como integrar isso ao fluxo de documentação e processamento de dados do Godot
- Como há muito conteúdo acumulado, pretendo montar um sistema de tradução automática
  - Primeiro, preciso definir um fluxo para organizar documentação oficial, retrospectivas e especificações em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API gratuita da NVIDIA já funciona parcialmente via segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado; traduções e sincronizações costumam levar um tempo considerável
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 737 para 850 itens
- Usei o `Qwen Validation Debugger` criado em 30 de junho para validar até o item 10 de 50 testes
  - No item 1, verifiquei um caso em que o `docs_chunks` sugeria outra explicação de código e foi marcado como “sim” sem evidência suficiente
  - Nos itens 3, 4 e 7, justificativas de migração de Godot 3 ainda eram aceitas como “sim” mesmo quando aplicadas a código já convertido para Godot 4
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi aceito como “sim” apesar de divergir do comportamento real do código
  - Em vez de bloquear strings específicas, estou refinando o prompt de validação para que ele avalie com mais precisão a relação entre o código atual e as propostas JSONL
- Retrospectiva: [docs/retrospectives/2026-07-03.md](docs/pt-BR/retrospectives/2026-07-03.md)

### 2 de julho de 2026

- Sem retrospectiva separada
- Convertemos a documentação oficial para JSONL usando o Markdown → JSONL Converter, aumentando a quantidade coletada de 655 para 737
- Por enquanto, pretendo publicar apenas registros curtos de coleta diária, em vez de grandes implementações
- A coleta é feita apenas quando o RunPod está em execução

</details>

<details>
<summary>Junho de 2026</summary>

### 30 de junho de 2026

- Como era temporada da Copa do Mundo, passei muito tempo assistindo e não consegui dormir bem, então não trabalhei muito
- A conversão de Markdown → JSONL em `localhost:8501` está atualmente em torno de 655 itens
- Hoje foquei em criar e refinar rapidamente uma ferramenta de depuração de testes de validação, em vez de grandes coletas/treinamentos
- Definimos a estratégia da ferramenta de depuração de testes de validação e implementamos a ferramenta web separada `Qwen Validation Debugger`
  - O caminho de execução é `tools/qwen-validation-debugger`
  - O comando local é `npm run validation-debug:debug`
  - O endereço padrão é `http://127.0.0.1:8520/`
- Em 28 de junho, criamos manualmente chunks de código Godot e JSONL com o chatbot Qwen e fizemos a validação “sim”/“não” à mão
  - Esse método provou ser viável, mas à medida que os itens aumentam, a cópia/colagem e a comparação de resultados se tornam excessivas
  - Especialmente, precisamos testar as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`; se for sintaxe comum são necessárias 6 slots, se houver separação por versão, 12 slots, tornando a gestão manual rapidamente complexa
- A ferramenta carrega 50 itens de teste Godot como amostra e faz o Qwen rotular primeiro se cada item é sintaxe comum ou separação Godot 3/4
  - Se for sintaxe comum, gera um código comum
  - Se houver diferença de versão, gera código Godot 3 e código Godot 4 separadamente
  - Depois, compõe automaticamente os slots JSONL por tabela
- Confirmamos novamente que não podemos agrupar `docs_chunks`, `api_mapping` e `label_prototypes` apenas como “sim/não”
  - `docs_chunks` serve como base de explicação do código, então se corresponde ao código, a resposta é “sim”
  - `api_mapping` e `label_prototypes` são bases de migração; muitas vezes, códigos já aplicados ao Godot 4 ou sintaxe comum recebem “não”
  - Por isso, dividimos os nomes dos slots em `Base de Explicação`, `Explicação Irrelevante`, `Necessita Conversão`, `Já Aplicado`, `Comum/Desnecessário`, `Conversão Irrelevante`
- O maior ajuste ao criar a ferramenta foi separar o `Código Base de Geração JSONL` do `Código Alvo de Validação`
  - Inicialmente, JSONL gerado a partir de código Godot 3 era validado apenas contra código Godot 3, e o de Godot 4 apenas contra código Godot 4
  - Mas, na prática, precisamos verificar se um JSONL baseado em Godot 3 gera “não” quando aplicado ao código Godot 4
  - Assim, adicionamos botões separados de `Validação de Código Godot 3` e `Validação de Código Godot 4` para cada slot, salvando os resultados individualmente
- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante
  - Antes, era necessário solicitar ao Qwen o código e o JSONL a cada vez, inserir novamente no prompt, validar e comparar mentalmente a resposta esperada
  - Agora, seleção de itens, rotulação, geração de código, geração de JSONL, validação cruzada Godot 3/4 e visualização de prompt/resposta bruta acontecem em uma única tela
  - Em vez de apenas produzir rápido e muito, agora conseguimos rastrear claramente quais critérios foram usados e em quais códigos a validação ocorreu, evitando confusões
  - Ao repetir 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente
- Com a ferramenta, podemos ver diretamente na tela quais prompts são enviados, a ordem de chamada para geração/validação em lote de JSONL e como os prompts de validação e de solicitação são estruturados
  - A resposta esperada é fixa conforme a rotulação e o tipo de slot, mantendo claro o critério “sim/não”
  - Os resultados são exibidos imediatamente por slot, facilitando a identificação rápida de combinações de código/JSONL que falharam
  - Mesmo quando a falha ocorre por causa do prompt, o prompt usado permanece na tela, facilitando ajustes posteriores
- Como a ferramenta já está razoavelmente avançada, planejo reduzir o ritmo, focando em refinar lentamente os critérios de validação em vez de aumentar a quantidade de forma forçada
- Documento de registro: [Estratégia e Registro de Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente não havia um design definitivo; estávamos apenas reunindo os prós e contras de cada método de busca obtidos via ChatGPT e exemplos de respostas “sim”/“não” como material de decisão
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens de cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas “sim” e “não” se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova direta do trecho de código
  - Como estamos fazendo tudo manualmente, a quantidade de testes necessários é muito maior do que esperávamos
  - Criamos 50 itens de teste para o Godot e, para cada um, precisamos analisar as três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um único trecho de código Godot, geramos os dados esperados “sim”/“não” para as três tabelas, e então inserimos prompt + código de teste + 6 dados para observar como o padrão de resposta varia
  - Caso não seja uma função comum, precisamos criar códigos separados para Godot 3 e Godot 4, dobrando efetivamente o esforço
  - Para consolidar os resultados em métricas como F1‑score, será necessário registrar manualmente o resultado true/false de todos os casos
  - Concluímos que não é viável concluir os 50 itens em um dia; portanto, hoje vamos reduzir a meta para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de respostas “sim”/“não” obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, percebemos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em códigos com diferenças de versão, o JSONL de Godot 3 pode gerar “sim” ao analisar código de Godot 4 devido a strings comuns ou evidências de migração, e vice‑versa, quando strings source/target se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, não vamos apenas checar se as 6 respostas são “sim” ou “não”; primeiro vamos distinguir se a questão é de sintaxe comum ou diferença de versão, e então registrar separadamente a **versão de referência do JSONL** e a **versão do código avaliado** nas respostas brutas
  - Esse processo revela que não basta apenas ajustar o prompt de validação; também precisamos revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao criar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, evidência exclusiva de Godot 3, evidência exclusiva de Godot 4 e evidência bidirecional de migração
  - Enquanto isso, a conversão de documentação oficial Markdown → JSONL continua; até agora, cerca de 600 dos 1.570 documentos Markdown foram convertidos
  - Registro de testes: [Qwen Godot código JSONL correspondência teste checklist](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória ChatGPT sobre alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, concluí que a consistência geral do documento estava insuficiente
  - Em vez de apenas acrescentar conteúdo, percebi que era necessário um documento que reorganizasse o mesmo tema a partir do dia 27
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento inicial do dia 27 continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente fluía
  - Em seguida, ajustei a direção do documento com base no feedback do PR
  - Modifiquei para que, a partir de `# <caminho relativo>` expandido, fosse descrito especificamente em qual linha de qual arquivo o AST Parser recebe a entrada
  - Como em E020‑E034 de `player.gd`, organizei o fluxo com base em intervalos reais de linhas, mostrando como partes do texto são encaminhadas para a busca do Retriever e a avaliação do LLM
  - Os caminhos de arquivo são apenas para rastreamento; estabeleci novamente que a busca do Retriever recebe apenas o `chunkText` do código/trecho, não o caminho completo
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM verifica novamente os candidatos de busca
- O objetivo do trabalho de hoje foi fixar, por meio de documentação, como a entrada e a saída se conectam em cada ponto, evitando que a IA altere intervalos arbitrariamente ou siga explicações estruturais abstratas antes da implementação real
  - Roteiro: [Fluxo de rastreamento de linhas do input de código ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo documentado, implementei a ferramenta web **Source Flow Debugger**
  - Executei localmente em `http://127.0.0.1:8010/` para inspecionar diretamente a entrada do projeto Godot
  - Dividi a entrada do projeto expandida por `# <caminho relativo>` em unidades de arquivo; `.gd` são tratados como chunks de natureza AST, enquanto `.godot` e `.tscn` são divididos em chunks diretos
  - Testei com um pequeno projeto Godot e confirmei a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como [README.md](README.md) são excluídos no modo source-analysis, e a exclusão e seu motivo permanecem visíveis na tela
- Anexei a UI de depuração por chunk
  - Sob cada chunk, posicionei botões de `pesquisa docs_chunks`, `pesquisa api_mapping`, `pesquisa label_prototypes` e `Validar JSONL`
  - Em vez de usar caixas de seleção globais, a pesquisa por tabela ocorre imediatamente abaixo do chunk atual
  - A entrada do Retriever exibe apenas `{ "chunkText": "..." }`, omitindo caminho de arquivo, número da linha e prompt
  - A validação Qwen é usada apenas na etapa `prompt + chunkText + JSONL recuperado`
- Corrigi problemas encontrados ao usar o depurador web
  - Removi a inserção automática de código Godot de exemplo ao carregar a página
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador dispara ao limpar o valor do input de upload no clique
  - Adicionei `cache-control: no-store` nas respostas de arquivos estáticos para evitar que scripts JS antigos permaneçam durante o desenvolvimento
  - Na rota de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo se a criação/conexão do cliente falhar
- Documentei o resultado da implementação com capturas de tela em um documento separado
  - Registro da implementação: [Registro da implementação do Source Flow Debugger](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - Captura: [Tela de análise do Godot no Source Flow Debugger](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir como o estágio de validação Qwen decide se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca ao DB, experimentei prompts de correspondência de evidência com GPT, usando chunks de Godot de demonstração e JSONL relevantes ou irrelevantes
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam “Sim”
  - Depois, limitei a resposta a “Sim” somente se um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string/call do SOURCE_CODE
  - Evitamos que a similaridade semântica ampla ou o conhecimento prévio do LLM sobre Godot influenciem; a decisão baseia‑se apenas nas evidências textuais presentes no JSONL: relevantes → “Sim”, irrelevantes → “Não”
  - Esse experimento mostrou que, após a busca no DB, a etapa Qwen deve primeiro avaliar “Existe evidência textual direta no JSONL que corresponda ao chunk atual?” em vez de confiar em similaridade de sentido plausível
  - Diário de observação: [Seleção de repositório de teste baseada no status de coleta de JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - Diário de observação: [Prompt de correspondência de evidência JSONL](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã, criarei vários conjuntos de demonstração de chunks Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen gera “Sim”/“Não” com base nas evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que encaminha prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST, mas separado para orientar a intenção da análise e a direção da avaliação do Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original, estruturados como metadados de origem
  - O Retriever deve buscar no banco vetorial com base em APIs, símbolos, identificadores e intenção extraída do prompt, não apenas no caminho do arquivo
  - O documento escrito hoje precisará ser revisado novamente amanhã; especialmente, devemos garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo que encaminha a entrada de código‑fonte para análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot  
  - `docs_chunks` é usado no fluxo de geração de explicações de código. Busca trechos da documentação oficial com base em AST/fragmentos de código e prompts, descarta evidências irrelevantes e cria JSONL de explicações.  
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.  
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas a forma de uso da função, a composição de argumentos e o padrão de chamada foram alterados integralmente.  
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda  
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/chamadas), sendo salva em JSONL.  
  - Resultados de busca do Retriever, validações por LLM e aprovações do Validator são armazenados como fluxo JSONL/score DB.  
  - Ainda não defini as colunas, método de agregação ou rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório de resultados preliminares antes da classificação por sistema de arquivos.  
  - Futuramente, usaremos o sistema de arquivos classificado como base para criar fontes de SFT e DPO.  
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3 000 caracteres do Markdown; corrigi para que todo o documento fosse transmitido.  
  - Essa tarefa reforçou que a documentação não é mero registro, mas um processo de verificação do comportamento real do código.  
  - Durante a conversão Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e continuou a partir do ponto onde parou.  
  - Após reiniciar o app, o arquivo em processamento voltou ao estado `pending`; ao retomar, o resultado de classificação já existente foi reutilizado e o processamento continuou a partir desse arquivo.  
  - Para trabalhos de conversão longos, concluí que é necessário configurar alertas que avisem antecipadamente sobre encerramento ou indisponibilidade do servidor RunPod.  
  - Roteiro: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roteiro: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot  
  - Documentei a execução do contêiner `pgvector/pgvector:pg16` via Docker Compose.  
  - Alinhei a coluna `payload` do banco com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.  
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes` e `ingest_reports`, bem como índices para buscas por palavra‑chave/exata.  
  - Deixei a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.  
  - Documentação da configuração: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)  
- Registrei em retrospectiva o fluxo de conversão Markdown → JSONL e a preparação para inserção no DB local  
  - Em vez de inserir o Markdown da documentação diretamente no DB, converto‑o primeiro em JSONL intermediário para pré‑visualização e validação.  
  - Divido o resultado em `docs_chunks`, `api_mapping` e `label_prototypes`, facilitando a ingestão no PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)  
- Documentei por que tornei o repositório privado novamente após tê‑lo tornado público  
  - Sentia insegurança quanto ao meu nível de habilidade, mas percebi que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.  
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar à automação de workflows/PR reviews do GitHub.  
  - Devido à perda da conta Oracle Cloud e à complexidade da configuração do RunPod, adiei a automação de revisão de PR baseada em LLM para um momento futuro.  
- O trabalho restante para hoje será focar na conversão de cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e inseri‑los no DB local  
  - A conversão de um único arquivo está levando mais tempo que o esperado, então ainda não sei se conseguirei concluir todos os 1 500 hoje.  
  - Até agora, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora 9 minutos.  
  - A velocidade média é de ~1,6 minutos por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.  
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação que será continuado depois  
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.  
  - Em seguida, seguirei o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) para validar, em pequeno escala, o fluxo: código‑fonte → AST Parser → Retriever → evidence JSONL → chamada à API Qwen 3.6.  
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura do Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregas surgiram primeiro, fazendo com que o padrão geral ficasse instável
  - Decidi que devemos primeiro organizar toda a arquitetura de forma unificada e, só então, projetar as arquiteturas detalhadas de cada etapa separadamente
  - Pretendo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini os critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a conversa em que perguntei ao Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante o processo de coleta
  - Como códigos ou documentos gerados por IA podem conter caracteres ASCII modificados, caracteres Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos pensar em como detectá‑los e normalizá‑los na fase de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado um pouco nas próximas semanas

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me senti muito mal, não consegui programar adequadamente
- Removi todas as entregas de chunking/post‑processamento do Godot RAG criadas em 17 de junho da linha de base
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts preliminares de chunking/post‑processamento/validação e o rascunho inicial do chat/index RAG
  - Deixei `work/godot_rag/` vazio por enquanto, para que entregas incorretas não sirvam de referência
- Registrei o motivo da limpeza como retrospectiva
  - Julguei que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pela LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou assumiu que havia resposta antes do término da etapa, gerando entregas subsequentes indevidas
  - Concluí que, quando a proveniência de geração da LLM, candidatos regex, base da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - Validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda é grosseira
  - A distinção de proveniência entre artefatos gerados pela LLM e respostas verificadas é fraca
  - O design de prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classe, migração e tutoriais está estruturada em Markdown
  - De acordo com a estrutura da documentação oficial do Godot, devemos redesenhar qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir os critérios do relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4 não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto, como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Documentei casos de referência como SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Registrei todo o roadmap de desenvolvimento do Godot LLM em imagens e documentos
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e operação/re‑treinamento
  - O ponto central é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot e, usando‑o, rotular/processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final de rótulo ao LLM, a rotulagem e validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins DPO e rascunhos de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulo, montagem/validação JSONL, usando DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados alvo em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei em nota separada o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Do preparo do documento original `godot_docs_full.zip` ao chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB para que o sistema decida os rótulos
  - Estruturei a separação de papéis: após estruturar os dados do GitHub e executar o julgador RAG, o LLM só auxilia na geração de código/modificações/QA
  - Na primeira fase SFT com Qwen 3.6, o objetivo é priorizar Godot 4, gerar saída GDScript básica e rejeitar APIs do Godot 3; depois segue para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que o histórico `main` continha emails de autor/committer misturados (localhost, naver, noreply do GitHub, etc.)
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança ao remoto
  - O estado antes da reescrita foi salvo na branch local de backup `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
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
  - Quando se adiciona a documentação oficial recuperada via RAG, o tamanho da entrada cresce, tornando mais crítico projetar quais arquivos e trechos de documento selecionar ao invés de simplesmente acumular documentos
- Levantei dúvidas sobre o formato do conjunto de dados de perguntas/respostas
  - Solicitações como “crie um mapa” podem não se resumir a um único trecho de código de resposta
  - Na prática, são necessárias várias etapas de inferência: entender a estrutura do projeto, identificar assets, analisar estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, questionei se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar em unidades de chunk
  - Mesmo pedindo “crie um mapa no Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos pré‑treinados centrados em Python
  - Concluí que é necessário injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e que julgamento ele fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso reforçar ainda mais o design de prompts, tags, filtragem e critérios de dados preferenciais para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente a retrospectiva de desenvolvimento depois de muito tempo
  - Por querer deixar apenas registros perfeitos, acabei adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos ~10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimento para reduzir custos do RunPod colocando um modelo da série Qwen no PC local
  - Tentei rodar um modelo 9B no WSL em um ambiente RTX 3060
  - Porém a velocidade de conexão de rede e a latência eram problemáticas; antes mesmo de gerar a resposta, a fase de “pensamento” levava mais de 5 min, então interrompi o experimento local
- Investigação sobre como coletar datasets para treinamento de modelo especializado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) no Hugging Face
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Percebi que, ao usar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, é possível filtrar versões mesmo em linguagens menos populares que não possuem arquivos de dependência baseados em JSON
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning usando a linguagem de programação clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são tarefas distintas
- Perguntei ao coach da SSAFY como coletar eficientemente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando se assemelha mais a um dataset de código bruto do que a um Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta com um LLM e convertê‑los em um dataset de instruções, em vez de usar o código bruto diretamente
  - Sem esse passo, o modelo tenderia a responder a solicitações como “desenhe o mapa” usando respostas centradas em Python, que foram muito mais treinadas
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte está focada em Python, portanto não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”; concluí que, devido ao peso dos pesos de Python, fornecer o contexto “Godot” na pergunta aumenta a probabilidade de resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, ao invés de injetar todo o corpus no modelo, seria mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Re‑indexar grandes documentos é custoso em tempo e recursos; portanto, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Esbocei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de pares pergunta/resposta → treinamento do modelo`
  - Contudo, percebi que seria necessário compreender bem as mudanças de Godot 3 para 4 para filtrar corretamente e gerar dados de resposta precisos
  - Caso contrário, códigos de Godot 3, Python ou APIs antigas poderiam se misturar nos dados de resposta, o que exigiu repensar a arquitetura
- Projetei uma estrutura onde um chatbot RAG baseado em documentação oficial fica na frente para classificar e converter versões Godot 3/4
  - A ideia é rastrear a documentação oficial de migração e a documentação de Godot 4, criar um chatbot RAG e usá‑lo para determinar se os dados coletados pertencem a Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam transformados em dataset de instruções
- Obtive insights adicionais sobre treinamento SFT/DPO via ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4 e rejeição/correção de APIs Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência onde `resposta ruim = resposta contendo código Godot 3` e `resposta boa = resposta contendo apenas código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1 500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total de um modelo típico
- Consultei novamente o veterano da universidade sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Recomendaram que, ao invés de fazer fine‑tuning em tempo real, seja melhor coletar e pré‑processar os dados quase em tempo real, e executar o treinamento em modo batch
  - Decidimos adotar um processamento batch baseado em métricas, disparando RL ou fine‑tuning quando o dataset atingir um tamanho específico
  - Como o custo de re‑indexação não pode ser eliminado completamente, a estabilidade do pipeline de coleta e processamento de dados é mais crítica que a latência de treinamento
- Direção geral consolidada até agora
  - Rastrear a documentação oficial e montar uma base de conhecimento RAG baseada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Aplicar filtragem inicial usando as configurações `project.godot` e diferenças de sintaxe Godot 3/4
  - Utilizar o chatbot RAG para determinar se o conteúdo é Godot 3/4, se usa APIs antigas e se é adequado para Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar o modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “completos”, acabei não registrando o processo
  - Percebi que os experimentos falhos, os bloqueios e as mudanças de decisão ao longo do caminho são os registros mais valiosos para definir os próximos passos
  - A partir de agora, em vez de buscar apenas resultados perfeitos, vou continuar registrando fluxos de tentativa e decisão para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então vamos organizá‑lo para que o Codex desempenhe o papel auxiliar de verificar e interpretar diretamente as imagens dos assets
  - O Codex salvará em [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, uso, duplicidade e observações, tudo em descrição em inglês
  - Planejamos fazer com que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG
- O Qwen investigará candidatos a Reddit MCP via `web-search-mcp` e adicionará [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - Experimento para anexar o fluxo de busca/investigação do Reddit como MCP, facilitando a localização de casos da comunidade ou material de solução de problemas relacionados ao Godot
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPUs/servidores locais
- Como candidato a fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)
  - Caso, no futuro, seja necessário adaptar ou ajustar o modelo a partir de padrões de trabalho ou falhas do Godot, tentaremos essa ferramenta
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp
  - No llama.cpp, a chamada de ferramentas do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`
  - No vLLM, a chamada de ferramentas tem maior probabilidade de funcionar, mas nos experimentos atuais nenhum dos dois conseguiu gerar correções de código estáveis
  - A combinação atual de modelo/serviço mostrou falta de capacidade para compreender e corrigir o contexto geral do projeto; porém, decidimos encará‑la como um desafio de fine‑tuning/alinhamento de ambiente ao invés de desistir
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de efetuar correções reais de código
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo coach e decidir, se necessário, se o incorporamos ao fluxo de experimentação/otimização do projeto
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

### 1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa
  - O trabalho prático de hoje consistiu em rodar o Godot e observar o estado do mapa
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, foi difícil decidir sobre melhorias no mapa
- Customização do MCP de pesquisa web em repositório privado
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração
- Teste comparativo entre Qwen Code, Codex e OpenCode
  - Qwen Code repete respostas e tenta refazer planos com frequência
  - Codex e OpenCode mostram limitações na compreensão do contexto Godot e na interpretação de imagens
  - Algumas ferramentas falham ao elaborar planos e agentes auxiliares de pesquisa consultam o sistema de arquivos, desviando o fluxo
- Experimento com modelo especializado para Godot
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` usado no RunPod
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot; por isso testamos um modelo especializado
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado
- Reflexão sobre uso de ferramentas de IA
  - Sem ajuste fino, Qwen Code parece repetir problemas independentemente do modelo usado
  - Trabalhos no Godot exigem validação visual da execução para serem considerados concluídos
  - Senti que essa área não combina bem comigo
  - Decidi que, a partir de amanhã, reunirei os padrões de trabalho necessários no Godot e tentarei fine‑tuning
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do `qwen-code` original ao branch `test/ci-verify`
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão
  - Verificamos a configuração de GitHub Actions para revisão de PRs do Qwen, triagem de issues e bot de follow‑up
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual
- Organização da integração da API Qwen auto‑hospedada no RunPod
  - Conforme os Secrets do GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo
- Limpeza de CI
  - Removemos o workflow de SDK Python e testes E2E que pressupõem a estrutura original do Qwen Code
  - O projeto atual não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, portanto manter o CI original causaria falhas
  - O `Idea World CI` foi simplificado para `npm ci` + `npm run lint`, adequado ao repositório atual
  - No PR #3, após sucesso nas verificações de lint mais recentes e execução manual da revisão de PR do Qwen, concluímos o squash merge
- Investigação do MCP de pesquisa web
  - Verificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`
  - Referência: https://github.com/mrkrsl/web-search-mcp
  - Planejamos forkar e customizar o formato de resultados e fluxo do Qwen Code no futuro
- Problema encontrado ao usar o modelo Qwen 3.6
  - Interpretamos erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`
  - Confirmamos que, quanto mais simples a sincronização de diretórios, mais importante é validar as diferenças origem/destino primeiro
  - A capacidade de buscar resultados na web melhorou, mas ainda precisamos validar separadamente a interpretação desses resultados no contexto de tarefas de código
- Após as 14h, uma falha de internet interrompeu o servidor Qwen no RunPod, pausando as verificações automáticas adicionais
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
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (RunPod auto-hospedado)
- LLM: Qwen 3.6 35B (RunPod) utilizado no desenvolvimento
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
