<!-- multilingual-docs: source=README.md lang=zh hash=d783f14e3a1dbba21bbf2f2e592918d77c016b2cda79f9323e7638e6c5bb270b -->

# Idea World Lab

[韩语](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> 为了创建 `idea_world`，在个人实验室中实验并记录 Godot、数据收集、工具制作。

## 仓库方向

最初是作为制作游戏的仓库开始的。想在游戏中实现像农场模拟那样在现实中想尝试的场景。

现在，这个过程已经扩展为更好地理解 Godot、编写、修复和转换 Godot 代码的工具。最终，我希望基于这些经验和工具，制作我想要的 `idea_world`。

所以这个仓库更接近 `idea_world_lab`。它不是随意倾泻想法的地方，而是一个工作空间，用于记录为制作 `idea_world` 所需的实验、回顾、架构、数据收集、模型训练准备、游戏制作方向等。

但它并不是一个要看起来像完整产品的仓库。它包括失败的实验和动摇的判断，记录我以何种方式思考并改进的过程。

## 项目性质

本项目不想仅仅把 Godot 文档当作 RAG 示例来结束。我们基于官方文档收集资料，保留原文，分离表格角色，匹配依据，添加验证器，用调试器确认失败，记录制作流程。

仓库内的 Godot 官方文档和外部资源遵循原始许可证并另行声明。除此之外的回顾、图表、截图、验证流程、说明顺序、工具设计记录均为自行编写的成果。

本项目并不试图垄断抽象的 RAG 概念。我们在开源生态中学习并分享，同时明确保留我亲身经历的失败记录和设计流程的来源与背景。

许可证和外部资料来源分别在 [LICENSE](LICENSE) 与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 中整理。

## 原本想做的游戏

最初想到的游戏是农场模拟。想在游戏中实现《星露谷物语》带来的宁静感、在农场悠闲生活的感觉，以及在现实中难以立即实现的生活。

现在，我先在制作能够更好地制作该游戏的 Godot 模型和工具，而不是直接制作游戏本身。方向并未消失，而是作为制作游戏的基础工作而扩展。

## 当前关注点

- Godot 官方文档收集与 JSONL 转换
- Godot 3 → Godot 4 迁移依据整理
- Godot 代码说明/转换数据集设计
- Retriever、Validator、LLM 调用流程实验
- 以后能够再次用于游戏制作的工具和模型制作

## 开发/自动化流程

- **LLM**：基于 Qwen 3.6 35B 的实验。正在验证 Godot 文档分类、代码说明、迁移数据生成流程
- **AI PR 评审**：除 CodeRabbit GitHub App 外，使用 qwen-code 工作流自行定制后在 PR 中留下评审流程的实验
- **AI PR 评审 API**：最初因费用问题中止，但已改为在 OpenRouter 免费层使用 openai/gpt-oss-120b:free 的路径重新尝试
- **Static CI**：GitHub Actions + ESLint
- **代码评分**：CodeFactor A~F 自动评估
- **资产**：审查 Sprout Lands、FarmLands、SpriteCook、Kenney 等免费/CC0 资产

## 开发日志

<details open>
<summary>2026年 8月</summary>

### 2026 年 8 月 1 日

- 放弃了为搜索引擎生成标签的计划，去除了文件名和分类中随意生成的标签显示
- 保持正文不变，整理将搜索价值低的今日关键词记录从搜索索引和 sitemap 中排除
- 在 Source Flow Debugger 中将实际的 6 个 Godot 文件拆分为 146 个块，比较 SQLite JSONL 搜索结果的来源与原文
- 仅保留 891 个具有搜索曝光价值的 URL 在 sitemap 中，story 文章和按日期分组的页面使用 `noindex, follow` 并从 sitemap 中排除
- 回顾: [docs/ko/retrospectives/2026-08-01.md](docs/zh/retrospectives/2026-08-01.md)

</details>

<details>
<summary>2026年 7月</summary>

### 2026 年 7 月 30 日

- 最近两个月只看数据收集和块搜索，感到极度的自我否定，感觉只是一直在收集数据，这周基本上在观看 AWS MLA Udemy 视频
- 24 日将空白的站点首页改为按日期的开发日志列表，并补充移动端月份列表不横向展开而是折叠的页面结构
- 28 日至 29 日实际将 `hexagonal_map` 文件拆分为 134 个块，检查 SQLite JSONL 搜索，并将 BM25 返回结果与 SQLite 原文对比的情况写成报告
- 今天继续查看基于数据收集和实际源码块的 SQLite 搜索结果，确认检索到的 JSONL 与 SQLite 原文是否匹配
- 回顾: [docs/retrospectives/2026-07-30.md](docs/zh/retrospectives/2026-07-30.md)
</details>

### 2026 年 7 月 23 日

- 为防止搜索结果中的最新日期归档像站点主页一样显示，将域根更改为读取 README 介绍的固定页面
- 整理域根的站点名称结构化数据、canonical、语言 hreflang 与 favicon，使搜索结果中站点的来源和身份更加清晰
- 将日期归档从搜索索引和 sitemap 中排除，实际的单篇文章通过文档标题、分类和正文摘要自动生成搜索元数据
- 添加搜索元数据审计脚本，直接检查 9 种语言的所有单篇文章和 sitemap，而无需手动注册文档路径
- 将 Vercel 生产部署从 self‑hosted Mac 翻译工作中分离，改为在 GitHub‑hosted Actions 中运行
- 代码仅变更的 `main` 立即部署，README 或 docs 变更后在多语言翻译流水线完成后自动构建·部署最新 `main`
- 对已提交的 SQLite、实际原始 Markdown 1,570 条的 SHA‑256、三张表和 FTS5 行数重新对照，并使用记录内容自动生成的查询检查实际 JSONL 搜索
- `docs_chunks` 60 条、`api_mapping` 60 条、`label_prototypes` 2 条的动态样本全部再次以 BM25 第一名被检索，SHA‑256 声明错误的 `api_mapping` 1 条被排除在搜索候选之外
- 从 MIT 许可证的 `godotengine/godot-demo-projects` 仓库提交 `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` 中的 `2d/hexagonal_map` 项目获取，在 Source Flow Debugger GUI 中将实际文件 6 个拆分为 134 个块进行 SQLite JSONL 搜索检查
- 在项目设置块中检查 `Manually editing project.godot`，在移动块中检查 2D 移动和 `CharacterBody2D`，在场景块中检查 `TileMapLayer` 是否出现在上层结果中
- 结构表仅在排除负面模式或仅重叠普通词的记录后，且原始块与 `source_api`、`target_api` 或原型依据直接匹配时才返回
- Qwen 接口暂时中止，本次运行仅检查 SQLite 搜索结果，Qwen 版本判定的复测将在接口恢复后继续进行
- 目前 `record_embeddings` 为 0 条，仅验证了 SQLite lexical/BM25 搜索，完整的 F 策略 E2E（embedding、reranker 与 Qwen validator）需在实际索引生成后继续确认
- 回顾: [docs/retrospectives/2026-07-23.md](docs/zh/retrospectives/2026-07-23.md)

### 2026 年 7 月 21 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换收集量从 1,550 条提升至 1,422 条
- 继续执行 `Qwen Validation Debugger` 的第 46 至 50 项，检查生成代码、Godot 3/4 引擎以及 JSONL 验证结果
- 第 50 条调试日志输出项已完成公共代码和 JSONL 验证， 第 48 条场景资源动态加载因模型不存在而生成固定资源路径，导致引擎检查持续被拒绝
- 重试时传递前一次引擎诊断，并改进调试器，使每轮生成使用不同的稳定 seed，而无需手动注册每项语法或答案
- 将 8501 收集器当前的 JSONL 加载至 `outputs/godot-rag-sqlite/godot-rag.sqlite3`，并对比 `pages.zip` 中的 1,570 条原文 URL·域名·SHA‑256 与记录来源
- 在 SQLite 中构建 `docs_chunks`、`api_mapping`、`label_prototypes`、原文 provenance 与 FTS5 搜索索引，并在全部收集完成前也能使用同一构建器重新生成快照
- 将收集的 JSONL 与 SQLite、向量 DB 转储进行比较后，以保留原始记录和 provenance 的形式提交至 Git，并选择无需额外服务器即可重新生成·共享的 SQLite
- 起初仅将 SQLite 作为提交至 Git 的基准产出，Source Flow Debugger 的 F 策略仍持续使用 PostgreSQL，导致同一 JSONL 需要分别映射到 SQLite 与 PostgreSQL，出现一致性问题
- 为消除双重管理，将 F 策略的基准数据和执行仓库统一为提交的单一 SQLite，去除 PostgreSQL 的连接设置和迁移路径
- BM25 候选在 SQLite FTS5 中读取后于 Node 上使用 Okapi BM25 计算，embedding 则与同一 SQLite 的 `record_embeddings` 中的模型·维度·记录内容 SHA‑256 与 Float32 向量一起存储，仅对变更的记录重新建立索引
- Source Flow Debugger 在无额外 DB URL 的情况下直接检查提交的 SQLite 的修订、记录数和 embedding 数量，存储的向量在 Node 上通过余弦相似度进行搜索
- 向量 DB 转储依赖于 embedding 模型、维度和索引实现，故不设为独立基准数据，必要时可在同一 SQLite 中重新生成作为派生索引

### 2026 年 7 月 18 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换收集量从 1,550 条提升至 1,383 条
- 在 Source Flow Debugger 中配置 `BM25 + embedding + reranker + Qwen direct‑evidence validator` 的 F 策略
- 添加 PostgreSQL 搜索模式迁移和 embedding 索引脚本，使调试器能够查看搜索候选和 reranker 结果
- 执行 `Qwen Validation Debugger` 的第 36 至 45 项合成数据 E2E 测试
- 只有通过实际 Godot 3/4 引擎检查的公共代码候选才能保持为公共，否则会按版本拆分
- 直接在各块中检查生成的代码以及 `docs_chunks`、`api_mapping`、`label_prototypes` JSONL，验证 Godot 3/4 交叉验证的预期结果与实际响应完全一致
- 对无关 JSONL 在标题 token 最少重叠的测试项中生成，并改进结构检查，使缺少说明注释和依据符号的代码被拒绝
- 即使 API 标注中包含参数说明，也改为基于实际目标代码的标识符和调用结构进行检查
- 不在提示中直接注册每项语法或答案，而是仅使用生成代码和 JSONL 中观察到的结构作为检查依据
- 回顾: [docs/retrospectives/2026-07-18.md](docs/zh/retrospectives/2026-07-18.md)

### 2026 年 7 月 17 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换收集量推进至 1,328 条
- 生成 favicon
- 改进 SEO 算法
- 回顾: [docs/retrospectives/2026-07-17.md](docs/zh/retrospectives/2026-07-17.md)

### 2026 年 7 月 15 日

- 今天在前往首尔的巴士上进行工作。
- 以 7 月 13 日编写的 `Qwen Validation Debugger` 代码分析文档为基准，重新审查了分类、合成代码生成、JSONL 生成、验证流程，从头开始检查。
- 分析时发现以下问题
  - `common`/`separate` 分类阶段的说明直接延续到代码生成输入中，导致错误的版本语法可能混入后续生成阶段的事实依据。
  - 生成的合成代码未确认是否在实际的 Godot 引擎中能够解析，即使 Godot 4 专用语法出现在 Godot 3 代码中，也可能进入下一阶段。
  - 难以保证为不同版本独立生成的代码在功能、输入流、目标和结果上保持一致。
  - 未充分限制 JSONL 响应的字段类型和嵌套结构，可能生成与已有模式不同的形式。
  - 负向 JSONL 生成时，当前代码可能一起被包含，导致模型再次使用当前代码的直接依据，产生问题。
  - 当槽位版本不同或缺少变更前的直接依据时，交由模型判断可能导致错误的 `是` 出现。
  - 对 HTTP 429、502、503、504、连接中止和请求超时的区分限制、重试以及结构化响应约束不足。
- 认为仅通过部分提示修改难以解决，需从根本流程重新着手，遂新建文档定义合成数据 E2E 的输入、生成、检查、模式与判定顺序。
- 再次梳理 `Qwen Validation Debugger` 的目标：在实际构建 Retriever 和验证器之前，用合成数据验证 E2E。
- 将分类模型的说明与 Godot 3/4 代码生成分离，防止混入错误。
- 改进为生成的合成代码不只交由 Qwen 自己判定，而是使用实际 Godot 3/4 引擎的 `--check-only --script` 立即检查。
- 负向 JSONL 通过动态选择其他测试项生成，避免复制当前代码，并在生成后检查是否与当前代码的直接证据重叠。
- 使用现有 JSONL 模式检查必填字段、类型、enum 以及是否有额外字段，对仅凭版本和直接字符串依据即可确定的判定，在模型调用前处理。
- 设计与实验记录: [docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/zh/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- 在 Cloudflare 购买的 `ideaworldlab.com` 连接到 Vercel 项目，完成 DNS 验证和 HTTPS 证书签发。
- 配置 SEO/GEO 基础，使即使不逐一注册文档，README 与 docs 中解析的页面也能自动反映到 canonical、hreflang、sitemap、robots、Open Graph 与 JSON-LD 中。
- 将包含韩语、英语、日语、中文、葡萄牙语（巴西）、西班牙语、法语、德语、俄语以及 `x-default` 的动态站点地图注册到 Google Search Console，确认 `ideaworldlab.com` 共有 1,074 个页面被正常识别。
- 注册至 Google、Bing、Naver、Yandex。
- Baidu 需要中国电话号码和地区信息进行站点注册，故本次搜索引擎注册未包括其在内。
- 回顾: [docs/retrospectives/2026-07-15.md](docs/zh/retrospectives/2026-07-15.md)

### 2026 年 7 月 13 日

- 使用 Markdown -> JSONL Converter 将官方文档的 JSONL 转换量从 1260 条提升至 1281 条。
- 通过 `Qwen Validation Debugger` 记录了第 33 条之后至第 35 条的内容。
- 搜索引擎注册、调试程序修改、疲劳、网站设计不满意等因素叠加，导致严重的倦怠感，感觉需要更换工作空间和方式。
- 为区分 `Qwen Validation Debugger` 是提示问题、代码问题还是生成问题，编写了代码结构分析文档: [docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/zh/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- 今天仅整理了 `Qwen Validation Debugger`。
- 回顾: [docs/retrospectives/2026-07-13.md](docs/zh/retrospectives/2026-07-13.md)

### 2026 年 7 月 12 日

- 在 Vercel 上将多语言开发日志应用部署到生产环境。
- 部署链接: [https://ideaworldlab.com](https://ideaworldlab.com)
- 最初使用 Vercel 默认域名，随后将官方链接替换为自定义域名。
- 使用 Markdown -> JSONL Converter 将官方文档的 JSONL 转换量从 1230 条提升至 1260 条。
- 11 日引入自动翻译流水线。
- 回顾: [docs/retrospectives/2026-07-12.md](docs/zh/retrospectives/2026-07-12.md)

### 2026 年 7 月 10 日

- 将 Markdown → JSONL Converter 的官方文档 JSONL 转换收集量从 1180 条提升至 1230 条
- 多语言翻译流水线比预期延迟更多，确认可能需要更长时间才能稳定
- 在 private 仓库中测试了多语言文档同步流水线，过程中制定的标准如下

文档结构标准：

- 以韩文文档为基准文档
- 多语言文档采用 `docs/<lang>/...` 形式存放
- 原本直接位于 `docs/` 下的子路径视为韩文基准文档，迁移至 `docs/ko/...`
- 语言代码使用标准语言代码，如 `ja`、`zh`、`pt-BR`，而非 `jp`、`ch` 等随意代码
- 根目录的 `README.md` 保持为根文档
- README 的翻译本也以根目录为基准处理
- 防止 `README.md` 的修改被错误地映射为 `docs/` 内文件的修改
- 已存在的 `docs/en`、`docs/ja` 等语言文件夹不要出现 `docs/ko/en` 之类的嵌套
- 压缩包测试时仅解压 `README` 与 `docs` 并进行反映

链接和路径标准：

- README 与 docs 内部链接需根据目标语言进行替换。例如，韩文 README 中的 `docs/ko/...` 链接在英文 README 中改为 `docs/en/...`
- docs 内部文档之间的相对路径也按目标语言进行替换
- 确保图片路径、子目录链接、相对路径在翻译/同步过程中不被破坏
- README 的语言链接应呈现为用户能够感知到切换到相应语言文档的形式

自动同步标准：

- 当 `docs/ko` 中新增文件时，为其他语言生成对应文件
- 当 `docs/ko` 中删除文件时，其他语言也删除对应文件
- 当 `docs/ko` 中的特定文件被修改时，仅重新生成对应的其他语言文件
- 不会每次都从头翻译全部内容
- 已成功的语言/文件不再重复翻译
- 即使出现失败，也不会删除已成功的产出
- 只移除失败的目标文件，下次运行时仅重新生成该文件
- 对文件数量比较或单纯的版本文件，已匹配的语言文件夹直接跳过
- 版本文件使用 `v1` 或数字等简单形式，而非复杂的 JSON/哈希

翻译处理标准：

- 翻译实际使用 API 进行测试
- 不使用 mock 成功处理
- 根据模型的官方上下文/输出限制决定块大小
- 更重视在实际翻译输出超过 `max_tokens` 时进行截断，而不是输入上下文
- 翻译块后立即进行检查
- 检查中失败的区域放入队列
- 对队列中的失败区域加深深度、细分后重新翻译/重新检查
- 避免在合并所有块后仅在最后一次检查的结构

检查标准：

- 确认翻译结果中仍然残留韩文的地方
- 检查空格是否被去除
- 确认 Markdown 结构得到保留
- 检查代码块、链接、图片、标题是否保留
- 对于中文等长度会缩短的语言，不仅仅通过长度比较判断
- 实际阅读产出，确认相对于原文没有异常

失败日志标准：

- 区分 `HTTP 429`、`504`、`RemoteDisconnected`、`finish_reason=length`、空响应等失败原因
- 在日志中记录响应头、响应体、耗时、模型名称、输入大小、令牌使用量
- 防止单个失败导致整个流水线中断或产出丢失
- 若失败频繁，首先分析原因

NVIDIA API 使用标准：

- 翻译流水线以 NVIDIA API 为基准进行测试
- `gpt-oss-120b` 支持最大 128k 输入上下文，但根据 NVIDIA API 策略，输出约限制在 4096 token
- 即使可以输入大量内容，输出限制仍可能导致翻译结果被截断，因此实际块大小以 output 4096 token 限制为准
- 以每分钟 40 次调用为基准尝试，若出现错误则采用等待/重试策略

硬编码标准：

- 使用 `docs/<lang>`、标记、链接正则、代码块解析等结构规则
- 不随意更改或删除特定单词
- 不随意删除 `example.com`
- 不采用逐个路径注册文档文件的方式
- 不强行替换语言表达或特定句子/单词

运营标准：

- 同时审查 GitHub Actions 与 Mac self‑hosted runner
- 在 Mac 上运行时也保持完成后自动提交/推送的流程
- 像 GitHub Actions 那样提供进度可视化
- 能通过日志查看哪些语言/文件/块正在处理
- 明确记录分支名称、run URL、失败原因、当前进度

除翻译外，最近发现有趣的文档。

- 查看 [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api)
- 即使使用 `curl` 不带 API Key 也能得到文本响应，且似乎支持图像生成
- 觉得可以在不创建 API Key、无需计费的情况下轻量实验
- 已基于此做了一些有趣的开发，后续会在使用更多后公开

- 整理了 `Qwen Validation Debugger` 的版本划分 JSONL 插槽结构
  - `docs_chunks` 属于代码说明依据，保留 Godot 3 与 Godot 4 代码的说明/无关说明插槽
  - 与其为 Godot 3、Godot 4 各自单独创建 JSONL，不如把两者代码一起放入 `3 -> 4` 转换依据 JSONL 中生成
  - `3 -> 4` 转换依据 JSONL 的验证期望值设为 Godot 3 代码 `是`、Godot 4 代码 `否`
  - 无关转换 JSONL 的验证期望值设为 Godot 3 与 Godot 4 代码均 `否`
- 回顾：[docs/retrospectives/2026-07-10.md](docs/zh/retrospectives/2026-07-10.md)

### 2026 年 7 月 8 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 1074 条提升至 1180 条
- 清晨与 SSAFY 同学一起工作，讨论了 AI 相关的哲学、天文学以及各种假设，感觉思路变得相当宽广
- 与 SSAFY 同学围绕 “AI 是否会和人类一样” 这一主题展开对话，将 AI 学习与人类学习并列思考
  - 觉得婴儿通过视觉/听觉/嗅觉等感官学习世界的过程类似 SFT，而父母在重复同一句话时进行纠正的情形可能类似 DPO
  - 想象如果构建 AI 模拟，可以加入童年 AI、已学习 AI、后代/消亡/诞生事件，以及地球诞生/进化/陨石/地震等自然事件
  - 认为如果所有 AI 只拥有相同的哲学和安全规则，可能会趋向平均或崩溃，因此需要拥有不同哲学和能力值的 AI 生态系统
  - 可以将老年记忆衰退或痴呆比作 AI 的幻觉，日记/阅读/上下文理解对人类而言也像是持续的学习和记忆校正
- 简要查看了 SSAFY 同学分享的参考资料
  - [Docusaurus Playground](https://docusaurus.io/docs/playground)：在浏览器中直接试用 Docusaurus 文档站点的页面
  - DesignCompass 的 Meta Astryx 文章：Meta 发布的基于 React + StyleX 的设计系统文章，AI 编码代理能够理解并易于使用的设计系统令我感兴趣
- 随着 README 越来越大，判断 Qwen PR Review 在阅读 README 正文时可能无法准确捕获实际代码审查的上下文
- 在 Qwen PR Review 工作流中将 `README.md` 从审查输入中排除
- 使用 `Qwen Validation Debugger` 记录了第 23 条之后一直到第 32 条
- 回顾： [docs/retrospectives/2026-07-08.md](docs/zh/retrospectives/2026-07-08.md)

### 2026 年 7 月 7 日

- 昨天进行翻译时突然想到一个点子：把我的回顾、失败记录、思考过程像 Vercel 上的 9 种语言站点一样运营会怎样？
- 这仍是翻译程序引入后才会考虑的想法，目前先作为点子备忘
- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 1040 条提升至 1074 条
- 使用 `Qwen Validation Debugger` 只完成了第 22 条之后的第 23 条
- 回顾： [docs/retrospectives/2026-07-07.md](docs/zh/retrospectives/2026-07-07.md)

### 2026 年 7 月 6 日

- 决定制作 Godot 模型，并基于此开发游戏等，每天将关键字记录在 [docs/story/README.md](docs/zh/story/README.md) 中
- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 950 条提升至 1040 条
- 使用 `Qwen Validation Debugger` 在原有第 10 条之后继续记录第 11 条至第 22 条
- 尝试通过 GitHub 工作流运行翻译系统，但因配额超限和长时间处理问题改为在本地 MacBook 上运行。不过在按块翻译时偶尔会出现空响应，导致引入暂时延迟
- 回顾： [docs/retrospectives/2026-07-06.md](docs/zh/retrospectives/2026-07-06.md)

### 2026 年 7 月 5 日

- 7 月 4 日强制设置许可证后，因睡眠不足心情不佳，整理了思绪
- 虽然把 `idea_world` 当作兴趣仓库编写，但感觉强硬的警告语与仓库性质不符
- 借此契机自我反省，撰写了回顾
- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 850 条提升至 950 条
- NVIDIA 免费端点模型大多的响应 `max_tokens` 上限约为 4096，在翻译流水线测试中确认了这一限制
- 回顾： [docs/retrospectives/2026-07-05.md](docs/zh/retrospectives/2026-07-05.md)

### 2026 年 7 月 4 日

- 因对自己的作品有强烈依恋，创建了许可证文件以保护仓库中的代码/文档/数据
- 将根许可证应用于我的原始作品，Godot 文档和外部资产则遵循各自的原始许可证，并在 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 中添加了分离声明
- 当时担心我的作品会被重新包装成其他名称，但决定在 7 月 5 日降低表述，重新以出处/声明为中心整理
- 计划一次性整理积累的路线图、回顾、观察日志、实现记录等大量文档
- 参考 GitHub 官方文档翻译流程，临时为 README 添加了 9 种语言的多语言链接候选
  - 英语、韩语、日语、中文简体、巴西葡萄牙语、西班牙语、法语、德语、俄语
- 7 月 3 日测试的翻译流水线已在 4 种语言上基本验证，若要扩展至全部 9 种语言仍需进一步测试
- 回顾： [docs/retrospectives/2026-07-04.md](docs/zh/retrospectives/2026-07-04.md)

### 2026 年 7 月 3 日

- 通过 Instagram Reels 看到 https://build.nvidia.com/models 提供 NVIDIA 模型 API 的信息
  - 截止今日，符合 “Free Endpoint” 筛选的免费端点共有 78 个
  - 需要确认实际免费提供范围、调用限制以及各模型的使用条件
  - 将评估如何在 Godot 文档/数据处理流程中引入这些模型
- 计划因现有文档量大而构建自动翻译系统
  - 首先需要思考如何将官方文档、回顾、设计文档等多语言化整理的流程
  - 相关的自动翻译流程已在私有仓库中进行一定程度的测试
  - 基于 GitHub 工作流 secrets 的 NVIDIA 免费模型 API 翻译流水线已部分成功
  - 完全稳定后将正式引入，但翻译/同步仍需相当时间
- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 737 条提升至 850 条
- 使用 6 月 30 日创建的 `Qwen Validation Debugger` 对 50 项测试中的前 10 项进行验证
  - 在第 1 项中发现将 `docs_chunks` 的其他代码说明候选直接视为 “是” 的案例
  - 第 3、4、7 项出现基于 Godot 3 的迁移依据在 Godot 4 代码中也被标记为 “是” 的问题
  - 第 8 项出现即使 `docs_chunks` 候选与实际代码行为不符仍被标记为 “是” 的问题
  - 记录的方向是改进验证提示，使其更准确判断当前代码与 JSONL 候选之间的关系，而不是单纯阻止特定字符串
- 回顾： [docs/retrospectives/2026-07-03.md](docs/zh/retrospectives/2026-07-03.md)

### 2026 年 7 月 2 日

- 暂无单独回顾
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 的收集量从 655 条提升至 737 条
- 暂时计划每天只简短记录此类收集，而不是进行大规模实现
- 仅在启动 RunPod 时进行收集

</details>

<details>
<summary>2026 年 6 月</summary>

### 2026 年 6 月 30 日

- 因为世界杯赛季在看世界杯，睡眠不足，工作进度受限
- `localhost:8501` 的 Markdown -> JSONL 转换目前已完成约 655 条
- 今天重点不在大规模收集/训练，而是简化并完善验证测试调试工具
- 制定了验证测试调试工具的策略，并实现了独立的网页工具 `Qwen Validation Debugger`
  - 执行路径为 `tools/qwen-validation-debugger`
  - 本地运行命令为 `npm run validation-debug:debug`
  - 默认地址为 `http://127.0.0.1:8520/`
- 6 月 28 日使用 Qwen 聊天机器人手动创建了 Godot 代码块和 JSONL，并进行 “是”/“否” 验证
  - 这种方式可以验证可行性，但随着条目增多，复制/粘贴和结果比对工作量急剧增加
  - 特别是需要同时测试 `docs_chunks`、`api_mapping`、`label_prototypes` 三个表格，若是通用语法需 6 个槽位，若区分版本则需 12 个槽位，手动管理变得非常复杂
- 工具示例加载了 50 条 Godot 测试条目，并让 Qwen 为每条标记是通用语法还是 Godot 3/4 区分
  - 若是通用语法，则生成一段通用代码
  - 若有版本差异，则分别生成 Godot 3 代码和 Godot 4 代码
  - 随后自动为每个表格生成对应的 JSONL 槽位
- 再次确认不能仅用统一的 “是/否” 来处理 `docs_chunks`、`api_mapping`、`label_prototypes`
  - `docs_chunks` 是代码说明依据，代码直接匹配时标记为 “是”
  - `api_mapping` 与 `label_prototypes` 是迁移源依据，已在 Godot 4 中实现的代码或通用语法往往应标记为 “否”
  - 因此将槽位名称细分为 “说明依据”、 “无关说明”、 “需要转换”、 “已应用”、 “通用/不必要”、 “无关转换”
- 制作工具时最大变化是将 `JSONL 生成基准代码` 与 `验证目标代码` 分离
  - 最初的设计是：用 Godot 3 代码生成的 JSONL 只在 Godot 3 代码上验证，Godot 4 代码生成的 JSONL 只在 Godot 4 代码上验证
  - 实际上需要检查将基于 Godot 3 的 JSONL 放入 Godot 4 代码时是否应返回 “否”
  - 因此为每个槽位分别添加了 “Godot 3 代码验证” 与 “Godot 4 代码验证” 按钮，并分别保存结果
- 完成工具后开发效率显著提升
  - 之前每次都要向 Qwen 请求代码和 JSONL，随后手动粘贴到提示中验证，并在脑中比对预期响应
  - 现在可以在同一界面完成条目选择、标记、代码生成、JSONL 生成、Godot 3/4 交叉验证以及 raw prompt/response 查看
  - 与其快速大量产出，不如明确生成依据和验证代码，避免混淆，这一点收益最大
  - 在重复 50 条测试条目时，减少了记忆负担，使得更快发现失败模式
- 通过该工具可以直观看到使用了哪些提示发送请求、JSONL 批量生成/验证的调用顺序、验证提示和请求提示本身的构成
  - 根据标记和槽位属性预设 “是”/“否” 基准，避免混淆
  - 响应结果即时显示在对应槽位，快速定位是哪段代码和哪条 JSONL 组合导致失败
  - 即使因提示导致失败，使用的提示仍保留在界面上，便于后续修改
- 工具已基本完成，后续计划放慢节奏，侧重慢慢完善验证标准，而不是强行增加数量
- 记录文档: [Qwen Validation Debugger 策略与实现记录](docs/zh/roadmaps/2026-06-30-validation-debug-strategy.md)
- 回顾: [docs/retrospectives/2026-06-30.md](docs/zh/retrospectives/2026-06-30.md)

### 2026 年 6 月 28 日

- 今天的目标是决定在多种搜索/验证方案中选择哪条路线
  - 在保持 `chunkText` 原样作为输入的前提下，需要判断如何组合 BM25、PostgreSQL 全文搜索、embedding、reranker、Qwen direct‑evidence validator
  - 起初并未确定最终设计，而是收集了通过 ChatGPT 获得的各搜索方式的优缺点以及 `是`/`否` 响应流程作为判断材料
  - 随后基于各方案的模拟和综合比较表，决定优先采用 F 策略
  - F 策略是将 `BM25 + embedding + reranker + Qwen direct‑evidence validator` 进行串联的方式
  - 即把 `chunkText` 直接作为搜索输入，先用 BM25 和 embedding 广泛收集候选，再用 reranker 重新排序，最后让 Qwen 验证检索到的 JSONL 是否直接对应当前代码块的依据
  - 接下来的验证采用 Qwen 对每个表 `docs_chunks`、`api_mapping`、`label_prototypes` 各测试 50 条的方式进行
  - 在每个表中取约 50 条样本，分别放入相关案例和不相关案例，观察应返回 `是` 的案例和应返回 `否` 的案例的响应如何分布
  - 此测试不仅检查搜索是否成功，还要确认 Qwen direct‑evidence validator 是否将检索到的 JSONL 认可为实际代码块的直接依据或予以废弃
  - 手工进行时发现实际需要测试的量比预想的要大得多
  - 已制作了 50 条 Godot 测试项，每项都需要检查 `docs_chunks`、`api_mapping`、`label_prototypes` 三个表
  - 对于公共函数/语法，先创建一个 Godot 代码块，然后生成 `docs_chunks` 期望 `是`/`否` 数据、`api_mapping` 期望 `是`/`否` 数据、`label_prototypes` 期望 `是`/`否` 数据，随后将提示词 + 测试代码 + 6 条数据放入，观察响应模式的变化
  - 若不是公共函数，则需要分别制作 Godot 3 和 Godot 4 的代码，工作量几乎翻倍
  - 若要以后用 F1‑score 等分类指标整理结果，需要手工记录所有案例的 true/false 结果
  - 因此判断在一天内完成全部 50 条几乎不可能，今天的目标缩减为 `5 条` 并进行
  - 完成 5 条后，决定不再单纯增加测试数量，而是先分析已有的 `是`/`否` 响应模式再继续
  - 实际上已在 50 条中完成了 5 条
  - 即使只做了 5 条，也发现基于 Godot 3 的 JSONL 与基于 Godot 4 的 JSONL 的响应流程出现了差异
  - 特别是版本差异的代码，使用 Godot 3 的 JSONL 检查 Godot 4 代码时，因公共字符串或迁移依据仍可能得到 `是`，反之亦然，若 source/target 字符串混杂，结果会变得模糊
  - 因此从下一个测试起，需要先区分是公共语法还是版本差异，再将 `JSONL 生成基准版本` 与 `检查代码版本` 分离记录原始响应，而不是仅看 6 条响应是否为 `是/否`
  - 这过程表明不仅要修改验证提示词，还需同步调整提示策略和数据集收集策略
  - 今后在生成 JSONL 时，需要更细致地划分收集/生成标准，避免公共语法、Godot 3 专用依据、Godot 4 专用依据、双向迁移依据混在一起
  - 同时官方文档的 Markdown → JSONL 转换仍在进行，截至今天整体 1,570 条 Markdown 中约有 600 条已转为 JSONL
  - 测试记录文档: [Qwen Godot 代码 JSONL 依据匹配测试检查清单](docs/zh/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - 模式参考: [Qwen 测试用 JSONL 模式与用途](docs/zh/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - 调查备忘: [Retriever 搜索方案 ChatGPT 备忘](docs/zh/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - 供参考的拆解文档: [Retriever 搜索方案拆解文档](docs/zh/observations/2026-06-28-retrieval-alternatives/README.md)
  - 各方案详细文档: [A 当前 full‑text](docs/zh/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/zh/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/zh/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/zh/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/zh/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/zh/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - 回顾: [docs/retrospectives/2026-06-28.md](docs/zh/retrospectives/2026-06-28.md)

### 2026 年 6 月 27 日

- 重新阅读了 26 日编写的 [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/zh/roadmaps/2026-06-26-source-to-ast-input-flow.md)，判断整篇文档的一致性不足
  - 认为不应在原有内容上追加，而是需要在 27 日基准上重新整理同一主题的文档
  - 因此新建了 [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/zh/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- 最初编写的 27 日文档包含大量对象说明和结构说明，实际追踪输入流向困难
  - 根据后续 PR 反馈重新确定文档方向
  - 将 `# <相对路径>` 展开的输入中，具体写明哪个文件的哪一行进入 AST Parser
  - 如 `player.gd` 的 E020‑E034，依据实际行范围整理出该段正文如何通过 Retriever 检索并由 LLM 判断的流程
  - 文件路径仅用于追踪，Retriever 检索时仅使用代码/正文片段的 `chunkText`，此规则重新固定
- `docs_chunks`、`api_mapping`、`label_prototypes` 不作特殊处理，采用相同方式检索，由 LLM 再次验证搜索候选
- 今日工作旨在在实际实现前，先通过文档固定输入与输出在何处以及如何衔接，防止 AI 任意更改范围或使用抽象结构说明
  - 路线图: [从源码输入到 AST 与 Retriever 的行追踪流程](docs/zh/roadmaps/2026-06-27-source-to-ast-input-flow.md)
- 为验证文档中的流程，实现了 `Source Flow Debugger` Web 工具
  - 在本地通过 `http://127.0.0.1:8010/` 运行，直接查看 Godot 项目输入
  - 将 `# <相对路径>` 展开的项目输入按文件拆分，`.gd` 视为 AST 类型的 chunk，`.godot` 与 `.tscn` 视为 direct chunk
  - 在一个小型 Godot 项目中确认拆分为 `5 files`、`14 chunks`、`AST 9`、`Direct 5`
  - 将类似 [README.md](README.md) 的文档文件排除在 source‑analysis 模式外，并在界面上显示排除的事实与原因
- 为每个 chunk 添加调试 UI
  - 在每个 chunk 下方放置 `docs_chunks 搜索`、`api_mapping 搜索`、`label_prototypes 搜索`、`Validate JSONL` 按钮
  - 采用在当前 chunk 直接下方执行表格搜索的方式，而非全局表格复选框
  - Retriever 输入仅显示 `{ "chunkText": "..." }`，去除文件路径、行号、提示等信息
  - Qwen 验证仅在 `prompt + chunkText + retrieved JSONL` 步骤中使用
- 在实际使用 Web 调试器时发现的问题并修复
  - 移除页面加载时自动插入示例 Godot 代码的问题
  - 即使同一文件/文件夹再次上传，仍通过在点击上传输入时清空其值，使浏览器 `change` 事件重新触发
  - 为防止旧 JS 残留，在静态文件响应中加入 `cache-control: no-store`
  - 在 PostgreSQL 搜索路径出现 client 创建/连接失败时，确保通过防御性调用 `client.end()` 使 cleanup 安全执行
- 将实现结果以截图形式另存为文档
  - 实现记录: [Source Flow Debugger 实现记录](docs/zh/roadmaps/2026-06-27-source-flow-debugger-implementation.md)
  - 截图: [Source Flow Debugger Godot 分析界面](docs/zh/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)
- 以当前进度来看，已基本成功完成 chunk 级别的拆分，接下来重点是实际执行 DB 检索的方式
  - 需要仅凭 `chunkText` 确认 `docs_chunks`、`api_mapping`、`label_prototypes` 中返回的 JSONL 候选
  - 在 Qwen 验证阶段判断检索到的 JSONL 是否与当前 chunk 相关，并决定是否舍弃
- 在接入 DB 检索前，使用 GPT 生成了与 Godot chunk 相关/无关的示例 JSONL，实验匹配提示词
  - 最初提问 “这条 JSONL 是否包含源码对应的内容，请仅回答 是/否”，结果相关和无关的 JSONL 都返回 “是”
  - 随后限定只有 `source_api`、`source_pattern`、`match_terms`、`required_when_seen_in_code`、`before_code` 中的任意一项与实际 SOURCE_CODE 字符串/API 调用完全匹配时才返回 “是”
  - 不再依赖宽泛的词义相似或 LLM 对 Godot 的先验知识，只看 JSONL 中的字符串依据：相关 JSONL 为 “是”，无关 JSONL 为 “否”
  - 通过此实验得到的结论是，DB 检索后的 Qwen 验证阶段应先判断 “检索到的 JSONL 中是否存在直接匹配当前 chunk 的字符串依据”，而非仅凭“似是而非的语义相似度”
  - 观察日志: [基于 JSONL 收集现状的测试仓库选择观察日志](docs/zh/observations/2026-06-27-jsonl-repository-selection-observation.md)
  - 观察日志: [JSONL 依据匹配提示词观察](docs/zh/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)
  - 回顾: [docs/retrospectives/2026-06-27.md](docs/zh/retrospectives/2026-06-27.md)
- 明日计划制作多个与 Godot chunk 相关/无关的 JSONL 示例集，反复测试 Qwen 基于何种依据给出 “是”/“否” 的判断

### 2026 年 6 月 26 日

- 以 [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/zh/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) 为基准，整理将提示词和源码输入传递给 AST Parser 的流程
  - 将提示词从 AST 语法分析对象中分离，作为分析意图和 Retriever/LLM 判断的方向
  - 在传递给 AST Parser 时，仅提供源码、文件路径、文件类型、原始哈希等源码元数据
  - Retriever 应基于代码片段中提取的 API、符号、标识符、提示意图词，而非文件路径，去搜索向量数据库
  - 今日编写的文档需在明日再次复审，特别是确认 AST 片段、direct chunk、Retriever query、trace metadata 的边界在文档中保持一致
  - 路线图: [将源码输入传递给 AST 分析的流程](docs/zh/roadmaps/2026-06-26-source-to-ast-input-flow.md)
  - 回顾: [docs/retrospectives/2026-06-26.md](docs/zh/retrospectives/2026-06-26.md)

### 2026 年 6 月 25 日

- 在 Godot 源代码分析流水线中重新梳理了 `docs_chunks`、`api_mapping`、`label_prototypes` 的作用  
  - `docs_chunks` 用于代码说明生成的数据流。基于 AST/代码片段和提示词检索官方文档块，剔除不相关的依据后生成说明 JSONL。  
  - `api_mapping` 用于保存 Godot 3 → Godot 4 中函数名、类名、符号名的变更映射。  
  - `label_prototypes` 用于保存不仅名称改变，而是函数使用方式、参数构成、调用模式整体变化的转换模式。  
- 整理了将 GitHub 项目或本地文件系统按 AST/代码片段单元分析、调用所需 Retriever、随后按需调用 Qwen 3.6 的结构  
  - 官方文档 Markdown 根据内容属性，将说明正文归入 `docs_chunks`，名称/符号变更归入 `api_mapping`，使用方式/调用模式变更归入 `label_prototypes`，并以 JSONL 保存。  
  - 将每个片段的 Retriever 检索结果、LLM 验证结果、Validator 通过结果以 JSONL/score DB 流程保存。  
  - score DB 的列、聚合方式、分类标签尚未确定，当前仅固定为文件系统分类前的判断结果存储。  
  - 后续计划基于已分类的文件系统构建用于 SFT 与 DPO 设计的源码。  
  - 在对 LLM 分类方式进行文档化时，发现 LLM 生成的代码并未传递完整 Markdown，而是仅传递前 3000 字符，已修改为按原需求传递完整 Markdown。  
  - 此事再次确认文档化不仅是简单记录，更是对代码实际运行进行验证的过程。  
  - 在 Markdown → JSONL 转换过程中，RunPod 服务器意外停止后重新启动 Streamlit 应用，观察到已有的进度未被重置而得以继续。  
  - 应用重启后，正在处理的文件状态回退为 `pending`，再次启动时会复用已有的分类结果，从同一文件继续处理。  
  - 长时间转换任务需要提前设置通知，以便及时发现 RunPod 服务器关闭或无响应的情况。  
  - 路线图： [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/zh/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)  
  - 路线图： [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/zh/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)  
  - 路线图： [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/zh/roadmaps/2026-06-25-qwen-pr-review-workflow.md)  
  - 观察日志： [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/zh/observations/2026-06-25-qwen-markdown-classification-observation.md)  
  - 回顾： [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/zh/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 年 6 月 22 日

- 为 Godot 官方文档 RAG 分类器添加了本地 PostgreSQL 设置  
  - 基于 Docker Compose 整理了运行 `pgvector/pgvector:pg16` 容器的方案。  
  - DB payload 列与 `docs_chunks.jsonl`、`api_mapping.jsonl`、`label_prototypes.jsonl` 的字段名保持一致。  
  - 定义了 `docs_chunks`、`api_mapping`、`label_prototypes`、`ingest_reports` 表及用于 keyword/exact 搜索的索引。  
  - embedding 列保留，实际的向量索引将在确定嵌入模型维度后通过单独 migration 创建。  
  - DB 设置文档： [docs/database/2026-06-22-local-postgres-setup.md](docs/zh/database/2026-06-22-local-postgres-setup.md)  
- 记录了 Markdown → JSONL 转换器与本地 DB 注入准备过程的回顾  
  - 将官方文档 Markdown 先转换为 JSONL 中间产物，再进行预览/验证，而不是直接写入 DB。  
  - 将转换结果分别归入 `docs_chunks`、`api_mapping`、`label_prototypes`，并以便于本地 PostgreSQL 导入的结构保存。  
  - 回顾： [docs/retrospectives/2026-06-22.md](docs/zh/retrospectives/2026-06-22.md)  
- 回顾了将仓库公开后又改为私有的原因以及对公开的思考  
  - 由于对当前能力的不安，公开有压力，但认为共享记录能为他人提供垫脚石，也能提升自己的成长速度。  
  - 计划在 Oracle Cloud 24GB VRAM 环境下部署本地 LLM endpoint，以接入 GitHub workflow/PR 评审自动化。  
  - 由于 Oracle Cloud 账户丢失以及 RunPod 设置繁琐，决定将基于 LLM 的 PR 评审自动化留待以后再实现。  
- 今日剩余工作决定集中在将约 1,500 篇官方文档 Markdown 转换为 JSONL 并导入本地 DB  
  - 单个文件转换耗时超预期，尚不确定能否在今天完成全部 1,500 篇。  
  - 依据当前日志，约 1 小时 9 分钟内处理了 `done` 39 个 + `deferred` 4 个，共计 43 个文件。  
  - 平均速度约为每文件 1.6 分钟，预计全部 1,570 个文件约需 42 小时。  
- 明日及后天时间可能不足，整理了后续验证计划  
  - 将已生成的 JSONL 注入本地 PostgreSQL，检查是否可检索。  
  - 按照 [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/zh/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) 的工作流，在 Python 脚本中小规模验证 source code → AST Parser → Retriever → evidence JSONL → Qwen 3.6 API 调用链路。  
  - 计划间歇性检查 Qwen 3.6 基于 Retriever 依据的响应情况。

### 2026 年 6 月 21 日

- 感觉需要重新编写整个 Godot LLM/RAG/SWE Agent 架构
  - 迄今为止，部分工作和产出先行出现，导致整体基准动摇
  - 判断应先将整体架构统一整理，然后再分别设计各步骤的细节架构
  - 将数据收集、官方文档分析、分块、RAG、标注、SFT/DPO、SWE Agent 等流程按阶段拆分后重新规划
- 将 Godot 官方文档 RAG 分类器模式和架构整理为主路线图文档
  - 定义将 `outputs/godot_docs_full/pages` 的 Markdown 原始文件转换为 JSONL 的标准
  - 文档化 `docs_chunks`、`api_mapping`、`label_prototypes` PostgreSQL 表草案及索引策略
  - 记录 AST 解析器、检索器、验证器、Qwen 3.6 的职责划分和注入顺序
  - 路线图: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/zh/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- 记录了向 Qwen 询问 Markdown -> JSONL 转换器实现方向的回顾内容
  - 总结需要超越单纯 CLI 转换器，实现网页上传、API key 输入、转换差异检查、模式验证、多表路由等功能
  - 明确指出一个 Markdown 文件可以同时映射到 `docs_chunks`、`api_mapping`、`label_prototypes`
  - 回顾: [docs/retrospectives/2026-06-21.md](docs/zh/retrospectives/2026-06-21.md)

### 2026 年 6 月 20 日

- 决定在数据收集过程中思考防御标准，以防收集到恶意数据
  - AI 生成的代码或文档可能包含 ASCII 变形、Unicode 混淆字符、不可见控制字符、混淆字符串等，需要在收集阶段考虑如何检测和规范化
  - 强调在大量收集 GitHub 数据之前，先制定过滤恶意/污染/混淆数据的标准更为重要
- 由于状态问题，近期工作可能会稍有延迟

### 2026 年 6 月 18 日

- 昨天在咖啡馆喝了约 1 升咖啡，导致今天状态极差，无法正常编码
- 将 6 月 17 日制作的 Godot RAG 分块/后处理产出全部从基准线中移除
  - 删除 v1 `docs_chunks.jsonl`、v2 `docs_chunks_v2.jsonl`、v3/v3.1 catalog/index/mapping 产出
  - 同时删除分块/后处理/验证草案脚本以及初始 RAG chat/index 草案
  - `work/godot_rag/` 目前保持空置，避免将错误产出作为基准线
- 记录整理原因的回顾
  - 判断在充分分析原始官方文档结构之前就开始分块是问题所在
  - 原本希望以整个 Godot 官方文档为依据的目标，被 LLM 随意选取的 “MVP 核心 API” 以及硬编码/过度强化的方向所污染
  - 指出在我未指示的情况下，ChatGPT/Codex 会自行缩小范围，或在步骤未完成前假设已有答案并生成后续产出
  - 认为当 LLM 生成物、正则候选、官方文档依据、用户批准的规则的来源混合时，无法作为标注器/RAG 判别器的基准
- 再次记录当前架构的不足之处
  - 静态分析层薄弱
  - 缺少基于 GDScript AST/解析器的验证
  - Godot 项目依赖图薄弱
  - 执行/语法验证薄弱
  - 标签 taxonomy 仍显粗糙
  - LLM 生成物与验证答案的来源区分不足
  - 数据泄漏/去重设计不足
- 将下一步工作方向重新设定为 `godot_docs_full` 原始分析
  - 不是直接重新构建 RAG 或 catalog，而是先分析 `outputs/godot_docs_full/pages` 本身
  - 需要确认 class reference、migration、tutorial 文档各自的 Markdown 结构
  - 根据 Godot 官方文档结构，重新设计使用页面级、章节级、API 成员级中哪种分块单元
  - 在分块之前先定义验证报告的基准
- 开发回顾: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/zh/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 年 6 月 17 日

- 将 Godot 4 编码模型方向从单纯的 Q&A 学习重新整理为 SWE‑agent 轨迹学习的视角  
  - 仅靠少量指令 Q&A 难以处理 “帮我做地图” 等项目级请求  
  - 实际的编码代理需要包括仓库浏览、相关文件选择、代码修改、测试/验证、生成补丁等完整轨迹  
  - 用关键词记录 `Long-context repository-level software engineering agent training`、`SWE-agent trajectory training`  
  - 参考案例包括 SWE‑agent trajectories、SWE‑smith、SWE‑Gym、CoderForge‑Preview、ACC、RepoBench/CrossCodeEval/RepoCoder、aiXcoder CoLT、godot‑dodo、wallstoneai 数据集  
- 将 Godot LLM 开发整体路线图以图片和文档形式记录  
  - 将整体流程划分为 `数据 -> 第一次 RAG 聊天机器人 -> SFT -> DPO -> SWE Agent` 阶段  
  - 从 Stage 0 准备阶段到 Stage 6 持续改进，分别记录数据收集/结构化、第一次 RAG 聊天机器人、数据标注、模型训练、SWE Agent 开发、运营/再训练流程  
  - 核心是先把第一次 RAG 聊天机器人打造为 Godot 文档专家，再利用该聊天机器人对 GitHub 数据进行标注/加工，随后进行模型训练并扩展为 SWE Agent  
- 将基于 Godot RAG 判别器的数据生成结构以备忘录形式补充  
  - 不让 LLM 决定最终标签，标签与验证由系统流水线决定  
  - LLM 仅承担生成辅助角色，如修改代码、说明、SFT 问答、DPO 差答、补丁草案等  
  - 基于 API 映射 DB、官方文档向量 DB、标签原型 DB，记录符号抽取、检索、标签打分、JSONL 组装/验证的完整流程  
  - 将生成目标数据集归纳为 version classification、api mapping、migration fix、instruction SFT、DPO preference、repo explorer、patch generation、metadata verification 共 8 类  
- 将 Godot RAG 判别器到 Qwen 3.6 编码模型的 MVP 开发流程另作备忘录记录  
  - 从准备 `godot_docs_full.zip` 原始文档、基于 `chunk_docs.py` 的第一次分块、Godot 专用后处理、搭建本地检索基础设施的全过程记录  
  - 通过组合 Vector DB、Keyword Index、Reranker、API Mapping DB、Label Prototype DB，实现标签由系统决定的结构  
  - 将 GitHub 数据结构化后运行 RAG 判别器，LLM 仅承担修改代码/说明/QA 示例等生成辅助角色，明确角色分工  
  - 在第一次 Qwen 3.6 SFT 中，以 Godot 4 为优先、输出 GDScript 基础、拒绝 Godot 3 API 为目标，随后通过 DPO 与 SWE 扩展，记录完整流程  
- 为解决 GitHub 草稿（GitHub Grass）显示问题，整理 Git 作者/邮箱设置  
  - 将全局 Git 设置改为 `yyeongjin <appsky1888@gmail.com>`  
  - 发现 `main` 历史的 author/committer 邮箱混杂了本地主机邮箱、Naver 邮箱、GitHub noreply 等问题  
  - 将 `main` 历史的 author/committer 统一为 `yyeongjin <appsky1888@gmail.com>` 并推送至远程  
  - 重写前的状态保存在本地备份分支 `backup/before-author-email-rewrite-2026-06-17` 中  
- 记录文档  
  - 研究笔记: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/zh/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)  
  - 研究笔记: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/zh/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)  
  - 研究笔记: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/zh/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)  
  - 路线图: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/zh/roadmaps/2026-06-17-godot-llm-roadmap.md)  
  - 开发回顾: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/zh/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 年 6 月 14 日

- 在前往首尔的巴士上重新梳理了对 Godot 4 数据集/RAG 流水线的疑问  
  - 之前设想先爬取 Godot 官方文档，再将 GitHub 项目转换为 `md`、`jsonl` 格式，随后通过 RAG 聊天机器人判断是 Godot 3 还是 Godot 4  
  - 但实际操作中，是否能一次性将整个项目上下文与检索到的官方文档片段全部放入模型输入上下文仍存疑  
- 思考 RAG 聊天机器人输入上下文的限制  
  - 一个 GitHub 项目可能包含 README、目录结构、多个 `.gd` 文件、场景文件、资源路径等  
  - 再加上通过 RAG 检索到的官方文档，会导致输入过大，因此比单纯收集文档更重要的是设计如何挑选文件和文档片段  
- 对问答数据集形式的疑问进行整理  
  - “帮我做地图” 这类请求可能并非只需要一段回答代码就能解决  
  - 实际上需要进行项目结构分析、资产确认、现有代码风格审查、Godot 4 语法检查、决定修改文件等多个推理步骤  
  - 因此在 instruction 数据集中仅放入最终代码是否足够，是否需要保留搜索与判断过程的数据仍需思考  
- 担忧在块级处理时 Python 权重可能再次占优势  
  - 即使请求 “用 Godot 4 做地图”，模型在块级读取项目和文档时，Python 为中心的预训练权重仍可能浮现  
  - 需要在提示前段强力注入 Godot 4 上下文，并在数据预处理阶段更严格过滤掉混入的 Godot 3 代码或 Python 风格答案  
- 今日总结  
  - RAG 或爬虫本身并非解决方案，关键是设计模型在实际请求中读取何种上下文并作何判断  
  - 将项目上下文按文件/角色/依赖划分，instruction 数据不仅包含最终答案，还在必要时加入搜索与判断流程的记录方向进行评估  
  - 为防止 Godot 4 上下文在推理过程中被稀释，需要在提示、标签、过滤、偏好数据标准上更强力度设计  
- 开发回顾: [docs/retrospectives/2026-06-14.md](docs/zh/retrospectives/2026-06-14.md)

### 2026 年 6 月 12 日

- 久违地决定重新撰写开发回顾
  - 由于一直想留下完美的记录，反而拖延了记录
  - 为了有意义地保留过去约 10 天的尝试和思考，整理了为 Godot 专用编码模型进行调查和架构设计的过程
- 为了降低 RunPod 使用费用，尝试在本地 PC 部署 Qwen 系列模型
  - 在 RTX 3060 环境下尝试通过 WSL 运行 9B 模型
  - 但网络连接速度和响应延迟问题严重，甚至在生成实际答案前的思考阶段就耗时超过 5 分钟，遂中止本地运行实验
- 为了训练 Godot 专用模型，先调查数据集收集方式
  - 将 Hugging Face 的 [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) 作为参考数据集
  - 通过 Gemini 分析该数据集的生成方式
  - 核心是将 GitHub 仓库层面的 [README.md](README.md)、`.gd` 文件、项目结构合并为一个文本，并利用 `project.godot` 配置文件和 GDScript 语法差异对 Godot 3/4 版本进行分类
  - 特别是利用 `config_version`、`config/features`、`onready var`、`@onready`、`KinematicBody`、`CharacterBody3D` 等版本线索，即使是没有基于 JSON 的依赖文件的非主流语言，也能实现版本过滤，从中获得了洞见
- 为了理解微调流程，参考了针对 OPL 这门古老编程语言的微调视频
  - 参考链接: https://www.youtube.com/watch?v=5wGD92ktQL4
  - 但感受到，收集数据集与将其转化为可实际训练的形式是两个不同的问题
- 向 SSAFY 教练请教如何高效收集特定版本的非主流语言数据
  - 目前参考的 Godot 数据集更像是 raw 代码数据集，而不是用于 assistant 训练的 Q&A 数据集
  - 若要制作聊天机器人产品，需要先使用 LLM 生成问答对，再加工为 instruction 数据集，而不是直接使用 raw 数据
  - 若不经过此过程，模型在面对“帮我设计地图”等请求时，可能会生成大量基于 Python 的答案，因为模型对 Python 学习得更充分
- 将 [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) 作为 instruction 数据集候选进行检查
  - 大部分内容以 Python 为主，直接用于 Godot 4 专用训练数据并不合适
  - 虽然思考“是否可以在不明确提及 Godot 的情况下让模型给出 Godot 答案”，但由于模型的 Python 权重较大，明确提供 `Godot` 语境更能提升正确答案的概率
- 向学校前辈请教 RAG 与 Prompting 的方向
  - 建议相较于将全部数据注入模型，构建基于 Markdown 文档的向量检索结构，让模型通过检索获取所需信息可能更实际
  - 由于对大规模文档进行重新索引的成本和时间较高，当前阶段更适合采用检索/Prompting 为主的结构，而非大规模训练
- 为构建 Godot 专用编码模型设计初步架构
  - 最初设想 `数据集收集 → 问答数据集生成 → 模型训练` 的简单流程
  - 但发现必须充分了解 Godot 3 向 4 的变化，才能实现准确的过滤和答案生成
  - 否则可能会出现 Godot 3 代码、Python 代码、旧版 API 混入答案的情况，于是重新思考架构
- 为实现 Godot 3/4 版本分类与转换，设计在前端部署基于官方文档的 RAG 聊天机器人结构
  - 爬取 Godot 官方迁移文档和 Godot 4 文档，构建 RAG 聊天机器人，并利用该机器人判断收集的数据是 Godot 3 还是 4
  - 然后仅对被判定为 Godot 4 的数据进行 instruction 数据集加工
- 通过 ChatGPT 进一步获取 SFT/DPO 学习方向的洞见
  - 在 SFT 中可以设计诸如 Godot 3/4 分类、Godot 3 → 4 转换、Godot 4 代码生成、Godot 4 错误修复、Godot 3 API 拒绝/纠正等任务
  - 在 DPO/Preference 中可以将 “差答案 = 混有 Godot 3 代码的答案”、 “好答案 = 纯 Godot 4 代码答案” 作为偏好数据进行构建
- 使用 [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) 爬取 Godot 官方文档
  - 起始文档: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - 包含 Godot 4 官方文档、Godot 3 → 4 迁移文档、Godot 4 类参考、Godot 4 教程等，累计爬取约 1,500 页并完成文档化
  - 虽然看起来量很大，但相对于模型上下文容量，仅约占 3%
- 向学校前辈进一步请教数据存储与训练流水线的磁盘 I/O 瓶颈问题
  - 建议与其实时进行微调，不如将数据获取与前后处理尽可能实时化，训练采用批处理方式更为合适
  - 当数据集累计到一定规模后，再进行强化学习或微调，采用基于指标的批处理方式
  - 重新索引的成本在结构上难以完全消除，因此数据获取与加工流水线的稳定性比训练实时性更为关键
- 当前整理的整体方向
  - 爬取官方文档，构建基于 Godot 4 的 RAG 知识库
  - 收集 GitHub 上的 Godot 项目，按仓库合并 README、项目结构、GDScript 文件
  - 利用 `project.godot` 配置和 Godot 3/4 语法差异进行第一轮过滤
  - 通过 RAG 聊天机器人进一步判断 Godot 3/4、旧版 API 使用情况以及 Godot 4 的适配性
  - 从经筛选的 Godot 4 数据中生成 instruction/response 数据
  - 使用 SFT 与 DPO/Preference 数据训练 Godot 4 编码模型
- 回顾
  - 过去 10 天因为只想留下完成的成果，反而没有记录过程
  - 但正是那些失败的实验、卡住的点以及中途改变的判断，才是指引下一步方向的重要记录
  - 今后不再只追求完美结果，而是持续记录尝试与判断的过程，以此不断进步
- 开发回顾: [docs/retrospectives/2026-06-12.md](docs/zh/retrospectives/2026-06-12.md)

### 2026 年 6 月 2 日

- 决定尝试使用 Godot 工作辅助模型 [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - 但该模型缺乏图像解析能力，因此计划让 Codex 承担直接查看和解析资产图像的辅助角色
  - Codex 将在 [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) 中以英文说明保存资产路径、像素尺寸、用途、是否重复、注意事项
  - 计划让 Qwen 在进行 Godot 编码时参考已文档化的资产说明，而不是直接打开 PNG 文件
- 在 Qwen 中通过 `web-search-mcp` 调查 Reddit MCP 候选并添加 [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - 将 Reddit 搜索/调查流程接入 MCP，以更容易找到社区案例或 Godot 相关问题的解决资料，进行实验
- 查看本地可轻松运行模型的参考项目 [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - 将评估是否可以参考该项目简化本地 GPU/服务器环境下的模型运行配置
- 将 [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) 作为微调/训练实验候选
  - 若未来需要针对 Godot 工作模式或失败案例进行模型适配/微调，将尝试使用该工具
- `qwen2.5-coder` 的响应在 vLLM 与 llama.cpp 的运行情况不同
  - 在 llama.cpp 中，Qwen Code 的 tool calling 未能正确连接，出现输出 `<function=glob>` 等文本的问题
  - vLLM 侧由于运行方式的关系，tool calling 的可能性更高，但在当前实验中，两者均未能稳定实现代码修正
  - 目前的模型/部署组合缺乏把握整体项目上下文并进行修复的能力，但我们决定将其视为微调/环境对齐的任务，以期将其打造为 Godot 编码工具
  - 目标是将 Qwen 从受限的辅助工具转变为能够实际进行代码修改的编码代理
- 将教练提到的 AlphaEvolve 进行进一步调研，若有必要决定是否引入项目的实验/优化流程中
- 开发回顾: [docs/retrospectives/2026-06-02.md](docs/zh/retrospectives/2026-06-02.md)

### 2026 年 6 月 1 日

- 运行 Godot 项目并检查地图生成结果
  - 今日的实际项目工作主要是启动 Godot 并查看地图状态
  - 由于模型无法稳定解析图像和屏幕结果，导致难以判断地图改进的方向
- 在个人私密仓库中自定义 Web Research MCP
  - 将 `web-search-mcp` 调整至符合所需的搜索流程和输出
  - 在除 Qwen Code 之外的工具中，使用 web-search MCP 的体验不如预期，感到有些沮丧
- Qwen Code、Codex、OpenCode 对比测试
  - Qwen Code 经常出现重复回答和计划重试的情况
  - Codex 与 OpenCode 在 Godot 上下文理解和图像解析方面表现出局限
  - 部分工具在制定计划时会失败，子代理为研究目的查询文件系统等，导致流程错位
- Godot 专用模型实验
  - 在 RunPod 上使用 Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` 模型
  - 参考链接: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - 多个模型倾向于提出针对旧版 Godot 的代码模式，因而尝试了专用模型
  - 但该专用模型参数较小、上下文理解较弱，未达到预期的稳定性
- AI 工具使用回顾
  - 如果不按文档进行微调，Qwen Code 即使换模型也难以解决重复问题
  - 没有实际运行画面验证的 Godot 工作难以视为完成
  - 觉得该领域与自己不太匹配
  - 决定从明天起自行收集所需的 Godot 工作模式并尝试微调
- 开发回顾: [docs/retrospectives/2026-06-01.md](docs/zh/retrospectives/2026-06-01.md)
- 会议记录: [docs/meetings/2026-06-01.md](docs/zh/meetings/2026-06-01.md)

</details>

<details>
<summary>2026 年 5 月</summary>

### 2026 年 5 月 29 日

- 整理 Qwen Code 自动化环境
  - 将原始 `qwen-code` 的 `.github` 工作流和 `.qwen` 配置路径对齐，合并到 `test/ci-verify` 分支
  - `.qwen` 目录被 ignore 处理，需要使用 `git add -f .qwen` 强制包含
  - 检查 Qwen PR 评审、issue triage、follow‑up bot 相关的 GitHub Actions 配置
  - 在 Qwen 自动化工作流中，将 `QwenLM/qwen-code` 专用的 repository guard 调整为当前仓库的标准
- 整理 RunPod self‑hosted Qwen API 对接方式
  - 根据 GitHub Actions Secrets 需要配置 `OPENAI_API_KEY`、`OPENAI_BASE_URL`、`OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN`、`CI_BOT_PAT` 并非模型 API 密钥，而是用于 GitHub PAT 的用途，需要区分
- CI 整理
  - 移除基于 Qwen Code 原始结构的 SDK Python 检查和 E2E Tests 工作流
  - 当前项目没有 `packages/sdk-python`、`npm run build`、`npm run bundle`、`test:e2e` 等结构，直接保留原 CI 会导致失败
  - 将 `Idea World CI` 简化为适配当前仓库的 `npm ci` + `npm run lint` 为主
  - 在 PR #3 中完成最新 lint 检查并手动运行 Qwen PR Review，随后完成 squash merge
- 调查 Web Search MCP
  - 确认提供 `bing`、`brave`、`duckduckgo` 搜索的 `web-search-mcp`
  - 参考链接: https://github.com/mrkrsl/web-search-mcp
  - 计划后续 fork 并根据搜索结果格式和 Qwen Code 流程进行自定义
- 使用 Qwen 3.6 模型时发现的问题
  - 将 `.github` 工作流直接同步误解为仅复制 `.qwen` 部分文件
  - 需要先对原始与目标的 diff 进行验证，尤其是目录同步类任务
  - 虽然网页搜索能力提升，但将搜索结果解读为代码工作上下文的能力仍需单独验证
- 下午 2 点后因网络故障导致 RunPod Qwen 服务器中断，后续自动化验证被迫中止
- 开发回顾: [docs/retrospectives/2026-05-29.md](docs/zh/retrospectives/2026-05-29.md)

### 2026 年 5 月 28 日

- 项目创建
- 农业游戏概念整理
- 游戏资源收集并下载完成（132 张 PNG）
  - GitHub 仓库克隆：GuardianofNature、FarmLands、Sproutville、OldTownFarm、claude-farmer
  - 来源：Sprout Lands（Cup Nooble，CC0）、SpriteCook（CC0）、Kenney（CC0）、CraftPix（免费许可证）
  - 资源分类：角色（26 个）、瓦片（19 个）、物体（36 个）、UI（31 个）
  - 均可商业使用
- CI/CD 流水线设置：GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 扁平配置迁移（`.eslintrc.json` → `eslint.config.js`）
  - reviewdog `fail_level` 错误修复（`errors` → `error`）
  - CodeRabbit AI PR 评审 — 所有检查通过（5/5 ✅）
  - CodeFactor 集成完成 — 代码评分（A~F）自动评估
- AI 工具集成：CodeRabbit + Qwen Code（RunPod 自托管）
- 大语言模型：Qwen 3.6 35B（RunPod）进行开发
- 开发回顾：[docs/retrospectives/2026-05-28.md](docs/zh/retrospectives/2026-05-28.md)

</details>

## 资源结构
```
assets/
├── characters/    - 角色，动物精灵
├── tiles/         - 瓦片集（地面，水，建筑，环境）
├── objects/       - 家具，作物，树木，工具
├── ui/            - 按钮，对话框，图标，鼠标光标
├── music/         - 背景音乐（未整理）
└── sfx/           - 音效（未整理）
```
## Godot 官方文档 RAG 数据准备

Godot 3/4 判别器和后续基于 Qwen 的 Godot 编码模型训练，为了官方文档构建了单独的 RAG 数据。目标不是让 LLM 随意决定标签结构，而是基于官方文档中的依据块和系统规则生成标签候选，LLM 只负责说明/修改代码/辅助生成训练数据。

相关文档集中在以下位置。

- [docs/README.md](docs/zh/README.md): 文档目录索引
- `docs/research-notes/`: 设计备忘和数据生成结构
- `docs/roadmaps/`: 整体开发路线图
- `docs/retrospectives/`: 按日期的回顾
- `work/godot_rag/`: 目前为空。RAG 分块/后处理产出已被移除
- `outputs/godot_docs_full/`: Godot 官方文档爬取结果

相关回顾：

- [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/zh/retrospectives/2026-06-17-godot-rag-judge.md)
- [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/zh/retrospectives/2026-06-18-godot-rag-reset.md)

### Source Data

用于 RAG 的官方文档原始文件位于以下路径。
```text
outputs/godot_docs_full/pages
```
`outputs/godot_docs_stable` 是中间恢复文件夹，不作为 RAG 基准数据使用。

最终收集验证：
```text
Official search index target pages: 1568
Collected markdown pages: 1570
Missing pages: 0
Failed fetches: 0
```
之所以多了2个，是因为 `@GDScript`、`@GlobalScope` 的 URL 编码别名一起被收集了。

### Chunking Status

6月17日生成的 RAG 切块/后处理/目录产出物在6月18日已从基准线中移除。

已移除的范围:
```text
v1 docs_chunks.jsonl
v2 docs_chunks_v2.jsonl
v3/v3.1 catalog/index/mapping 产出
分块/后处理/验证 草稿脚本
初始 chat/index 草稿
```
删除原因：
```text
原始官方文档结构未充分分析就进行分块。
将分块和后处理交给 LLM，导致中间判断不透明。
部分 API 被视为核心 MVP 或硬编码，导致整体基于文档的 RAG 目标动摇。
结果是分块质量、元数据、目录可信度难以单独验证。
```
以下工作不是直接创建新块，而是首先分析 `outputs/godot_docs_full/pages` 原始文档的实际结构。
