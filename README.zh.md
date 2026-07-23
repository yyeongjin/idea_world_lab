<!-- multilingual-docs: source=README.md lang=zh hash=ba164f2e360bf7dc143866d83e4bcf3cd9963ed5df04b606215da23c98aa875c -->

# Idea World Lab

[韩语](README.md) | [English](README.en.md) | [日本語](README.ja.md) | [中文](README.zh.md) | [Português (BR)](README.pt-BR.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Русский](README.ru.md)

> 为了创建 `idea_world`，在个人实验室中实验并记录 Godot、数据收集、工具制作。

## 仓库方向

最初是作为制作游戏的仓库开始的。想在游戏中实现像农场模拟那样在现实中想尝试的场景。

现在，这个过程已经扩展为更好地理解 Godot、编写、修复和转换 Godot 代码的工具。最终，我希望基于这些经验和工具，制作我想要的 `idea_world`。

所以这个仓库更接近 `idea_world_lab`。它不是随意倾泻想法的地方，而是记录为制作 `idea_world` 所需的实验、回顾、架构、数据收集、模型训练准备、游戏制作方向的工作空间。

但它并不是要看起来像完成品的仓库。它包含失败的实验和动摇的判断，记录我以何种方式思考并修正的空间。

## 项目性质

本项目不想仅仅把 Godot 文档当作 RAG 示例来结束。我们基于官方文档收集资料，保留原文，分离表格角色，匹配依据，添加验证器，用调试器确认失败，记录制作流程。

仓库内的 Godot 官方文档和外部资源遵循原始许可证并另行声明。除此之外的回顾、图表、截图、验证流程、说明顺序、工具设计记录均为自行编写的作品。

本项目并不试图垄断抽象的 RAG 概念。我们在开源生态中学习并分享，但明确保留我亲身经历的失败记录和设计流程的来源与背景。

许可证和外部资料来源分别在 [LICENSE](LICENSE) 与 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 中整理。

## 原本想做的游戏

最初想到的游戏是农场模拟。想在游戏中实现《星露谷物语》带来的宁静感、在农场里悠闲生活的感觉，以及在现实中难以实现的生活。

现在的重点不是游戏本身，而是先制作帮助更好地制作该游戏的 Godot 模型和工具。方向并未消失，而是作为制作游戏的基础工作而扩展。

## 当前关注点

- Godot 官方文档收集与 JSONL 转换
- Godot 3 → Godot 4 迁移依据整理
- Godot 代码说明/转换数据集设计
- Retriever、Validator、LLM 调用流程实验
- 以后能够重新连接到游戏制作的工具和模型制作

## 开发/自动化 流程

- **LLM**: 基于 Qwen 3.6 35B 的实验。正在验证 Godot 文档分类、代码说明、迁移数据生成流程
- **AI PR 评审**: 在 CodeRabbit GitHub App 之外，使用 qwen-code 工作流并按我的需求自定义，实验在 PR 中留下评审的流程
- **AI PR 评审 API**: 最初因费用问题中止，现改为在 OpenRouter 免费层使用 openai/gpt-oss-120b:free 重新尝试
- **Static CI**: GitHub Actions + ESLint
- **代码评分**: CodeFactor A~F 自动评估
- **资产**: Sprout Lands、FarmLands、SpriteCook、Kenney 等免费/CC0 资产审查

## 开发 日志

<details open>
<summary>2026年 7月</summary>

### 2026 年 7 月 23 日

- 为防止搜索结果中最新日期归档像站点主页一样显示，已将域根更改为读取 README 介绍的固定页面
- 整理了域根的站点名称结构化数据、canonical、各语言 hreflang 和 favicon，使搜索结果中站点的来源和身份更加清晰
- 将日期归档从搜索索引和 sitemap 中排除，实际的单篇文章通过文档中的标题、分类和正文摘要自动生成搜索元数据
- 添加了搜索元数据审计脚本，直接检查 9 种语言的所有单篇文章和 sitemap，而无需手动注册文档路径
- 将 Vercel 生产部署从 self-hosted Mac 翻译工作中分离，改为在 GitHub‑hosted Actions 中运行
- 代码仅变动的 `main` 立即部署，README 或 docs 变动后在多语言翻译流水线完成后自动构建并部署最新的 `main`
- 重新对提交的 SQLite、实际原始 Markdown 1,570 条的 SHA‑256、三张表和 FTS5 行数进行对照，并使用记录内容自动生成的查询检查实际的 JSONL 搜索
- `docs_chunks` 60 条、`api_mapping` 60 条、`label_prototypes` 2 条的动态样本全部重新以 BM25 第 1 名检索，SHA‑256 声明错误的 `api_mapping` 1 条被排除在搜索候选之外
- 从 MIT 许可证的 `godotengine/godot-demo-projects` 仓库提交 `cae8dc567a56d3e7936f171bcb85f0ccb9634ad0` 中的 `2d/hexagonal_map` 项目中提取，在 Source Flow Debugger GUI 中将实际文件 6 个拆分为 134 个块，检查 SQLite JSONL 搜索
- 在项目设置块中检查 `Manually editing project.godot`，在移动块中检查 2D 移动和 `CharacterBody2D`，在场景块中检查 `TileMapLayer` 的依据是否出现在上层结果中
- 结构表在排除仅包含否定模式或被拆分的普通词的记录后，仅在存在与原始块直接匹配的 `source_api`、`target_api` 或原型依据时返回
- 由于 Qwen 接口暂时中止，本次运行仅检查了 SQLite 搜索结果，Qwen 版本判定的重新测试将在接口恢复后继续进行
- 目前 `record_embeddings` 为 0 条，已验证 SQLite 词汇/BM25 搜索，完整的 F 策略 E2E（包括 embedding、reranker 与 Qwen 验证器的连接）需在实际索引生成后继续确认
- 回顾: [docs/retrospectives/2026-07-23.md](docs/zh/retrospectives/2026-07-23.md)

### 2026 年 7 月 21 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 1,550 条推进至 1,422 条
- 继续执行 `Qwen Validation Debugger` 的第 46 至 50 项，检查生成代码、Godot 3/4 引擎以及 JSONL 验证结果
- 第 50 条调试日志输出项已完成公共代码和 JSONL 验证， 第 48 场景资源动态加载因模型不存在而生成固定资源路径，导致引擎检查持续被拒绝
- 重试时传递前一次的引擎诊断，未在各项中直接注册语法或答案，而是让调试器在每轮生成时使用不同的稳定 seed
- 将 8501 收集器当前的 JSONL 写入 `outputs/godot-rag-sqlite/godot-rag.sqlite3`，并对比 `pages.zip` 中的 1,570 条原文 URL·域名·SHA-256 与记录来源
- 在 SQLite 中构建 `docs_chunks`、`api_mapping`、`label_prototypes`、原文 provenance 与 FTS5 搜索索引，即使整体收集未完成，也能使用同一构建器重新生成快照
- 将收集的 JSONL 与 SQLite、向量 DB 转储进行比较后，以保持原始记录和 provenance 不变、且无需额外服务器即可再生成·共享的 SQLite 形式提交到 Git
- 起初仅将 SQLite 作为提交到 Git 的基准产出，且 Source Flow Debugger 的 F 策略继续使用 PostgreSQL，导致同一 JSONL 必须分别映射到 SQLite 与 PostgreSQL，出现一致性问题
- 为消除双重管理，将 F 策略的基准数据与执行仓库合并为唯一提交的 SQLite，并移除 PostgreSQL 的连接设置与迁移路径
- BM25 候选在 SQLite FTS5 中读取后，由 Node 计算 Okapi BM25，embedding 则与模型·维度·记录内容 SHA-256 和 Float32 向量一起存入同一 SQLite 的 `record_embeddings`，仅对变更的记录重新建立索引
- Source Flow Debugger 在无额外 DB URL 的情况下直接检查提交的 SQLite 的修订、记录数和 embedding 数量，存储的向量由 Node 通过余弦相似度进行检索
- 向量 DB 转储依赖于 embedding 模型、维度和索引实现，故不设为独立基准数据，而是需要时在同一 SQLite 中重新生成的派生索引加以区分

### 2026 年 7 月 18 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量从 1,550 条推进至 1,383 条
- 在 Source Flow Debugger 中配置将 `BM25 + embedding + reranker + Qwen direct-evidence validator` 连接为 F 策略
- 添加 PostgreSQL 搜索模式迁移和 embedding 索引脚本，使调试器能够查看搜索候选和 reranker 结果
- 对 `Qwen Validation Debugger` 的第 36 至 45 项进行合成数据端到端测试
- 公共代码候选必须全部通过实际的 Godot 3/4 引擎检查才能保持公共，否则将按版本拆分为不同代码
- 直接在每个块中检查生成的代码以及 `docs_chunks`、`api_mapping`、`label_prototypes` JSONL，确认 Godot 3/4 交叉验证的预期结果与实际响应完全一致
- 对无关 JSONL 在标题 token 重叠最少的测试项中生成，并改进结构检查，使缺少的说明注释和依据符号被拒绝
- 即使 API 标注中包含参数说明，也改为基于实际目标代码的标识符和调用结构进行检查
- 不在提示中直接注册各项语法或答案，而是仅使用生成代码和 JSONL 中观察到的结构作为检查依据
- 回顾: [docs/retrospectives/2026-07-18.md](docs/zh/retrospectives/2026-07-18.md)

### 2026 年 7 月 17 日

- 使用 Markdown → JSONL Converter 将官方文档 JSONL 转换的收集量推进至 1,328 条
- 生成了网站图标（favicon）
- 改进了 SEO 算法
- 回顾: [docs/retrospectives/2026-07-17.md](docs/zh/retrospectives/2026-07-17.md)

### 2026 年 7 月 15 日

- 今天在前往首尔的巴士上进行工作。
- 以 7 月 13 日编写的 `Qwen Validation Debugger` 代码分析文档为基准，重新审查了分类、合成代码生成、JSONL 生成、验证流程的全部过程。
- 在分析过程中发现了以下问题：
  - `common`/`separate` 分类阶段的说明直接延续到代码生成输入中，导致错误的版本语法可能混入后续生成阶段的事实依据。
  - 生成的合成代码未确认是否能在实际的 Godot 引擎中解析，即使 Godot 4 专用语法出现在 Godot 3 代码中，也可能进入下一阶段。
  - 难以保证为不同版本独立生成的代码在功能、输入流、目标和结果上保持一致。
  - 未充分限制 JSONL 响应的字段类型和嵌套结构，可能产生与既有 schema 不同的形式。
  - 负向 JSONL 生成时，当前代码可能被一起包含，导致模型再次使用当前代码的直接依据，出现问题。
  - 当槽位版本不同或缺少变更前的直接依据时，交由模型判断可能导致错误的 `是` 出现。
  - 对 HTTP 429、502、503、504、连接中止和请求超时的区分限制、重试以及结构化响应约束不足。
- 认为仅通过部分提示词修改难以解决，需从根本流程重新梳理，遂新建文档定义合成数据 E2E 的输入、生成、检查、schema 与判定顺序。
- 再次整理 `Qwen Validation Debugger` 的目标：在实际构建 Retriever 和验证器之前，先用合成数据验证 E2E。
- 将分类模型的说明与 Godot 3/4 代码生成分离，防止混入错误。
- 改进为：生成的合成代码不再仅交由 Qwen 自己判定，而是使用 Godot 3/4 引擎的 `--check-only --script` 立即检查。
- 对负向 JSONL 进行改进：不复制当前代码，而是动态选择其他测试项生成，并在生成后检查是否与当前代码的直接证据重叠。
- 使用现有 JSONL schema 检查必填字段、类型、enum 以及是否有额外字段，对仅凭版本和直接字符串依据即可确定的判定，在模型调用前完成处理。
- 设计与实验记录：[docs/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md](docs/zh/observations/2026-07-15-qwen-validation-debugger-synthetic-e2e-contract.md)
- 在 Cloudflare 购买的 `ideaworldlab.com` 连接到 Vercel 项目，完成 DNS 验证和 HTTPS 证书签发。
- 配置 SEO/GEO 基础，使得即使不逐一注册文档，README 和 docs 中解析的页面也能自动反映到 canonical、hreflang、sitemap、robots、Open Graph 和 JSON-LD 中。
- 将包含韩语、英语、日语、中文、葡萄牙语（巴西）、西班牙语、法语、德语、俄语以及 `x-default` 的动态站点地图注册到 Google Search Console，确认 `ideaworldlab.com` 共有 1,074 个页面被正常识别。
- 已在 Google、Bing、Naver、Yandex 注册。
- Baidu 需要中国电话号码和地区信息进行站点注册，故本次搜索引擎注册未包括其在内。
- 回顾：[docs/retrospectives/2026-07-15.md](docs/zh/retrospectives/2026-07-15.md)

### 2026 年 7 月 13 日

- 使用 Markdown → JSONL Converter 将官方文档的 JSONL 转换量从 1260 条提升至 1281 条。
- 在 `Qwen Validation Debugger` 中记录了第 33 条之后的第 35 条。
- 由于搜索引擎注册、调试程序修改、疲劳以及网站设计不满意等因素叠加，出现了强烈的倦怠感，感到需要更换工作空间和方式。
- 为区分 `Qwen Validation Debugger` 是提示词问题、代码问题还是生成问题，编写了代码结构分析文档：[docs/observations/2026-07-13-qwen-validation-debugger-code-analysis.md](docs/zh/observations/2026-07-13-qwen-validation-debugger-code-analysis.md)
- 今天仅整理了 `Qwen Validation Debugger`。
- 回顾：[docs/retrospectives/2026-07-13.md](docs/zh/retrospectives/2026-07-13.md)

### 2026 年 7 月 12 日

- 将多语言开发日志应用在 Vercel 上部署为 production。
- 部署链接：[https://ideaworldlab.com](https://ideaworldlab.com)
- 最初使用 Vercel 默认域名，随后将官方链接替换为自定义域名。
- 使用 Markdown → JSONL Converter 将官方文档的 JSONL 转换量从 1230 条提升至 1260 条。
- 11 日引入了自动翻译流水线。
- 回顾：[docs/retrospectives/2026-07-12.md](docs/zh/retrospectives/2026-07-12.md)

### 2026 年 7 月 10 日

- 将 Markdown -> JSONL Converter 的官方文档 JSONL 转换收集量从 1180 条提升到 1230 条
- 多语言翻译流水线比预期延迟更久，确认可能需要较长时间才能稳定
- 在 private 仓库中测试了多语言文档同步流水线，过程中制定的标准如下

文档结构标准：

- 以韩文文档为基准文档
- 多语言文档放在 `docs/<lang>/...` 形式的路径下
- 原本直接位于 `docs/` 下的子路径视为韩文基准文档，迁移到 `docs/ko/...` 下
- 语言代码使用标准语言代码，如 `ja`、`zh`、`pt-BR`，而不是 `jp`、`ch` 等随意代码
- 根目录的 `README.md` 保持为根文档
- README 的翻译版本也以根目录为基准处理
- 防止 `README.md` 的修改错误地传播为 `docs/` 内文件的修改
- 已存在的 `docs/en`、`docs/ja` 等语言文件夹不要出现 `docs/ko/en` 之类的嵌套
- 压缩文件测试时仅解压 `README` 和 `docs` 并进行反映

链接和路径标准：

- README 与 docs 内部链接需根据目标语言进行替换。例如韩文 README 中的 `docs/ko/...` 链接在英文 README 中改为 `docs/en/...`
- docs 内部文档之间的相对路径也按目标语言基准进行替换
- 确保图片路径、子目录链接、相对路径在翻译/同步过程中不被破坏
- README 的语言链接应呈现为用户能够感知到可以切换到相应语言文档的形式

自动同步标准：

- 当 `docs/ko` 中新增文件时，为其他语言生成对应文件
- 当 `docs/ko` 中删除文件时，其他语言也删除对应文件
- 当 `docs/ko` 中的特定文件被修改时，仅重新生成对应的其他语言文件
- 不会每次都从头翻译全部内容
- 已成功的语言/文件不再重复翻译
- 即使出现失败，也不会删除已成功的产出
- 只移除失败的目标文件，下次运行时仅重新生成该文件
- 对文件数量或简单版本文件进行比较时，已匹配的语言文件夹直接跳过
- 版本文件使用 `v1` 或数字等简单形式，而非复杂的 JSON/哈希

翻译处理标准：

- 翻译实际使用 API 进行测试
- 不使用 mock 成功处理
- 根据模型的官方上下文/输出限制确定块大小
- 更重视在实际翻译输出超过 `max_tokens` 时进行截断，而不是输入上下文的长度
- 翻译块后立即进行检查
- 检查中失败的区域放入队列
- 对队列中的失败区域增加深度，进一步细分后重新翻译/重新检查
- 避免在合并所有块后仅在最后一次检查的结构

检查标准：

- 确认翻译结果中是否仍残留韩文
- 检查空格是否被去除
- 确认 Markdown 结构是否保持
- 检查代码块、链接、图片、标题是否保留
- 对于中文等长度会缩短的语言，不仅仅通过长度比较判断
- 实际阅读产出，确认相对于原文没有异常

失败日志标准：

- 区分 `HTTP 429`、`504`、`RemoteDisconnected`、`finish_reason=length`、空响应 等失败原因
- 记录响应头、响应体、耗时、模型名、输入大小、令牌使用量等日志
- 防止单个失败导致整个流水线中断或产出丢失
- 若失败重复出现，首先分析原因

NVIDIA API 使用标准：

- 翻译流水线以 NVIDIA API 为基准进行测试
- `gpt-oss-120b` 输入上下文最大可达 128k，但根据 NVIDIA API 政策，输出约限制在 4096 token 左右
- 即使可以输入大量内容，输出限制仍可能导致翻译结果被截断，实际块标准以 output 4096 token 限制为准
- 以每分钟 40 次调用为基准尝试，若出现错误则采用等待/重试策略

硬编码标准：

- 使用 `docs/<lang>`、标记、链接正则、代码块解析等结构规则
- 不随意更改或删除特定单词
- 不随意删除 `example.com`
- 不采用逐路径注册文档文件的方式
- 不强行替换语言表达或特定句子/单词

运营标准：

- 同时审查 GitHub Actions 与 Mac self‑hosted runner
- 在 Mac 上运行时也采用完成后自动提交/推送的流程
- 如同 GitHub Actions，提供可查看进度的界面
- 通过日志能够确认哪些语言/文件/块正在进行中
- 明确记录分支名称、run URL、失败原因、当前进度

翻译之外，最近发现了一篇有趣的文档。

- [Pollinations APIDOCS.md](https://github.com/pollinations/pollinations/blob/master/APIDOCS.md#text-generation-api) 已查看
- 即使不带 API Key，使用 `curl` 也能得到文本响应，且似乎支持图像生成
- 觉得可以在不产生费用的情况下轻量实验一下
- 已基于此尝试开发有趣的东西，后续会再多使用后公开

- 对 `Qwen Validation Debugger` 的版本划分 JSONL 槽结构重新整理
  - `docs_chunks` 作为代码说明依据，保留 Godot 3 代码和 Godot 4 代码各自的说明/无关说明槽
  - 与其为 Godot 3、Godot 4 各自单独生成 `api_mapping` 与 `label_prototypes` 的 JSONL，不如将两者代码一起放入 `3 -> 4` 转换依据的 JSONL 中
  - `3 -> 4` 转换依据 JSONL 的验证期望值设为 Godot 3 代码 `是`、Godot 4 代码 `否`
  - 无关转换 JSONL 的验证期望值设为 Godot 3 与 Godot 4 代码均为 `否`
- 回顾: [docs/retrospectives/2026-07-10.md](docs/zh/retrospectives/2026-07-10.md)

### 2026 年 7 月 8 日

- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 转换的收集量从 1074 条提升至 1180 条
- 凌晨与 SSAFY 同学一起工作，讨论了 AI 相关的哲学、天文学以及各种假设，感觉思路变得相当开阔
- 与 SSAFY 同学围绕 “AI 会不会和人类一样” 这一主题展开对话，尝试并排思考 AI 学习与人类学习
  - 认为婴儿通过视觉/听觉/嗅觉等感官学习世界的过程类似 SFT，父母在重复同一句话时进行纠正的情形或许可以视作 DPO
  - 想象如果构建 AI 模拟，可以加入童年 AI、已学习的 AI、后代/消亡/诞生事件，以及地球的诞生/进化/陨石/地震等自然事件
  - 如果所有 AI 只拥有相同的哲学和安全规则，可能会趋向平均或崩溃，因此需要拥有不同哲学和能力值的 AI 生态系统
  - 可以将老年记忆衰退或痴呆比作 AI 的幻觉，日记/阅读/上下文理解对人类而言也像是持续的学习和记忆校正
- 简要查看了 SSAFY 同学分享的参考资料
  - [Docusaurus Playground](https://docusaurus.io/docs/playground)：在浏览器中直接试用 Docusaurus 文档站点的页面
  - DesignCompass 的 Meta Astryx 文章：Meta 发布的基于 React + StyleX 的设计系统文章，AI 编码代理能够理解并易于使用的设计系统令我感兴趣
- 随着 README 越来越大，判断 Qwen PR Review 在阅读 README 正文时可能无法准确捕捉实际代码审查的上下文
- 在 Qwen PR Review 工作流中将 `README.md` 从审查输入中排除
- 使用 `Qwen Validation Debugger` 记录了第 23 条之后一直到第 32 条
- 回顾：[docs/retrospectives/2026-07-08.md](docs/zh/retrospectives/2026-07-08.md)

### 2026 年 7 月 7 日

- 昨天进行翻译时突然想到一个点子：把我的回顾、失败记录、思考过程等在 Vercel 上像 9 种语言站点一样运营会怎样？
- 目前仍在翻译程序引入后考虑，现阶段仅作点子备忘
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 转换的收集量从 1040 条提升至 1074 条
- 使用 `Qwen Validation Debugger` 只完成了第 22 条之后到第 23 条
- 回顾：[docs/retrospectives/2026-07-07.md](docs/zh/retrospectives/2026-07-07.md)

### 2026 年 7 月 6 日

- 决定制作 Godot 模型，并以此为基础开发游戏等，每天将关键字记录在 [docs/story/README.md](docs/zh/story/README.md) 中
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 转换的收集量从 950 条提升至 1040 条
- 使用 `Qwen Validation Debugger` 在原有第 10 条之后继续记录第 11 条到第 22 条
- 曾尝试通过 GitHub workflow 运行翻译系统，但因配额超限和长时间处理问题改为在 MacBook 本地执行。仅在按块翻译时偶尔出现空响应，导致引入暂时延后
- 回顾：[docs/retrospectives/2026-07-06.md](docs/zh/retrospectives/2026-07-06.md)

### 2026 年 7 月 5 日

- 7 月 4 日对许可证设置了严格限制，之后睡眠不足、心情不安，整理了思绪
- 将 `idea_world` 当作兴趣仓库编写，但觉得强硬的警示语与仓库属性不太匹配
- 借此机会自我反省，撰写了回顾
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 转换的收集量从 850 条提升至 950 条
- NVIDIA 免费端点模型大多的响应 `max_tokens` 上限约为 4096，在翻译流水线测试中确认了这一限制
- 回顾：[docs/retrospectives/2026-07-05.md](docs/zh/retrospectives/2026-07-05.md)

### 2026 年 7 月 4 日

- 因对自己的作品有强烈依恋，创建了许可证文件以保护仓库中的代码/文档/数据
- 将根许可证应用于我的原始作品，Godot 文档和外部资产则遵循各自的原始许可证，并在 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 中添加了分离声明
- 当时担心我的作品会被重新包装成其他名称，但决定在 7 月 5 日降低表述强度，改为以出处/声明为中心重新整理
- 未来计划一次性整理积累的路线图、回顾、观察日志、实现记录等大量文档
- 参考 GitHub 官方文档翻译流程，临时为 README 添加了 9 种语言的多语言链接候选
  - 英语、韩语、日语、中文简体、巴西葡萄牙语、西班牙语、法语、德语、俄语
- 7 月 3 日测试的翻译流水线已在 4 种语言上基本验证，若要扩展至全部 9 种语言仍需进一步测试
- 回顾：[docs/retrospectives/2026-07-04.md](docs/zh/retrospectives/2026-07-04.md)

### 2026 年 7 月 3 日

- 通过 Instagram Reels 看到 `https://build.nvidia.com/models` 提供 NVIDIA 模型 API 的信息
  - 截止今日，符合 `Free Endpoint` 筛选的免费端点共有 78 个
  - 需要确认实际免费提供范围、调用限制以及各模型的使用条件
  - 将评估如何将其引入 Godot 文档/数据处理流程中
- 计划因现有文档量大，构建自动翻译系统
  - 首先需要思考如何将官方文档、回顾、设计文档等多语言化的流程
  - 相关的自动翻译流程已在私有仓库中进行一定程度的测试
  - 基于 GitHub workflow secrets 的 NVIDIA 免费模型 API 翻译流水线已部分成功
  - 完全稳定后将正式引入，翻译/同步过程仍然需要相当时间
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 转换的收集量从 737 条提升至 850 条
- 使用 6 月 30 日创建的 `Qwen Validation Debugger` 对 50 项测试中的前 10 项进行验证
  - 在第 1 项中发现将 `docs_chunks` 的其他代码说明候选直接视为 “是” 的案例
  - 第 3、4、7 项显示基于 Godot 3 的迁移依据在 Godot 4 代码中也被标记为 “是”，出现问题
  - 第 8 项中，即使相似主题的 `docs_chunks` 候选与实际代码行为不符，也被标记为 “是”
  - 记录的方向是改进验证提示，使其更准确判断当前代码与 JSONL 候选的关系，而非仅阻断特定字符串
- 回顾：[docs/retrospectives/2026-07-03.md](docs/zh/retrospectives/2026-07-03.md)

### 2026 年 7 月 2 日

- 无单独回顾
- 使用 Markdown -> JSONL Converter 将官方文档 JSONL 的收集量从 655 条提升至 737 条
- 暂时计划每天只简短记录收集情况，而不是大规模实现
- 仅在启动 RunPod 时进行收集

</details>

<details>
<summary>2026 年 6 月</summary>

### 2026 年 6 月 30 日

- 因为世界杯赛季在看世界杯，睡眠不足，工作进度不大
- `localhost:8501` 的 Markdown -> JSONL 转换目前已完成约 655 条
- 今天重点放在简易实现并完善验证测试调试工具，而非大规模收集/训练
- 制定了验证测试调试工具的策略，并实现了独立的网页工具 `Qwen Validation Debugger`
  - 执行路径为 `tools/qwen-validation-debugger`
  - 本地运行命令为 `npm run validation-debug:debug`
  - 默认地址为 `http://127.0.0.1:8520/`
- 6 月 28 日使用 Qwen 聊天机器人手动创建了 Godot 代码块和 JSONL，并进行 “是”/“否” 验证
  - 这种方式可以确认可行性，但随着条目增多，复制/粘贴和结果比对工作量激增
  - 特别是需要同时测试 `docs_chunks`、`api_mapping`、`label_prototypes` 三张表，若是通用语法需要 6 个槽位，若区分版本则需要 12 个槽位，手动管理变得极其复杂
- 工具中示例加载了 50 条 Godot 测试条目，并让 Qwen 先为每条标记是通用语法还是 Godot 3/4 区分
  - 若是通用语法则生成一段通用代码
  - 若有版本差异则分别生成 Godot 3 代码和 Godot 4 代码
  - 随后自动为每张表生成对应的 JSONL 槽位
- 再次确认不能把 `docs_chunks`、`api_mapping`、`label_prototypes` 简单统一为同一个 “是/否” 标记
  - `docs_chunks` 是代码说明依据，代码直接匹配时标记为 “是”
  - `api_mapping` 与 `label_prototypes` 是迁移来源依据，已在 Godot 4 中实现的代码或通用语法往往应标记为 “否”
  - 因此将槽位名称划分为 `说明依据`、`无关说明`、`需转换`、`已应用`、`通用/不必要`、`无关转换`
- 制作工具时最大变化是将 `JSONL 生成基准代码` 与 `验证目标代码` 分离
  - 最初的设计是：用 Godot 3 代码生成的 JSONL 只在 Godot 3 代码上验证，Godot 4 代码生成的 JSONL 只在 Godot 4 代码上验证
  - 实际上需要检查将 Godot 3 基准的 JSONL 应用于 Godot 4 代码时是否应返回 “否”
  - 因此为每个槽位分别添加了 `Godot 3 代码验证`、`Godot 4 代码验证` 按钮，并分别保存结果
- 完成工具后开发效率显著提升
  - 之前每次都需要向 Qwen 请求代码和 JSONL，随后手动粘贴到提示中验证，并在脑中比对预期响应
  - 现在可以在同一界面完成条目选择、标记、代码生成、JSONL 生成、Godot 3/4 交叉验证以及原始提示/响应查看
  - 与其快速大量产出，不如明确生成依据和验证代码，避免混淆，这一点收益最大
  - 在重复 50 条测试条目时，减少了需要记忆的状态，使得更快发现失败模式
- 通过此工具可以直接在界面上查看发送的提示、批量生成/验证 JSONL 的调用顺序、验证提示和请求提示本身的构成方式
  - 根据标记和槽位属性预设 “是”/“否” 基准，避免混淆
  - 响应结果即时按槽位展示，快速定位是哪段代码和哪个 JSONL 组合导致失败
  - 即使因提示导致失败，使用的提示仍保留在界面上，便于后续修改
- 工具已基本完成，后续计划放慢节奏，侧重慢慢打磨验证标准，而不是强行增加数量
- 记录文档: [Qwen Validation Debugger 策略与实现记录](docs/zh/roadmaps/2026-06-30-validation-debug-strategy.md)
- 回顾: [docs/retrospectives/2026-06-30.md](docs/zh/retrospectives/2026-06-30.md)

### 2026 年 6 月 28 日

- 今天的目标是决定在多种搜索/验证方案中选择哪条路线
  - 在保持 `chunkText` 原样作为输入的前提下，需要判断如何组合 BM25、PostgreSQL 全文搜索、embedding、reranker、Qwen direct-evidence validator
  - 起初并未确定最终设计，而是收集了通过 ChatGPT 获得的各搜索方式的优缺点以及 `是`/`否` 响应流程作为判断材料
  - 随后基于各方案的模拟和综合比较表，决定优先采用 F 策略
  - F 策略是将 `BM25 + embedding + reranker + Qwen direct-evidence validator` 进行串联的方式
  - 即把 `chunkText` 直接作为搜索输入，先用 BM25 和 embedding 广泛收集候选，然后用 reranker 重新排序，最后让 Qwen 验证搜索得到的 JSONL 是否与当前代码 chunk 直接对应
  - 接下来的验证计划使用 Qwen 对每个表 `docs_chunks`、`api_mapping`、`label_prototypes` 各测试 50 条数据
  - 在每个表中取约 50 条样本，分别放入相关案例和不相关案例，观察应返回 `是` 的案例和应返回 `否` 的案例的响应如何分布
  - 这一步不仅检查搜索是否准确，还要确认 Qwen direct-evidence validator 是否认可或废弃搜索得到的 JSONL 作为代码 chunk 的直接依据
  - 手工进行时发现实际需要测试的量远超预期
  - 已创建 50 条 Godot 测试项，每项都需要检查 `docs_chunks`、`api_mapping`、`label_prototypes` 三个表
  - 若是公共函数/语法，则先生成一个 Godot 代码 chunk，再准备 `docs_chunks` 预期 `是`/预期 `否` 数据、`api_mapping` 预期 `是`/预期 `否` 数据、`label_prototypes` 预期 `是`/预期 `否` 数据，随后将提示词 + 测试代码 + 6 条数据放入，观察响应模式的变化
  - 若不是公共函数，则需要分别为 Godot 3 和 Godot 4 编写代码，工作量几乎翻倍
  - 若要以后用 F1-score 等分类指标整理结果，必须手动记录所有案例的 true/false 结果
  - 因此判断在一天内完成全部 50 条几乎不可能，今天的目标降至 `5 条` 并执行
  - 完成 5 条后，将不再单纯增加测试数量，而是先分析已有的 `是`/`否` 响应模式，再决定后续方向
  - 实际上已完成 50 条中的 5 条
  - 即使只做了 5 条，也发现使用基于 Godot 3 的 JSONL 检查 Godot 4 代码时，响应流程会出现差异
  - 特别是版本差异的代码，使用 Godot 3 的 JSONL 检查 Godot 4 代码时，因公共字符串或迁移依据仍可能得到 `是`，反之亦然，若 source/target 字符串混杂，结果也会变得模糊
  - 因此从下次测试起，不仅要看 6 条响应是否为 `是/否`，还要先区分是公共语法还是版本差异，再将 `JSONL 生成基准版本` 与 `检查代码版本` 分离记录原始响应，这样的策略更合适
  - 这过程中意识到不仅要修改验证提示词，还需要同步调整提示策略和数据集收集策略
  - 今后在生成 JSONL 时，需要更细致地划分收集/生成标准，避免公共语法、Godot 3 专用依据、Godot 4 专用依据、双向迁移依据混在一起
  - 同时官方文档的 Markdown -> JSONL 转换仍在进行，截至今天，约 1,570 条 Markdown 中已有约 600 条转换为 JSONL
  - 测试记录文档: [Qwen Godot 代码 JSONL 依据匹配测试检查清单](docs/zh/observations/2026-06-28-qwen-godot-code-jsonl-test-checklist.md)
  - 模式参考: [Qwen 测试用 JSONL 模式与用途](docs/zh/observations/2026-06-28-qwen-jsonl-schema-reference.md)
  - 调查备忘: [Retriever 搜索方案 ChatGPT 备忘](docs/zh/observations/2026-06-28-retrieval-alternatives-chatgpt-note.md)
  - 查看用拆解文档: [Retriever 搜索方案拆解文档](docs/zh/observations/2026-06-28-retrieval-alternatives/README.md)
  - 各方案详细文档: [A 当前 full-text](docs/zh/observations/2026-06-28-retrieval-alternatives/02-option-a-current-full-text.md), [B BM25 only](docs/zh/observations/2026-06-28-retrieval-alternatives/03-option-b-bm25-only.md), [C embedding only](docs/zh/observations/2026-06-28-retrieval-alternatives/04-option-c-embedding-only.md), [D BM25 + embedding](docs/zh/observations/2026-06-28-retrieval-alternatives/05-option-d-bm25-embedding.md), [E Qwen query profile](docs/zh/observations/2026-06-28-retrieval-alternatives/06-option-e-qwen-query-profile.md), [F reranker + validator](docs/zh/observations/2026-06-28-retrieval-alternatives/07-option-f-reranker-validator.md)
  - 回顾: [docs/retrospectives/2026-06-28.md](docs/zh/retrospectives/2026-06-28.md)

### 2026 年 6 月 27 日

- 26 日编写的 [docs/roadmaps/2026-06-26-source-to-ast-input-flow.md](docs/zh/roadmaps/2026-06-26-source-to-ast-input-flow.md) 再次阅读后，判断整篇文档的一致性不足  
  - 不是在原有内容上追加，而是认为需要在 27 日基准上重新整理同一主题的文档  
  - 因此新建了 [docs/roadmaps/2026-06-27-source-to-ast-input-flow.md](docs/zh/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- 最初编写的 27 日文档中对象说明和结构说明较多，实际追踪输入如何流动比较困难  
  - 之后依据 PR 反馈重新确定文档方向  
  - 将 `# <相对路径>` 展开的输入改为具体写明哪个文件的哪一行进入 AST Parser 的形式  
  - 像 `player.gd` 的 E020‑E034 那样，以实际行范围为依据，整理出该段正文如何通过 Retriever 检索并由 LLM 判断的流程  
  - 文件路径仅用于追踪，Retriever 检索时只会使用代码/正文片段的 `chunkText`，这一标准再次固定  
- `docs_chunks`、`api_mapping`、`label_prototypes` 不作特殊处理，采用相同方式检索，检索候选由 LLM 再次验证的流程  
- 今日工作旨在在实际实现之前，先通过文档固定输入和输出在何处以及如何衔接，防止 AI 任意更改范围或以抽象结构说明进行流转  
  - 路线图: [从源码输入到 AST 与 Retriever 的行追踪流程](docs/zh/roadmaps/2026-06-27-source-to-ast-input-flow.md)  
- 为了验证文档整理的流程，实现了 `Source Flow Debugger` Web 工具  
  - 在本地通过 `http://127.0.0.1:8010/` 运行，直接查看 Godot 项目输入  
  - 将 `# <相对路径>` 展开的项目输入按文件重新拆分，`.gd` 视为 AST 性质的 chunk，`.godot` 与 `.tscn` 视为 direct chunk 进行拆解  
  - 放入一个小型 Godot 项目后，确认被拆解为 `5 files`、`14 chunks`、`AST 9`、`Direct 5`  
  - 类似 [README.md](README.md) 的文档文件在 source‑analysis 模式下被排除，并在界面上显示排除的事实和原因  
- 为每个 chunk 添加了调试 UI  
  - 在每个 chunk 下方放置 `docs_chunks 搜索`、`api_mapping 搜索`、`label_prototypes 搜索`、`Validate JSONL` 按钮  
  - 不是全局表格复选框，而是在当前 chunk 正下方对各表进行搜索的形式  
  - Retriever 输入仅显示 `{ "chunkText": "..." }`，去除文件路径、行号、提示等信息  
  - Qwen 验证仅在 `prompt + chunkText + retrieved JSONL` 步骤中使用，予以分离  
- 在实际使用 Web 调试器时发现的问题已修复  
  - 移除页面加载时自动插入示例 Godot 代码的问题  
  - 即使同一文件/文件夹再次上传，也会在点击上传输入时清空值，使浏览器 `change` 事件重新触发  
  - 为防止旧 JS 残留，静态文件响应中加入 `cache-control: no-store`  
  - 在 PostgreSQL 搜索路径中即使 client 创建/连接失败，也通过防护 `client.end()` 确保 cleanup 安全执行  
- 将实际实现结果以截图形式另存为文档  
  - 实现记录: [Source Flow Debugger 实现记录](docs/zh/roadmaps/2026-06-27-source-flow-debugger-implementation.md)  
  - 截图: [Source Flow Debugger Godot 分析界面](docs/zh/roadmaps/images/2026-06-27-source-flow-debugger-godot-analysis.png)  
- 以当前为基准，认为 chunk 级别的拆解已基本成功，接下来重点关注如何实际执行 DB 检索  
  - 需要仅凭 `chunkText` 确认 `docs_chunks`、`api_mapping`、`label_prototypes` 中哪些 JSONL 候选会返回  
  - 还要在 Qwen 验证阶段判断检索到的 JSONL 是否与当前 chunk 相关，并决定是否舍弃  
- 在接入 DB 检索之前，使用 GPT 生成了用于演示的 Godot chunk 相关/无关 JSONL，实验了依据匹配的提示词  
  - 起初询问 “这条 JSONL 是否对应源码内容，请仅回答 是/否”，结果相关和无关的 JSONL 都返回 “是”  
  - 随后限定只有 `source_api`、`source_pattern`、`match_terms`、`required_when_seen_in_code`、`before_code` 中的任意一项与实际 SOURCE_CODE 字符串/API 调用直接匹配时才返回 “是”  
  - 不再依赖宽泛的词义相似或 LLM 对 Godot 的先验知识，只看 JSONL 中的字符串依据：相关 JSONL 为 “是”，无关 JSONL 为 “否”  
  - 通过此实验得到的结论是：在 DB 检索后 Qwen 验证阶段应先判断 “检索到的 JSONL 中是否包含直接匹配当前 chunk 的字符串依据”，而不是判断 “看起来合理的语义相似度”  
  - 观察日志: [基于 JSONL 收集现状的测试仓库选择观察日志](docs/zh/observations/2026-06-27-jsonl-repository-selection-observation.md)  
  - 观察日志: [JSONL 依据匹配提示词观察](docs/zh/observations/2026-06-27-jsonl-evidence-matching-prompt-observation.md)  
  - 回顾: [docs/retrospectives/2026-06-27.md](docs/zh/retrospectives/2026-06-27.md)  
- 明日计划制作多个 Godot chunk 相关/无关 JSONL 演示集合，反复测试 Qwen 基于何种依据给出 “是”/“否” 的判断  

### 2026 年 6 月 26 日

- 以 [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/zh/roadmaps/2026-06-25-source-analysis-scoring-architecture.md) 为基准，整理了将提示词和源码输入传递给 AST Parser 的流程  
  - 将提示词从 AST 语法分析对象分离，作为分析意图和 Retriever/LLM 判断的方向  
  - AST Parser 只接收源码、文件路径、文件类型、原始哈希等源码元数据  
  - Retriever 应基于代码片段中提取的 API、符号、标识符、提示意图等，而非文件路径，去搜索向量数据库  
  - 今日编写的文档需要在明天再次复审，特别是要确认文档中 AST 片段、direct chunk、Retriever 查询、trace 元数据的边界是否保持一致  
  - 路线图: [将源码输入传递给 AST 分析的流程](docs/zh/roadmaps/2026-06-26-source-to-ast-input-flow.md)  
  - 回顾: [docs/retrospectives/2026-06-26.md](docs/zh/retrospectives/2026-06-26.md)

### 2026 年 6 月 25 日

- 在 Godot 源代码分析流水线中重新整理了 `docs_chunks`、`api_mapping`、`label_prototypes` 的作用
  - `docs_chunks` 用于代码说明生成的数据流。基于 AST/代码片段和提示搜索官方文档块，剔除无关依据后生成说明 JSONL。
  - `api_mapping` 用于保存 Godot 3 → Godot 4 中函数名、类名、符号名的变更映射。
  - `label_prototypes` 用于保存不仅名称改变，而是函数使用方式、参数构成、调用模式整体改变的转换模式。
- 整理了将 GitHub 项目或本地文件系统按 AST/代码片段单元分析、调用所需 Retriever、随后按需调用 Qwen 3.6 的结构
  - 官方文档 Markdown 根据内容性质，将说明正文归入 `docs_chunks`、名称/符号变更归入 `api_mapping`、使用方式/调用模式变更归入 `label_prototypes`，至少一种分类后保存为 JSONL。
  - 将每个片段的 Retriever 检索结果、LLM 验证结果、Validator 通过结果以 JSONL/score DB 流程保存。
  - score DB 的列、汇总方式、分类标签尚未确定，目前仅固定为文件系统分类前的判断结果存储。
  - 后续计划基于已分类的文件系统构建用于 SFT 和 DPO 设计的源码。
  - 在对 LLM 分类方式进行文档化时，发现 LLM 生成的代码并未传递完整 Markdown，而只传递了前 3000 字符，已修改为按原需求传递完整 Markdown。
  - 通过此次工作再次确认文档化不仅是简单记录，而是验证代码实际行为的过程。
  - 在 Markdown → JSONL 转换过程中，RunPod 服务器意外停止后重新启动 Streamlit 应用时，观察到已有进度未被重置而得以继续。
  - 应用重启后，正在处理的文件回到 `pending` 状态，重新启动时会复用已有分类结果，从同一文件继续处理。
  - 长时间转换任务需要提前设置通知，以便及时发现 RunPod 服务器关闭或无响应的情况。
  - 路线图: [docs/roadmaps/2026-06-25-source-analysis-scoring-architecture.md](docs/zh/roadmaps/2026-06-25-source-analysis-scoring-architecture.md)
  - 路线图: [docs/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md](docs/zh/roadmaps/2026-06-25-markdown-jsonl-llm-classification.md)
  - 路线图: [docs/roadmaps/2026-06-25-qwen-pr-review-workflow.md](docs/zh/roadmaps/2026-06-25-qwen-pr-review-workflow.md)
  - 观察日志: [docs/observations/2026-06-25-qwen-markdown-classification-observation.md](docs/zh/observations/2026-06-25-qwen-markdown-classification-observation.md)
  - 回顾: [docs/retrospectives/2026-06-25-source-analysis-scoring.md](docs/zh/retrospectives/2026-06-25-source-analysis-scoring.md)

### 2026 年 6 月 22 日

- 为 Godot 官方文档 RAG 分类器添加了本地 PostgreSQL 设置
  - 基于 Docker Compose 整理了运行 `pgvector/pgvector:pg16` 容器的方案。
  - 将数据库 payload 列与 `docs_chunks.jsonl`、`api_mapping.jsonl`、`label_prototypes.jsonl` 的字段名保持一致。
  - 定义了 `docs_chunks`、`api_mapping`、`label_prototypes`、`ingest_reports` 表以及 keyword/exact 搜索索引。
  - 保留 embedding 列，实际的向量索引将在确定嵌入模型维度后通过单独 migration 创建。
  - 数据库设置文档: [docs/database/2026-06-22-local-postgres-setup.md](docs/zh/database/2026-06-22-local-postgres-setup.md)
- 记录了 Markdown → JSONL 转换器和本地 DB 注入准备过程的回顾
  - 整理了不直接将官方文档 Markdown 写入 DB，而是先转换为 JSONL 中间产物进行预览/验证的流程。
  - 将转换结果划分为 `docs_chunks`、`api_mapping`、`label_prototypes`，并以便于写入本地 PostgreSQL 的结构保存，记录了原因。
  - 回顾: [docs/retrospectives/2026-06-22.md](docs/zh/retrospectives/2026-06-22.md)
- 回顾了将仓库公开后又转为私有的原因以及对公开的思考
  - 由于对当前能力的不安，公开感到有压力，但认为共享记录可以帮助他人，也能提升自己的成长速度。
  - 计划在 Oracle Cloud 24GB VRAM 环境下部署本地 LLM endpoint，以用于 GitHub workflow/PR 评审自动化，也一并记录。
  - 由于 Oracle Cloud 账户丢失以及 RunPod 设置繁琐，决定将基于 LLM 的 PR 评审自动化留待以后再实现。
- 今天剩余的任务是将约 1,500 份官方文档 Markdown 转换为 JSONL 并推送到本地 DB
  - 单个文件的转换比预期耗时，尚不确定能否在今天完成全部 1,500 份。
  - 依据当前日志，约 1 小时 9 分钟内处理了 `done` 39 个 + `deferred` 4 个，共计 43 个文件。
  - 平均速度约为每个文件 1.6 分钟，预计全部 1,570 个文件的转换需要约 42 小时。
- 由于明天和后天可能没有时间，整理了后续验证计划
  - 将已生成的 JSONL 注入本地 PostgreSQL，检查是否可检索。
  - 按照 [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/zh/roadmaps/2026-06-21-initial-rag-classifier-architecture.md) 的工作流，在 Python 脚本中进行小规模验证：source code → AST Parser → Retriever → evidence JSONL → Qwen 3.6 API 调用。
  - 期间将检查 Qwen 3.6 基于 Retriever 依据的响应情况。

### 2026 年 6 月 21 日

- 感觉需要重新编写整个 Godot LLM/RAG/SWE Agent 架构
  - 迄今为止是先有部分工作和产出，导致整体基准动摇
  - 认为应先把整体架构统一整理，然后再分别设计每个步骤的细节架构
  - 将数据收集、官方文档分析、分块（Chunking）、RAG、标注、SFT/DPO、SWE Agent 等流程分阶段拆分后重新规划
- 将 Godot 官方文档 RAG 分类器的模式和架构整理为主路线图文档
  - 定义将 `outputs/godot_docs_full/pages` 的 Markdown 原始文件转换为 JSONL 的标准
  - 将 `docs_chunks`、`api_mapping`、`label_prototypes` PostgreSQL 表草案及索引策略文档化
  - 记录 AST 解析器、检索器、验证器、Qwen 3.6 的职责划分与注入顺序
  - 路线图: [docs/roadmaps/2026-06-21-initial-rag-classifier-architecture.md](docs/zh/roadmaps/2026-06-21-initial-rag-classifier-architecture.md)
- 记录了向 Qwen 询问 Markdown → JSONL 转换器实现方向的回顾内容
  - 总结出不仅需要简单的 CLI 转换器，还需支持网页上传、API key 输入、转换差异检查、模式校验、多表路由等功能
  - 明确指出一个 Markdown 文件可以同时映射到 `docs_chunks`、`api_mapping`、`label_prototypes`
  - 回顾: [docs/retrospectives/2026-06-21.md](docs/zh/retrospectives/2026-06-21.md)

### 2026 年 6 月 20 日

- 决定在数据收集过程中思考防御标准，以避免收集到恶意数据
  - 由于 AI 生成的代码或文档可能包含 ASCII 变形、Unicode 混淆字符、不可见控制字符、混淆字符串等，需要在收集阶段考虑如何检测并规范化
  - 与其单纯大量收集 GitHub 数据，不如先制定过滤恶意/污染/混淆数据的标准，这一点更为重要
- 由于条件问题，近期的工作可能会稍作延迟

### 2026 年 6 月 18 日

- 昨天在咖啡馆喝了大约 1 升咖啡，导致今天状态极差，无法正常编码
- 将 6 月 17 日制作的 Godot RAG 分块/后处理产出全部从基准线中移除
  - v1 `docs_chunks.jsonl`、v2 `docs_chunks_v2.jsonl`、v3/v3.1 catalog/index/mapping 产出删除
  - 分块/后处理/验证草稿脚本以及初始 RAG chat/index 草稿也一起删除
  - `work/godot_rag/` 目前保持空置，避免将错误产出作为基准线
- 将整理原因记录为回顾
  - 判断在充分分析原始官方文档结构之前就开始分块是问题所在
  - 原本想以整个 Godot 官方文档为依据的目标，因 LLM 随意挑选的 “MVP 核心 API” 以及硬编码/过度强化的方向而被污染
  - 说明在我未指示的情况下，ChatGPT/Codex 会自行缩小范围，或在步骤完成前假设已有答案并生成后续产出
  - 认为当 LLM 生成物、正则候选、官方文档依据、用户批准的规则的来源混合时，无法作为标注器/RAG 判别器的依据
- 再次记录当前架构的不足之处
  - 静态分析层薄弱
  - 缺少基于 GDScript AST/解析器的验证
  - Godot 项目依赖图薄弱
  - 执行/语法验证薄弱
  - 标签 taxonomy 仍显粗糙
  - LLM 生成物与验证答案的来源区分不足
  - 数据泄漏/去重设计不足
- 将下一步工作方向重新设定为 `godot_docs_full` 原始分析
  - 不是直接重新制作 RAG 或 catalog，而是先分析 `outputs/godot_docs_full/pages` 本身
  - 需要确认 class reference、migration、tutorial 文档各自的 Markdown 结构
  - 根据 Godot 官方文档结构，重新设计使用页面级、章节级、API 成员级中哪种分块单元
  - 在分块之前先定义验证报告的基准
- 开发回顾: [docs/retrospectives/2026-06-18-godot-rag-reset.md](docs/zh/retrospectives/2026-06-18-godot-rag-reset.md)

### 2026 年 6 月 17 日

- 将 Godot 4 编码模型方向从单纯的 Q&A 学习重新整理为 SWE-agent 轨迹学习视角
  - 认为仅靠小规模的 instruction Q&A 难以处理 “帮我做地图” 之类的项目级请求
  - 实际编码代理需要包括仓库浏览、相关文件选择、代码修改、测试/验证、生成补丁等完整轨迹
  - 记录相关关键词 `Long-context repository-level software engineering agent training`、`SWE-agent trajectory training`
  - 参考案例包括 SWE-agent trajectories、SWE-smith、SWE-Gym、CoderForge-Preview、ACC、RepoBench/CrossCodeEval/RepoCoder、aiXcoder CoLT、godot-dodo、wallstoneai 数据集
- 将 Godot LLM 开发整体路线图以图片和文档形式记录
  - 将整体流程整理为 `数据 -> 第一次 RAG 聊天机器人 -> SFT -> DPO -> SWE Agent` 阶段
  - 从 Stage 0 准备阶段到 Stage 6 持续改进，划分为数据收集/结构化、第一次 RAG 聊天机器人、数据标注、模型训练、SWE Agent 开发、运营/再训练等流程
  - 核心是先将第一次 RAG 聊天机器人打造为 Godot 文档专家，再利用该机器人对 GitHub 数据进行标注/加工，随后进行模型训练并扩展为 SWE Agent
- 将基于 Godot RAG 判别器的数据生成结构以备忘录形式补充
  - 不让 LLM 决定最终标签，标签和验证由系统流水线决定
  - LLM 仅承担生成辅助角色，如修改代码、说明、SFT 问答、DPO 差答、补丁草案等
  - 记录基于 API 映射 DB、官方文档向量 DB、标签原型 DB 的符号提取、检索、标签打分、JSONL 组装/验证全过程
  - 将生成目标数据集归纳为 version classification、api mapping、migration fix、instruction SFT、DPO preference、repo explorer、patch generation、metadata verification 八类
- 将 Godot RAG 判别器到 Qwen 3.6 编码模型的 MVP 开发流程单独以备忘录形式整理
  - 记录从准备 `godot_docs_full.zip` 原始文档到基于 `chunk_docs.py` 的第一次分块、Godot 专用后处理、搭建本地检索基础设施的全过程
  - 通过组合 Vector DB、Keyword Index、Reranker、API Mapping DB、Label Prototype DB，实现标签由系统决定的结构
  - 将 GitHub 数据结构化后运行 RAG 判别器，LLM 仅承担修改代码/说明/QA 示例等生成辅助角色
  - 在第一次 Qwen 3.6 SFT 中以 Godot 4 为首要目标，输出 GDScript 基础代码，拒绝 Godot 3 API，随后通过 DPO 与 SWE 扩展
- 为解决 GitHub 草稿图（GitHub Grass）显示问题，整理 Git 作者/邮箱设置
  - 将全局 Git 设置改为 `yyeongjin <appsky1888@gmail.com>`
  - 发现 `main` 历史的 author/committer 邮箱混杂了本地主机邮箱、naver 邮箱、GitHub noreply 等
  - 将 `main` 历史的 author/committer 统一为 `yyeongjin <appsky1888@gmail.com>` 并推送到远程
  - 重写前的状态保存在本地备份分支 `backup/before-author-email-rewrite-2026-06-17` 中
- 记录文档
  - 研究笔记: [docs/research-notes/2026-06-17-swe-agent-trajectory-keywords.md](docs/zh/research-notes/2026-06-17-swe-agent-trajectory-keywords.md)
  - 研究笔记: [docs/research-notes/2026-06-17-godot-rag-labeler-data-generation.md](docs/zh/research-notes/2026-06-17-godot-rag-labeler-data-generation.md)
  - 研究笔记: [docs/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md](docs/zh/research-notes/2026-06-17-godot-rag-to-qwen-coding-model-flow.md)
  - 路线图: [docs/roadmaps/2026-06-17-godot-llm-roadmap.md](docs/zh/roadmaps/2026-06-17-godot-llm-roadmap.md)
  - 开发回顾: [docs/retrospectives/2026-06-17-godot-rag-judge.md](docs/zh/retrospectives/2026-06-17-godot-rag-judge.md)

### 2026 年 6 月 14 日

- 在前往首尔的巴士上重新整理了对 Godot 4 数据集/RAG 流程的疑问
  - 之前的设想是爬取 Godot 官方文档，将 GitHub 项目转换为 `md`、`jsonl` 格式后，通过 RAG 聊天机器人判断是 Godot 3 还是 Godot 4
  - 但实际担心是否能一次性将整个项目上下文和检索到的官方文档片段放入模型输入上下文中
- 思考 RAG 聊天机器人输入上下文的限制
  - 一个 GitHub 项目包含 README、目录结构、多个 `.gd` 文件、场景文件、资源路径等
  - 再加上通过 RAG 检索到的官方文档，会导致输入过大，认为比单纯收集文档更重要的是设计如何筛选文件和文档片段
- 整理对问答数据集形式的疑问
  - “帮我做地图” 之类的请求可能并非只需要一段代码回答
  - 实际上需要进行项目结构分析、资产确认、现有代码风格审查、Godot 4 语法检查、决定修改文件等多个推理步骤
  - 因此思考仅在 instruction 数据集中放入最终代码是否足够，是否需要保留搜索与判断过程的数据
- 考虑在块级处理时 Python 权重可能再次占优势的风险
  - 即使请求 “用 Godot 4 做地图”，模型在块级读取项目和文档时，Python 为主的预训练权重可能仍会浮现
  - 需要在提示前段强力注入 Godot 4 上下文，并在数据预处理阶段更严格过滤掉 Godot 3 代码或 Python 风格的答案
- 今日总结
  - RAG 或爬取本身并非解决方案，关键在于设计模型在实际请求中读取何种上下文并作何判断
  - 将项目上下文按文件/角色/依赖划分，instruction 数据不仅包含最终答案，还在必要时加入搜索与判断流程的内容
  - 为防止 Godot 4 上下文在推理过程中被稀释，需要在提示、标签、过滤、偏好数据标准上更强力设计
- 开发回顾: [docs/retrospectives/2026-06-14.md](docs/zh/retrospectives/2026-06-14.md)

### 2026 年 6 月 12 日

- 久违地决定重新撰写开发回顾
  - 由于一直想留下完美的记录，反而拖延了记录
  - 为了有意义地保留过去约 10 天的尝试和思考，整理了为 Godot 专用编码模型进行调研和架构设计的过程
- 为了降低 RunPod 使用费用，尝试在本地 PC 部署 Qwen 系列模型
  - 在 RTX 3060 环境下尝试通过 WSL 运行 9B 模型
  - 但网络连接速度和响应延迟问题严重，实际生成答案前的思考阶段就耗时超过 5 分钟，遂中止本地运行实验
- 为了训练 Godot 专用模型，先调查数据集收集方式
  - 将 Hugging Face 的 [`wallstoneai/godot-gdscript-dataset`](https://huggingface.co/datasets/wallstoneai/godot-gdscript-dataset) 视为参考数据集
  - 通过 Gemini 分析该数据集的生成方式
  - 核心是将 GitHub 仓库层面的 [README.md](README.md)、`.gd` 文件、项目结构合并为一段文本，并利用 `project.godot` 配置文件和 GDScript 语法差异对 Godot 3/4 版本进行分类
  - 特别是利用 `config_version`、`config/features`、`onready var`、`@onready`、`KinematicBody`、`CharacterBody3D` 等版本线索，可对没有 JSON 依赖文件的非主流语言进行版本过滤，获得了此类洞见
- 为了理解微调流程，参考了针对 OPL 这门古老编程语言的微调视频
  - 参考链接: https://www.youtube.com/watch?v=5wGD92ktQL4
  - 但感受到，收集数据集与将其转化为可实际训练的形式是两个独立的问题
- 向 SSAFY 教练请教如何高效收集特定版本的非主流语言数据
  - 目前参考的 Godot 数据集更接近 raw 代码数据集，而非用于 assistant 训练的 Q&A 数据集
  - 若要制作聊天机器人产品，需要先利用 LLM 生成问答对，再加工为 instruction 数据集，而不是直接使用 raw 数据
  - 若不经过此过程，模型在“请帮我设计地图”等请求上可能仍会生成大量基于 Python 的答案
- 将 [`ise-uiuc/Magicoder-Evol-Instruct-110K`](https://huggingface.co/datasets/ise-uiuc/Magicoder-Evol-Instruct-110K) 作为 instruction 数据集候选进行检查
  - 大多数内容以 Python 为主，直接用于 Godot 4 专用训练数据并不合适
  - 虽然思考“是否可以在不明确提及 Godot 的情况下让模型给出 Godot 答案”，但由于现有模型的 Python 权重较大，明确提供 `Godot` 语境更有助于提升正确答案的概率
- 向学校前辈请教 RAG 与 Prompting 的方向
  - 与其把全部数据注入模型，不如构建基于 Markdown 文档的向量检索结构，让模型通过检索获取所需信息，这种方式更为现实
  - 重新索引大规模文档的成本和时间很高，因而在当前阶段，基于检索/Prompting 的结构可能比直接训练更适合
- 为构建 Godot 专用编码模型设计初步架构
  - 最初设想 `数据集收集 → 问答数据集生成 → 模型训练` 的简单流程
  - 但若不了解 Godot 3 向 4 的迁移细节，就难以实现准确的过滤和答案生成，存在 Godot 3 代码、Python 代码、旧版 API 混入答案的风险，遂重新思考架构
- 为实现 Godot 3/4 版本分类与转换，设计在前端部署基于官方文档的 RAG 聊天机器人结构
  - 爬取 Godot 官方迁移文档和 Godot 4 文档，构建 RAG 聊天机器人，并利用该机器人判断收集的数据是 Godot 3 还是 4
  - 仅对被判定为 Godot 4 的数据进行 instruction 数据集加工
- 通过 ChatGPT 进一步获取 SFT/DPO 学习方向的洞见
  - 在 SFT 中可以设计诸如 Godot 3/4 分类、Godot 3 → 4 转换、Godot 4 代码生成、Godot 4 错误修复、Godot 3 API 拒绝/校正等任务
  - 在 DPO/Preference 中，可将 “差答案 = 混有 Godot 3 代码的答案”、 “好答案 = 纯 Godot 4 代码答案” 作为偏好数据进行构建
- 使用 [`unclecode/crawl4ai`](https://github.com/unclecode/crawl4ai) 爬取 Godot 官方文档
  - 起始文档: https://docs.godotengine.org/en/stable/tutorials/migrating/upgrading_to_godot_4.html
  - 包含 Godot 4 官方文档、Godot 3 → 4 迁移文档、Godot 4 类参考、Godot 4 教程等，累计爬取约 1,500 页并完成文档化
  - 虽然看起来量很大，但相对于模型上下文容量，仅约占 3% 左右
- 向学校前辈进一步请教数据存储与训练流水线的磁盘 I/O 瓶颈
  - 建议不要实时进行微调，而是实时完成数据获取与前后处理，训练采用批处理方式更佳
  - 当数据集累计到一定规模后，再进行强化学习或微调，采用基于指标的批处理策略
  - 重新索引成本在结构上难以完全消除，因此数据获取与加工流水线的稳定性比训练实时性更为重要
- 当前整理的整体方向
  - 爬取官方文档，构建基于 Godot 4 的 RAG 知识库
  - 收集 GitHub 上的 Godot 项目，按仓库合并 README、项目结构、GDScript 文件
  - 利用 `project.godot` 配置和 Godot 3/4 语法差异进行首次过滤
  - 通过 RAG 聊天机器人进一步判断 Godot 3/4、旧版 API 使用情况以及 Godot 4 适配性
  - 从经筛选的 Godot 4 数据中生成 instruction/response 数据
  - 使用 SFT 与 DPO/Preference 数据训练 Godot 4 编码模型
- 回顾
  - 过去 10 天因为只想留下完成的成果，反而没有记录过程
  - 但正是那些失败的实验、卡住的点以及中途的判断转变，才是指引下一步方向的重要记录
  - 今后将不再追求完美结果，而是持续记录尝试与判断的过程，以此不断进步
- 开发回顾: [docs/retrospectives/2026-06-12.md](docs/zh/retrospectives/2026-06-12.md)

### 2026 年 6 月 2 日

- 决定尝试使用 Godot 工作辅助模型 [`bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit`](https://huggingface.co/bekoozkan/godot-qwen2.5-coder-7b-instruct-bnb-4bit)
  - 但该模型缺乏图像解析能力，因此计划让 Codex 承担直接查看和解析资产图像的辅助角色
  - Codex 将在 [assets/ASSET_LABELS.md](assets/ASSET_LABELS.md) 中以英文说明保存资产路径、像素尺寸、用途、是否重复、注意事项
  - 计划让 Qwen 在进行 Godot 编码时，参考文档化的资产说明，而不是直接打开 PNG 文件
- 在 Qwen 中通过 `web-search-mcp` 调查 Reddit MCP 候选，并添加 [`karanb192/reddit-mcp-buddy`](https://github.com/karanb192/reddit-mcp-buddy)
  - 将 Reddit 搜索/调查流程接入 MCP，以更容易找到社区案例或 Godot 相关问题的解决资料，进行实验
- 查看本地可轻松运行模型的参考项目 [`noonghunna/club-3090`](https://github.com/noonghunna/club-3090)
  - 将评估是否可以参考该项目简化本地 GPU/服务器环境下的模型运行配置
- 将 [`hiyouga/LLaMA-Factory`](https://github.com/hiyouga/LLaMA-Factory) 作为微调/训练实验候选进行检查
  - 若未来需要针对 Godot 工作模式或失败案例进行模型适配/微调，将尝试使用它
- `qwen2.5-coder` 的响应表现因 vLLM 与 llama.cpp 的运行情况而不同
  - 在 llama.cpp 中，Qwen Code 的 tool calling 未能正确连接，出现输出 `<function=glob>` 等文本的问题
  - vLLM 侧因运行方式更有可能支持 tool calling，但在当前实验中，两者均未能稳定实现代码修改
  - 目前的模型/部署组合缺乏把握整体项目上下文并进行修复的能力，但我们决定不放弃，而是将其视为微调/环境对齐的任务，以期将其打造为 Godot 编码工具
  - 目标是将 Qwen 从受限的辅助工具转变为能够实际进行代码修改的编码代理
- 教练提到的 AlphaEvolve 将进一步寻找相关洞见，必要时评估是否将其引入项目的实验/优化流程
- 开发回顾: [docs/retrospectives/2026-06-02.md](docs/zh/retrospectives/2026-06-02.md)

### 2026 年 6 月 1 日

- 运行 Godot 项目并检查地图生成结果
  - 今天的实际项目工作主要是启动 Godot 查看地图状态
  - 由于模型无法稳定解析图像和屏幕结果，导致难以判断地图改进
- 在个人私密仓库中自定义 Web Research MCP
  - 将 `web-search-mcp` 调整至符合所需的搜索流程和输出
  - 在除 Qwen Code 之外的工具中，Web-search MCP 的使用体验不如预期，感到有些困惑
- Qwen Code、Codex、OpenCode 对比测试
  - Qwen Code 经常出现重复回答和计划重试的情况
  - Codex 与 OpenCode 在理解 Godot 上下文和图像解析方面表现出局限
  - 部分工具在制定计划时失败，子代理为研究目的查询文件系统等，导致流程偏离
- Godot 专用模型实验
  - 在 RunPod 使用 Hugging Face `bekoozkan/godot-gemma-4-e4b-it-GGUF` 模型
  - 参考: https://huggingface.co/bekoozkan/godot-gemma-4-e4b-it-GGUF
  - 多个模型倾向于提出针对旧版 Godot 代码模式的建议，因而尝试专用模型
  - 但该专用模型参数较小、上下文理解较弱，未达到预期的稳定性
- AI 工具使用回顾
  - 如果不按文档进行微调，Qwen Code 即使换模型也难以解决重复问题
  - 没有实际运行画面验证的 Godot 工作难以视为完成
  - 觉得该领域与自己不太匹配
  - 决定从明天开始自行收集所需的 Godot 工作模式并尝试微调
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
  - 在 Qwen 自动化工作流中，将 `QwenLM/qwen-code` 专用的 repository guard 调整为当前仓库的基准
- 整理 RunPod 自托管 Qwen API 对接方式
  - 根据 GitHub Actions Secrets 需要 `OPENAI_API_KEY`、`OPENAI_BASE_URL`、`OPENAI_MODEL`
  - `QWEN_CODE_BOT_TOKEN`、`CI_BOT_PAT` 并非模型 API 密钥，而是用于 GitHub PAT 的标识
- CI 整理
  - 移除基于 Qwen Code 原始结构的 SDK Python 检查和 E2E Tests 工作流
  - 当前项目没有 `packages/sdk-python`、`npm run build`、`npm run bundle`、`test:e2e` 等结构，直接保留原 CI 会导致失败
  - 将 `Idea World CI` 简化为适配当前仓库的 `npm ci` + `npm run lint`
  - 在 PR #3 中完成最新 lint 检查并手动运行 Qwen PR Review，随后完成 squash 合并
- 调查 Web Search MCP
  - 确认提供 `bing`、`brave`、`duckduckgo` 搜索的 `web-search-mcp`
  - 参考: https://github.com/mrkrsl/web-search-mcp
  - 计划后续 fork 并根据搜索结果格式和 Qwen Code 流程进行自定义
- 使用 Qwen 3.6 模型时发现的问题
  - 将 `.github` 工作流直接同步误解为仅复制 `.qwen` 部分文件
  - 确认越是简单的目录同步任务，需要先进行源/目标 diff 验证
  - 虽然网页搜索能力提升，但将搜索结果解读为代码工作上下文的能力仍需单独验证
- 下午 2 点后因网络故障导致 RunPod Qwen 服务器中断，后续自动化验证被迫中止
- 开发回顾: [docs/retrospectives/2026-05-29.md](docs/zh/retrospectives/2026-05-29.md)

### 2026 年 5 月 28 日

- 项目创建
- 农业游戏概念整理
- 游戏资源收集并下载完成（132 个 PNG）
  - GitHub 仓库克隆：GuardianofNature、FarmLands、Sproutville、OldTownFarm、claude-farmer
  - 来源：Sprout Lands（Cup Nooble，CC0）、SpriteCook（CC0）、Kenney（CC0）、CraftPix（免费许可证）
  - 资源分类：characters（26 个）、tiles（19 个）、objects（36 个）、ui（31 个）
  - 均可商业使用
- CI/CD 流水线设置：GitHub Actions + reviewdog + ESLint + actionlint
  - ESLint v9 flat config 迁移（`.eslintrc.json` → `eslint.config.js`）
  - reviewdog `fail_level` bug 修复（`errors` → `error`）
  - CodeRabbit AI PR 评审 — 所有检查通过（5/5 ✅）
  - CodeFactor 集成完成 — 代码评分（A~F）自动评估
- AI 工具集成：CodeRabbit + Qwen Code（RunPod 自托管）
- LLM：Qwen 3.6 35B（RunPod）进行开发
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
