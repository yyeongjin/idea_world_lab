<!-- multilingual-docs: source=README.md lang=pt-BR hash=77534edf6e4bf32f735beb13789ab959fd586602bdac87e61301214d73d87d84 -->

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

### 15 de julho de 2026

- Hoje trabalhei no ônibus que vai para Seul.
- Revisei do início o fluxo de classificação, geração de código sintético, criação de JSONL e validação, com base no documento de análise de código `Qwen Validation Debugger` escrito em 13 de julho.
- Ao analisar, identifiquei os seguintes problemas:
  - A explicação da fase de classificação `common`/`separate` foi copiada diretamente para a entrada de geração de código, permitindo que sintaxe de versão incorreta se misturasse como base factual nas etapas subsequentes.
  - Como não verifiquei se o código sintético gerado era realmente analisado pelo motor Godot, sintaxe exclusiva do Godot 4 podia aparecer em código Godot 3 e ainda avançar para a próxima etapa.
  - Era difícil garantir que códigos gerados independentemente para cada versão mantivessem a mesma funcionalidade, fluxo de entrada, alvo e resultado.
  - O tipo de campo e a estrutura aninhada das respostas JSONL não foram suficientemente restritos, permitindo a criação de formatos diferentes do esquema original.
  - Ao gerar JSONL negativo, o código atual podia ser incluído, fazendo com que o modelo reutilizasse evidências diretas do código atual.
  - Quando não havia evidência direta de slots de versão diferente ou de alterações anteriores, o modelo podia decidir erroneamente um `sim`.
  - Falta de restrição e nova tentativa diferenciada para HTTP 429, 502, 503, 504, encerramento de conexão e timeout, bem como de respostas estruturadas.
- Decidi que, em vez de corrigir apenas prompts parciais, devemos redefinir o fluxo fundamental, criando um novo documento que define a ordem de entrada, geração, inspeção, esquema e julgamento dos dados sintéticos E2E.
- Reafirmei o objetivo do `Qwen Validation Debugger`: validar o E2E com dados sintéticos antes de criar o Retriever e o validador reais.
- Separei a saída da classificação da entrada de geração de código sintético para que a descrição do modelo de classificação não se misture com a geração de código Godot 3/4.
- Melhoramos o processo para que o código sintético gerado seja imediatamente verificado com `--check-only --script` no motor Godot 3/4, em vez de depender apenas do julgamento automático do Qwen.
- Para JSONL negativo, agora selecionamos dinamicamente outros itens de teste para evitar copiar o código atual e, após a geração, verificamos se há sobreposição de evidências diretas com o código atual.
- Inspecionamos o esquema JSONL existente para validar campos obrigatórios, tipos, enums e presença de campos adicionais; decisões que podem ser confirmadas apenas por versão e evidência textual são tratadas antes da chamada ao modelo.
- Design e registro de testes: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/pt-BR/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- Conectei o domínio `ideaworldlab.com`, adquirido na Cloudflare, ao projeto Vercel e concluí a verificação de DNS e a emissão do certificado HTTPS.
- Configurei a base SEO/GEO para que páginas extraídas do README e da documentação sejam refletidas automaticamente em canonical, hreflang, sitemap, robots, Open Graph e JSON‑LD, sem necessidade de registro manual.
- Registrei um sitemap dinâmico contendo coreano, inglês, japonês, chinês, português (Brasil), espanhol, francês, alemão, russo e `x-default` no Google Search Console; verifiquei que 1 074 páginas do `ideaworldlab.com` foram reconhecidas corretamente.
- Também registrei nos motores Google, Bing, Naver e Yandex.
- O Baidu foi excluído porque requer número de telefone chinês e informações regionais chinesas para registro.
- Retrospectiva: [docs/retrospectives/2026-07-15.md](docs/pt-BR/retrospectives/2026-07-15.md)

### 13 de julho de 2026

- O conversor Markdown → JSONL aumentou a coleta de documentos oficiais de 1 260 para 1 281 JSONL.
- Continuei o registro no `Qwen Validation Debugger` do item 33 até o item 35.
- O registro em motores de busca, a correção do programa de depuração, o cansaço e a insatisfação com o design do site se combinaram, provocando um forte burnout e a necessidade de mudar o ambiente e o método de trabalho.
- Para distinguir se o problema do `Qwen Validation Debugger` era de prompt, de código ou de geração, escrevi um documento de análise da estrutura do código: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/pt-BR/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- Hoje fiz apenas a organização do `Qwen Validation Debugger`.
- Retrospectiva: [docs/retrospectives/2026-07-13.md](docs/pt-BR/retrospectives/2026-07-13.md)

### 12 de julho de 2026

- Implantei o aplicativo de diário de desenvolvimento multilíngue no Vercel em produção.
- Link de implantação: [https://ideaworldlab.com](https://ideaworldlab.com)
- Comecei com o domínio padrão do Vercel e, depois, substituí o link oficial pelo domínio personalizado.
- O conversor Markdown → JSONL aumentou a coleta de documentos oficiais de 1 230 para 1 260 JSONL.
- No dia 11 introduzi um pipeline de tradução automática.
- Retrospectiva: [docs/retrospectives/2026-07-12.md](docs/pt-BR/retrospectives/2026-07-12.md)

### 10 de julho de 2026

- Conduzimos a coleta de conversão de documentos oficiais JSONL de 1.180 para 1.230 usando o Markdown → JSONL Converter
- Verificamos que o pipeline de tradução multilíngue está mais atrasado do que o esperado, podendo levar mais tempo para estabilizar
- Testamos o pipeline de sincronização de documentos multilíngues em um repositório privado e, nesse processo, estabeleci os seguintes critérios

Critérios de estrutura de documentos:

- Use o documento em coreano como documento de referência
- Documentos em outros idiomas ficam em `docs/<lang>/...`
- Caminhos que antes estavam diretamente sob `docs/` são considerados documentos de referência em coreano e são movidos para `docs/ko/...`
- O código de idioma deve ser um padrão, como `ja`, `zh`, `pt-BR`, e não códigos arbitrários como `jp` ou `ch`
- O `README.md` na raiz permanece como documento raiz
- Traduções do README também são tratadas como raiz
- Evite que alterações no `README.md` sejam propagadas erroneamente como alterações em arquivos dentro de `docs/`
- Pastas de idioma já existentes como `docs/en`, `docs/ja` não devem ficar aninhadas como `docs/ko/en`
- Ao testar arquivos compactados, extraia apenas `README` e `docs` para refletir as mudanças

Critérios de links e caminhos:

- Links no README e dentro de `docs` são ajustados para o idioma de destino. Por exemplo, o link `docs/ko/...` no README coreano vira `docs/en/...` no README em inglês
- Caminhos relativos entre documentos dentro de `docs` também são ajustados conforme o idioma de destino
- Garanta que caminhos de imagens, links de subdiretórios e caminhos relativos não quebrem durante a tradução/sincronização
- Links de idioma no README devem estar em um formato que faça o usuário sentir que está navegando ou alternando para o documento naquele idioma

Critérios de sincronização automática:

- Quando um arquivo é adicionado em `docs/ko`, crie o arquivo correspondente nos demais idiomas
- Quando um arquivo é removido em `docs/ko`, remova o arquivo correspondente nos demais idiomas
- Quando um arquivo específico em `docs/ko` é modificado, apenas os arquivos correspondentes nos outros idiomas são marcados para recriação
- Não traduza tudo do zero a cada execução
- Não traduza novamente idiomas/arquivos que já foram traduzidos com sucesso
- Não exclua resultados bem‑sucedidos mesmo que ocorram falhas
- Remova apenas os arquivos que falharam e, na próxima execução, gere apenas esses arquivos novamente
- Pule pastas de idioma que já possuem arquivos de versão ou contagem correta
- Use arquivos de versão simples, como `v1` ou um número, em vez de JSON/hashes complexos

Critérios de processamento de tradução:

- Teste a tradução com a API real
- Não use mock para indicar sucesso
- Defina o tamanho dos chunks com base nos limites de contexto/saída oficiais do modelo
- Priorize cortar a saída de tradução para que não ultrapasse `max_tokens` em relação ao contexto de entrada
- Verifique imediatamente após traduzir cada chunk
- Áreas que falharem na verificação imediata são enfileiradas
- Re‑traduza/re‑verifique apenas as áreas enfileiradas, aumentando a profundidade para dividir ainda mais
- Evite estruturas que só verificam tudo de uma vez ao final após juntar todos os chunks

Critérios de verificação:

- Confirme que nenhum texto em coreano permaneça na tradução
- Verifique se os espaços em branco não foram removidos
- Garanta que a estrutura Markdown seja preservada
- Verifique a preservação de fences de código, links, imagens e headings
- Não julgue apenas pelo comprimento reduzido em idiomas como o chinês
- Leia o resultado final e assegure que não haja partes estranhas comparado ao original

Critérios de registro de falhas:

- Diferencie falhas como `HTTP 429`, `504`, `RemoteDisconnected`, `finish_reason=length`, respostas vazias, etc.
- Registre cabeçalhos de resposta, corpo da resposta, tempo de execução, nome do modelo, tamanho da entrada e uso de tokens
- Evite que uma única falha interrompa todo o pipeline ou elimine resultados produzidos
- Se falhas se repetirem, analise a causa primeiro

Critérios de uso da API NVIDIA:

- Teste o pipeline de tradução com base na API NVIDIA
- `gpt-oss-120b` aceita até 128 k de contexto, mas a política da NVIDIA limita a saída a cerca de 4 096 tokens
- Mesmo que seja possível enviar grandes entradas, a limitação de saída pode truncar a tradução; portanto, baseie o chunk na restrição de 4 096 tokens de saída
- Tente até 40 chamadas por minuto; se houver erros, aplique política de espera/repetição

Critérios de hard‑coding:

- Use regras estruturais como `docs/<lang>`, marcadores, expressões regulares de links e parsing de fences de código
- Não altere ou remova palavras arbitrariamente
- Não remova `example.com` arbitrariamente
- Não registre cada arquivo de documento individualmente por caminho
- Não force substituições de expressões ou palavras específicas

Critérios operacionais:

- Revise tanto GitHub Actions quanto runners auto‑hospedados em Mac
- Quando executado em Mac, mantenha fluxo que faça commit/push automático após a conclusão
- Permita visualização de progresso como em GitHub Actions
- Registre quais idiomas/arquivos/chunks estão em processamento
- Deixe claros o nome da branch, URL da execução, causa da falha e progresso atual

Além da tradução, descobri um documento interessante recentemente.

- Verifiquei o [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- Parece que é possível chamar a API com `curl` sem chave e ainda receber respostas de texto, além de gerar imagens
- Acho que dá para experimentar levemente sem criar chave de API nem se preocupar com cobrança
- Fiz um protótipo divertido com isso e pretendo usar mais antes de publicar

- Reorganizei a estrutura de slots JSONL da separação de versões do **Qwen Validation Debugger**
  - `docs_chunks` permanece como base de explicação de código, mantendo slots separados para código Godot 3, código Godot 4 e explicações neutras
  - Em vez de criar JSONL distintos para `api_mapping` e `label_prototypes` de Godot 3 e Godot 4, coloquei código de ambos juntos em um JSONL de conversão `3 -> 4`
  - O valor esperado de validação para o JSONL de conversão `3 -> 4` é `sim` para código Godot 3 e `não` para código Godot 4
  - O valor esperado de validação para o JSONL de conversão neutra é `não` tanto para Godot 3 quanto para Godot 4
- Retrospectiva: [docs/retrospectives/2026-07-10.md](docs/pt-BR/retrospectives/2026-07-10.md)

### 8 de julho de 2026

- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 074 para 1 180 itens
- De madrugada, trabalhei com um colega do SSAFY e conversamos sobre filosofia de IA, astronomia e várias hipóteses, sentindo que minha mente se expandiu bastante
- Em diálogo com o colega do SSAFY sobre “IA poderia ser igual ao ser humano?”, comparei o aprendizado de IA e o aprendizado humano lado a lado
  - O processo de um bebê aprender o mundo através de visão, audição, olfato etc. parece com SFT, e a correção dos pais ao repetir a mesma frase poderia ser vista como DPO
  - Imaginei que, ao criar uma simulação de IA, poderíamos incluir IA infantil, IA treinada, eventos de descendência/extinção/nascimento, além de eventos naturais como a formação da Terra, evolução, meteoritos e terremotos
  - Se todas as IAs compartilhassem a mesma filosofia e regras de segurança, poderiam convergir para a média ou colapsar; portanto, seria necessário um ecossistema de IAs com filosofias e capacidades diferentes
  - O declínio de memória ou demência na velhice pode ser comparado à alucinação de IA, e o registro de diários/leitura/compreensão de contexto parece um aprendizado contínuo e correção de memória também para humanos
- Revisei rapidamente o material de referência compartilhado pelo colega do SSAFY
  - [Docusaurus Playground](https://docusaurus.io/docs/playground): página para testar o site de documentação Docusaurus diretamente no navegador
  - Artigo da DesignCompass sobre Meta Astryx: artigo sobre o sistema de design baseado em React + StyleX divulgado pela Meta. Achei interessante que o sistema foi projetado para ser compreensível e utilizável por agentes de codificação de IA
- À medida que o README cresce, percebi que a revisão de PR do Qwen pode ficar presa na leitura do corpo do README e não captar o contexto real do código
- Modifiquei o fluxo de trabalho de revisão de PR do Qwen para excluir `README.md` da entrada de revisão
- Registrei até o item 32 usando o `Qwen Validation Debugger` após o 23
- Retrospectiva: [docs/retrospectives/2026-07-08.md](docs/pt-BR/retrospectives/2026-07-08.md)

### 7 de julho de 2026

- Enquanto traduzi ontem, surgiu uma ideia: e se eu publicasse minhas retrospectivas, registros de falhas e processos de pensamento em um site multilíngue no estilo do Vercel com 9 idiomas?
- Ainda é apenas uma ideia a ser considerada após a adoção de um programa de tradução; por enquanto, deixei como anotação de ideia
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 1 040 para 1 074 itens
- Usei o `Qwen Validation Debugger` apenas até o item 23, continuando a partir do 22
- Retrospectiva: [docs/retrospectives/2026-07-07.md](docs/pt-BR/retrospectives/2026-07-07.md)

### 6 de julho de 2026

- Decidimos criar um modelo Godot e, a partir dele, desenvolver jogos; portanto, registraremos as palavras‑chave diárias em [docs/story/README.md](docs/pt-BR/story/README.md)
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 950 para 1 040 itens
- Registrei do item 11 ao 22 usando o `Qwen Validation Debugger`, continuando após o 10
- Tentei rodar o sistema de tradução via workflow do GitHub, mas limite de uso e tempo de processamento foram problemáticos, então migrei para execução local no MacBook. Contudo, ao traduzir por blocos, às vezes recebo respostas vazias, então a implantação foi temporariamente adiada
- Retrospectiva: [docs/retrospectives/2026-07-06.md](docs/pt-BR/retrospectives/2026-07-06.md)

### 5 de julho de 2026

- Após aplicar uma licença rígida em 4 de julho, passei a noite sem conseguir descansar, então organizei meus pensamentos
- Criei `idea_world` como um repositório de hobby, mas sinto que avisos severos não combinam com a natureza do repositório
- Decidi escrever uma retrospectiva para refletir sobre mim mesmo
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 850 para 950 itens
- Modelos de endpoint gratuitos da NVIDIA geralmente têm um limite de `max_tokens` em torno de 4 096, o que limitou nossos testes de pipeline de tradução
- Retrospectiva: [docs/retrospectives/2026-07-05.md](docs/pt-BR/retrospectives/2026-07-05.md)

### 4 de julho de 2026

- Tenho forte apego ao meu trabalho, então criei um arquivo de licença para proteger código, documentação e dados do repositório
- A licença raiz se aplica ao meu trabalho original, enquanto a documentação do Godot e assets externos mantêm suas licenças originais; adicionei avisos separados em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)
- Na época, eu temia que meu trabalho fosse reempacotado sob outro nome, mas decidi suavizar a linguagem e focar em atribuição e avisos a partir de 5 de julho
- Em breve, farei uma grande limpeza de documentos reunindo roadmap, retrospectivas, diários de observação e registros de implementação em um único lugar
- Baseado no fluxo de tradução da documentação oficial do GitHub, posicionei links de README em 9 idiomas como candidatos temporários
  - Inglês, coreano, japonês, chinês simplificado, português do Brasil, espanhol, francês, alemão, russo
- O pipeline de tradução testado em 3 de julho funcionou razoavelmente bem para 4 idiomas; para expandir aos 9 idiomas será necessário mais testes
- Retrospectiva: [docs/retrospectives/2026-07-04.md](docs/pt-BR/retrospectives/2026-07-04.md)

### 3 de julho de 2026

- Vi, via reels do Instagram, que a NVIDIA oferece APIs de modelo em `https://build.nvidia.com/models`
  - No dia de hoje, há 78 endpoints gratuitos listados sob o filtro “Free Endpoint”
  - É necessário confirmar o escopo real de uso gratuito, limites de chamadas e condições específicas por modelo
  - Avaliarei como integrar isso ao fluxo de processamento de documentação e dados do Godot
- Como há muita documentação acumulada, planejamos construir um sistema de tradução automática
  - Primeiro, precisamos definir um fluxo que permita organizar documentação oficial, retrospectivas e especificações em múltiplos idiomas
  - Esse fluxo automático já está sendo testado em um repositório privado
  - O pipeline de tradução usando a API de modelos gratuitos da NVIDIA já funciona parcialmente com segredos do workflow do GitHub
  - Quando estiver totalmente estabilizado, será adotado; traduções e sincronizações ainda levam um tempo considerável
- Conduzi a coleta de conversão de documentos oficiais para JSONL com o Markdown → JSONL Converter, aumentando de 737 para 850 itens
- Usei o `Qwen Validation Debugger` criado em 30 de junho para validar até o item 10 de 50 testes
  - No item 1, verifiquei um caso onde o `docs_chunks` considerava outra explicação de código como “sim” por analogia
  - Nos itens 3, 4 e 7, constataram‑se problemas onde justificativas de migração de Godot 3 eram marcadas como “sim” mesmo em código já convertido para Godot 4
  - No item 8, um candidato de `docs_chunks` sobre tema semelhante foi aceito como “sim” apesar de divergir do comportamento real do código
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
- Contudo, na prática é necessário confirmar se o JSONL baseado em Godot 3, quando usado no código Godot 4, também deve gerar “não”.  
- Por isso, adicionamos botões separados de **validação de código Godot 3** e **validação de código Godot 4** para cada slot, e armazenamos os resultados de forma independente.  

- Depois de criar a ferramenta, a produtividade de desenvolvimento mudou bastante  
  - Antes, era preciso solicitar ao Qwen o código e o JSONL a cada vez, colar novamente no prompt para validar e comparar mentalmente a resposta esperada.  
  - Agora, a seleção de itens, rotulagem, geração de código, geração de JSONL, validação cruzada Godot 3/4 e a visualização do prompt/resposta bruta acontecem em uma única tela.  
  - Mais importante que produzir rapidamente em grande quantidade foi evitar confusão sobre quais critérios foram usados na geração e em qual código a validação foi feita.  
  - Ao repetir 50 itens de teste, o estado que a pessoa precisa lembrar diminui, permitindo identificar padrões de falha mais rapidamente.  

- Com essa ferramenta, é possível ver diretamente na tela  
  - quais prompts foram enviados, em que ordem a geração/validação em lote de JSONL foi chamada, e como os prompts de validação e de solicitação são construídos;  
  - a resposta esperada foi fixada de acordo com a rotulagem e o tipo de slot, para que o critério “sim”/“não” não cause confusão;  
  - os resultados aparecem imediatamente por slot, facilitando a identificação rápida de combinações de código e JSONL que falharam;  
  - mesmo quando a falha ocorre por causa do prompt, o prompt usado permanece visível, facilitando ajustes posteriores.  

- Como a ferramenta já está razoavelmente desenvolvida, o plano futuro é reduzir o ritmo, focar em refinar lentamente os critérios de validação em vez de forçar um aumento de volume.  

Target language: Portuguese (Brazil)

Retry this Markdown fragment because a previous output still contained Korean or was incomplete. Translate all Korean prose into Portuguese (Brazil). Preserve code spans, URLs, file paths, placeholders, identifiers, and the exact count of Markdown fence marker lines. Preserve blank lines and leading indentation. Preserve every protected Markdown link placeholder URL exactly once; do not duplicate or invent placeholder URLs. For mixed technical lines, preserve Latin identifiers and translate the natural-language Korean words around them. The output must contain zero Hangul characters unless the target language is Korean. Do not use fixed word substitutions; infer the translation from context. Do not wrap the output in a new code fence. Return a non-empty translated Markdown fragment only.

- Documento de registro: [Registro de Estratégia e Implementação do Qwen Validation Debugger](docs/pt-BR/roadmaps/2026-06-30-validation-debug-strategy.md)
- Retrospectiva: [docs/retrospectives/2026-06-30.md](docs/pt-BR/retrospectives/2026-06-30.md)

### 28 de junho de 2026

- Hoje o objetivo é decidir qual fluxo escolher entre várias alternativas de busca/validação
  - Mantendo `chunkText` como entrada, precisamos determinar como combinar BM25, busca full‑text do PostgreSQL, embedding, reranker e o validador de evidência direta Qwen
  - Inicialmente, em vez de um design definitivo, reunimos os prós e contras de cada método de busca obtidos via ChatGPT e respostas de fluxo `sim`/`não` como material de decisão
  - Depois, com base em simulações de cada alternativa e em uma tabela comparativa consolidada, optamos por adotar prioritariamente a estratégia F
  - A estratégia F consiste em conectar `BM25 + embedding + reranker + validador de evidência direta Qwen`
  - Ou seja, usamos `chunkText` como entrada de busca, ampliamos os candidatos com BM25 e embedding, reordenamos com o reranker e, por fim, deixamos o Qwen validar se o JSONL encontrado corresponde diretamente ao trecho de código atual
  - O próximo teste será feito com o Qwen, avaliando 50 itens em cada tabela: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Em cada tabela, dividiremos cerca de 50 amostras entre casos relevantes e não relevantes, para observar como variam as respostas `sim` e `não`
  - Esse teste não verifica apenas se a busca funciona, mas se o validador de evidência direta Qwen aceita ou rejeita o JSONL como prova direta para o trecho de código
  - Como estamos fazendo tudo manualmente, a quantidade de testes necessários acabou sendo muito maior do que o esperado
  - Criamos 50 itens de teste para o Godot e, para cada um, precisamos conferir as três tabelas: `docs_chunks`, `api_mapping` e `label_prototypes`
  - Se for uma função/comando comum, criamos um trecho de código Godot, geramos os dados esperados `sim`/`não` para as três tabelas, e então inserimos prompt + código de teste + 6 conjuntos de dados para observar como o padrão de resposta varia
  - Caso não seja uma função comum, precisamos criar códigos separados para Godot 3 e Godot 4, dobrando praticamente a carga de trabalho
  - Para consolidar os resultados posteriormente em métricas como F1‑score, será necessário registrar manualmente o resultado true/false de cada caso
  - Concluímos que terminar os 50 itens em um único dia é inviável; portanto, o objetivo de hoje foi reduzir para **5** itens
  - Após completar os 5, em vez de simplesmente aumentar o número de testes, vamos primeiro analisar os padrões de respostas `sim`/`não` obtidos até agora
  - De fato, avançamos com 5 dos 50 itens
  - Mesmo com apenas 5, percebemos que o fluxo de respostas difere entre o JSONL gerado a partir de Godot 3 e o gerado a partir de Godot 4
  - Em particular, para códigos com diferenças de versão, o JSONL de Godot 3 pode gerar `sim` ao validar código de Godot 4 devido a strings comuns ou evidências de migração, e vice‑versa, quando strings source/target se misturam, o resultado pode ficar ambíguo
  - Assim, nos próximos testes, não vamos apenas checar se as 6 respostas são `sim`/`não`; primeiro distinguiremos se a questão é de sintaxe comum ou diferença de versão, e então registraremos separadamente a `versão de referência para geração do JSONL` e a `versão do código avaliado`
  - Esse processo revelou que não basta apenas ajustar o prompt de validação; também precisamos revisar a estratégia de prompting e a de coleta de dataset
  - No futuro, ao gerar JSONL, devemos separar claramente critérios de coleta/geração para: sintaxe comum, evidências exclusivas de Godot 3, evidências exclusivas de Godot 4 e evidências de migração bidirecional
  - Enquanto isso, a conversão de Markdown oficial → JSONL continua, e até agora, dos 1.570 documentos Markdown, cerca de 600 já foram convertidos para JSONL
  - Registro de testes: [Checklist de teste de correspondência de evidência de código Godot Qwen JSONL](docs/pt-BR/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - Referência de esquema: [Esquema e uso de JSONL para testes Qwen](docs/pt-BR/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - Nota de pesquisa: [Memória de alternativas de busca Retriever ChatGPT](docs/pt-BR/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - Documento de decomposição para visualização: [Documento de decomposição de alternativas de busca Retriever](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/README.md)
  - Documentos detalhados por alternativa: [A full‑text atual](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B apenas BM25](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C apenas embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E perfil de consulta Qwen](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validador](docs/pt-BR/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - Retrospectiva: [docs/retrospectives/2026-06-28.md](docs/pt-BR/retrospectives/2026-06-28.md)

### 27 de junho de 2026

- Ao reler o [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md) escrito no dia 26, percebi que a consistência geral do documento estava insuficiente
  - Em vez de apenas acrescentar conteúdo, concluí que era necessário um novo documento, revisado em 27, que reorganizasse o mesmo tema
  - Portanto, criei o [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- O documento de 27, escrito inicialmente, continha muitas descrições de objetos e estruturas, dificultando o rastreamento de como a entrada realmente fluía
  - A partir do feedback do PR, redefini a direção do documento
  - Modifiquei para que, nos inputs expandidos como `# <caminho relativo>`, fosse especificado de forma detalhada em qual linha de qual arquivo o AST Parser recebe a informação
  - Como em `player.gd` de E020‑E034, baseei‑me em intervalos reais de linhas, organizando o fluxo que vai do trecho do texto ao Retriever e ao julgamento do LLM
  - O caminho do arquivo serve apenas para rastreamento; estabeleci que, na busca do Retriever, apenas o `chunkText` do código/trecho entra
- `docs_chunks`, `api_mapping` e `label_prototypes` são pesquisados da mesma forma, sem tratamento especial, e o LLM valida novamente os candidatos encontrados
- O objetivo do trabalho de hoje foi fixar, por meio de documentação, como a entrada e a saída se conectam em cada ponto, evitando que a IA altere intervalos arbitrariamente ou descreva estruturas de forma abstrata antes da implementação real
  - Roteiro: [Fluxo de rastreamento de linhas do código‑fonte ao AST e ao Retriever](docs/pt-BR/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- Para validar o fluxo documentado, implementei a ferramenta web **Source Flow Debugger**
  - Executada localmente em `http://127.0.0.1:8010/`, permite inspeção direta da entrada do projeto Godot
  - Divide a entrada do projeto, expandida como `# <caminho relativo>`, em arquivos; `.gd` são tratados como chunks de AST, enquanto `.godot` e `.tscn` são divididos em chunks diretos
  - Testei com um pequeno projeto Godot e confirmei a divisão em `5 arquivos`, `14 chunks`, `AST 9`, `Direct 5`
  - Arquivos de documentação como [README.md](README.md) são excluídos no modo source‑analysis, e a exclusão e seu motivo permanecem visíveis na tela
- Anexei a UI de depuração por chunk
- Sob cada chunk, posicionei botões **docs_chunks busca**, **api_mapping busca**, **label_prototypes busca** e **Validate JSONL**
  - Em vez de usar uma caixa de seleção global, a busca por tabela ocorre imediatamente abaixo do chunk atual
  - A entrada para o Retriever mostra apenas `{ "chunkText": "..." }`, omitindo caminho do arquivo, número da linha e prompt
  - A validação pelo Qwen ocorre exclusivamente na etapa **prompt + chunkText + retrieved JSONL**
- Corrigi problemas descobertos ao usar o depurador web
  - Removi o carregamento automático de código Godot de exemplo na inicialização da página
  - Mesmo que o mesmo arquivo/pasta seja enviado novamente, o evento `change` do navegador é disparado ao limpar o valor do input de upload no momento do clique
  - Adicionei `cache-control: no-store` nas respostas de arquivos estáticos para evitar que scripts JavaScript antigos permaneçam durante o desenvolvimento
  - Na rota de busca PostgreSQL, protegi a chamada `client.end()` para que a limpeza ocorra com segurança mesmo quando a criação/conexão do cliente falha
- Documentei o resultado da implementação com capturas de tela em um documento separado
- Registro da implementação: [Source Flow Debugger registro de implementação](docs/pt-BR/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
- Captura: [Source Flow Debugger Godot tela de análise](docs/pt-BR/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- Até o momento, a divisão por chunk está razoavelmente bem‑sucedida; o próximo foco será como executar efetivamente a busca no banco de dados
  - Precisamos verificar, usando apenas `chunkText`, quais candidatos JSONL são retornados de `docs_chunks`, `api_mapping` e `label_prototypes`
  - Também devemos definir, na etapa de validação Qwen, como determinar se o JSONL encontrado está relacionado ao chunk atual e quando descartá‑lo
- Antes de integrar a busca ao DB, experimentei prompts de correspondência de evidência com GPT, criando chunks de Godot de demonstração e JSONL relevantes ou não relevantes
  - Inicialmente, ao perguntar “Este JSONL contém conteúdo correspondente ao código‑fonte? Responda apenas Sim/Não”, tanto JSONL relevantes quanto irrelevantes retornavam **Sim**
  - Depois, limitei a resposta **Sim** apenas quando ao menos um dos campos `source_api`, `source_pattern`, `match_terms`, `required_when_seen_in_code` ou `before_code` coincidisse exatamente com a string do código‑fonte ou chamada de API
  - Evitei que a similaridade semântica ampla ou o conhecimento prévio do LLM sobre Godot influenciassem a decisão; a validação passa a considerar apenas a evidência textual presente no JSONL – relevantes recebem **Sim**, irrelevantes **Não**
  - Esse experimento mostrou que, após a busca no DB, a etapa Qwen deve primeiro checar “Existe evidência textual no JSONL que corresponda diretamente ao chunk atual?” antes de avaliar “similaridade plausível”
- Diário de observação: [Diário de observação baseado no status de coleta JSONL para seleção de repositório de teste](docs/pt-BR/observations/2026-06-27-jsonl-repository-selection-observation.md)
- Diário de observação: [JSONL observação de correspondência de evidência do prompt](docs/pt-BR/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - Retrospectiva: [docs/retrospectives/2026-06-27.md](docs/pt-BR/retrospectives/2026-06-27.md)
- Amanhã pretendo criar vários conjuntos de demonstração de chunks de Godot com JSONL relevantes e não relevantes, para testar repetidamente como o Qwen gera **Sim** ou **Não** com base nas evidências

### 26 de junho de 2026

- Com base no [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/pt-BR/roadmaps/2026-06-25-source-analysis-scoring-architecture.md), organizei o fluxo que envia prompts e código‑fonte ao AST Parser
  - O prompt não é analisado pela gramática AST; ele serve para direcionar a intenção da análise e o julgamento do Retriever/LLM
  - O AST Parser recebe código‑fonte, caminho do arquivo, tipo de arquivo e metadados como hash original, estruturando esses dados como entrada
  - O Retriever deve buscar no banco vetorial usando APIs, símbolos, identificadores e a intenção do prompt extraídos do trecho de código, e não apenas o caminho do arquivo
  - O documento escrito hoje precisa ser revisado novamente amanhã, especialmente para garantir que os limites entre fragmentos de AST, chunks diretos, consultas do Retriever e metadados de rastreamento permaneçam consistentes ao longo do texto
  - Roteiro: [Fluxo que encaminha a entrada de código‑fonte para análise AST](docs/pt-BR/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - Retrospectiva: [docs/retrospectives/2026-06-26.md](docs/pt-BR/retrospectives/2026-06-26.md)

### 25 de junho de 2026

- Reorganizei o papel de `docs_chunks`, `api_mapping` e `label_prototypes` no pipeline de análise de código‑fonte do Godot
  - `docs_chunks` é usado no fluxo de geração de descrições de código. Busca trechos da documentação oficial com base em AST/fragmentos de código e prompts, descarta evidências irrelevantes e cria JSONL de descrições.
  - `api_mapping` armazena como nomes de funções, classes e símbolos mudaram do Godot 3 para o Godot 4.
  - `label_prototypes` guarda padrões de transformação para casos em que não apenas o nome mudou, mas o modo de uso da função, a composição de argumentos e o padrão de chamada foram alterados integralmente.
- Estruturei a análise de projetos GitHub ou do sistema de arquivos local por fragmentos de AST/código, chamando o Retriever necessário e, em seguida, invocando o Qwen 3.6 sob demanda
  - A documentação oficial em Markdown é classificada, conforme o tipo de conteúdo, em `docs_chunks` (texto explicativo), `api_mapping` (alterações de nomes/símbolos) ou `label_prototypes` (mudanças de uso/padrões de chamada) e salva em JSONL.
  - Os resultados da busca do Retriever, a validação pelo LLM e a aprovação do Validator são armazenados como fluxo JSONL/score DB.
  - Ainda não defini as colunas, o método de agregação ou os rótulos de classificação do score DB; por enquanto ele funciona apenas como repositório de resultados preliminares antes da classificação por sistema de arquivos.
  - Futuramente, usaremos o sistema de arquivos classificado como base para projetar SFT e DPO.
  - Ao documentar o método de classificação por LLM, percebi que, ao contrário do requisito original, o código gerado pelo LLM estava sendo enviado apenas com os primeiros 3 000 caracteres do Markdown; corrigi para enviar o Markdown completo conforme solicitado.
  - Esse episódio reforçou que a documentação não é apenas um registro, mas um processo de verificação do comportamento real do código.
  - Durante a conversão de Markdown → JSONL, o servidor RunPod parou inesperadamente; ao reiniciar o app Streamlit, observei que o estado anterior não foi reiniciado e a execução continuou.
  - Após reiniciar o app, o arquivo em processamento voltou ao estado `pending`; ao retomar, o resultado de classificação anterior foi reutilizado e o processamento continuou a partir do mesmo arquivo.
  - Para tarefas de conversão longas, concluí que é necessário configurar alertas que avisem antecipadamente sobre encerramento ou indisponibilidade do servidor RunPod.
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
  - Mantive a coluna de embedding aberta; o índice vetorial será criado em migração separada após definir a dimensionalidade do modelo de embedding.
  - Documentação da configuração do DB: [docs/database/2026-06-22-local-postgres-setup.md](docs/pt-BR/database/2026-06-22-local-postgres-setup.md)
- Registrei em retrospectiva o processo de preparação do conversor Markdown → JSONL e da ingestão no DB local
  - Em vez de inserir o Markdown da documentação diretamente no DB, converto primeiro para JSONL intermediário, permitindo pré‑visualização e validação.
  - Expliquei por que separamos o resultado em `docs_chunks`, `api_mapping` e `label_prototypes` e estruturamos para fácil ingestão no PostgreSQL local.
  - Retrospectiva: [docs/retrospectives/2026-06-22.md](docs/pt-BR/retrospectives/2026-06-22.md)
- Documentei o motivo de ter tornado o repositório público e depois privado, bem como as reflexões sobre a exposição
  - Embora a insegurança sobre minhas habilidades tornasse a publicação desconfortável, concluí que compartilhar registros pode servir de base para outras pessoas e acelerar meu próprio crescimento.
  - Também planejei rodar um endpoint LLM local em um ambiente Oracle Cloud com 24 GB de VRAM para integrar à automação de workflows/PRs do GitHub.
  - Decidi adiar a automação de revisão de PRs baseada em LLM devido à perda da conta Oracle Cloud e à complexidade da configuração do RunPod.
- O trabalho restante para hoje será focar na conversão de cerca de 1 500 arquivos Markdown da documentação oficial para JSONL e sua inserção no DB local
  - A conversão de um único arquivo está levando mais tempo que o esperado, então ainda não sei se conseguirei concluir todos os 1 500 hoje.
  - Até o momento, com base nos logs, foram processados 39 arquivos `done` + 4 `deferred`, totalizando 43 arquivos em aproximadamente 1 hora e 9 minutos.
  - A velocidade média é de ~1,6 min por arquivo; para converter os 1 570 arquivos estimamos cerca de 42 horas de processamento.
- Como é provável que não haja tempo amanhã nem depois de amanhã, organizei o plano de validação que será continuado posteriormente
  - Primeiro, injetarei os JSONL já gerados no PostgreSQL local e verificarei se a busca está funcional.
  - Em seguida, seguirei o workflow descrito em [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) para validar, em pequeno escala, o fluxo: script Python → parser de código fonte → AST → Retriever → evidence JSONL → chamada à API Qwen 3.6.
  - Periodicamente, verificarei como o Qwen 3.6 responde com base nas evidências fornecidas pelo Retriever.

### 21 de junho de 2026

- Senti a necessidade de reescrever toda a arquitetura Godot LLM/RAG/SWE Agent
  - Até agora, trabalhos parciais e entregáveis surgiram primeiro, fazendo o padrão geral oscilar
  - Decidi que devemos primeiro organizar toda a arquitetura de uma vez, e só então projetar as arquiteturas detalhadas de cada etapa separadamente
  - Planejo dividir o fluxo que vai da coleta de dados, análise da documentação oficial, chunking, RAG, rotulagem, SFT/DPO, até o SWE Agent em etapas distintas e reorganizá‑lo
- Documentei o esquema e a arquitetura do classificador RAG da documentação oficial do Godot como documento principal do roadmap
  - Defini critérios para converter o Markdown original em `outputs/godot_docs_full/pages` para JSONL
  - Documentei o rascunho das tabelas PostgreSQL `docs_chunks`, `api_mapping`, `label_prototypes` e a estratégia de índices
  - Registrei a separação de responsabilidades e a ordem de injeção do AST Parser, Retriever, Validator e Qwen 3.6
  - Roadmap: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/pt-BR/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- Registrei como retrospectiva a conversa com o Qwen sobre a direção da implementação do conversor Markdown → JSONL
  - Concluí que, além de um simples conversor CLI, precisamos de upload web, inserção de chave API, verificação de diff da conversão, validação de esquema e roteamento para múltiplas tabelas
  - Esclareci que um único arquivo Markdown pode ser mapeado simultaneamente para `docs_chunks`, `api_mapping` e `label_prototypes`
  - Retrospectiva: [docs/retrospectives/2026-06-21.md](docs/pt-BR/retrospectives/2026-06-21.md)

### 20 de junho de 2026

- Decidimos definir critérios de defesa para evitar a coleta de dados maliciosos durante a fase de coleta
  - Como códigos ou documentos gerados por IA podem conter variações de código ASCII, caracteres Unicode confusos, caracteres de controle invisíveis ou strings ofuscadas, precisamos pensar em como detectá‑los e normalizá‑los na etapa de coleta
  - Concluímos que, antes de simplesmente acumular muitos dados do GitHub, é mais importante estabelecer critérios para filtrar dados maliciosos, contaminados ou ofuscados
- Devido a questões de condição, o trabalho pode ser adiado um pouco

### 18 de junho de 2026

- Ontem, bebi cerca de 1 litro de café em um café e hoje me senti muito mal, não consegui programar adequadamente
- Removi todas as saídas de chunking/pós‑processamento do Godot RAG criadas em 17 de junho como linha de base
  - Excluí `docs_chunks.jsonl` v1, `docs_chunks_v2.jsonl` v2, e os artefatos de catálogo/índice/mapeamento v3/v3.1
  - Também deletei os scripts preliminares de chunking/pós‑processamento/validação e o rascunho inicial de chat/index RAG
  - Deixei `work/godot_rag/` vazio por enquanto, para não usar artefatos incorretos como referência
- Registrei o motivo da limpeza como retrospectiva
  - Concluí que o problema foi iniciar o chunking antes de analisar suficientemente a estrutura da documentação oficial
  - O objetivo de usar toda a documentação oficial do Godot acabou sendo contaminado por “API MVP” escolhida arbitrariamente pelo LLM e por direções de hard‑coding/over‑engineering
  - Observei que, sem minha instrução, o ChatGPT/Codex reduziu o escopo arbitrariamente ou assumiu que havia resposta antes do término da etapa, gerando entregas subsequentes indevidas
  - Decidi que, quando a proveniência de geração do LLM, candidatos regex, base da documentação oficial e regras aprovadas pelo usuário se misturam, não podem ser usadas como critério para rotuladores ou classificadores RAG
- Anotei novamente as deficiências da arquitetura atual
  - Camada de análise estática fraca
  - Falta de validação baseada em AST/parser de GDScript
  - Grafo de dependências do projeto Godot fraco
  - Validação de execução/sintaxe fraca
  - Taxonomia de rótulos ainda grosseira
  - Distinção de proveniência entre geração do LLM e respostas validadas fraca
  - Projeto de prevenção de vazamento/remoção de duplicatas fraco
- Redefini a direção do próximo trabalho para a análise original de `godot_docs_full`
  - Em vez de recriar imediatamente RAG ou catálogo, vamos primeiro analisar `outputs/godot_docs_full/pages`
  - Precisamos verificar como a documentação de referência de classe, migração e tutoriais estruturam seus Markdown
  - Conforme a estrutura da documentação oficial do Godot, devemos redesenhar qual unidade de chunk usar: por página, por seção ou por membro de API
  - Concluí que, antes do chunking, devemos primeiro definir critérios de relatório de validação
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/pt-BR/retrospectives/2026-06-18-godot-rag-reset.md)

### 17 de junho de 2026

- Reorganizei a direção do modelo de codificação do Godot 4, não como aprendizado simples de Q&A, mas sob a perspectiva de aprendizado de trajetória de agente SWE
  - Julguei que apenas instruções pequenas de Q&A não conseguem lidar com solicitações de nível de projeto, como “crie um mapa”
  - Concluí que um agente de codificação real precisa de uma trajetória que inclua exploração de repositório, seleção de arquivos relevantes, modificação de código, teste/validação e geração de patch
  - Registrei as palavras‑chave `Long-context repository-level software engineering agent training`, `SWE-agent trajectory training`
  - Documentei casos de referência como SWE‑agent trajectories, SWE‑smith, SWE‑Gym, CoderForge‑Preview, ACC, RepoBench/CrossCodeEval/RepoCoder, aiXcoder CoLT, godot‑dodo, wallstoneai dataset
- Registrei todo o roadmap de desenvolvimento do LLM para Godot em imagens e documentos
  - Estruturei o fluxo completo como `dados → chatbot RAG de 1ª fase → SFT → DPO → agente SWE`
  - Dividi do estágio 0 (preparação) ao estágio 6 (melhoria contínua), cobrindo coleta/estruturação de dados, chatbot RAG de 1ª fase, rotulagem de dados, treinamento de modelo, desenvolvimento do agente SWE e operação/re‑treinamento
  - O ponto central é criar primeiro o chatbot RAG de 1ª fase como especialista em documentação do Godot e, usando‑o, rotular e processar dados do GitHub antes de expandir para treinamento de modelo e agente SWE
- Adicionei como nota a estrutura de geração de dados baseada no julgador RAG do Godot
  - Em vez de delegar a decisão final do rótulo ao LLM, a rotulagem e a verificação são determinadas por um pipeline de sistema
  - O LLM assume apenas papéis auxiliares de geração, como código corrigido, explicações, perguntas/respostas SFT, respostas ruins de DPO e rascunhos de patch
  - Registrei o fluxo que parte de DB de mapeamento de API, DB vetorial da documentação oficial e DB de protótipos de rótulo, passando por extração de símbolos, busca, pontuação de rótulos e montagem/verificação de JSONL
  - Classifiquei os oito tipos de conjuntos de dados a serem gerados: classificação de versão, mapeamento de API, correção de migração, instrução SFT, preferência DPO, explorador de repositório, geração de patch e verificação de metadados
- Documentei separadamente o fluxo MVP que parte do julgador RAG do Godot para o modelo de codificação Qwen 3.6
  - Registrei o caminho desde a preparação do documento original `godot_docs_full.zip` até o chunking inicial com `chunk_docs.py`, pós‑processamento específico do Godot e construção da infraestrutura de busca local
  - Estruturei a decisão de rótulo como responsabilidade do sistema, combinando Vector DB, Keyword Index, Reranker, API Mapping DB e Label Prototype DB
  - Após estruturar os dados do GitHub, o julgador RAG é executado e o LLM permanece apenas como assistente de geração (código corrigido, explicação, amostras de QA)
  - No primeiro SFT com Qwen 3.6, o foco é priorizar Godot 4, gerar saída básica em GDScript e rejeitar APIs do Godot 3; depois segue para DPO e expansão para SWE
- Resolvi o problema de refletir o “grass” do GitHub ajustando as configurações de autor/email do Git
  - Alterei a configuração global do Git para `yyeongjin <appsky1888@gmail.com>`
  - Detectei que os e‑mails de autor/committer no histórico `main` estavam misturados entre e‑mail local, e‑mail da Naver e noreply do GitHub
  - Uniformizei autor/committer do histórico `main` para `yyeongjin <appsky1888@gmail.com>` e empushei a mudança ao remoto
  - O estado anterior à reescrita foi salvo no branch de backup local `backup/before-author-email-rewrite-2026-06-17`
- Documentos de registro
  - Nota de pesquisa: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/pt-BR/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - Nota de pesquisa: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/pt-BR/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - Roadmap: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/pt-BR/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/pt-BR/retrospectives/2026-06-17-godot-rag-judge.md)

### 14 de junho de 2026

- No ônibus rumo a Seul, reorganizei minhas dúvidas sobre o conjunto de dados/pipeline RAG do Godot 4
  - Antes, eu imaginava um fluxo que rastreava a documentação oficial do Godot, convertia projetos do GitHub para formatos `md` e `jsonl` e, via chatbot RAG, determinava se o projeto era Godot 3 ou 4
  - Contudo, passei a questionar se seria viável colocar todo o contexto do projeto e os trechos de documentação oficial encontrados em uma única entrada de modelo
- Refleti sobre os limites de contexto de entrada ao criar um chatbot RAG
  - Um único projeto do GitHub inclui README, estrutura de diretórios, vários arquivos `.gd`, arquivos de cena e caminhos de recursos
  - Quando se adiciona a documentação oficial recuperada via RAG, o tamanho da entrada cresce, tornando mais importante projetar quais arquivos e trechos de documento devem ser selecionados, em vez de simplesmente acumular tudo
- Levantei questões sobre o formato do conjunto de dados de perguntas/respostas
  - Solicitações como “crie um mapa” podem não ser resolvidas com um único trecho de código
  - Na prática, são necessárias etapas de inferência como entender a estrutura do projeto, identificar assets, analisar o estilo de código existente, revisar a sintaxe do Godot 4 e decidir quais arquivos modificar
  - Assim, pergunto se basta colocar apenas o código final no conjunto de instruções ou se devemos também registrar os processos de exploração e decisão
- Considerei a possibilidade de que o peso do Python volte a dominar ao processar chunks
  - Mesmo ao pedir “faça um mapa no Godot 4”, o modelo pode, ao ler o projeto e a documentação em chunks, ressurgir com pesos pré‑treinados centrados em Python
  - Senti a necessidade de injetar fortemente o contexto do Godot 4 no início do prompt e filtrar ainda mais na fase de pré‑processamento para evitar que código do Godot 3 ou respostas ao estilo Python se misturem
- Resumo do dia
  - RAG ou crawling não são soluções por si só; o essencial é projetar como o modelo lerá o contexto da solicitação e quais julgamentos fará
  - Decidimos dividir o contexto do projeto por arquivo/role/dependência e incluir, nos dados de instrução, não só a resposta final, mas também, quando necessário, o fluxo de exploração e decisão
  - É preciso projetar prompts, tags, filtros e critérios de dados preferenciais de forma mais robusta para que o contexto do Godot 4 não seja diluído durante a inferência
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-14.md](docs/pt-BR/retrospectives/2026-06-14.md)

### 12 de junho de 2026

- Decidi escrever novamente uma retrospectiva de desenvolvimento depois de um tempo
  - Por querer deixar apenas registros perfeitos, acabei adiando a escrita
  - Para registrar de forma significativa as tentativas e reflexões dos últimos ~10 dias, organizei a pesquisa e o design de arquitetura para criar um modelo de codificação especializado em Godot
- Experimento para reduzir custos do RunPod colocando um modelo da série Qwen no PC local
  - Tentei rodar um modelo 9B no WSL em um ambiente RTX 3060
  - Porém a velocidade de conexão e a latência foram problemáticas; antes mesmo de gerar a resposta, a fase de “pensamento” levava mais de 5 min, então interrompi o experimento local
- Investigação sobre como coletar datasets para treinar um modelo focado em Godot
  - Verifiquei o dataset [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) no Hugging Face
  - Usei o Gemini para analisar como esse dataset foi construído
  - O ponto chave foi mesclar, por repositório GitHub, o [README.md](README.md), arquivos `.gd` e a estrutura do projeto em um único texto, usando o arquivo de configuração `project.godot` e diferenças de sintaxe GDScript para classificar versões Godot 3/4
  - Percebi que, ao explorar pistas como `config_version`, `config/features`, `onready var`, `@onready`, `KinematicBody`, `CharacterBody3D`, até linguagens menos populares sem arquivos de dependência JSON podem ser filtradas por versão
- Para entender o fluxo de fine‑tuning, assisti a um vídeo sobre fine‑tuning de OPL, uma linguagem de programação clássica
  - Referência: https://www.youtube.com/watch?v=5wGD92ktQL4
  - Notei que coletar o dataset e transformá‑lo em um formato treinável são tarefas distintas
- Perguntei ao coach da SSAFY como coletar eficientemente dados de linguagens menos populares em versões específicas
  - Recebi a resposta de que o dataset Godot que estou usando se assemelha mais a um dataset bruto de código do que a um Q&A para treinamento de assistente
  - Para criar um produto de chatbot, é melhor gerar pares pergunta/resposta com um LLM e convertê‑los em um dataset de instruções, em vez de usar os dados brutos diretamente
  - Sem esse passo, um pedido como “desenhe o mapa” provavelmente resultaria em respostas centradas em Python, que o modelo já conhece bem
- Avaliei o dataset de instruções [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) como candidato
  - A maior parte é focada em Python, então não seria adequado usar diretamente como dados de treinamento exclusivos para Godot 4
  - Questionei se seria possível fazer o modelo responder sobre Godot mesmo sem mencionar explicitamente “Godot”, mas concluí que, devido ao peso do Python nos pesos do modelo, fornecer o contexto “Godot” na pergunta aumenta a chance de resposta correta
- Consultei um veterano da universidade sobre RAG e estratégias de prompting
  - Em vez de injetar todo o conteúdo no modelo, ele sugeriu criar uma estrutura de busca vetorial baseada em documentos Markdown e orientar o modelo a buscar as informações necessárias
  - Re‑indexar documentos massivos é caro e demorado; portanto, nesta fase, uma abordagem baseada em busca/prompting parece mais viável que treinamento extensivo
- Esbocei a arquitetura inicial para um modelo de codificação especializado em Godot
  - Inicialmente imaginei um fluxo simples: `coleta de dataset → geração de pares pergunta/resposta → treinamento do modelo`
  - Contudo, percebi que, para filtrar e gerar respostas corretas, era necessário entender bem as mudanças de Godot 3 para 4; caso contrário, códigos de Godot 3, Python ou APIs antigas poderiam se misturar nos dados de treinamento
- Projetei uma estrutura onde um chatbot RAG baseado na documentação oficial fica na frente para classificar e converter versões Godot 3/4
  - A ideia é rastrear a documentação oficial de migração e a documentação de Godot 4, usar o chatbot RAG para determinar se o conteúdo coletado pertence a Godot 3 ou 4, e então transformar apenas os dados classificados como Godot 4 em um dataset de instruções
- Obtive insights adicionais do ChatGPT sobre estratégias de SFT/DPO
  - No SFT, podem ser criadas tarefas como classificação Godot 3/4, conversão Godot 3 → 4, geração de código Godot 4, correção de erros Godot 4 e rejeição/correção de APIs Godot 3
  - No DPO/Preference, pode‑se definir “resposta ruim = código Godot 3 misturado” e “resposta boa = código puro Godot 4” para construir dados de preferência
- Usei [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) para rastrear a documentação oficial do Godot
  - Documento inicial: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - Rastreei e documentei quase 1.500 páginas, incluindo a documentação oficial do Godot 4, guias de migração de Godot 3 → 4, referência de classes e tutoriais
  - Embora parecesse muito, isso representa cerca de 3 % do contexto total que o modelo pode consumir
- Consultei novamente o veterano sobre gargalos de I/O de disco no pipeline de armazenamento e treinamento
  - Recomendaram priorizar a coleta e pré‑processamento de dados em tempo quase real, enquanto o treinamento deve ser batch‑oriented
  - Decidimos disparar reforço ou fine‑tuning apenas quando o dataset atingir um certo tamanho, usando métricas para controlar o batch
  - Como a re‑indexação não pode ser eliminada completamente, a estabilidade do pipeline de coleta e processamento é mais crítica que a latência de treinamento
- Resumo da direção atual
  - Rastrear a documentação oficial e construir uma base de conhecimento RAG focada em Godot 4
  - Coletar projetos Godot no GitHub e mesclar, por repositório, README, estrutura e arquivos GDScript
  - Aplicar filtragem inicial usando `project.godot` e diferenças de sintaxe entre Godot 3/4
  - Usar o chatbot RAG para validar a versão, uso de APIs antigas e adequação ao Godot 4
  - Gerar pares instrução/resposta a partir dos dados filtrados para Godot 4
  - Treinar o modelo de codificação Godot 4 com dados de SFT e DPO/Preference
- Retrospectiva
  - Nos últimos 10 dias, ao focar apenas em resultados concluídos, deixei de registrar o processo
  - Contudo, os experimentos falhos, os bloqueios e as mudanças de decisão são exatamente o que me guiará nas próximas etapas
  - A partir de agora, em vez de buscar perfeição, vou registrar continuamente tentativas e decisões para evoluir
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-12.md](docs/pt-BR/retrospectives/2026-06-12.md)

### 2 de junho de 2026

- Decidimos experimentar o modelo auxiliar de trabalho Godot [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)  
  - Contudo, esse modelo tem capacidade limitada de interpretação de imagens, então vamos organizar para que o Codex assuma o papel auxiliar de verificar e interpretar diretamente as imagens de assets  
  - O Codex salvará no [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) o caminho do asset, tamanho em pixels, finalidade, duplicidade e observações em descrição em inglês  
  - Planejamos que o Qwen, ao escolher assets durante a codificação Godot, consulte a descrição documentada dos assets em vez de abrir diretamente o PNG  
- O Qwen investigará candidatos a Reddit MCP via `web-search-mcp` e adicionará [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)  
  - Experimento para anexar o fluxo de busca/investigação do Reddit como MCP, facilitando a localização de casos da comunidade ou materiais de solução de problemas relacionados ao Godot  
- Verificamos o projeto de referência [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090) para facilitar a execução local do modelo  
  - Avaliaremos se pode ser usado como referência para simplificar a configuração de execução do modelo em GPU/local ou servidor  
- Como candidato a experimento de fine‑tuning/treinamento, conferimos [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory)  
  - Caso no futuro seja necessário adaptar ou ajustar o modelo com base em padrões de trabalho ou falhas do Godot, tentaremos essa ferramenta  
- `qwen2.5-coder` apresentou respostas diferentes dependendo da execução em vLLM ou llama.cpp  
  - No llama.cpp, a chamada de ferramenta do Qwen Code não foi conectada corretamente, resultando em textos como `<function=glob>`  
  - No vLLM a chamada de ferramenta tem maior probabilidade de funcionar, mas nos testes atuais nenhum dos dois conseguiu conduzir a correção de código de forma estável  
  - A combinação atual de modelo/serviço mostrou falta de capacidade para entender o contexto geral do projeto e corrigir, mas decidimos encará‑lo como tarefa de fine‑tuning/alinhamento de ambiente ao invés de desistir  
  - O objetivo é transformar o Qwen de uma ferramenta auxiliar limitada em um agente de codificação capaz de realizar correções reais de código  
- Vamos buscar mais insights sobre o AlphaEvolve mencionado pelo coach e decidir, se necessário, como incorporá‑lo ao fluxo de experimentação/otimização do projeto  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-02.md](docs/pt-BR/retrospectives/2026-06-02.md)

1 de junho de 2026

- Executamos o projeto Godot e verificamos o resultado da geração do mapa  
  - O trabalho prático de hoje foi rodar o Godot e observar o estado do mapa  
  - Como o modelo não interpreta imagens e resultados de tela de forma confiável, ficou difícil decidir melhorias no mapa  
- Customização do MCP de pesquisa web no repositório privado  
  - Ajustamos `web-search-mcp` para o fluxo de busca e saída desejados  
  - Em ferramentas fora do Qwen Code, a usabilidade do web‑search MCP ficou aquém das expectativas, gerando frustração  
- Teste comparativo entre Qwen Code, Codex e OpenCode  
  - Qwen Code repete respostas e tenta replanejar com frequência  
  - Codex e OpenCode mostraram limitações na compreensão do contexto Godot e na interpretação de imagens  
  - Algumas ferramentas falham ao planejar e, como sub‑agentes de pesquisa, acabam consultando o sistema de arquivos, desviando o fluxo  
- Experimento com modelo especializado em Godot  
  - Modelo Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` usado no RunPod  
  - Referência: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF  
  - Vários modelos tendem a sugerir padrões de código de versões antigas do Godot, por isso testamos um modelo especializado  
  - Contudo, esse modelo especializado tem poucos parâmetros e compreensão de contexto fraca, não sendo tão estável quanto esperado  
- Reflexão sobre uso de ferramentas de IA  
  - Qwen Code parece que, sem ajuste fino conforme a documentação, continuará apresentando problemas recorrentes independentemente do modelo usado  
  - O trabalho Godot é difícil de considerar concluído sem validação visual da execução  
  - Senti que essa área não combina bem comigo  
  - Decidi que a partir de amanhã irei coletar os padrões de trabalho Godot necessários e tentar fine‑tuning por conta própria  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-06-01.md](docs/pt-BR/retrospectives/2026-06-01.md)  
- Ata de reunião: [docs/meetings/2026-06-01.md](docs/pt-BR/meetings/2026-06-01.md)

</details>

<details>
<summary>maio de 2026</summary>

### 29 de maio de 2026

- Organização do ambiente de automação do Qwen Code  
  - Alinhamos os caminhos de workflow `.github` e configuração `.qwen` do `qwen-code` original ao branch `test/ci-verify`  
  - O diretório `.qwen` está ignorado, então usamos `git add -f .qwen` para forçar a inclusão  
  - Verificamos a configuração de GitHub Actions para revisão de PRs, triagem de issues e bot de follow‑up do Qwen  
  - O guard de repositório exclusivo `QwenLM/qwen-code` foi ajustado no workflow de automação do Qwen conforme o repositório atual  
- Resumo da integração da API Qwen auto‑hospedada no RunPod  
  - Conforme segredos do GitHub Actions, são necessários `OPENAI_API_KEY`, `OPENAI_BASE_URL`, `OPENAI_MODEL`  
  - `QWEN_CODE_BOT_TOKEN` e `CI_BOT_PAT` são para uso como PAT do GitHub, não como chave de API do modelo  
- Limpeza de CI  
  - Removemos o workflow de verificação SDK Python e testes E2E que pressupõem a estrutura original do Qwen Code  
  - Nosso projeto não possui `packages/sdk-python`, `npm run build`, `npm run bundle` ou `test:e2e`, então manter o CI original causaria falhas  
  - O `Idea World CI` foi simplificado para `npm ci` + `npm run lint`, adequado ao repositório atual  
  - No PR #3, após sucesso na verificação de lint mais recente e execução manual da revisão de PR do Qwen, concluímos o squash merge  
- Investigação de MCP de busca web  
  - Verificamos o `web-search-mcp` que oferece buscas via `bing`, `brave` e `duckduckgo`  
  - Referência: https://github.com/mrkrsl/web-search-mcp  
  - Planejamos forkar e customizar o formato de resultados e fluxo do Qwen Code no futuro  
- Problema encontrado ao usar o modelo Qwen 3.6  
  - Interpretamos erroneamente a necessidade de sincronizar o workflow `.github` copiando apenas alguns arquivos `.qwen`  
  - Confirmamos que, quanto mais simples a sincronização de diretórios, mais importante é validar as diferenças entre origem e destino primeiro  
  - A capacidade de encontrar resultados de busca melhorou, mas ainda precisamos validar separadamente a interpretação desses resultados no contexto de tarefas de código  
- A partir das 14h, falha de internet interrompeu o servidor Qwen no RunPod, pausando verificações automáticas adicionais  
- Retrospectiva de desenvolvimento: [docs/retrospectives/2026-05-29.md](docs/pt-BR/retrospectives/2026-05-29.md)

### 28 de maio de 2026

- Criação do projeto
- Organização do conceito do jogo de agricultura
- Coleta e download de assets do jogo concluídos (132 PNG)
  - Clone do repositório no GitHub: GuardianofNature, FarmLands, Sproutville, OldTownFarm, claude-farmer
  - Fonte: Sprout Lands (Cup Nooble, CC0), SpriteCook (CC0), Kenney (CC0), CraftPix (Licença Gratuita)
  - Classificação dos assets: personagens (26), tiles (19), objetos (36), UI (31)
  - Todos disponíveis para uso comercial
- Configuração do pipeline CI/CD: GitHub Actions + reviewdog + ESLint + actionlint
  - Migração do ESLint v9 flat config (`.eslintrc.json` → `eslint.config.js`)
  - Correção do bug `fail_level` do reviewdog (`errors` → `error`)
  - Revisão de PR pelo CodeRabbit AI — todas as verificações aprovadas (5/5 ✅)
  - Integração com CodeFactor concluída — avaliação automática da pontuação do código (A~F)
- Integração de ferramentas de IA: CodeRabbit + Qwen Code (auto-hospedado no RunPod)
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
