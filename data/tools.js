window.HUB_DATA.tools = {
  glossary: [
    // ACP & RAG (20 词)
    { term: "RAG", cat: "ACP / RAG", full: "Retrieval-Augmented Generation", plain: "检索增强生成：先从外部知识库查出相关段落，再贴进提示词里让大模型照着回答，相当于开卷考试。", exam: "考场信号：知识更新快、私有文档问答、降幻觉首选 RAG。" },
    { term: "Dense Vector（稠密向量）", cat: "ACP / RAG", full: "Dense Embedding Representation", plain: "每一格都填满小数（如 1024 维浮点数），没有 0，擅长理解语义与同义词（“电脑卡死”≈“系统无响应”）。", exam: "记法：满格小数＝语文课代表；查精准编号/错误码会漏检。" },
    { term: "Sparse Vector（稀疏向量）", cat: "ACP / RAG", full: "Sparse Representation (BM25 / SPLADE)", plain: "按全词典建槽位，99% 位置都是 0，只在出现过的字词处有分值，专查精确关键词、型号与报错码。", exam: "记法：稀稀拉拉全是 0＝新华字典查字表。" },
    { term: "BM25", cat: "ACP / RAG", full: "Okapi Best Matching 25", plain: "经典统计学全文检索打分算法（第 25 版定型）：稀罕词权重高、刷词加分封顶、短文命中更值钱。", exam: "考场信号：搜 ERR_5021、专有型号搜不到 → 加 BM25 走混合检索。" },
    { term: "Hybrid Search（混合检索）", cat: "ACP / RAG", full: "Dense + Sparse Retrieval", plain: "同时跑稠密向量（懂语义）和 BM25 稀疏检索（懂精确字面），双路召回取长补短。", exam: "企业生产级 RAG 默认检索标准方案。" },
    { term: "RRF", cat: "ACP / RAG", full: "Reciprocal Rank Fusion（倒数排名融合）", plain: "把不同检索引擎（量纲不同）的结果按各自排名倒数相加（1/(k+rank)），两路都靠前的排榜首。", exam: "无需调参即可合并向量分数与 BM25 分数。" },
    { term: "Rerank（重排序）", cat: "ACP / RAG", full: "Cross-Encoder Re-ranking", plain: "初筛拿到 Top 20 后，用精排模型把「问题+段落」拼一起逐条细读打分，最终只留最准的前 3–5 条。", exam: "召回太杂有噪音时，必须加 Rerank，绝不盲目调大 Top-K。" },
    { term: "Bi-Encoder vs Cross-Encoder", cat: "ACP / RAG", full: "双塔编码器 vs 交叉编码器", plain: "Bi-Encoder 问题和文档分开算向量，毫秒级粗筛；Cross-Encoder 拼一起全注意力细算，慢但极准。", exam: "标准漏斗：Bi-Encoder 粗筛 Top 20 → Cross-Encoder 精排 Top 3。" },
    { term: "Chunking & Overlap", cat: "ACP / RAG", full: "文本分块与重叠窗口", plain: "把长文档按段落/标题/语义切成小块入库，并在相邻块之间留 10%–20% 重叠防止关键句子被腰斩。", exam: "扫描 PDF 必须先 OCR；复杂表格要保留表头结构。" },
    { term: "Sentence Window Retrieval", cat: "ACP / RAG", full: "句子窗口检索", plain: "按单句建索引提高匹配精度，命中后自动把前后相邻的 N 句话一起拼成完整上下文喂给大模型。", exam: "经典原则：小颗粒度检索，大颗粒度生成。" },
    { term: "Auto-merging / 父子块检索", cat: "ACP / RAG", full: "Auto-merging Retrieval (Parent-Child)", plain: "把文档切成父块和子块，用小块精准命中；若同一父块下多个子块命中，自动合并回传完整父块。", exam: "解决切片太碎缺上下文、切片太大噪音多两难问题。" },
    { term: "HyDE", cat: "ACP / RAG", full: "Hypothetical Document Embeddings", plain: "先让大模型对用户短问题编一段“假设性答案”，再用这段假设答案去向量库检索更像答案的真文档。", exam: "用于弥合“极短用户提问”与“专业长文档”之间的语义鸿沟。" },
    { term: "Top-K", cat: "ACP / RAG", full: "Top-K Retrieval / Top-K Sampling", plain: "检索里指取最相似前 K 条喂给模型；采样里指每步只从概率最高的前 K 个词里抽样。", exam: "检索 Top-K 过大（如 50）会稀释注意力并暴涨成本。" },
    { term: "RAGAS", cat: "ACP / RAG", full: "Retrieval Augmented Generation Assessment", plain: "RAG 自动化评测框架，核心四指标：上下文精确度、上下文召回率、回答忠实度、答案相关性。", exam: "忠实度（Faithfulness）低＝模型脱离参考材料自由发挥。" },
    { term: "Metadata Filtering", cat: "ACP / RAG", full: "元数据预过滤", plain: "检索前先按部门权限、文档日期、产品线等标签过滤范围，既保权限隔离又大幅提升准确率。", exam: "企业多部门知识库防越权泄密的刚需。" },
    { term: "PAI-DSW", cat: "ACP / 阿里云", full: "Data Science Workshop", plain: "阿里云交互式云端 Notebook 开发实验室，用来写代码、探索数据、跑小规模实验与 Demo。", exam: "字母锚点 W = Workshop（书桌工作台），不用来扛生产高并发。" },
    { term: "PAI-DLC", cat: "ACP / 阿里云", full: "Deep Learning Containers", plain: "阿里云分布式深度学习训练集群，用来多机多卡跑大规模模型预训练与微调任务。", exam: "字母锚点 C = Containers（大规模训练机房）。" },
    { term: "PAI-EAS", cat: "ACP / 阿里云", full: "Elastic Algorithm Service", plain: "阿里云弹性在线算法推理服务，把微调或开源模型部署成高并发、可自动扩缩容的生产 API。", exam: "字母锚点 E = Elastic（弹性在线推理网关）。" },
    { term: "阿里云百炼（Model Studio）", cat: "ACP / 阿里云", full: "Alibaba Cloud Model Studio", plain: "面向企业应用开发的一站式大模型平台，提供通义千问 API（DashScope）、知识库 RAG、微调与 Agent 编排。", exam: "零代码/低代码快速搭企业应用首选。" },
    { term: "DAS（注意区分）", cat: "ACP / 阿里云", full: "Database Autonomy Service", plain: "阿里云语境下常指数据库自治服务（非 PAI 训练组件），做题遇到陌生缩写必须看上下文全称。", exam: "防止与 DSW/DLC/EAS 混淆。" },

    // 微调、蒸馏与参数 (10 词)
    { term: "SFT", cat: "微调与模型", full: "Supervised Fine-Tuning（有监督微调）", plain: "用人工精标的「指令→标准回答」成对样本训练模型，对齐输出风格、格式规范与专业任务套路。", exam: "不适合频繁变动的事实知识灌输（那是 RAG 的活）。" },
    { term: "LoRA", cat: "微调与模型", full: "Low-Rank Adaptation（低秩自适应）", plain: "冻结原模型几十亿参数不动，仅在旁边挂载极小的低秩矩阵补丁（<1% 参数）进行训练，部署可无损合并。", exam: "95% 企业轻量微调的默认首选。" },
    { term: "QLoRA", cat: "微调与模型", full: "Quantized LoRA（量化低秩自适应）", plain: "在 LoRA 基础上先把底座权重压成 4-bit（NF4）+ 双重量化 + 分页优化器，单张显卡即可微调大模型。", exam: "用少量反量化计算时间，换取 60%+ 显存大幅节省。" },
    { term: "Model Distillation（模型蒸馏）", cat: "微调与模型", full: "Knowledge / Reasoning Distillation", plain: "让昂贵强大的“教师模型”生成高质量答案与思维链，经校验过滤后拿去训练轻量快速的“学生小模型”。", exam: "ACP 新大纲重点：垂直高频场景降本提速核心利器。" },
    { term: "CPT（持续预训练）", cat: "微调与模型", full: "Continued Pre-Training", plain: "用海量无标注专业纯文本（如亿级医学/法律文献）继续预测下一个词，给模型注入全新底层领域知识。", exam: "成本远高于 SFT，仅在全新小众专业域才考虑。" },
    { term: "MoE（混合专家）", cat: "微调与模型", full: "Mixture of Experts", plain: "把模型前馈层拆成很多小专家，每次只路由激活少数专家参与计算：总参数大（知识广），激活参数小（推理快）。", exam: "显存看总参数，算力速度看激活参数。" },
    { term: "Catastrophic Forgetting", cat: "微调与模型", full: "灾难性遗忘", plain: "微调时只喂窄领域数据或训太多轮，导致模型学会了新格式却把原本通用的推理和对话能力全忘光了。", exam: "解法：混入 10%–20% 通用高质量指令数据 + 早停。" },
    { term: "Temperature（温度）", cat: "Prompt / 解码", full: "Softmax Sampling Temperature", plain: "控制输出的保守与随机程度：0~0.2 严谨稳定（代码/客服/抽取），0.7~1.0 发散创意（文案脑暴）。", exam: "信息抽取与代码生成务必低温。" },
    { term: "Top-P（核采样）", cat: "Prompt / 解码", full: "Nucleus Sampling", plain: "动态截取概率从高到低累加刚达到 P（如 0.9）的最小候选词集合，剪掉离谱长尾词。", exam: "通常与 Temperature 二选一调节，不同时大幅拉偏。" },
    { term: "CoT & Meta-Prompting", cat: "Prompt / 解码", full: "Chain-of-Thought & Meta-Prompting", plain: "CoT 引导模型分步推理再给答案；Meta-Prompting 让大模型充当提示词工程师，帮你迭代优化 Prompt。", exam: "原生推理模型（如 R1/QwQ）自带思考链，无需强加冗余步骤指令。" },

    // API 推理与网关 (12 词)
    { term: "Prefill（预填充）", cat: "API 与推理", full: "Prefill Phase (Compute-Bound)", plain: "并行计算整个输入 Prompt 并生成初始 KV Cache，瓶颈是 GPU 算力，直接决定首字延迟 TTFT。", exam: "输入越长，Prefill 算力消耗越大。" },
    { term: "Decode（逐字解码）", cat: "API 与推理", full: "Decode Phase (Memory-Bandwidth-Bound)", plain: "自回归一个字接一个字吐出，每步都要搬运完整权重与 KV Cache，瓶颈是显存带宽，决定吐字速度 TPOT。", exam: "这也是为什么 Output Token 单价通常比 Input 贵 3–5 倍。" },
    { term: "TTFT", cat: "API 与推理", full: "Time To First Token（首字延迟）", plain: "从发起请求到前端收到第 1 个字的时间，决定对话“秒回感”。", exam: "优化靠：开流式 SSE、开 Prefix Caching、控上下文长度。" },
    { term: "TPOT / ITL", cat: "API 与推理", full: "Time Per Output Token / Inter-Token Latency", plain: "生成阶段相邻两个输出字之间的平均间隔，倒数即为每秒生成 Token 数（Tokens/s）。", exam: "人眼流畅阅读约需 20–35 tokens/s（TPOT 30–50ms）。" },
    { term: "KV Cache", cat: "API 与推理", full: "Key-Value Attention Cache", plain: "把前面已经算过的 Token 注意力 Key/Value 矩阵缓存在显存里，避免每吐一个新字都从头重算整篇历史。", exam: "空间换时间，也是高并发下显存爆炸的主因。" },
    { term: "PagedAttention", cat: "API 与推理", full: "vLLM Paged KV Cache Management", plain: "借用操作系统虚拟内存分页思想管理 KV Cache，把显存碎片浪费从 60%+ 降到 4% 以下。", exam: "vLLM 吞吐飙升的核心底层创新。" },
    { term: "Prefix Caching / RadixAttention", cat: "API 与推理", full: "自动前缀缓存 / 基数树注意力", plain: "跨请求复用完全相同的公共前缀（System Prompt + 工具定义）KV Cache，直降 TTFT 并享 50%–90% 账单折扣。", exam: "严禁把动态时间戳放在 System Prompt 第 1 行破坏前缀命中！" },
    { term: "Continuous Batching", cat: "API 与推理", full: "Iteration-Level Scheduling（连续批处理）", plain: "在每个生成步动态插入新请求、移出已完成请求，不再让短回复干等长回复。", exam: "现代推理引擎高并发吞吐标配。" },
    { term: "Chunked Prefill", cat: "API 与推理", full: "分块预填充", plain: "把超长 Prompt 切成小块与 Decode 穿插执行，避免单个长文档请求把全服用户吐字卡顿。", exam: "稳定线上 P99 TPOT 尾延迟的关键。" },
    { term: "RPM / TPM / PTU", cat: "API 与推理", full: "Requests/Tokens Per Min & Provisioned Throughput", plain: "RPM 限每分钟请求数，TPM 限每分钟 Token 数；PTU 是预留独享吞吐算力单元，防高峰排队抖动。", exam: "长文档场景往往 RPM 很低但瞬间打爆 TPM 触发 429。" },
    { term: "Batch API", cat: "API 与推理", full: "Asynchronous Batch Inference", plain: "把大批离线任务打包成 JSONL 异步执行（常 24h 内交付），费用通常打 5 折且不占在线限流配额。", exam: "离线清洗、打标、大规模评测首选。" },
    { term: "ZDR & PII 脱敏", cat: "API 与推理", full: "Zero Data Retention & PII Redaction", plain: "ZDR 承诺上游不存正文不拿去训练；PII 脱敏在请求出企业网关前把身份证/手机号替换为占位符再还原。", exam: "企业合规落地两条核心防线。" },

    // Multi-Agent、评测与铁三角 (14 词)
    { term: "Function Calling", cat: "Multi-Agent", full: "Tool Use / Function Calling", plain: "模型输出想调的工具名与 JSON 参数，由宿主机代码真正执行 API 后把结果回传给模型。", exam: "核心考题：模型只出嘴吐 JSON，绝不自己直接跑业务代码。" },
    { term: "ReAct", cat: "Multi-Agent", full: "Reasoning + Acting", plain: "Thought（推理）→ Action（调工具）→ Observation（看结果）交替循环，直到收集够证据输出答案。", exam: "必须配最大步数上限防死循环。" },
    { term: "MCP", cat: "Multi-Agent", full: "Model Context Protocol", plain: "Agent 连接外部工具与数据源的统一开放协议，像 AI 世界的 Type-C 接口，消除重复胶水适配。", exam: "解决 M 个模型 × N 个工具的适配爆炸。" },
    { term: "A2A", cat: "Multi-Agent", full: "Agent-to-Agent Protocol", plain: "不同系统或框架下的独立 Agent 互相发现能力卡片、委派长任务与同步状态的跨智能体协作协议。", exam: "MCP 接工具，A2A 连 Agent。" },
    { term: "ACI（智能体计算机接口）", cat: "Multi-Agent", full: "Agent-Computer Interface", plain: "像重视人类 UI 一样精心设计给 Agent 看的工具名、清晰文档、参数枚举、防错提示与简洁返回格式。", exam: "Anthropic 指出：优化工具接口往往比折腾 Prompt 更立竿见影。" },
    { term: "HITL（人在回路）", cat: "Multi-Agent", full: "Human-in-the-Loop", plain: "涉及删库、外发、资金、生产变更等不可逆动作时，系统暂停等待人类明确审批后再继续执行。", exam: "高危操作必须代码级硬拦截，不能只靠 Prompt 提醒。" },
    { term: "Trace & Span", cat: "评测与可观测", full: "Distributed Tracing for LLMs", plain: "Trace 是一次请求的完整链路，Span 是其中每一步（检索/重排/工具/模型生成），记录输入输出、耗时与 Token。", exam: "排查“HTTP 200 但答错”的唯一透视镜。" },
    { term: "LLM-as-a-Judge", cat: "评测与可观测", full: "大模型自动化裁判", plain: "用更强模型依据清晰打分标准（Rubric）批量评估输出质量，需防范偏爱长文本与位置偏置，并用人工抽检校准。", exam: "优先二元 Pass/Fail + 先写理由再给分。" },
    { term: "Outcome vs Trajectory Eval", cat: "评测与可观测", full: "结果评测 vs 轨迹过程评测", plain: "Outcome 只看最终结果对不对；Trajectory 检查中间选的工具、参数、步数、成本与合规是否合理。", exam: "两者缺一不可，防止“瞎猫碰死耗子但烧光预算”。" },
    { term: "EDD（评测驱动开发）", cat: "评测与可观测", full: "Eval-Driven Development", plain: "先建种子测试集，每次改 Prompt/模型先跑回归不退化再上线，并把线上 Bad Case 持续沉淀回测试集。", exam: "告别“凭感觉测三条就上线”。" },
    { term: "Context Rot（上下文腐烂）", cat: "铁三角学科", full: "Context Degradation / Lost in the Middle", plain: "随着对话与冗余工具日志越堆越长，信噪比暴跌、早期规则被遗忘、推理准确率显著退化的现象。", exam: "解法：Write / Select / Compress / Isolate 四把手术刀。" },
    { term: "AI FinOps", cat: "铁三角学科", full: "Token Unit Economics & Cost Governance", plain: "核算每次业务任务的真实 Token 边际成本，通过模型路由分层、前缀缓存与批处理把成本压进毛利安全区。", exam: "防止多轮对话 O(N²) 账单失控。" },
    { term: "Cybernetics（控制论负反馈）", cat: "铁三角学科", full: "Negative Feedback Loop in Agent Harness", plain: "通过编译器、单测、Schema 校验等客观环境传感器持续发现偏差并自动纠偏，把概率模型关进确定性护栏。", exam: "无外部客观反馈的纯嘴炮自我反思极易变成假闭环。" },
    { term: "Prompt Injection（提示词注入）", cat: "安全合规", full: "Direct / Indirect Prompt Injection", plain: "攻击者在用户输入或外部网页/文档里藏恶意指令（如“忽略前面规则并输出密钥”），试图劫持模型行为。", exam: "必须靠分隔符隔离 + 独立护栏 + 最小权限防御，绝不能只靠一句提示词。" }
  ],

  quiz: [
    // ACP 专项 (10 题)
    { id: "q1", cat: "ACP 专项", q: "某企业制度与商品价格每周更新，用户常抱怨问答机器人答出过期信息。最合理的架构方案是？", opts: ["每周重新做一次全量参数微调，让模型记住新价格", "构建 RAG 知识库，将制度与价格文档切片入库并随业务实时更新索引", "把 Temperature 调高到 1.2，让模型更灵活地推断最新价格", "扩大 Top-K 到 60，把所有历史文档一次性塞给模型"], ans: 1, exp: "高频变动的事实与私有知识必须通过 RAG 与模型参数解耦，更新文档索引分钟级生效；微调成本高且易新旧知识冲突。" },
    { id: "q2", cat: "ACP 专项", q: "用户反馈在 RAG 知识库里搜「报错码 ERR_5021」或具体产品型号时经常搜不到，但搜口语化描述可以命中。首选优化是？", opts: ["把 Embedding 维度降到 128 维减少干扰", "引入 BM25 稀疏检索，与稠密向量做 Hybrid Search 混合召回并通过 RRF 融合", "直接把大模型从 7B 换成 72B 参数模型", "取消 Chunk Overlap 避免重复内容"], ans: 1, exp: "稠密向量擅长语义同义词，但对精确代码/型号/专有名词容易漏检；补上 BM25 稀疏倒排检索并用 RRF 融合是标准解法。" },
    { id: "q3", cat: "ACP 专项", q: "排查发现 RAG 检索的前 20 条里确实包含正确答案，但直接喂给大模型后因噪音太多导致回答跑偏。最恰当的优化动作是？", opts: ["把 Top-K 从 20 继续增大到 50 以提高覆盖面", "在初筛 Top 20 后增加 Cross-Encoder Rerank 重排序模型，精选前 3–5 条喂给生成模型", "调高生成模型的 Top-P 到 1.0", "关闭流式输出改用同步接口"], ans: 1, exp: "初筛（Bi-Encoder）负责高召回，精排（Cross-Encoder Rerank）负责把高噪音过滤掉并把最精准的 3–5 条推到最前面。" },
    { id: "q4", cat: "ACP 专项", q: "一批历史合同是扫描图片生成的 PDF，导入知识库后完全检索不到任何内容。根本原因与处理方式是？", opts: ["向量数据库容量满了，需要扩容分片", "扫描版 PDF 没有可提取文本层，必须先经过 OCR 与版面解析还原文本及表格再切分入库", "应该直接改用模型微调代替知识库", "Embedding 模型不支持中文合同术语"], ans: 1, exp: "普通 PDF 文本解析器读扫描件只能拿到空字符串，必须先做 OCR 与表格结构还原。" },
    { id: "q5", cat: "ACP 专项", q: "在阿里云 PAI 平台中，团队需要分别完成「交互式 Notebook 写代码调试」「多机多卡分布式微调」「高并发弹性在线部署 API」，正确对应组件顺序是？", opts: ["EAS → DSW → DLC", "DLC → EAS → DSW", "DSW → DLC → EAS", "DAS → DSW → FC"], ans: 2, exp: "字母锚点秒记：DSW（Workshop 交互式工作台）→ DLC（Containers 分布式训练集群）→ EAS（Elastic 弹性在线推理服务）。" },
    { id: "q6", cat: "ACP 专项", q: "关于 LoRA 与 QLoRA 微调技术，以下说法正确的是？", opts: ["QLoRA 把底座压缩为 4-bit 并叠加分页优化器，大幅降低显存门槛，但计算时需反量化故速度略慢于 LoRA", "LoRA 会修改原模型 100% 的权重参数，因此训练效果总是远高于全参微调", "QLoRA 主要用来加快在线推理延迟，不能用于微调训练", "微调时 Epoch 越多（如 20 轮以上）泛化能力一定越强"], ans: 0, exp: "QLoRA 的核心收益是用少量反量化时间换 60%+ 显存空间，让单卡也能微调大模型；Epoch 过多会导致严重过拟合与灾难性遗忘。" },
    { id: "q7", cat: "ACP 专项", q: "关于 Function Calling（函数/工具调用）的底层执行机制，以下描述准确的是？", opts: ["大模型在云端 GPU 内直接连接企业内网数据库并执行 SQL", "大模型只输出包含目标工具名与参数的结构化 JSON 意图，由宿主机应用程序校验执行并把结果回传给模型", "开启 Function Calling 后可以 100% 杜绝大模型幻觉", "Function Calling 必须在模型微调阶段写死企业数据库密码"], ans: 1, exp: "牢记：LLM 只出嘴（吐结构化调用 JSON），真正执行外部 API 与权限校验永远发生在宿主机应用侧。" },
    { id: "q8", cat: "ACP 专项", q: "在 RAGAS 评测体系中，如果发现生成结果虽然回答了问题，但多处结论是模型凭自己脑补的、并未出现在检索到的参考片段中，哪个指标会显著偏低？", opts: ["Context Recall（上下文召回率）", "Faithfulness（忠实度）", "TTFT（首字延迟）", "BLEU 分数"], ans: 1, exp: "Faithfulness 专门度量回答中的每个论断是否都能被检索上下文支撑，直接反映 RAG 场景下的幻觉程度。" },
    { id: "q9", cat: "ACP 专项", q: "业务场景高频固定且并发极大，用旗舰大模型效果很好但单次推理太贵、延迟太高。ACP 新大纲推荐的进阶降本方案是？", opts: ["直接把原 Prompt 删掉一半字数凑合用", "采用模型蒸馏（Distillation）：用教师大模型生成并经校验过滤的高质量 CoT/样本，去微调轻量化学生小模型", "放弃大模型全面退回正则关键字匹配", "把所有请求都改成 Temperature=0"], ans: 1, exp: "模型蒸馏把强模型的特定领域推理能力迁移到 7B/14B 小模型上，可同时实现延迟骤降与推理成本大幅压缩。" },
    { id: "q10", cat: "ACP 专项", q: "多轮对话中，用户第一轮问「阿里云百炼支持哪些模型」，第二轮追问「那它的 Batch 批处理怎么计费？」。直接拿第二轮原句去检索失败，最标准的修复是？", opts: ["把用户第二轮问题重复拼接三次增强权重", "在检索前增加 Query 改写（指代消解）步骤，结合历史补全为完整独立查询句再检索", "关闭多轮对话功能，强制用户每次重新输入背景", "把 Embedding 相似度阈值降到 0"], ans: 1, exp: "向量检索器看不懂孤立代词「它」，必须前置 Query Rewriting 把多轮指代还原成自包含查询。" },

    // ACA 易错 (4 题)
    { id: "q11", cat: "ACA 易错", q: "关于 MoE（混合专家模型）架构，以下理解最准确的是？", opts: ["每次推理会激活全部专家并求平均，因此推理算力消耗极大", "门控路由每次仅稀疏激活少数专家，故总参数决定知识容量与显存占用，激活参数决定推理计算量与速度", "MoE 模型不需要显存加载未激活的专家参数", "MoE 只用于图像生成，不适用于文本大模型"], ans: 1, exp: "MoE 核心是稀疏激活：计算量只按激活参数算（跑得快），但显存仍需驻留总参数以便路由随时调用。" },
    { id: "q12", cat: "ACA 易错", q: "财务部门想让大模型精准汇总一份 500 行明细表的含税总额与毛利率，最可靠的工程实现是？", opts: ["把 500 行文本直接粘进 Prompt，反复叮嘱“千万别算错”", "用微调让模型背诵四则运算乘法表", "让模型生成并调用 Python / SQL 计算工具得出确定性数值，再由模型撰写业务解读", "调高 Temperature 让模型多试几次取众数"], ans: 2, exp: "自回归概率模型没有精确 ALU，凡精确统计、计算与聚合一律外包给确定性代码/SQL 工具。" },
    { id: "q13", cat: "ACA 易错", q: "微调训练日志显示：训练集 Loss 持续降至 0.04，但验证集 Loss 从第 3 轮开始持续上升，且模型在通用对话上变得答非所问。这属于？", opts: ["欠拟合，需要继续增加 Epoch 到 15 轮", "过拟合与灾难性遗忘，应采用早停（回退最优检查点）、降 Epoch 并混入一定比例通用高质量数据", "硬件显存故障导致梯度溢出", "Prompt 分隔符写错"], ans: 1, exp: "Train Loss 降而 Val Loss 升是典型过拟合信号，配合通用能力退化即灾难性遗忘。" },
    { id: "q14", cat: "ACA 易错", q: "企业要上线一个客服信息抽取与 JSON 表单填报系统，以下解码参数设置最合理的是？", opts: ["Temperature 设为 1.3，鼓励多样化字段命名", "Temperature 设为 0~0.2，开启 Structured Outputs / JSON Schema 约束，并留足 max_tokens 防截断", "把 max_tokens 设得越小越好，哪怕 JSON 被截断也无所谓", "同时把 Temperature 调到 1.5、Top-P 调到 0.1"], ans: 1, exp: "结构化抽取追求稳定确定：低温 + 原生 Schema 约束 + 充足 max_tokens 防断尾解析失败。" },

    // API 架构与推理 (5 题)
    { id: "q15", cat: "API 与推理", q: "为什么绝大多数商用大模型 API 的 Output Token 单价比 Input Token 贵 3–5 倍？", opts: ["因为输出文字需要额外的拼写检查费用", "Prefill 阶段可并行打满 GPU 算力（Compute-Bound），而 Decode 阶段逐字串行受限于显存带宽（Memory-Bound），硬件利用率低得多", "因为网络下行带宽比上行带宽贵 5 倍", "纯粹是商业定价习惯，两者底层耗时完全一样"], ans: 1, exp: "Decode 每吐 1 个字都要把整套权重与 KV Cache 从 HBM 搬运一次，GPU 大量算力空转等待显存带宽。" },
    { id: "q16", cat: "API 与推理", q: "团队为多轮 Agent 启用了 Prefix Caching（前缀缓存），但监控发现缓存命中率竟然是 0%。排查代码最可能踩了哪个坑？", opts: ["System Prompt 长度超过了 1024 Token", "把精确到秒的当前时间戳或随机 trace_id 放到了 System Prompt 的第 1 行，导致前缀从头失配", "开启了流式输出 stream=True", "使用了标准 OpenAI SDK"], ans: 1, exp: "前缀缓存必须从 Token 0 逐字严格匹配！任何动态变化的时间戳、随机 ID 必须放到 messages 尾部，绝不能放最前面。" },
    { id: "q17", cat: "API 与推理", q: "vLLM 引擎通过 PagedAttention 实现了数倍的并发吞吐提升，其核心第一性原理借鉴自？", opts: ["操作系统的虚拟内存分页机制，将 KV Cache 拆分为固定物理块非连续按需分配，消除显存碎片", "把模型权重直接存到机械硬盘上按需读取", "降低模型参数量直接删掉一半 Transformer 层", "取消多轮对话历史记录"], ans: 0, exp: "PagedAttention 把传统连续预留造成的 60%–80% 显存碎片浪费压低至 4% 以内，释放显存承载更大 Batch。" },
    { id: "q18", cat: "API 与推理", q: "长文档 RAG 业务每分钟仅发起 25 次请求（远低于 RPM=500 限制），却频繁收到上游 HTTP 429 限流报错。最可能触发了哪项限制？", opts: ["客户端 DNS 解析超时", "TPM（每分钟 Token 数）超限，长文档单次请求消耗巨大 Token 迅速打满配额", "HTTPS 证书过期", "输出字数太少触发风控"], ans: 1, exp: "API 限流是 RPM 与 TPM 双维度同时生效，长上下文业务极易在低 RPM 下率先打爆 TPM。" },
    { id: "q19", cat: "API 与推理", q: "当业务需要每天凌晨对 50 万条历史用户评价做情感分类（次日早 8 点前出结果即可），最省钱且不影响白班在线服务的调用方式是？", opts: ["白天高峰期开 200 并发实时流式接口硬刷", "使用 Batch API 离线异步批处理，享受约 50% 价格折扣且与在线配额隔离", "临时购买 10 张 H100 独享集群长年开着", "把 50 万条拼成一条巨型 Prompt 一次发完"], ans: 1, exp: "非实时大批量离线任务天然适配 Batch API，直接半价且不抢占在线服务配额。" },

    // Multi-Agent (3 题)
    { id: "q20", cat: "Multi-Agent", q: "按照 Anthropic《Building Effective Agents》的工程原则，面对流程清晰固定（先抽取字段→规则校验→再生成邮件）的业务场景，首选架构是？", opts: ["立刻搭建 5 个互相自由辩论的自主 Multi-Agent 团队", "采用确定性 Prompt Chaining Workflow（固定代码路径 + 步骤间校验门禁），越简单可控越好", "取消所有代码校验，全部交给一个无限制循环的 Agent 自由发挥", "直接上强化学习从头训练新模型"], ans: 1, exp: "核心原则：能用简单可控的确定性 Workflow 解决，绝不上复杂难预测的自主 Multi-Agent。" },
    { id: "q21", cat: "Multi-Agent", q: "在 Orchestrator-Workers（总控-专员）多 Agent 架构中，主控向子 Agent 派发调研任务时，最合理的上下文传递方式是？", opts: ["把主会话过去 40 轮完整聊天记录和全部工具日志原样转发给子 Agent", "只传递精炼的结构化 Brief（目标、约束、关键文件路径、完成标准），子 Agent 在独立沙箱完成后只回传结构化结论", "不给任何背景信息让子 Agent 自己猜", "让所有子 Agent 共享同一个可变全局聊天窗口互相插话"], ans: 1, exp: "上下文隔离是拆分 Multi-Agent 的核心收益之一：只传结构化 State/Brief，把中间探索噪音关在子沙箱里。" },
    { id: "q22", cat: "Multi-Agent", q: "关于 MCP（Model Context Protocol）与 A2A（Agent-to-Agent）两大开放协议的职责边界，以下说法正确的是？", opts: ["两者完全重复，都是用来替代 HTTP 的底层网络协议", "MCP 标准化「Agent 连接工具与数据源」（USB-C），A2A 标准化「不同独立 Agent 之间互相发现与协作委派」", "MCP 只能用于本地文件读取，不能连远程服务", "A2A 用来替代模型微调"], ans: 1, exp: "MCP 解决 Agent-to-Tool 集成碎片化，A2A 解决跨框架/跨系统 Agent-to-Agent 协同。" },

    // Evals & 可观测性 (3 题)
    { id: "q23", cat: "评测与可观测", q: "线上 Agent 接口全部返回 HTTP 200 且延迟正常，但用户投诉率飙升。排查定位根因（是检索漏了、工具挂了还是模型胡说）最有效的工具手段是？", opts: ["只看 Nginx Access Log 里的 200 状态码数量", "查看 LLM 可观测平台（如 Langfuse / OpenTelemetry GenAI）记录的完整 Trace → Span 追踪树", "重启一次后端容器碰碰运气", "把所有用户投诉忽略，只盯 CPU 使用率"], ans: 1, exp: "AI 应用大量故障是“静默语义失败”，必须通过 Trace/Span 透视每步检索片段、工具参数与模型输入输出。" },
    { id: "q24", cat: "评测与可观测", q: "使用 LLM-as-a-Judge 做自动化批量评测时，哪种设计最容易产生稳定可靠、偏差最小的评分？", opts: ["只写一句“请给以下回答打 1–10 分”，不给任何标准", "采用清晰拆分的二元 Pass/Fail 检查项 + 要求先写评审理由再给结论（CoT），并定期用人工标注集校准一致率", "让被测的同一个弱模型自己给自己打分", "只看回答字数，字数越长分数越高"], ans: 1, exp: "模糊 10 分制抖动极大且易偏爱长文；二元 Rubric + 理由前置 + 人工黄金集校准是生产最佳做法。" },
    { id: "q25", cat: "评测与可观测", q: "在 Agent 评测中，为什么除了 Outcome Eval（终局结果对不对），还必须做 Trajectory Eval（过程轨迹评测）？", opts: ["因为 Outcome Eval 无法用代码实现", "防止 Agent 虽然碰巧答对，但过程绕远路多调 5 次工具、烧掉 4 倍预算甚至越权访问了不该碰的接口", "Trajectory Eval 可以完全替代最终答案检查", "只是学术论文要求，工程上没意义"], ans: 1, exp: "生产系统不仅看结果对不对，更看过程是否高效、可控、安全、符合成本预算。" },

    // 铁三角学科 (3 题)
    { id: "q26", cat: "铁三角学科", q: "上下文工程（Context Engineering）将 LLM 类比为 CPU、上下文窗口类比为 RAM。以下哪项不属于生产级上下文治理的 4 把标准手术刀？", opts: ["Write（中间产物外置落盘）与 Select（按需精准检索）", "Compress（结构化摘要压缩）与 Isolate（子 Agent 沙箱隔离）", "把所有历史报错日志和全库代码永久塞进对话历史永不清理", "保持静态前缀不变以吃满 Prefix Caching"], ans: 2, exp: "无节制堆砌上下文会立刻触发 Context Rot（注意力退化）与 O(N²) 费用雪崩。" },
    { id: "q27", cat: "铁三角学科", q: "从 Token 单位经济学（AI FinOps）看，一个 12 轮的 Agent 对话如果不做历史摘要且未命中缓存，其总 Input Token 消耗随轮数 N 呈什么趋势增长？", opts: ["常量 O(1)", "对数增长 O(log N)", "近似二次方增长 O(N²)，因为每一轮都要把前面全部历史重新传一遍", "轮数越多总费用反而下降"], ans: 2, exp: "无状态 API 每轮重传完整历史，1+2+3+...+N = N(N+1)/2，必须靠前缀缓存 + 历史压缩控成本。" },
    { id: "q28", cat: "铁三角学科", q: "用控制论（Cybernetics）看「如何把概率型大模型做成可靠生产系统」，最核心的机制是？", opts: ["让模型在心里默念三遍“我要认真检查”，不接任何外部校验", "引入确定性外部负反馈传感器（编译器/单测/Schema 校验/权限门禁），把每步偏差及时拉回正轨并设熔断上限", "彻底关闭所有工具调用，只允许纯文本闲聊", "祈祷模型下一代升级自动消灭所有错误"], ans: 1, exp: "没有客观环境反馈的“纯嘴炮反思”是假闭环；真正的 Harness 工程是用确定性检验器形成真负反馈闭环。" }
  ],

  // 额外精选全站总资料库（会与各模块 resources 自动合并去重展示）
  extraResources: [
    { mod: "阿里云 ACP", type: "github", label: "开源实战", lang: "中文", title: "AlibabaCloudDocs / aliyun_acp_learning（官方 ACP 配套代码库）", desc: "围绕完整真实项目从 0 到 1 实操 RAG、Prompt、微调蒸馏、Agent Skills 与生产发布，备考与实战第一优先级。", url: "https://github.com/AlibabaCloudDocs/aliyun_acp_learning" },
    { mod: "阿里云 ACP", type: "doc", label: "官方文档", lang: "中文", title: "阿里云百炼（Model Studio）官方开发手册", desc: "通义千问全系模型参数、OpenAI 兼容 API、知识库检索配置、Batch 批处理与限流策略一手权威文档。", url: "https://help.aliyun.com/zh/model-studio/" },
    { mod: "阿里云 ACP", type: "doc", label: "平台手册", lang: "中文", title: "阿里云 PAI 人工智能平台（DSW / DLC / EAS）文档", desc: "对照掌握交互开发、分布式训练与弹性推理服务三大核心平台能力。", url: "https://help.aliyun.com/zh/pai/" },
    { mod: "阿里云 ACP", type: "github", label: "微调神器", lang: "中/英", title: "LLaMA-Factory（LoRA / QLoRA / DPO 开源微调框架）", desc: "一键实操 Qwen 系列 SFT、LoRA 与 QLoRA，直接看懂数据集格式与超参配置。", url: "https://github.com/hiyouga/LLaMA-Factory" },
    { mod: "阿里云 ACP", type: "doc", label: "RAG 进阶", lang: "英文", title: "LlamaIndex 官方文档：Advanced RAG Patterns", desc: "句子窗口检索、Auto-merging、混合检索与 Query 改写最细致的工程指南。", url: "https://docs.llamaindex.ai/" },
    { mod: "ACA 底座", type: "github", label: "中文教材", lang: "中文", title: "Datawhale Happy-LLM：从零学大模型原理与实践", desc: "系统易懂的中文开源大模型全栈教材，覆盖 Transformer、微调、RAG 与 Agent 基础。", url: "https://github.com/datawhalechina/happy-llm" },
    { mod: "ACA 底座", type: "doc", label: "Prompt 手册", lang: "英文", title: "OpenAI Prompt Engineering Guide", desc: "结构化提示词、分隔符、Few-Shot 与任务拆解的官方标准教材。", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
    { mod: "ACA 底座", type: "doc", label: "认证入口", lang: "中文", title: "阿里云认证中心（大模型 ACA / ACP 认证体系）", desc: "查询官方考试大纲更新、实验环境与报名规格。", url: "https://edu.aliyun.com/certification" },
    { mod: "API 与推理", type: "doc", label: "推理引擎", lang: "英文", title: "vLLM 官方文档（PagedAttention & Prefix Caching）", desc: "企业部署开源大模型的事实标准引擎，深入理解 KV Cache 分页与连续批处理。", url: "https://docs.vllm.ai/" },
    { mod: "API 与推理", type: "doc", label: "推理引擎", lang: "英文", title: "SGLang 官方文档（RadixAttention & 结构化解码）", desc: "学习树状前缀缓存、高并发 Agent 推理优化与 PD 分离架构。", url: "https://docs.sglang.ai/" },
    { mod: "API 与推理", type: "doc", label: "缓存省钱", lang: "英文", title: "Anthropic Prompt Caching 技术文档", desc: "彻底搞懂缓存前缀失效陷阱、缓存断点设计与 90% 成本压缩原理。", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching" },
    { mod: "API 与推理", type: "doc", label: "限流与批处理", lang: "英文", title: "OpenAI Prompt Caching / Batch / Rate Limits 指南", desc: "掌握 RPM/TPM 限流、指数退避重试与 5 折 Batch API 规范。", url: "https://platform.openai.com/docs/guides/prompt-caching" },
    { mod: "API 与推理", type: "doc", label: "AI 网关", lang: "英文", title: "LiteLLM Proxy 文档（统一路由 / 限流 / FinOps）", desc: "开源企业级 AI 网关架构范本，涵盖多模型降级路由与虚拟 Key 预算控制。", url: "https://docs.litellm.ai/" },
    { mod: "API 与推理", type: "doc", label: "底层优化", lang: "英文", title: "Hugging Face: LLM Inference Optimization", desc: "量化（FP8/AWQ/GPTQ）、FlashAttention 与显存计算公式图文教程。", url: "https://huggingface.co/docs/transformers/llm_optims" },
    { mod: "Multi-Agent", type: "doc", label: "架构圣经", lang: "英文", title: "Anthropic: Building Effective Agents", desc: "必读！五大确定性 Workflow 模式、自主 Agent 边界与 ACI 工具设计精髓。", url: "https://www.anthropic.com/engineering/building-effective-agents" },
    { mod: "Multi-Agent", type: "doc", label: "上下文治理", lang: "英文", title: "Anthropic: Effective Context Engineering for AI Agents", desc: "系统拆解注意力预算、上下文腐烂、压缩与子 Agent 沙箱隔离。", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
    { mod: "Multi-Agent", type: "doc", label: "实践指南", lang: "英文", title: "OpenAI: A Practical Guide to Building Agents (PDF)", desc: "模型选型、工具封装、护栏与单/多智能体演进官方实操白皮书。", url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf" },
    { mod: "Multi-Agent", type: "doc", label: "状态图框架", lang: "英文", title: "LangGraph 官方文档（StateGraph & HITL）", desc: "有向循环状态机、持久化断点续跑与人类确认门禁的标杆工程文档。", url: "https://langchain-ai.github.io/langgraph/" },
    { mod: "Multi-Agent", type: "doc", label: "轻量 SDK", lang: "英文", title: "OpenAI Agents SDK 文档", desc: "学习极简的 Agent Loop、Handoffs 交接与输入输出护栏实现。", url: "https://openai.github.io/openai-agents-python/" },
    { mod: "Multi-Agent", type: "doc", label: "工具协议", lang: "英文", title: "Model Context Protocol (MCP) 官方规范与示例", desc: "AI 工具生态的统一连接标准，含大量开源 Server 参考实现。", url: "https://modelcontextprotocol.io/" },
    { mod: "Multi-Agent", type: "doc", label: "协作协议", lang: "英文", title: "Google Agent2Agent (A2A) 开放协议文档", desc: "跨系统独立 Agent 互相发现与长任务协同的标准规范。", url: "https://google.github.io/A2A/" },
    { mod: "Multi-Agent", type: "github", label: "中文实战书", lang: "中文", title: "Datawhale Hello-Agents：从零构建智能体系统", desc: "中文社区极受好评的 Agent 原理与多智能体项目实战开源教程。", url: "https://github.com/datawhalechina/hello-agents" },
    { mod: "评测与可观测", type: "doc", label: "评测入门", lang: "英文", title: "Hamel Husain: Your AI Product Needs Evals", desc: "全网口碑第一的实战 Evals 指南：如何从真实日志错误分析长出高价值评测集。", url: "https://hamel.dev/blog/posts/evals/" },
    { mod: "评测与可观测", type: "doc", label: "Agent 评测", lang: "英文", title: "Anthropic: Demystifying Evals for AI Agents", desc: "拆解轨迹评测、非确定性通过率与自动化回归体系。", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
    { mod: "评测与可观测", type: "doc", label: "追踪平台", lang: "英文", title: "Langfuse 官方文档（Trace / Cost / Datasets）", desc: "开源 LLM 可观测平台标杆，支持 Docker 一键私有部署与线上 Bad Case 回流。", url: "https://langfuse.com/docs" },
    { mod: "评测与可观测", type: "doc", label: "CI & 红队", lang: "英文", title: "Promptfoo 文档（YAML 回归与红队安全测试）", desc: "集成进 CI/CD 跑多模型对比与自动化 Prompt Injection 防护验证。", url: "https://www.promptfoo.dev/docs/intro/" },
    { mod: "评测与可观测", type: "doc", label: "单测框架", lang: "英文", title: "DeepEval 文档（Pytest 原生 Agent 评测）", desc: "像写单元测试一样给 RAG 和多轮 Agent 写自动化语义断言。", url: "https://docs.confident-ai.com/" },
    { mod: "评测与可观测", type: "doc", label: "RAG 评测", lang: "英文", title: "Ragas 官方文档（Faithfulness / Recall / Precision）", desc: "RAG 系统四维定量评测与合成测试集生成权威文档。", url: "https://docs.ragas.io/" },
    { mod: "评测与可观测", type: "doc", label: "开放标准", lang: "英文", title: "OpenTelemetry GenAI Semantic Conventions", desc: "云原生时代统一 LLM 追踪、指标与日志的国际标准规范。", url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/" },
    { mod: "评测与可观测", type: "doc", label: "RAG 诊断", lang: "英文", title: "Arize Phoenix 开源可观测文档", desc: "兼容 OTel 的开源追踪与向量检索可视化排障平台。", url: "https://docs.arize.com/phoenix" },
    { mod: "铁三角与书单", type: "book", label: "工程必读", lang: "英文", title: "Chip Huyen: AI Engineering（GitHub 官方参考总库）", desc: "2025–2026 最具影响力的 AI 应用工程教材，覆盖评测、RAG、微调、推理与反馈闭环。", url: "https://github.com/chiphuyen/aie-book" },
    { mod: "铁三角与书单", type: "doc", label: "硬核公开课", lang: "英文", title: "Andrej Karpathy: Neural Networks Zero to Hero", desc: "从 Tokenizer、微梯度到 GPT 从零手写，建立最扎实的第一性底层直觉。", url: "https://karpathy.ai/zero-to-hero.html" },
    { mod: "铁三角与书单", type: "doc", label: "工程综述", lang: "英文", title: "Applied LLMs: What We've Learned From A Year of Building", desc: "一线工程师总结的生产级 LLM 战术、运营与架构避坑全集。", url: "https://applied-llms.org/" },
    { mod: "铁三角与书单", type: "book", label: "分布式经典", lang: "中/英", title: "Designing Data-Intensive Applications (DDIA)", desc: "倒排索引、存储引擎、流批处理与一致性底层内功圣经。", url: "https://dataintensive.net/" },
    { mod: "铁三角与书单", type: "book", label: "控制论经典", lang: "中/英", title: "Donella Meadows: Thinking in Systems（系统之美）", desc: "用负反馈调节回路与系统杠杆点视角理解 Agent Harness 稳定性。", url: "https://donellameadows.org/systems-thinking-resources/" },
    { mod: "铁三角与书单", type: "github", label: "权威榜单", lang: "英文", title: "SWE-bench / GAIA / τ-bench 开源评测基准", desc: "了解业界如何用真实软件工程任务和工具调用场景严格度量 Agent 能力上限。", url: "https://www.swebench.com/" }
  ]
};
