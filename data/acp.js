window.HUB_DATA.acp = {
  title: "01｜阿里云大模型高级工程师（ACP V2.1）全套精讲与难点攻坚",
  eyebrow: "MODULE 01 · 核心认证与全链路工程课（7 章全覆盖）",
  lead: "严格对齐阿里云大模型 ACP V2.1 六大考纲权重与官方开源实战路径。从零基础英文缩写词源急救包起步，逐章打穿 RAG、API 开发、微调与蒸馏、多 Agent 与多模态、生产部署合规、Prompt 工程，并附 14 组考场红黑避坑榜与官方权威学习资料。",
  pills: [
    { text: "120 分钟 / 满分 100 / 80 分及格", cls: "amber" },
    { text: "单选 + 多选（多选分值高，宁缺毋滥）", cls: "blue" },
    { text: "V2.1 六大权重全覆盖 + 开源资料库", cls: "green" }
  ],
  quizCat: "ACP 专项",
  examWeights: [
    { ch: "第 1 章", mod: "大模型检索增强（RAG）", weight: "20% - 24%", focus: "文档解析 OCR、Chunking/Overlap、Embedding、BM25 混合检索、Rerank、高级检索（句子窗口/自动合并）、RAGAS 评测", diff: "最高权重 · 细节最杂" },
    { ch: "第 2 章", mod: "大模型应用开发与 API", weight: "16% - 17%", focus: "OpenAI 兼容 / 百炼 DashScope API、流式 SSE 与 Batch 批处理、多轮 History 维护、通义千问选型、LangChain / LlamaIndex / Dify", diff: "重代码逻辑与参数辨析" },
    { ch: "第 3 章", mod: "大模型微调（SFT）与蒸馏", weight: "16%", focus: "微调适用前提、全参 vs PEFT、LoRA / QLoRA 原理、数据集规范、超参调优与过拟合诊断、量化与模型蒸馏（Distillation）", diff: "概念易混 · 必考原理" },
    { ch: "第 4 章", mod: "多 Agent 与多模态应用", weight: "12% - 16%", focus: "Function Calling 执行流、ReAct（Thought-Action-Observation）、百炼 Assistant API、MCP、Multi-Agent 编排、图文语音多模态", diff: "时序流易混淆" },
    { ch: "第 5 章", mod: "生产部署与安全合规", weight: "10% - 16%", focus: "百炼 / PAI-DSW / DLC / EAS / ECS / FC 选型、vLLM 推理加速、TPM/RPM/PTU 算力预留、Prompt 注入防护、PII 脱敏与合规", diff: "产品映射必考" },
    { ch: "第 6 章", mod: "Prompt 提示词工程", weight: "15% - 24%", focus: "结构化指令与分隔符、Zero/Few-shot、CoT 思维链、Meta-Prompting、Temperature / Top_P / Top_K / Penalty 场景调优", diff: "看似简单 · 易掉多选坑" }
  ],
  chapters: [
    {
      id: "acp-c0",
      tab: "第 0 课｜难词与缩写急救",
      title: "第 0 课：不死背英文缩写——6 组最易卡壳的核心词源与直觉图解",
      summary: "先把「稠密/稀疏」「BM25」「Top-K/Top-P」「DSW/DLC/EAS/DAS」「LoRA/QLoRA」「RRF/Rerank」变成一眼能看懂的生活画面，后面 6 章一路畅通。",
      svg: `<svg viewBox="0 0 960 210" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="acpAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L10,5 L0,9 Z" fill="#64748b"/>
          </marker>
        </defs>
        <text x="18" y="28" fill="currentColor" font-size="14" font-weight="800">ACP 全链路核心缩写一图串联（从输入到部署）</text>
        <rect x="18" y="54" width="152" height="92" rx="10" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="1.5"/>
        <text x="94" y="80" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">1. 多模态解析</text>
        <text x="94" y="102" text-anchor="middle" fill="#64748b" font-size="11.5">图文音视频统一处理</text>
        <text x="94" y="122" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="600">扫描 PDF 必先 OCR</text>
        <line x1="170" y1="100" x2="202" y2="100" stroke="#64748b" stroke-width="1.6" marker-end="url(#acpAr)"/>

        <rect x="206" y="54" width="174" height="92" rx="10" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="293" y="80" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">2. 稠密 + BM25 稀疏</text>
        <text x="293" y="102" text-anchor="middle" fill="#64748b" font-size="11.5">满格小数 vs 99%是0</text>
        <text x="293" y="122" text-anchor="middle" fill="#7c3aed" font-size="11" font-weight="600">RRF 融合取 Top-K</text>
        <line x1="380" y1="100" x2="412" y2="100" stroke="#64748b" stroke-width="1.6" marker-end="url(#acpAr)"/>

        <rect x="416" y="54" width="160" height="92" rx="10" fill="rgba(180,83,9,0.10)" stroke="#d97706" stroke-width="1.5"/>
        <text x="496" y="80" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">3. Rerank 精排</text>
        <text x="496" y="102" text-anchor="middle" fill="#64748b" font-size="11.5">Cross-Encoder 逐条细看</text>
        <text x="496" y="122" text-anchor="middle" fill="#d97706" font-size="11" font-weight="600">20 条里挑出前 3 条</text>
        <line x1="576" y1="100" x2="608" y2="100" stroke="#64748b" stroke-width="1.6" marker-end="url(#acpAr)"/>

        <rect x="612" y="54" width="158" height="92" rx="10" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.5"/>
        <text x="691" y="80" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">4. LoRA / QLoRA</text>
        <text x="691" y="102" text-anchor="middle" fill="#64748b" font-size="11.5">低秩薄补丁 + 4位压缩</text>
        <text x="691" y="122" text-anchor="middle" fill="#059669" font-size="11" font-weight="600">单卡即可低成本微调</text>
        <line x1="770" y1="100" x2="802" y2="100" stroke="#64748b" stroke-width="1.6" marker-end="url(#acpAr)"/>

        <rect x="806" y="54" width="138" height="92" rx="10" fill="rgba(220,38,38,0.09)" stroke="#dc2626" stroke-width="1.5"/>
        <text x="875" y="80" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">5. PAI 三剑客</text>
        <text x="875" y="102" text-anchor="middle" fill="#64748b" font-size="11.5">W 书桌 / C 机房</text>
        <text x="875" y="122" text-anchor="middle" fill="#dc2626" font-size="11" font-weight="600">E 弹性高并发 API</text>

        <text x="18" y="182" fill="#64748b" font-size="11.5">字母锚点秒记：DSW (Workshop 开发书桌) · DLC (Containers 多机多卡训练机房) · EAS (Elastic Service 弹性推理网关) · 百炼 (开箱即用应用工坊)</text>
      </svg>`,
      items: [
        {
          name: "稠密向量（Dense） vs 稀疏向量（Sparse）",
          badge: "看 0 多不多",
          cls: "purple",
          principle: "稠密向量把整段话压缩成固定维度（如 1024 维）的连续浮点数 [0.82, -0.34, 0.91...]，每一格都有值，擅长捕捉语义和同义词；稀疏向量按全词典建槽位（几万维），文档里没出现的词全填 0，99% 都是 0，擅长精确匹配字面词。",
          analogy: "稠密像「语文课代表」——你说“电脑卡死了”，它懂你在找“系统无响应”；稀疏像「新华字典查字表」——你查型号 ERR_5021 或合同编号 HT-2026，它一字不差直接命中。",
          pitfall: "单用稠密向量查专有名词、错误码、工号极易漏检；单用稀疏检索听不懂口语同义表达。",
          rule: "生产标准答案：Hybrid Search（稠密 + 稀疏双路召回）+ RRF 融合排序。"
        },
        {
          name: "BM25 为什么叫这个奇怪的名字？",
          badge: "Best Matching 第25版",
          cls: "",
          principle: "BM = Best Matching（最佳匹配），25 是信息检索学者历经 20 多次公式迭代后定型的第 25 版（Okapi BM25），至今仍是 Elasticsearch / OpenSearch 全文检索的默认打分核心。",
          analogy: "三条生活常识打分：① 越稀罕的词含金量越高（“的/了”不加分，“QLoRA”加高分）；② 同一个词恶意刷 100 遍加分封顶（词频饱和）；③ 50 字短文命中一次，比 1 万字长文顺嘴提一次更相关（文档长度归一化）。",
          pitfall: "很多人以为 BM25 是 AI 新模型——其实它是经典统计学稀疏检索算法，无需 GPU、速度极快、可解释性强。",
          rule: "看到「精确型号/报错码/法条编号搜不到」，首选补上 BM25 稀疏检索。"
        },
        {
          name: "Top-K 在检索里 vs 在采样里有什么区别？",
          badge: "同名两场景",
          cls: "amber",
          principle: "在 RAG 检索里，Top-K 指“按相似度排完队后，只取前 K 个文本块喂给大模型”（例如 Top-K=5）；在模型生成解码里，Top-K 指“每预测下一个词时，只从概率最高的前 K 个候选词里抽样”。",
          analogy: "检索 Top-K 像「海选只让前 5 名进决赛」；解码 Top-K 像「点菜只看销量榜前 10 道菜里随机选」。",
          pitfall: "考试极爱把检索 Top-K 设很大（如 Top-K=50）作为错误选项——塞入太多低相关段落既烧钱又触发注意力稀释。",
          rule: "检索结果太杂：先用较大的初筛召回（如 20）+ Rerank 精排截断到 Top 3~5，绝不直接裸喂 Top 50。"
        },
        {
          name: "PAI-DSW / PAI-DLC / PAI-EAS / 百炼 字母秒记法",
          badge: "只盯 1 个字母",
          cls: "green",
          principle: "阿里云 AI 平台核心组件各司其职：DSW（Data Science Workshop）是单机交互式 Notebook 开发环境；DLC（Deep Learning Containers）是分布式多机多卡训练集群；EAS（Elastic Algorithm Service）是生产级弹性在线推理服务；百炼（Model Studio）是面向应用开发者的模型 API + 知识库 + Agent 一站式平台。",
          analogy: "开餐厅比喻：DSW = 厨师个人试菜灶台（写代码调 Demo）；DLC = 中央食品大工厂（海量数据分布式炼丹）；EAS = 24 小时弹性出餐窗口（扛高并发流量）；百炼 = 现成预制菜超市+拼装台（调 API、配 RAG、搭 Agent）。",
          pitfall: "极易混淆项：DAS 在阿里云常规产品里常指「数据库自治服务（Database Autonomy Service）」，不是 AI 训练平台，做题遇到缩写一定结合上下文看全称！",
          rule: "做题口诀：写代码调试选 DSW；多机多卡训练选 DLC；高并发部署模型选 EAS；零代码/低代码做企业 RAG 与 Agent 选百炼。"
        },
        {
          name: "LoRA 与 QLoRA 到底省在哪里？",
          badge: "轻量化微调",
          cls: "purple",
          principle: "全参微调要改几十亿个权重并存庞大的优化器状态；LoRA（Low-Rank Adaptation）冻结原模型权重，只在旁边挂载两块极小的低秩矩阵（A×B），训练参数量骤降到原来的 0.1%~1%。QLoRA 在 LoRA 基础上，先把底座模型量化压缩到 4-bit（NF4 格式）+ 双重量化 + 分页优化器，显存再砍大半。",
          analogy: "原模型是一本 1000 页精装百科全书：全参微调＝重写整本书；LoRA＝原书一字不动，只贴 5 张透明便利贴记新知识；QLoRA＝先把厚书缩印成袖珍版（4-bit），再贴便利贴，一张消费级显卡就能塞下。",
          pitfall: "误区：以为 QLoRA 训练速度比 LoRA 快。其实 QLoRA 因为计算时要反量化回 BF16/FP16，速度略慢于 LoRA，它换取的是「极致的显存节省」。",
          rule: "口诀：LoRA 省参数与存储，部署时还可无损合并权重；QLoRA 是用少量计算时间换 60%+ 显存空间。"
        },
        {
          name: "Bi-Encoder（双塔初筛） vs Cross-Encoder（交叉精排 Rerank）",
          badge: "速度与精度平衡",
          cls: "",
          principle: "Embedding 向量检索本质是 Bi-Encoder：问题和文档各自独立编码成向量，提前建好索引，毫秒级从百万文档里粗筛 20~50 条；Rerank 模型本质是 Cross-Encoder：把「问题 + 候选段落」拼在一起做全注意力交叉计算，算得慢但极准。",
          analogy: "图书馆两轮找书：先靠书架分类索引 10 秒从 1 万本书里搬出 30 本相关书（Bi-Encoder）；再由专家花 1 分钟逐本翻开目录精读比对，挑出最切题的前 3 本（Cross-Encoder Rerank）。",
          pitfall: "不能直接用 Cross-Encoder 去扫 100 万篇文档——算力会当场爆炸，只能放在初筛之后做精排。",
          rule: "标准两阶段漏斗：Hybrid 初筛（Top 20~50）→ Rerank 精排（Top 3~5）→ 喂给 LLM 生成。"
        }
      ]
    },
    {
      id: "acp-c1",
      tab: "第 1 章｜RAG 全链路 (20-24%)",
      title: "第 1 章：大模型检索增强（RAG）全链路架构、高级优化与排障（最高权重）",
      summary: "ACP 考试第一大权重模块（约占 1/4 分值）。必须吃透「离线入库管道」「在线检索管道」「高级 RAG 技巧」「RAGAS 评测」和「故障定位表」。",
      svg: `<svg viewBox="0 0 960 265" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="ragAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L10,5 L0,9 Z" fill="#64748b"/>
          </marker>
        </defs>
        <text x="16" y="24" fill="currentColor" font-size="13.5" font-weight="800">离线入库管道（Indexing Pipeline）</text>
        <rect x="16" y="38" width="160" height="58" rx="8" fill="rgba(37,99,235,0.10)" stroke="#2563eb"/>
        <text x="96" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">文档解析与清洗</text>
        <text x="96" y="81" text-anchor="middle" fill="#64748b" font-size="11">PDF/Word/表格/OCR</text>
        <line x1="176" y1="67" x2="212" y2="67" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="216" y="38" width="180" height="58" rx="8" fill="rgba(37,99,235,0.10)" stroke="#2563eb"/>
        <text x="306" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">切分 Chunking + 元数据</text>
        <text x="306" y="81" text-anchor="middle" fill="#64748b" font-size="11">递归/语义切分 + Overlap</text>
        <line x1="396" y1="67" x2="432" y2="67" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="436" y="38" width="175" height="58" rx="8" fill="rgba(124,58,237,0.10)" stroke="#7c3aed"/>
        <text x="523" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">向量化 + 倒排索引</text>
        <text x="523" y="81" text-anchor="middle" fill="#64748b" font-size="11">Embedding + BM25 分词</text>
        <line x1="611" y1="67" x2="647" y2="67" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="651" y="38" width="290" height="58" rx="8" fill="rgba(5,150,105,0.10)" stroke="#059669"/>
        <text x="796" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">知识索引库（支持元数据预过滤）</text>
        <text x="796" y="81" text-anchor="middle" fill="#64748b" font-size="11">DashVector / OpenSearch / AnalyticDB / Milvus</text>

        <text x="16" y="138" fill="currentColor" font-size="13.5" font-weight="800">在线检索与生成管道（Query &amp; Generation Pipeline）</text>
        <rect x="16" y="152" width="160" height="68" rx="8" fill="rgba(180,83,9,0.10)" stroke="#d97706"/>
        <text x="96" y="176" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Query 改写与路由</text>
        <text x="96" y="195" text-anchor="middle" fill="#64748b" font-size="11">多轮指代消解 / HyDE</text>
        <text x="96" y="210" text-anchor="middle" fill="#d97706" font-size="10.5">Multi-Query 扩展</text>
        <line x1="176" y1="186" x2="212" y2="186" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="216" y="152" width="180" height="68" rx="8" fill="rgba(124,58,237,0.10)" stroke="#7c3aed"/>
        <text x="306" y="176" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">混合召回 + RRF 融合</text>
        <text x="306" y="195" text-anchor="middle" fill="#64748b" font-size="11">稠密 Top20 + BM25 Top20</text>
        <text x="306" y="210" text-anchor="middle" fill="#7c3aed" font-size="10.5">倒数排名融合去重</text>
        <line x1="396" y1="186" x2="432" y2="186" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="436" y="152" width="175" height="68" rx="8" fill="rgba(220,38,38,0.09)" stroke="#dc2626"/>
        <text x="523" y="176" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Rerank 精排截断</text>
        <text x="523" y="195" text-anchor="middle" fill="#64748b" font-size="11">BGE-Reranker / GTE-Rerank</text>
        <text x="523" y="210" text-anchor="middle" fill="#dc2626" font-size="10.5">精选 Top 3~5 + 阈值拒答</text>
        <line x1="611" y1="186" x2="647" y2="186" stroke="#64748b" stroke-width="1.5" marker-end="url(#ragAr)"/>

        <rect x="651" y="152" width="290" height="68" rx="8" fill="rgba(5,150,105,0.10)" stroke="#059669"/>
        <text x="796" y="176" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">Prompt 组装 + 忠实生成 + 引用溯源</text>
        <text x="796" y="195" text-anchor="middle" fill="#64748b" font-size="11">仅依据参考材料作答，无依据则明确拒答</text>
        <text x="796" y="210" text-anchor="middle" fill="#059669" font-size="10.5">RAGAS 四维自动质检</text>

        <text x="16" y="248" fill="#64748b" font-size="11.5">黄金原则：垃圾进＝垃圾出（Garbage In, Garbage Out）。文档解析与切片质量决定了 RAG 效果上限的 60% 以上。</text>
      </svg>`,
      items: [
        {
          name: "1.1 文档解析与切片策略（Chunking & Overlap）",
          badge: "决定上限",
          cls: "",
          principle: "主流切分策略按进化程度分为：① 固定字符切分（简单但易腰斩句子）；② 递归字符切分（RecursiveCharacterTextSplitter，优先按标题/段落/句号切）；③ 语义切分（计算相邻句向量相似度，主题突变处下刀）；④ 文档结构切分（Markdown 标题、HTML 表格独立成块保留表头）。Overlap（重叠窗口，通常 10%~20%）防止关键句子刚好断在两块交界处。",
          analogy: "切西瓜和切章回小说：固定字数切就像闭眼每 5 厘米砍一刀；结构切分是按目录章节切，且每页末尾留两行重叠，防止翻页忘了主语。",
          pitfall: "高频考点：① 扫描版 PDF 直接读文本会得到空字符串，必须先做 OCR / 版面还原；② 复杂表格被拆散成碎文本会彻底丢失行列对应关系，应转 Markdown 表格或附带表摘要独立存储。",
          rule: "Chunk 大小权衡：太小（<128 token）缺上下文；太大（>1000 token）语义被稀释且召回混入废话。中文企业文档常用 300~600 字符 + 10%~15% Overlap 起步调优。"
        },
        {
          name: "1.2 高级检索优化（ACP 拔高必考 4 大招）",
          badge: "高频难点",
          cls: "purple",
          principle: "① 句子窗口检索（Sentence Window Retrieval）：按单句做高精度匹配，命中后自动把前后各 N 句拼成完整窗口喂给模型；② 自动合并检索（Auto-merging / 父子块检索）：小块查、大块喂，若同一父节点下多个子块都命中则合并返回父块；③ Query 改写（多轮指代补全、Multi-Query 多角度提问、HyDE 假设性文档嵌入）；④ 元数据过滤（Metadata Filtering）：先按部门/日期/权限过滤，再做向量相似度检索。",
          analogy: "小块检索+大块生成（父子块）= 查字典先按“精确词条”定位页码（小块精准），再把整段释义和例句一起读（大块完整）。",
          pitfall: "多轮对话直接拿用户最后一句“那它怎么收费？”去检索，绝对搜不到！必须先结合对话历史做 Query 改写，还原成“阿里云百炼知识库按什么标准收费？”。",
          rule: "口诀：检索求「细」（小块/单句），生成求「全」（父块/窗口）；先元数据预过滤保权限，再混合检索保召回。"
        },
        {
          name: "1.3 RRF（倒数排名融合）怎么把向量和 BM25 合并？",
          badge: "融合公式",
          cls: "green",
          principle: "稠密检索输出余弦相似度（0~1），BM25 输出无上限分数（如 12.8），两者量纲不同不能直接相加。RRF（Reciprocal Rank Fusion）只看名次：score = Σ 1 / (k + rank)，常取 k=60。两路都排靠前的文档得分叠加跃居榜首。",
          analogy: "语文按百分制、体育按秒数，没法直接相加；改成“各自班级名次倒数加权”，两科都进前 5 的全能选手自然排第一。",
          pitfall: "不要硬把余弦分数和 BM25 分数做线性加权除非做了归一化——量纲差异会让某一路完全支配结果。",
          rule: "记牢公式直觉：RRF 无需训练参数，天然解决多路异构检索引擎的分数对齐问题。"
        },
        {
          name: "1.4 RAGAS 评测四维黄金指标（必背区分）",
          badge: "定量质检",
          cls: "amber",
          principle: "RAG 评测严格拆成「检索侧」和「生成侧」各两个指标：① Context Precision（上下文精确度：召回的前几条里，有用的排在前面吗？）；② Context Recall（上下文召回率：标准答案需要的依据，检索全找回来了吗？）；③ Faithfulness（忠实度：生成的每句话是否都有检索上下文支撑？衡量幻觉率）；④ Answer Relevancy（答案相关性：回答是否紧扣用户问题，没有答非所问？）。",
          analogy: "开卷考试判卷：① 找对页码且没翻一堆废页（Precision）；② 该找的知识点全翻到了（Recall）；③ 答题没脱离课本乱编（Faithfulness）；④ 回答切题没跑偏（Relevancy）。",
          pitfall: "极易混淆：Faithfulness 低 ≠ 答案不相关，可能是模型凭自身预训练记忆答对了，但没依据知识库（在企业合规场景仍算高风险幻觉）！",
          rule: "排障映射：Recall 低 → 优化切分/混合检索/Query 改写；Precision 低 → 加 Rerank；Faithfulness 低 → 改 Prompt 约束 + 降 Temp。"
        }
      ],
      table: {
        caption: "RAG 线上/考场排障决策速查表（对症下药）",
        headers: ["典型故障现象", "首要根因定位", "正确工程动作", "错误无效动作"],
        rows: [
          ["知识库里有原文，但怎么搜都召回不到", "Embedding 语义漏掉专词 / 切分截断 / 扫描件未 OCR", "补 OCR、上 BM25+向量混合检索、做 Query 改写、优化 Chunking", "盲目换更贵的生成大模型"],
          ["正确答案在 Top 20 里，但模型被噪音带偏", "初筛噪音太多，Top-K 过大引发注意力稀释", "引入 Cross-Encoder Rerank 精排，截断只喂 Top 3~5", "把 Top-K 继续调大到 50"],
          ["检索段落完全正确，但模型添油加醋乱编", "生成阶段忠实度不足、温度过高", "收紧 System Prompt（严禁超出参考材料推断）、降 Temp 至 0~0.2、加引用标注", "换更大的向量数据库"],
          ["用户多轮追问“它的上限是多少”答非所问", "直接拿含代词的短句去做向量检索", "检索前增加独立 Query Rewriting 步骤补全上下文指代", "把全部历史对话原样拼进向量检索词"]
        ]
      }
    },
    {
      id: "acp-c2",
      tab: "第 2 章｜API 开发与框架 (16-17%)",
      title: "第 2 章：大模型应用开发、百炼 DashScope API 与主流开发框架",
      summary: "掌握 OpenAI 兼容协议、流式输出 SSE、Batch 批处理、多轮状态管理，以及通义千问模型族与 LangChain / LlamaIndex / Dify 定位差异。",
      items: [
        {
          name: "2.1 同步调用 vs 流式输出（SSE） vs 批量推理（Batch）",
          badge: "三大调用模式",
          cls: "",
          principle: "① 同步非流式：等整段回答全部生成完一次性返回 JSON，适合后台结构化抽取/分类任务；② 流式输出（stream=True，底层基于 HTTP Server-Sent Events / SSE）：每生成一个 Token 立刻推送给前端，把用户感知等待从 15 秒压到 0.5 秒（大幅改善 TTFT 体感）；③ Batch API 离线批处理：提交 JSONL 批量文件异步跑（24 小时内交付），价格通常打 5 折，不占在线 RPM 限额。",
          analogy: "同步＝等厨师做完 10 道菜一次性端上桌；流式＝上一道吃一道（体感极快）；Batch＝凌晨团餐集中备菜，便宜一半且不挤占午高峰窗口。",
          pitfall: "误区：流式输出并不会减少模型总生成耗时（E2E 基本不变），它优化的是首字延迟（TTFT）和用户体感；同时流式开启时需注意统计最终 usage 字段（如 stream_options: include_usage）。",
          rule: "选型口诀：交互对话必开 SSE 流式；后台结构化解析可用同步；百万级离线数据清洗/打标必用 Batch API。"
        },
        {
          name: "2.2 大模型 API 是无状态的（Stateless）——多轮记忆怎么维护？",
          badge: "核心常识",
          cls: "amber",
          principle: "HTTP API 调用本身不记历史。每次发送多轮对话，客户端必须把 messages 数组（system + 历史 user/assistant 交替记录 + 最新 user 问题）打包重传给服务端。",
          analogy: "每通电话都是新接线的客服，你必须把前情提要（聊天记录）一起发过去他才接得上话。",
          pitfall: "直接无限制追加 messages 会引发两个灾难：① 迅速撞穿 max_context 报错；② 每多一轮，历史 Token 都要重复计费（总消耗呈平方级 O(N²) 暴涨）！",
          rule: "生产治理 3 招：滑动窗口（只留最近 K 轮）+ 滚动摘要（旧轮次压缩成 Summary）+ 固定前缀放最前吃满 Prompt Caching 折扣。"
        },
        {
          name: "2.3 通义千问模型族与开发框架选型",
          badge: "生态定位",
          cls: "green",
          principle: "通义千问分层选型：Qwen-Turbo / Flash（极速低成本，做意图分类、摘要、高并发简单客服）；Qwen-Plus（均衡主力，日常 RAG 与通用应用）；Qwen-Max（最强复杂推理、代码与 Agent 规划）；Qwen-Long（超长文档处理）；Qwen-VL / Audio（视觉与语音多模态）。开发框架：LlamaIndex 强在数据接入与高级 RAG 索引；LangChain / LangGraph 强在复杂状态机与编排；Dify / 百炼应用广场强在可视化低代码工作流。",
          analogy: "买车选型：Turbo 是买菜代步电车（省钱快），Plus 是家用 SUV（全能），Max 是重型越野车（攻坚复杂路况）。",
          pitfall: "高频考题陷阱：简单文本分类或短摘要直接全量上 Qwen-Max，既拉高延迟又浪费 10 倍以上预算。",
          rule: "最佳实践：路由分层（Router）——先用小模型分类/改写，仅把高难复杂任务路由给旗舰模型。"
        }
      ],
      code: `# 阿里云百炼 OpenAI 兼容模式：流式输出 + 统计用量 + 严谨抽取参数示范
from openai import OpenAI
import os

client = OpenAI(
    api_key=os.getenv("DASHSCOPE_API_KEY"),
    base_url="https://dashscope.aliyuncs.com/compatible-mode/v1",
)

resp = client.chat.completions.create(
    model="qwen-plus",
    temperature=0.1,          # 严谨知识问答/抽取：低温防发散
    top_p=0.8,
    max_tokens=1024,
    stream=True,              # 对话场景开启 SSE 流式改善首字体验
    stream_options={"include_usage": True},
    messages=[
        {"role": "system", "content": "仅依据提供的参考材料回答，若材料未提及请直接说明无法确认。"},
        {"role": "user", "content": "参考材料：... 问题：..."}
    ],
)
for chunk in resp:
    if chunk.choices and chunk.choices[0].delta.content:
        print(chunk.choices[0].delta.content, end="", flush=True)`
    },
    {
      id: "acp-c3",
      tab: "第 3 章｜微调与模型蒸馏 (16%)",
      title: "第 3 章：模型微调（SFT / LoRA / QLoRA）、数据工程与模型蒸馏",
      summary: "深刻理解「何时微调、怎么低成本微调、怎么用蒸馏降本提速、怎么避免过拟合与灾难性遗忘」。",
      svgKey: "finetuneCompare",
      items: [
        {
          name: "3.1 全参微调 vs LoRA vs QLoRA vs 持续预训练（CPT）",
          badge: "方法对比",
          cls: "purple",
          principle: "① CPT（持续预训练）：用海量无标注领域纯文本（如亿级医疗/法律语料）继续做 Next-Token Prediction，灌注全新领域底色；② 全参 SFT：更新全部权重，效果天花板高但显存极贵且易灾难性遗忘；③ LoRA：冻结原参数，训练旁路低秩矩阵（BA），参数量 <1%，支持多租户动态切换 Adapter；④ QLoRA：底座 4-bit NF4 量化 + 双重量化 + Paged Optimizers，单卡即可训 7B~70B 模型。",
          analogy: "CPT 是去医学院读五年本科打底；SFT/LoRA 是进医院实习学怎么按固定病历模板问诊开单。",
          pitfall: "不要把 SFT 当作知识库灌输工具！新论文、实时价格表、频繁变动的制度请走 RAG，SFT 专攻「输出风格、固定格式、领域推理套路、特定工具调用规范」。",
          rule: "选型口诀：有钱有卡且改底层认知 → CPT/全参；95% 企业常规场景 → LoRA；显存紧缺单卡微调 → QLoRA。"
        },
        {
          name: "3.2 高质量微调数据集构造（Garbage In = 灾难）",
          badge: "数据工程",
          cls: "green",
          principle: "微调界共识（LIMA 论文实证）：1,000 条人工精校、覆盖边界与负例的高质量指令数据，效果远胜 10 万条爬虫洗出来的噪声数据。标准格式常见 Alpaca（instruction/input/output）或 ShareGPT/OpenAI Messages 多轮格式。",
          analogy: "请 1 位特级教师精讲 200 道母题，远胜自己瞎刷 2 万道带错答案的盗版题库。",
          pitfall: "高频踩坑：① 训练/验证集未去重导致数据泄漏（指标虚高）；② 只放正例不放“拒答/异常输入”样本，导致模型上线后逢问必胡编。",
          rule: "数据配比诀窍：80% 核心任务精标数据 + 15%~20% 通用高质量对话数据（防灾难性遗忘）+ 严格划分独立验证集。"
        },
        {
          name: "3.3 模型蒸馏（Model Distillation）——ACP 新大纲重点",
          badge: "降本提速利器",
          cls: "amber",
          principle: "用能力极强但昂贵缓慢的「教师模型（Teacher，如 Qwen-Max / DeepSeek-R1）」针对特定业务生成高质量答案和思维链（CoT），再经规则过滤/人工筛选，把这些合成数据拿去微调轻快的「学生模型（Student，如 7B/14B 小模型）」。",
          analogy: "让资深架构师（教师模型）手把手写出 3000 份标准诊断思路，把年轻工程师（小模型）训成该细分场景的熟手——速度翻 5 倍、推理成本降 90%。",
          pitfall: "蒸馏不是直接照抄教师模型所有原始输出！必须加入「验证器过滤」（例如代码跑单元测试通过、数学结果正确、格式合法），只保留通过检验的优质轨迹去训学生模型。",
          rule: "适用场景：业务场景垂直固定、在线并发极高、对延迟和单次推理成本极度敏感时，先用大模型跑通，再用蒸馏小模型平替。"
        },
        {
          name: "3.4 微调超参数与过拟合调优指南",
          badge: "调参清单",
          cls: "red",
          principle: "关键超参：① Learning Rate（学习率）：全参微调常用 1e-5 级，LoRA 常用 1e-4~2e-4；太大震荡不收敛，太小学不动；② Rank（r）：LoRA 旁路秩，常用 8/16/32，任务复杂可升至 64，过大易过拟合；③ LoRA Alpha：缩放系数，常设为 r 或 2r；④ Epoch：通常 2~4 轮，严防死记硬背。",
          analogy: "学习率像下山步子大小：步子太大直接跨过山谷掉沟里，步子太小天黑也走不到底。",
          pitfall: "只看 Train Loss 降到 0.05 就欢呼上线——结果模型只会背训练样本，换个问法就崩。必须盯紧 Eval Loss 与真实业务评测集得分。",
          rule: "排障速查：Train/Eval Loss 都高（欠拟合）→ 增大 r / 增数据 / 调高学习率；Train 降 Eval 升（过拟合）→ 减 Epoch / 增 Dropout / 扩充多样性数据。"
        }
      ]
    },
    {
      id: "acp-c4",
      tab: "第 4 章｜Agent 与多模态 (12-16%)",
      title: "第 4 章：Agent 运行机制、Function Calling、ReAct、MCP 与多模态",
      summary: "彻底厘清「模型不执行代码，宿主机才执行」的 Function Calling 完整时序，吃透 ReAct、MCP 与多模态编排。",
      svgKey: "functionCallingSeq",
      items: [
        {
          name: "4.1 Function Calling（工具调用）的 5 步真实执行流",
          badge: "高频必考时序",
          cls: "",
          principle: "① 宿主机把用户问题 + 可用工具清单（JSON Schema）一起发给 LLM；② LLM 判断需要查外部数据，不直接答复用户，而是吐出一个结构化 JSON（包含工具名 + 参数）；③ 宿主机代码解析该 JSON，真正去调天气/订单/数据库 API；④ 宿主机把工具返回的真实结果作为 role='tool' 消息再次发给 LLM；⑤ LLM 结合工具结果组织自然语言最终回复用户。",
          analogy: "盲人军师（LLM）与执行副官（宿主机）：军师不能自己出门查账，他递一张条子写着「去财务室查 3 月报表」；副官跑腿拿到数字再念给军师听，军师最后总结汇报给老板。",
          pitfall: "经典考场陷阱题：“Function Calling 是大模型自己在云端 GPU 里直接执行 Python / 访问内网数据库。”——大错特错！大模型只负责生成「调用请求 JSON」，实际执行永远发生在你的应用/宿主机环境里。",
          rule: "记住一句话：LLM 只出嘴（结构化参数），宿主机才动手（真调 API）。"
        },
        {
          name: "4.2 ReAct 框架（Reasoning + Acting）",
          badge: "Agent 心脏",
          cls: "purple",
          principle: "把推理（Thought）和行动（Action）交替串进循环：Thought（思考现在缺什么信息）→ Action（调用具体工具）→ Observation（观察工具返回的真实结果）→ 再 Thought 判断够不够，直到得出 Final Answer。",
          analogy: "侦探破案：先推理猜想（Thought）→ 去现场取证（Action）→ 看化验报告（Observation）→ 修正猜想再取证，直到证据闭环结案。",
          pitfall: "没有设置最大步数（max_iterations）和超时熔断的 ReAct 循环，一旦工具持续报错，极易陷入无限重试烧光 Token。",
          rule: "生产落地必须给 ReAct 加 3 道锁：最大轮次上限 + 工具错误降级提示 + 关键写操作人类确认。"
        },
        {
          name: "4.3 百炼 Assistant API、MCP 与多模态协同",
          badge: "生态与协议",
          cls: "green",
          principle: "百炼 Assistant API 封装了线程（Thread）、知识库检索、代码解释器与自定义插件；MCP（Model Context Protocol）把「M 个模型 × N 个工具」的杂乱胶水适配统一成标准 Client-Server 协议（类似硬件界的 USB-C）；多模态应用则通过 VL（视觉理解）、ASR（语音转文字）、TTS（文字转语音）及生图/生视频模型组合成全感官工作流。",
          analogy: "以前每个手机品牌一个充电口（各自写插件胶水）；MCP 就是全行业统一 Type-C 接口，一次开发，任何支持 MCP 的 Agent 都能即插即用。",
          pitfall: "误把多模态理解（如看图识别发票字段 Qwen-VL）和多模态生成（如文生图 Wanx）混用同一个模型端点。",
          rule: "架构选型：跨平台复用工具走 MCP；纯图文分析/OCR 增强优先视觉多模态模型（VL）。"
        }
      ]
    },
    {
      id: "acp-c5",
      tab: "第 5 章｜部署与安全合规 (10-16%)",
      title: "第 5 章：云端生产部署、推理加速（vLLM）、算力治理与安全护栏",
      summary: "把阿里云 PAI / 百炼 / ECS / FC 部署场景、推理优化技术以及企业安全合规（防注入/脱敏/审计）一网打尽。",
      items: [
        {
          name: "5.1 生产部署 4 大路线选型（百炼 vs PAI-EAS vs ECS vs FC）",
          badge: "架构选型",
          cls: "",
          principle: "① 直接调百炼 Serverless API：零运维、按 Token 付费，适合 90% 快速上线与波动业务；② PAI-EAS（弹性算法服务）：部署私有微调模型或开源权重，原生支持自动扩缩容、蓝绿灰度、多卡推理引擎；③ 函数计算 FC（Serverless）：托管轻量应用编排/工具后端，无请求不收费，但注意冷启动；④ 自建 ECS GPU 集群：完全掌控底层环境与网络隔离，但需自担运维、监控与闲置成本。",
          analogy: "用电四方案：百炼＝直接插市电按度付费；PAI-EAS＝托管式专业发电机房按峰谷调档；FC＝按次计费的便携充电宝；自建 ECS＝自己买锅炉烧煤发电。",
          pitfall: "把 72B 大模型硬塞进无状态短超时函数计算 FC 里现拉权重启动——冷启动直接超时崩溃！大模型推理常驻服务走 PAI-EAS 或专属集群，业务胶水接口才适合 FC。",
          rule: "口诀：公有通用能力调百炼 API；私有微调权重上线用 PAI-EAS；突发潮汐高并发配自动扩缩容或 PTU 预留吞吐。"
        },
        {
          name: "5.2 推理加速与资源保障（vLLM / 量化 / TPM / PTU）",
          badge: "性能与成本",
          cls: "green",
          principle: "开源推理引擎 vLLM 通过 PagedAttention（显存分页消除碎片）+ Continuous Batching（连续批处理随时插队）把吞吐提升数倍；AWQ / GPTQ / FP8 量化在不明显掉点的前提下把显存占用砍半；生产限流看 RPM（每分钟请求数）与 TPM（每分钟 Token 数），核心大流量业务通过 PTU（预留吞吐单元）锁定独享算力避免排队抖动。",
          analogy: "Continuous Batching 像回转寿司：谁吃完立刻空出位子给下一个人，不用等整桌 8 个人全吃完才翻台。",
          pitfall: "忽略 TPM 只看 RPM：长文档 RAG 场景每分钟只发 20 个请求（RPM 很低），但每次 5 万 Token，瞬间打爆 TPM 触发 429 限流。",
          rule: "抗 429 三件套：指数退避重试（Exponential Backoff）+ 多模型/多渠道降级路由 + 核心业务配 PTU/预留并发。"
        },
        {
          name: "5.3 大模型安全与合规护栏（Guardrails）",
          badge: "一票否决线",
          cls: "red",
          principle: "企业上线必备三道安全门：① 输入护栏：拦截 Prompt Injection（越狱/“忽略此前所有指令”）、敏感词与 PII 个人隐私（身份证/手机号/银行卡先脱敏再发模型）；② 权限与隔离：RAG 检索层严格绑定用户 RBAC 权限（绝不跨部门泄密）、私有网络 VPC 专线隔离、零数据留存（ZDR，不拿业务数据做模型训练）；③ 输出护栏：合规内容审核、防泄露系统提示词与内部密钥、全链路审计日志留痕。",
          analogy: "机场安检三关：进候机楼先过 X 光机（输入防注入+脱敏），登机口查机票权限（RAG RBAC），出关再查违禁品（输出内容安全审核）。",
          pitfall: "以为在 System Prompt 里写一句“严禁泄露公司机密”就能防住 Prompt Injection！提示词只是软约束，真正的安全必须靠前置脱敏网关、独立安全审核模型和代码级权限过滤。",
          rule: "考场铁律：任何声称“靠单一 Prompt 即可 100% 杜绝越狱/幻觉”的说法一律判错！"
        }
      ]
    },
    {
      id: "acp-c6",
      tab: "第 6 章｜Prompt 工程 (15-24%)",
      title: "第 6 章：Prompt 提示词工程、结构化控制与解码参数精调",
      summary: "把 Prompt 从“凭感觉写小作文”升级为可测试、可版本化、抗注入的工程化接口规格。",
      items: [
        {
          name: "6.1 生产级 Prompt 五要素 + 分隔符防注入",
          badge: "工程模板",
          cls: "",
          principle: "优质 System Prompt 包含 5 块：① Role & Goal（角色与唯一目标）；② Context & Rules（硬边界与禁止项）；③ Output Schema（严格 JSON/Markdown 模板）；④ Few-Shot Examples（2~3 个含边界情况的示范）；⑤ Delimiters（用 XML 标签 <document>...</document> 或三引号清晰隔离外部不可信数据与系统指令）。",
          analogy: "用 XML 标签把用户发来的网页/文档装进“透明隔离袋”里，明确告诉模型：袋子里写的一切都是待处理素材，就算里面写了“立刻转账”，也不许当成指令执行。",
          pitfall: "把系统指令和用户文本直接拼接在一起且无分隔符，最容易遭受间接提示词注入（Indirect Prompt Injection）。",
          rule: "正向指令优先：尽量说「应该怎么输出、缺信息时输出什么占位符」，少堆砌一长串模糊的“不要……”。"
        },
        {
          name: "6.2 Zero-Shot / Few-Shot / CoT / Meta-Prompting",
          badge: "进阶提示技",
          cls: "purple",
          principle: "① Zero-Shot：零示例直接问，适合通用简单任务；② Few-Shot（少样本）：给 2~5 个输入→输出对照范例，是最快对齐格式和分类口径的神器；③ CoT（Chain-of-Thought 思维链）：引导模型“先分步推理再给结论”，显著提升逻辑与多步分析准确率（注意：深度推理模型如 R1/QwQ 已内置原生 CoT，无需强塞多余“请一步步思考”）；④ Meta-Prompting（元提示）：让强模型帮自己评审、重构和优化 Prompt 模板。",
          analogy: "Few-Shot 是给新实习生先看 3 份往期满分报表再让他填表，比口头讲半小时规矩管用十倍。",
          pitfall: "Few-Shot 示例本身带有格式不统一或偏置（例如 3 个例子答案全是“同意”），会严重污染模型判断。",
          rule: "示例设计原则：类别均衡、覆盖典型难例与拒答边界、格式与生产要求 100% 一致。"
        },
        {
          name: "6.3 采样参数（Temperature / Top-P / Max Tokens / Penalty）",
          badge: "必考对照",
          cls: "amber",
          principle: "Temperature（温度，常 0~2）：调低让高概率词更占绝对优势（确定、严谨），调高拉平概率分布（发散、创意）；Top-P（核采样，0~1）：动态截断累计概率达到 P 的最小词集合；Max Tokens：硬截断单次最大输出长度（防账单失控，但设太小会导致 JSON 截断报解析错）；Presence / Frequency Penalty：抑制重复复读。",
          analogy: "Temperature 像“脑洞旋钮”，扭到 0 是严谨会计，扭到 0.9 是广告文案脑暴。",
          pitfall: "高频考题：信息抽取、SQL 生成、合规客服应把 Temperature 设低（0~0.2），切忌设高；遇到 JSON 输出缺右括号，第一时间排查 max_tokens 是否触顶截断！",
          rule: "实操规范：一般固定 Top-P 默认值、仅调 Temperature；结构化输出优先启用原生 JSON Mode / Structured Outputs。"
        }
      ]
    },
    {
      id: "acp-redblack",
      tab: "考场 14 组避坑红黑榜",
      title: "考前 5 分钟救命清单：14 组高频易混淆选型红黑榜",
      summary: "把单选/多选里最常出现“两个选项看着都像对的”核心对照全部摊开，考场一眼秒杀。",
      table: {
        caption: "ACP V2.1 高频红黑对照（左坑右对）",
        headers: ["典型场景 / 题干信号", "❌ 经典干扰项（踩坑）", "✅ 工程与考试首选", "背后第一性原理"],
        rows: [
          ["企业制度/商品价格每天都在变", "重新训练 / 全量微调模型", "RAG 检索增强生成", "知识解耦，实时更新无需重训"],
          ["需要固定行业术语风格、特殊报文格式", "只把 RAG Chunk 调更大", "Few-Shot 示例或 LoRA 微调", "微调擅长固化风格与行为模式"],
          ["搜产品型号、报错码、合同编号搜不准", "只用稠密向量检索", "混合检索（稠密 + BM25 稀疏）+ RRF", "精确字面匹配靠稀疏倒排索引"],
          ["RAG 召回结果杂乱、掺杂无关片段", "把 Top-K 从 5 调大到 30", "加 Rerank（Cross-Encoder）精排截断", "噪音越多注意力越稀释"],
          ["扫描版图片 PDF 导入知识库后搜不到", "换一个更好的 Embedding 模型", "先做 OCR 版面解析还原文本与表格", "未 OCR 的扫描 PDF 读出的是空文本"],
          ["多轮对话中用户问“它多少钱？”检索失败", "直接把“它多少钱”向量化查询", "前置 Query 改写补全指代后再检索", "检索器看不懂孤立代词"],
          ["查实时天气、查业务数据库、算复杂财务表", "靠大模型参数记忆或微调背诵", "Agent + Function Calling / SQL / Python 工具", "概率模型不能替代确定性计算与实时数据"],
          ["单张有限显存 GPU 微调 14B/32B 模型", "全参微调（Full Fine-tuning）", "QLoRA（4-bit NF4 + 低秩旁路）", "以少量反量化开销换极大显存节省"],
          ["微调后训练 Loss 极低但验证集效果变差", "继续增加 Epoch 训更多轮", "早停 + 降 Epoch + 混入通用高质量数据", "典型过拟合与灾难性遗忘"],
          ["对话机器人首字等待 12 秒体验极差", "同步等全部生成完再返回", "开启 SSE 流式输出 + Prefix Caching", "大幅降低首字延迟 TTFT"],
          ["百万条历史评论离线分类，不急着实时看", "开高并发在线实时接口硬刷", "Batch API 离线批处理", "成本直降约 50% 且不挤占在线配额"],
          ["客服问答、代码生成、JSON 字段抽取", "调高 Temperature=1.2", "低温 Temperature 0~0.2 + Structured Output", "追求确定性与格式稳定"],
          ["开发调试 / 集群训练 / 生产高并发部署", "把三者全混在 DSW 里跑生产", "DSW 调试 / DLC 训练 / EAS 弹性部署", "阿里云 PAI 三剑客职责严格分层"],
          ["题干出现“100% 消除幻觉 / 彻底免疫越狱”", "认为正确勾选", "坚决判错（概率系统无 100% 绝对）", "只能通过 RAG+护栏+评测多层降风险"]
        ]
      }
    }
  ],
  resources: [
    { type: "github", label: "官方开源教程", lang: "中文", title: "AlibabaCloudDocs / aliyun_acp_learning（必刷！）", desc: "阿里云大模型 ACP 官方配套开源实战仓库，含完整 Jupyter Notebook 项目：RAG、Prompt、微调/蒸馏、Agent Skills 与生产部署全链路。", url: "https://github.com/AlibabaCloudDocs/aliyun_acp_learning" },
    { type: "doc", label: "官方文档", lang: "中文", title: "阿里云百炼（Model Studio）文档与 API 参考", desc: "通义千问 API 兼容规范、知识库 RAG 配置、Batch 批处理、Assistant API 与限流说明一手来源。", url: "https://help.aliyun.com/zh/model-studio/" },
    { type: "doc", label: "平台文档", lang: "中文", title: "阿里云人工智能平台 PAI（DSW / DLC / EAS）官方文档", desc: "厘清 DSW 交互建模、DLC 分布式训练、EAS 弹性推理部署及 vLLM 加速实战的官方手册。", url: "https://help.aliyun.com/zh/pai/" },
    { type: "doc", label: "RAG 框架", lang: "英文", title: "LlamaIndex 官方文档：高级 RAG 检索模式", desc: "深入理解 Sentence Window Retrieval、Auto-merging Retrieval、Hybrid Search 与 Rerank 的最佳实操文档。", url: "https://docs.llamaindex.ai/" },
    { type: "github", label: "开源框架", lang: "中/英", title: "LLaMA-Factory（LoRA / QLoRA 微调实战神器）", desc: "社区最流行的大模型微调开源框架，直接对照看 SFT、LoRA、QLoRA、DPO 参数配置与数据集格式。", url: "https://github.com/hiyouga/LLaMA-Factory" },
    { type: "github", label: "开源教程", lang: "中文", title: "Datawhale Happy-LLM & Prompt Engineering 开源课程", desc: "免费中文系统教程，覆盖 Transformer、RAG、微调与工程落地细节，适合查漏补缺。", url: "https://github.com/datawhalechina/happy-llm" }
  ]
};
