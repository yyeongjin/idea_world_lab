<!-- multilingual-docs: source=README.md lang=pt-BR hash=10f7d8bfde3fbfeec843c5e16f1ddef8988792011b2d60aa775f0fc778dff49c -->

# Idea World Lab

[한국어](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> Um laboratório pessoal que experimenta e registra Godot, coleta de dados e criação de ferramentas para criar `idea_world`.

## Direção do repositório

No início, começou como um repositório para criar jogos. Eu queria implementar dentro do jogo cenas que eu desejava experimentar na vida real, como uma simulação de agricultura familiar.

Agora o foco se expandiu para entender melhor o Godot, criar ferramentas que explicam, corrigem e transformam código Godot. No final, quero usar essa experiência e essas ferramentas para criar o `idea_world` que desejo.

Portanto, este repositório está mais próximo de um `idea_world_lab`. Não é apenas um local para despejar ideias que surgem, mas um espaço de trabalho onde deixo experimentos, retrospectivas, arquitetura, coleta de dados, preparação de treinamento de modelo e direções de desenvolvimento de jogos conforme necessário para construir o `idea_world`.

Não se trata de um repositório que parece um produto finalizado. Inclui experimentos falhos e decisões vacilantes, registrando como eu pensei e corrigi as coisas.

## Natureza do projeto

Este projeto não quer ser apenas um exemplo RAG que copia a documentação do Godot. Coletamos material baseado na documentação oficial, preservamos o texto original, separamos funções de tabela, combinamos evidências, adicionamos validadores e registramos o fluxo de produção verificando falhas com depuradores.

A documentação oficial do Godot e os assets externos no repositório seguem suas licenças originais e são devidamente notificadas. As retrospectivas, diagramas, capturas de tela, fluxos de validação, ordem de explicação e registros de design de ferramentas são trabalhos criados por mim.

Este projeto não pretende monopolizar o conceito abstrato de RAG. Queremos aprender e compartilhar dentro do ecossistema de código aberto, mas deixar claro a origem e o contexto das falhas e fluxos de design que experimentei.

Licenças e fontes externas são organizadas separadamente em [LICENSE](LICENSE) e [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## O jogo que eu originalmente queria fazer

O primeiro jogo que imaginei foi uma simulação de agricultura familiar. Queria capturar a tranquilidade que senti em Stardew Valley, a sensação de viver calmamente em uma fazenda, algo que na vida real é difícil de fazer imediatamente.

Agora, em vez de focar na produção do jogo, estou criando primeiro modelos e ferramentas Godot que ajudam a fazer esse jogo melhor. Não é que a direção tenha desaparecido, mas que se expandiu para trabalhos de base necessários ao desenvolvimento do jogo.

## Interesses atuais

- Coleta da documentação oficial do Godot e conversão para JSONL
- Organização de evidências para migração Godot 3 → Godot 4
- Projeto de dataset para explicação/transformação de código Godot
- Experimentos com fluxo de chamada de Retriever, Validator, LLM
- Criar ferramentas e modelos que possam ser reconectados ao desenvolvimento de jogos no futuro

## Fluxo de desenvolvimento/automação

- **LLM**: Experimento baseado no Qwen 3.6 35B. Verificando fluxo de classificação da documentação Godot, explicação de código e geração de dados de migração
- **AI PR Review**: Separado do CodeRabbit GitHub App, trazendo o workflow qwen-code e customizando ao meu gosto para deixar comentários em PRs
- **AI PR Review API**: Inicialmente interrompido por custos, mas retomado usando o caminho que utiliza openai/gpt-oss-120b:free no tier gratuito do OpenRouter
- **Static CI**: GitHub Actions + ESLint
- **Pontuação de código**: Avaliação automática CodeFactor A~F
- **Assets**: Revisão de assets gratuitos/CC0 como Sprout Lands, FarmLands, SpriteCook, Kenney, etc.

## Diário de desenvolvimento

<details open>
<summary>Julho de 2026</summary>

### 17 de julho de 2026

- Converteu a documentação oficial para JSONL usando Markdown -> JSONL Converter, atingindo 1328 itens coletados
- Gerou favicon
- Melhorou algoritmo de SEO
- Retrospectiva: [docs/retrospectives/2026-07-17.md](docs/pt-BR/retrospectives/2026-07-17.md)

### 15 de julho de 2026

- Hoje trabalhei no ônibus que vai para Seul.
- Revisei do início o fluxo de classificação, geração de código sintético, criação de JSONL e validação, com base no documento de análise de código `Qwen Validation Debugger` escrito em 13 de julho.
- Ao analisar, identifiquei os seguintes problemas:
  - A explicação da fase de classificação `common`/`separate` foi copiada diretamente para a entrada de geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes.
  - Não verifiquei se o código sintético gerado era realmente analisado pelo motor Godot, de modo que sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar para a próxima etapa.
  - Era difícil garantir que códigos gerados independentemente para cada versão mantivessem a mesma funcionalidade, fluxo de entrada, alvo e resultado.
  - O tipo de campo e a estrutura aninhada das respostas JSONL não eram suficientemente restritos, permitindo a criação de formatos diferentes do esquema original.
  - Ao gerar JSONL negativo, o código atual poderia ser incluído, fazendo com que o modelo reutilizasse evidências diretas do código atual.
  - Quando não havia evidência direta pré‑alteração ou slots de versão diferentes, o modelo poderia decidir erroneamente um `sim`.
  - Falta de restrição e re‑tentativas estruturadas para HTTP 429, 502, 503, 504, encerramento de conexão e timeout de requisição.
- Decidi que, em vez de apenas ajustar prompts parcialmente, devemos redefinir o fluxo fundamental, criando um novo documento que define a ordem de entrada, geração, inspeção, esquema e julgamento para dados sintéticos E2E.
- Reorganizei o objetivo do `Qwen Validation Debugger` para confirmar o E2E com dados sintéticos antes de criar o Retriever e o validador reais.
- Separei a descrição do modelo de classificação da entrada de geração de código sintético, evitando mistura indevida de código Godot 3/4.
- Melhoramos a inspeção: o código sintético gerado agora é verificado imediatamente com `--check-only --script` do motor Godot 3/4, não ficando apenas ao julgamento automático do Qwen.
- Para JSONL negativo, evitamos copiar o código atual, selecionando dinamicamente outros itens de teste e verificando se há sobreposição de evidência direta após a geração.
- Usamos o esquema JSONL existente para validar campos obrigatórios, tipos, enumerações e presença de campos adicionais; decisões que podem ser confirmadas apenas por versão e evidência textual são tratadas antes da chamada ao modelo.
- Design e registro de testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação DNS e a emissão do certificado HTTPS.
- Configurei a base SEO/GEO para que páginas extraídas do README e da documentação sejam refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual.
- Registrei um sitemap dinâmico contendo coreano, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1 074 páginas de `ideaworldlab.com` foram reconhecidas corretamente.
- Registrei o site no Google, Bing, Naver e Yandex.
- O Baidu exige número de telefone chinês e informações regionais chinesas para registro, portanto foi excluído da lista de motores de busca neste ciclo.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 260 para 1 281 JSONLs.
- Continuei o registro no `Qwen Validation Debugger` do item 33 até o item 35.
- O registro em motores de busca, ajustes no programa de depuração, cansaço e insatisfação com o design do site se combinaram, gerando um burnout intenso; senti a necessidade de mudar o ambiente de trabalho e o método.
- Para distinguir se o problema do `Qwen Validation Debugger` era de prompt, de código ou de geração, escrevi um documento de análise da estrutura de código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje apenas organizei o `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção.
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e, depois, substituí o link oficial por um domínio personalizado.
- Usei o Markdown → JSONL Converter para aumentar a coleta de documentos oficiais de 1 230 para 1 260 JSONLs.
- No dia 11, introduzi um pipeline de tradução automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Concluímos a coleta de conversão de documentos oficiais JSONL de 1.180 para 1.230 usando o Markdown → JSONL Converter
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, nesse processo, estabeleci os seguintes critérios

Critérios de estrutura de documentos:

- O documento em coreano serve como documento base
- Documentos multilíngues ficam em `docs/<lang>/...`
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos base em coreano e são movidos para `docs/ko/...`
- Códigos de idioma devem ser padrões, como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp`, `ch`
- O `README.md` na raiz permanece como documento raiz
- Traduções do README também são tratadas a partir da raiz
- Evitar que alterações no `README.md` sejam propagadas erroneamente como modificações em arquivos dentro de `docs/`
- Pastas de idioma já existentes como `docs/en`, `docs/ja` não devem ficar aninhadas como `docs/ko/en`
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças

Critérios de links e caminhos:

- Links internos do README e de `docs` são ajustados para o idioma de destino. Por exemplo, o link `docs/ko/...` no README coreano deve ser `docs/en/...` no README em inglês
- Caminhos relativos entre documentos dentro de `docs` também são alterados conforme o idioma de destino
- Garanta que caminhos de imagens, subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização
- Links de idioma no README devem estar em um formato que permita ao usuário perceber que está navegando ou alternando para o documento naquele idioma

Critérios de sincronização automática:

- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas
- Quando um arquivo é removido de `docs/ko`, remova o arquivo correspondente nos demais idiomas
- Quando um arquivo específico em `docs/ko` é modificado, apenas o arquivo correspondente nos outros idiomas deve ser recriado
- Não traduza todo o conteúdo do zero a cada execução
- Não traduza novamente arquivos/idiomas que já foram traduzidos com sucesso
- Não exclua resultados bem‑sucedidos mesmo que ocorram falhas
- Remova apenas os arquivos que falharam e, na próxima execução, gere novamente somente esses arquivos
- Compare a quantidade de arquivos ou use um simples arquivo de versão para pular pastas de idioma que já estejam corretas
- Arquivos de versão devem ser simples, como `v1` ou um número, em vez de JSON/ hash complexos

Critérios de processamento de tradução:

- Teste a tradução com a API real
- Não use tratamento de sucesso “mockado”
- Defina o tamanho dos chunks com base nos limites de contexto/saída oficiais do modelo
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens` em relação ao contexto de entrada
- Verifique imediatamente após traduzir cada chunk
- Áreas que falharem na verificação imediata são enfileiradas
- Re‑divida apenas os chunks falhos, aumentando a profundidade, e traduza/verifique novamente
- Evite a estrutura de verificar tudo apenas uma vez ao final, após juntar todos os chunks

Critérios de verificação:

- Verifique se ainda há texto em coreano no resultado da tradução
- Verifique se os espaços em branco foram preservados
- Verifique se a estrutura Markdown foi mantida
- Verifique se fences de código, links, imagens e headings foram preservados
- Não julgue apenas pelo comprimento ao comparar idiomas que tendem a ficar mais curtos, como o chinês
- Leia o output final e confirme que não há partes estranhas em relação ao original

Critérios de logs de falha:

- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo da resposta, tempo de processamento, nome do modelo, tamanho da entrada e uso de tokens
- Garanta que uma única falha não interrompa todo o pipeline nem faça desaparecer os resultados produzidos
- Se falhas se repetirem, analise a causa primeiro

Critérios de uso da API NVIDIA:

- O pipeline de tradução é testado com a API NVIDIA como referência
- `gpt-oss-120b` aceita até 128 k de contexto de entrada, mas a política da API NVIDIA limita a saída a cerca de 4 096 tokens
- Mesmo que seja possível inserir grandes quantidades de texto, a limitação de saída pode truncar a tradução; portanto, baseie os chunks no limite de saída de 4 096 tokens
- Tente até 40 chamadas por minuto; se houver erros, aplique política de espera/re‑tentativa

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
- Registre em logs quais idiomas/arquivos/chunks estão em processamento
- Deixe claros nome da branch, URL da execução, causa da falha e progresso atual

Além da tradução, descobri recentemente um documento interessante:

- Verifiquei o [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Parece que é possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens
- Acho que dá para experimentar de forma leve, sem criar chave de API nem se preocupar com cobrança
- Fiz um protótipo divertido com isso e pretendo usar mais antes de publicar

- Reorganizei a estrutura de slots JSONL da versão do **Qwen Validation Debugger**
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3 e Godot 4
  - Em vez de criar JSONL separados `api_mapping` e `label_prototypes` para Godot 3 e Godot 4, agora incluímos ambos os códigos em um único JSONL de conversão `3 -> 4`
  - O valor esperado de validação para o JSONL de conversão `3 -> 4` é `Sim` para código Godot 3 e `Não` para código Godot 4
  - O valor esperado de validação para o JSONL de conversão neutra é `Não` tanto para Godot 3 quanto para Godot 4
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)

### 8 de julho de 2026

- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1074 para 1180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, o que ampliou bastante minha perspectiva
- Em diálogo com o colega do SSAFY sobre “Será que a IA será igual aos humanos?”, comparei o aprendizado de IA com o aprendizado humano:
  - O processo de um bebê aprender o mundo por meio de visão, audição, olfato etc. parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; talvez seja necessário um ecossistema de IAs com filosofias e capacidades diferentes
  - O declínio de memória na velhice ou demência pode ser comparado à alucinação da IA, e a escrita de diários, leitura e compreensão de contexto lembram a aprendizagem contínua e a correção de memória humana
- Revisei rapidamente o material de referência compartilhado pelo colega do SSAFY:
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- Observei que, à medida que o README cresce, a revisão de PR do Qwen pode ficar presa lendo o corpo do README e perder o contexto real do código
- Modifiquei o workflow de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei do item 23 ao 32 usando o `Qwen Validation Debugger`
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu a ideia de publicar minhas retrospectivas, registros de falhas e processos de pensamento em um site multilíngue no estilo dos 9 sites da Vercel
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como nota de ideia
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 1040 para 1074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 950 para 1040 itens
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando após o item 10
- Tentamos rodar o sistema de tradução via workflow do GitHub, mas limitamos por excesso de uso e tempo de processamento, então migramos para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebemos respostas vazias, o que atrasou temporariamente a implementação
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após aplicar uma licença rígida em 4 de julho, passei a noite sem conseguir descansar e organizei meus pensamentos
- Criei o repositório `idea_world` como um espaço de hobby, mas sinto que o aviso forte não combina com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre mim mesmo
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 850 para 950 itens
- A maioria dos modelos de endpoint gratuito da NVIDIA tem um limite de `max_tokens` em torno de 4096, o que foi constatado nos testes do pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Por forte apego ao meu trabalho, criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz foi aplicada ao meu trabalho original, enquanto a documentação Godot e assets externos mantêm suas licenças originais, conforme indicado em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, eu temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a redação e focar em atribuição e avisos a partir de 5 de julho
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação
- Baseado no fluxo de tradução da documentação oficial do GitHub, posicionei temporariamente links de README em 9 idiomas:
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem com 4 idiomas; ampliar para os 9 requer mais testes
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via reels do Instagram, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, há 78 endpoints gratuitos listados no filtro “Free Endpoint”
  - É necessário confirmar o escopo real de uso gratuito, limites de chamadas e condições específicas por modelo
  - Avaliarei como integrar isso ao fluxo de documentação e processamento de dados do Godot
- Como há muito conteúdo acumulado, planejamos construir um sistema de tradução automática:
  - Primeiro, precisamos definir um fluxo para organizar documentação oficial, retrospectivas e especificações em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelo gratuito da NVIDIA já funciona parcialmente via segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado, embora a tradução e sincronização ainda consumam tempo considerável
- Concluí a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, passando de 737 para 850 itens
- Usei o `Qwen Validation Debugger` criado em 30 de junho para validar até o item 10 de 50 testes:
  - No item 1, verifiquei um caso onde o `docs_chunks` considerou outra explicação de código como “sim” baseada em evidência direta
  - Nos itens 3, 4 e 7, a justificativa de migração de Godot 3 ainda era aceita como “sim” mesmo em código já convertido para Godot 4
  - No item 8, um candidato `docs_chunks` sobre tema semelhante foi marcado como “sim” apesar de divergir do comportamento real do código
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

- No início, o JSONL criado com código Godot 3 era validado apenas no código Godot 3, e o JSONL criado com código Godot 4 era validado apenas no código Godot 4.  
- Porém, na prática, é necessário confirmar se o JSONL baseado em Godot 3 também gera **“Não”** quando usado no código Godot 4.  
- Por isso, adicionamos botões separados de **“Validação de código Godot 3”** e **“Validação de código Godot 4”** para cada slot, e salvamos os resultados de forma independente.  

- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante  
  - Antes, eu precisava solicitar ao Qwen o código e o JSONL a cada vez, colar novamente no prompt para validar e comparar mentalmente a resposta esperada.  
  - Agora, a seleção de itens, rotulagem, geração de código, criação de JSONL, validação cruzada Godot 3/4 e visualização do prompt/resposta bruta acontecem em uma única tela.  
  - Mais importante que produzir rápido e em grande quantidade foi evitar confusão sobre quais critérios foram usados e em qual código a validação foi feita.  
  - Ao repetir 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente.  

- Com essa ferramenta, é possível ver diretamente na tela quais prompts foram enviados, em que ordem a geração/validação em lote de JSONL foi chamada, e como o prompt de validação e o prompt de solicitação são compostos.  
  - A resposta esperada é fixa de acordo com a rotulagem e a natureza do slot, para que o critério **“Sim”/“Não”** não cause confusão.  
  - Os resultados aparecem imediatamente por slot, facilitando a identificação rápida de combinações de código e JSONL que falharam.  
  - Mesmo que um caso falhe por causa do prompt, o prompt usado permanece na tela, facilitando ajustes posteriores.  

- Como a ferramenta já está razoavelmente desenvolvida, pretendo reduzir o ritmo, focando em refinar lentamente os critérios de validação em vez de forçar um aumento de volume.  

- Documento de registro: [Registro de estratégia e implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo foi decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, em vez de um design definitivo, reunimos os prós e contras de cada método de busca obtidos via ChatGPT e respostas de fluxo `sim`/`não` como material de avaliação
  - Depois, com base em simulações de cada alternativa e uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F conecta `BM25 + embedding + reranker + Qwen direct‑evidence validator`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, o Qwen verifica se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens de cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, verificando como as respostas `sim` e `não` se comportam
  - Esse teste não serve apenas para checar se a busca funciona, mas para confirmar se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova direta do trecho de código
  - Como estamos fazendo tudo manualmente, a quantidade de testes necessários é muito maior do que o esperado
  - Criamos 50 itens de teste para o Godot e, para cada um, precisamos conferir as três tabelas `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/sintaxe comum, criamos um único trecho de código Godot, geramos os dados esperados `sim`/`não` para as três tabelas, e então inserimos prompt + código de teste + 6 dados para observar como o padrão de resposta varia
  - Caso não seja comum, precisamos criar códigos separados para Godot 3 e Godot 4, dobrando efetivamente o esforço
  - Para resumir os resultados posteriormente em métricas de classificação como F1‑score, será necessário registrar manualmente o resultado true/false de cada caso
  - Concluímos que não seria viável concluir os 50 itens em um dia; portanto, reduzimos a meta de hoje para **5 itens**
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos analisar primeiro os padrões de respostas `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, observamos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em particular, códigos com diferenças de versão podem gerar `sim` ao usar o JSONL de Godot 3 para validar código de Godot 4 (por causa de strings comuns ou evidências de migração), e vice‑versa, quando strings de origem/alvo se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, não vamos apenas checar se as 6 respostas são `sim`/`não`; primeiro distinguiremos se a questão é de sintaxe comum ou diferença de versão, e então registraremos respostas brutas separando `versão de geração do JSONL` e `versão do código avaliado`
  - Esse processo revelou que não basta apenas ajustar o prompt de validação; também precisamos mudar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao gerar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, evidência exclusiva de Godot 3, evidência exclusiva de Godot 4 e evidência bidirecional de migração
  - Enquanto isso, a conversão de documentos oficiais Markdown → JSONL continua, e até agora foram convertidos cerca de 600 dos 1.570 documentos Markdown
  - Documento de registro de testes: [Checklist de teste de correspondência de evidência de código JSONL do Qwen Godot](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes do Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memo de alternativas de busca Retriever ChatGPT](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, percebi que a consistência geral do documento estava insuficiente  
  - Em vez de apenas acrescentar conteúdo, concluí que era necessário um novo documento, revisado em 27, sobre o mesmo tema  
  - Por isso criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento de 27 inicialmente continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente flui  
  - Usei o feedback do PR para redefinir a direção do documento  
  - Modifiquei para que, a partir de `# <caminho‑relativo>` expandido, fosse especificado exatamente em qual linha de qual arquivo o conteúdo entra no AST Parser  
  - Como em `player.gd` (E020‑E034), baseei‑me em intervalos reais de linhas, organizando o fluxo que leva parte do texto ao Retriever e à avaliação do LLM  
  - O caminho do arquivo serve apenas para rastreamento; para a busca do Retriever, apenas o `chunkText` do código/texto é considerado
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM valida novamente os candidatos encontrados
- O objetivo do trabalho de hoje foi fixar, antes da implementação real, a forma como a entrada e a saída se conectam, evitando que a IA altere intervalos arbitrariamente ou descreva apenas estruturas abstratas
  - Roteiro: [Fluxo de rastreamento de linhas do source input ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo descrito, implementei a ferramenta web **Source Flow Debugger**  
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspeção direta da entrada do projeto Godot  
  - O projeto expandido por `# <caminho‑relativo>` é dividido novamente por arquivo; arquivos `.gd` tornam‑se chunks de natureza AST, enquanto `.godot` e `.tscn` são tratados como chunks diretos  
  - Testei com um pequeno projeto Godot e confirmei a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`  
  - Arquivos de documentação como [README.md](README.md) são excluídos no modo source‑analysis, e a exclusão é exibida na tela com motivo
- Adicionei UI de depuração por chunk  
  - Sob cada chunk, posicionei botões **Buscar docs_chunks**, **Buscar api_mapping**, **Buscar label_prototypes** e **Validate JSONL**  
  - Em vez de usar caixas de seleção globais, a busca por tabela ocorre imediatamente abaixo do chunk atual  
  - A entrada para o Retriever mostra apenas `{ "chunkText": "..." }`, omitindo caminho, número da linha e prompt  
  - A validação pelo Qwen ocorre apenas na etapa `prompt + chunkText + retrieved JSONL`
- Corrigi problemas encontrados ao usar o depurador web  
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página  
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador é disparado ao limpar o valor do input de upload no clique  
  - Para evitar que scripts antigos permaneçam, adicionei `cache-control: no-store` nas respostas de arquivos estáticos  
  - No caminho de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo quando a criação/conexão do cliente falha
- Documentei o resultado da implementação com capturas de tela em um documento separado  
- Registro da implementação: [Source Flow Debugger registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Tela de análise do Source Flow Debugger Godot](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar a busca no banco de dados  
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`  
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está realmente relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca ao DB, experimentei prompts de correspondência de evidência com GPT, criando JSONL relevantes e irrelevantes para chunks de Godot de demonstração  
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo que corresponde ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam **Sim**  
  - Depois, restrinigi a resposta **Sim** apenas quando ao menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string ou chamada presente no código‑fonte  
  - Evitamos julgamentos baseados em semelhança lexical ampla ou conhecimento prévio do LLM sobre Godot; a decisão depende exclusivamente da evidência textual presente no JSONL – relevantes recebem **Sim**, irrelevantes **Não**  
  - Esse experimento mostrou que, após a busca, a fase Qwen deve primeiro verificar “existe evidência textual no JSONL que corresponde diretamente ao chunk?” em vez de confiar em “similaridade semântica plausível”  
- Diário de observação: [Diário de observação da seleção de repositório de teste baseado no status de coleta de JSONL](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [JSONL Observação do prompt de correspondência de evidência](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã pretendo criar vários conjuntos de demonstração de chunks de Godot com JSONL relevantes e irrelevantes, para testar repetidamente como o Qwen gera **Sim** ou **Não** a partir das evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-05-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser  
  - O prompt não é analisado pela gramática AST; ele serve apenas para definir a intenção da análise e orientar a busca do Retriever/LLM  
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e hash original como metadados de origem  
  - O Retriever deve buscar no vetor DB usando APIs, símbolos, identificadores e a intenção do prompt extraídos do trecho de código, e não apenas o caminho do arquivo  
  - O documento escrito hoje precisará ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto  
  - Roteiro: [Fluxo que encaminha a entrada de código‑fonte para a análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot  
  - `docs_chunks` é usado no fluxo de geração de descrições de código. Busca trechos da documentação oficial com base em AST/fragmentos de código e prompts, descarta evidências irrelevantes e cria JSONL de descrições.  
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.  
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas o modo de uso da função, a composição de argumentos e o padrão de chamada foram alterados integralmente.  
- Estruturei o processo de analisar projetos GitHub ou o sistema de arquivos local por fragmentos de AST/código, chamar o Retriever necessário e invocar o Qwen 3.6 sob demanda  
  - A documentação Markdown oficial é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/padrões) e armazenada em JSONL.  
  - Os resultados de busca do Retriever, a validação pelo LLM e a aprovação do Validator são gravados em fluxo JSONL/score DB.  
  - Ainda não defini as colunas, o modo de agregação ou os rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório de resultados preliminares antes da classificação por sistema de arquivos.  
  - Futuramente, usaremos o sistema de arquivos classificado como base para criar fontes que orientarão o design de SFT e DPO.  
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o LLM estava enviando apenas os primeiros 3000 caracteres do Markdown; corrigi para que todo o documento fosse transmitido.  
  - Esse episódio reforçou que a documentação não é mero registro, mas parte da verificação do comportamento real do código.  
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, verifiquei que o estado anterior não foi reiniciado e a execução continuou.  
  - Após a reinicialização, o arquivo em processamento voltou ao status `pending`; ao retomar, o pipeline reutilizou os resultados de classificação existentes e continuou a partir do mesmo arquivo.  
  - Para tarefas de conversão longas, concluí que é necessário configurar alertas que avisem antecipadamente sobre encerramento ou indisponibilidade do servidor RunPod.  
  - Roadmap: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - Roadmap: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/pt-BR/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - Roadmap: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/pt-BR/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - Diário de observação: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/pt-BR/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - Retrospectiva: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/pt-BR/retrospectives/2026-06-25-source-analysis-scoring.md)

### 22 de junho de 2026

- Adicionei a configuração de PostgreSQL local para o classificador RAG da documentação oficial do Godot  
  - Documentei como iniciar um contêiner `pgvector/pgvector:pg16` via Docker Compose.  
  - Alinhei a coluna de payload do DB com os nomes de campo de `docs_chunks.jsonl`, `api_mapping.jsonl` e `label_prototypes.jsonl`.  
  - Defini as tabelas `docs_chunks`, `api_mapping`, `label_prototypes` e `ingest_reports`, além dos índices para buscas por keyword/exact.  
  - Mantive a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.  
  - Documentação da configuração: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)  
- Registrei em retrospectiva o fluxo de conversão de Markdown → JSONL e a preparação para inserção no DB local  
  - Em vez de inserir a documentação Markdown diretamente no DB, converto-a primeiro em JSONL intermediário para pré‑visualização e validação.  
  - Divido o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e organizo a estrutura de forma que seja fácil de carregar no PostgreSQL local.  
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)  
- Documentei por que tornei o repositório privado novamente após tê‑lo tornado público  
  - A insegurança sobre minhas habilidades tornou a exposição desconfortável, mas acredito que compartilhar registros pode servir de base para outros e acelerar meu próprio crescimento.  
  - Também planejei executar um endpoint LLM local em uma instância Oracle Cloud com 24 GB de VRAM para integrar automação de revisões de PR via workflow do GitHub.  
  - Devido à perda da conta Oracle Cloud e à complexidade de configuração do RunPod, adiei a automação de revisão de PR baseada em LLM para um momento futuro.  
- O trabalho restante para hoje será focar na conversão de cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e carregá‑los no DB local  
  - Cada arquivo está levando mais tempo que o esperado, então ainda não sei se conseguirei concluir os 1 500 hoje.  
  - Até agora, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora e 9 minutos.  
  - A velocidade média é de ~1,6 minuto por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.  
- Como provavelmente não terei tempo amanhã e depois, organizei o plano de validação que será continuado depois  
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.  
  - Em seguida, seguindo o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md), testarei em pequeno escala o fluxo: script Python → parser de código fonte → AST → Retriever → evidence JSONL → chamada à API Qwen 3.6.  
  - Também pretendo observar periodicamente como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/Agente SWE
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo com que o padrão geral ficasse instável
  - Decidi que devemos primeiro reorganizar toda a arquitetura como um todo e, em seguida, projetar separadamente as arquiteturas detalhadas de cada etapa
  - Planejo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o Agente SWE em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini os critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a conversa com o Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave de API, visualização de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos pensar em critérios de defesa para evitar a coleta de dados maliciosos durante o processo de coleta
  - Como códigos ou documentos gerados por IA podem conter variações de código ASCII, caracteres Unicode confusos, caracteres de controle invisíveis, strings ofuscadas etc., precisamos definir como detectá‑los e normalizá‑los na fase de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado um pouco nas próximas semanas

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me senti muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/pós‑processamento do Godot RAG criadas em 17 de junho como linha de base
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2 e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts rascunho de chunking/pós‑processamento/validação e o rascunho inicial de chat/índice RAG
  - Deixei `work/godot_rag/` vazio por enquanto, para não usar artefatos incorretos como referência
- Registrei o motivo da limpeza como retrospectiva
  - Concluí que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pela LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou assumiu que havia resposta antes da etapa final, gerando entregáveis adicionais
  - Declarei que, quando a proveniência de gerações da LLM, candidatos regex, referências da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - A camada de análise estática é fraca
  - Falta validação baseada em AST/parser de GDScript
  - O grafo de dependências do projeto Godot é insuficiente
  - A validação de execução/sintaxe é fraca
  - A taxonomia de rótulos ainda está grosseira
  - A distinção da proveniência entre gerações da LLM e respostas verificadas é fraca
  - O design de prevenção de vazamento e remoção de duplicatas é fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classes, migrações e tutoriais está estruturada em Markdown
  - Conforme a estrutura da documentação oficial do Godot, devemos decidir novamente qual granularidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir os critérios para relatórios de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4 não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que apenas pequenas instruções de Q&A não conseguem lidar com solicitações de nível de projeto como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Documentei casos de referência como SWE-agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Registrei todo o roadmap de desenvolvimento do Godot LLM em imagens e documentos
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → Agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do Agente SWE e fluxo de operação/rea‑treinamento
  - O ponto central é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot e, usando‑o, rotular/processar os dados do GitHub antes de expandir para treinamento de modelo e Agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final de rótulo ao LLM, a rotulagem e validação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicação, perguntas/respostas SFT, respostas ruins DPO e rascunho de patch
  - Registrei o fluxo que vai da extração de símbolos, busca, pontuação de rótulos, montagem/validação de JSONL, usando DB de mapeamento de API, DB vetorial de documentação oficial e DB de protótipos de rótulo
  - Classifiquei os conjuntos de dados alvo em 8 categorias: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei como fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6, em nota separada
  - Registrei o fluxo desde a preparação do documento original `godot_docs_full.zip`, chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Combinei Vector DB, Índice de Palavras‑Chave, Reranker, DB de Mapeamento de API e DB de Protótipos de Rótulo para que o sistema decida os rótulos
  - Após estruturar os dados do GitHub e executar o julgador RAG, o LLM assume apenas papéis auxiliares de geração, como código corrigido, explicação e amostras de QA
  - Na primeira fase SFT com Qwen 3.6, o objetivo é priorizar Godot 4, gerar saída básica GDScript e rejeitar a API de Godot 3; depois segue a expansão para DPO e SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança para o remoto
  - O estado antes da reescrita foi preservado no branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos registrados
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava rastrear a documentação oficial do Godot, converter projetos do GitHub para formatos `md` e `jsonl`, e usar um chatbot RAG para determinar se o projeto era Godot 3 ou 4
  - Porém, passei a questionar se seria possível colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona a documentação oficial buscada via RAG, a entrada cresce, tornando mais importante projetar quais arquivos e trechos de documento selecionar ao invés de simplesmente acumular documentos
- Levantei dúvidas sobre o formato do conjunto de dados de perguntas/respostas
  - Solicitações como “crie um mapa” podem não ser resolvidas apenas com um único trecho de código
  - Na prática, são necessárias várias etapas de inferência: entender a estrutura do projeto, identificar assets, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, questionei se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar por chunks
  - Mesmo pedindo “crie um mapa com Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos pré‑treinados centrados em Python
  - Senti a necessidade de injetar fortemente o contexto de Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código de Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e quais julgamentos fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, quando necessário, não só a resposta final, mas também o fluxo de exploração e decisão nos dados de instrução
  - É preciso projetar prompts, tags, filtros e critérios de dados preferenciais de forma mais rigorosa para que o contexto de Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento depois de muito tempo
  - Enquanto isso, o desejo de deixar apenas registros perfeitos acabou adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos cerca de 10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimentei colocar um modelo da série Qwen no PC local para reduzir os custos do RunPod
  - Tentei rodar um modelo de 9B no WSL em um ambiente RTX 3060
  - Porém, a velocidade de conexão de rede e a latência foram problemáticas, levando mais de 5 minutos apenas na fase de pensamento antes de gerar a resposta, então interrompi o experimento local
- Para treinar um modelo especializado em Godot, investiguei primeiro o método de coleta de dataset
  - Verifiquei o dataset de referência do Hugging Face [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset)
  - Analisei, via Gemini, como esse dataset foi criado
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Em especial, ao usar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, percebi que mesmo linguagens menos populares sem arquivos de dependência JSON podem ser filtradas por versão
- Para entender o fluxo de fine‑tuning, assisti a um vídeo de fine‑tuning focado na linguagem de programação clássica OPL
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são tarefas distintas
- Perguntei ao coach da SSAFY sobre como coletar efetivamente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando se assemelha mais a um dataset bruto de código do que a um dataset Q&A para treinamento de assistente
  - Para criar um produto tipo chatbot, é melhor gerar pares pergunta/resposta usando um LLM e convertê‑los em um dataset de instruções, em vez de inserir o código bruto diretamente
  - Sem esse passo, o modelo tenderia a responder a solicitações como “desenhe um mapa” com respostas centradas em Python, que ele aprendeu muito
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte é escrita em Python, o que o torna inadequado para uso direto como dados de treinamento exclusivos do Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso do conhecimento em Python, incluir claramente o contexto “Godot” nas perguntas aumenta a chance de respostas corretas
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Recebi a sugestão de que, em vez de injetar todos os dados no modelo, seria mais realista criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Como reindexar documentos massivos é caro e demorado, concluí que, nesta fase, uma arquitetura baseada em busca/prompting pode ser mais adequada que treinamento extensivo
- Esbocei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de dataset pergunta/resposta → treinamento do modelo`
  - Porém, percebi que é necessário entender bem as mudanças de Godot 3 para 4 para filtrar e gerar dados corretos
  - Caso contrário, códigos de Godot 3, Python ou APIs antigas poderiam se misturar nos dados de resposta, então reavaliei a arquitetura
- Para classificação e conversão de versões Godot 3/4, projetei colocar um chatbot RAG baseado em documentação oficial na frente
  - A ideia é rastrear a documentação de migração oficial do Godot e a documentação do Godot 4, criar um chatbot RAG e usá‑lo para determinar se os dados coletados são de Godot 3 ou 4
  - Só os dados identificados como Godot 4 seriam transformados em dataset de instruções
- Obtive insights adicionais sobre SFT/DPO via ChatGPT
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4 e rejeição/correção de API Godot 3
  - No DPO/Preference, pode‑se montar dados de preferência onde `resposta ruim = resposta contendo código Godot 3` e `resposta boa = resposta contendo código puro Godot 4`
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes do Godot 4 e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total de um modelo
- Recebi conselhos adicionais de um veterano sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Foi recomendado processar a coleta, pré‑processamento e pós‑processamento de dados o mais próximo possível de tempo real, enquanto o treinamento deve ser batch‑oriented
  - Decidimos adotar processamento em lote baseado em métricas, acionando RL ou fine‑tuning quando o dataset atingir um certo tamanho
  - Como o custo de reindexação é estruturalmente difícil de eliminar, priorizamos a estabilidade do pipeline de coleta e preparação de dados sobre a latência de treinamento
- Direção geral consolidada até agora
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG baseada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura do projeto e arquivos GDScript
  - Aplicar filtragem inicial usando as configurações `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Utilizar o chatbot RAG para determinar se o conteúdo é Godot 3 ou 4, se usa APIs antigas e se é adequado ao Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar o modelo de codificação Godot 4 com dados SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em deixar resultados “completos”, acabei não registrando o processo
  - Percebi que experimentos falhos, bloqueios e mudanças de decisão são registros valiosos para orientar os próximos passos
  - Daqui em diante, em vez de buscar apenas resultados perfeitos, pretendo manter um fluxo contínuo de tentativas e decisões para evoluir gradualmente
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho do Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então vamos organizar para que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens de assets  
  - O Codex salvará no arquivo [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, finalidade, duplicidade e observações em inglês  
  - Planejamos que o Qwen, ao escolher assets durante a codificação no Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG  
- O Qwen investigará candidatos a MCP do Reddit via `web-search-mcp` e adicionará [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Experimento para anexar o fluxo de busca/investigação do Reddit ao MCP, facilitando a localização de casos da comunidade ou material de solução de problemas relacionados ao Godot  
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo  
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPUs/servidores locais  
- Como candidato a fine‑tuning/treinamento, analisamos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Caso no futuro seja necessário adaptar ou ajustar o modelo a partir de padrões de trabalho ou falhas no Godot, pretendemos experimentar essa ferramenta  
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp  
  - No llama.cpp, a chamada de ferramentas do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`  
  - No vLLM a chamada de ferramentas tem maior probabilidade de funcionar, mas nos testes atuais nenhum dos dois conseguiu conduzir a correção de código de forma estável  
  - A combinação atual de modelo/serviço mostrou falta de capacidade para compreender e corrigir o contexto geral do projeto; porém, decidimos encará‑lo como um desafio de fine‑tuning/alinhamento de ambiente, em vez de desistir  
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de efetuar modificações reais no código  
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo mentor e decidir, se necessário, se o incorporamos ao fluxo de experimentação/otimização do projeto  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

### 1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa  
  - O trabalho prático de hoje consistiu em rodar o Godot e observar o estado do mapa  
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, foi difícil decidir sobre melhorias no mapa  
- Customização do MCP de pesquisa web em repositório privado  
  - Ajustamos `web-search-mcp` para atender ao fluxo de busca e saída desejados  
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração  
- Teste comparativo entre Qwen Code, Codex e OpenCode  
  - Qwen Code repete respostas e tenta replanejar com frequência  
  - Codex e OpenCode mostram limitações na compreensão do contexto do Godot e na interpretação de imagens  
  - Algumas ferramentas falham ao elaborar um plano, e sub‑agentes de pesquisa acabam acessando o sistema de arquivos de forma inesperada, quebrando o fluxo  
- Experimento com modelo especializado para Godot  
  - Utilizamos o modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` no RunPod  
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot, por isso testamos um modelo especializado  
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado  
- Reflexão sobre o uso de ferramentas de IA  
  - Sem ajuste fino, Qwen Code parece repetir problemas independentemente do modelo usado  
  - O trabalho no Godot é difícil de considerar concluído sem verificação visual da execução  
  - Senti que essa área não combina bem comigo  
  - Decidi que, a partir de amanhã, reunirei os padrões de trabalho necessários no Godot e tentarei fine‑tuning  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)  
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>Maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code  
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do repositório original `qwen-code` na branch `test/ci-verify`  
  - Como o diretório `.qwen` está ignorado, usamos `git add -f .qwen` para forçar sua inclusão  
  - Verificamos a configuração de GitHub Actions para revisão de PRs do Qwen, triagem de issues e bot de follow‑up  
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual  
- Documentação da integração da API Qwen auto‑hospedada no RunPod  
  - Secrets do GitHub Actions requerem `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo  
- Limpeza de CI  
  - Removemos o workflow de verificação SDK Python e testes E2E que pressupõem a estrutura original do Qwen Code  
  - Nosso projeto não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, portanto manter o CI original causaria falhas  
  - O “Idea World CI” foi simplificado para `npm ci` + `npm run lint`, adequando‑se ao repositório atual  
  - No PR #3, após sucesso nas verificações de lint mais recentes e execução manual da revisão de PR do Qwen, concluímos o squash merge  
- Investigação do MCP de pesquisa web  
  - Identificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`  
  - Referência: https://github.com/mrkrsl/web-search-mcp  
  - Planejamos forkar e customizar o formato de resultados e o fluxo do Qwen Code no futuro  
- Problema encontrado ao usar o modelo Qwen 3.6  
  - Interpretei erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`  
  - Verifiquei que, quanto mais simples a tarefa de sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro  
  - A capacidade de buscar resultados na web melhorou, mas ainda precisamos validar separadamente a interpretação desses resultados no contexto de tarefas de código  
- Após as 14h, uma falha de internet interrompeu o servidor Qwen no RunPod, interrompendo as verificações automáticas adicionais  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-29.md](docs/pt-BR/retrospectives/2026-05-29.md)

### 28 de maio de 2026

- Criação do projeto
- Definição do conceito do jogo de agricultura
- Coleta e download de assets do jogo concluídos (132 PNG)
  - Clone do repositório GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fonte: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licença Gratuita)
  - Classificação dos assets: characters (26), tiles (19), objects (36), ui (31)
  - Todos disponíveis para uso comercial
- Configuração do pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migração do ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Correção do bug `fail_level` do reviewdog (`errors` → `error`)
  - Revisão de PR pelo CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
  - Integração com CodeFactor concluída — avaliação automática da pontuação de código (A~F)
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (RunPod auto-hospedado)
- LLM: Qwen 3.6 35B (RunPod) usado no desenvolvimento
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
