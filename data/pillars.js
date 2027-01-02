window.HUB_DATA.pillars = {
  title: "05｜AI 工程铁三角母学科地图、算账模拟器与经典书单",
  eyebrow: "MODULE 05 · FIRST-PRINCIPLES DISCIPLINES & CURATED READING LIST",
  lead: "框架每半年换一茬，但支撑生产级 AI 系统的三大底层母学科十年不过时：上下文治理（操作系统/信息检索）、Token 单位经济学（FinOps/排队论）、Agent 控制论（负反馈与工程护栏）。",
  pills: [
    { text: "三大不过时的底层母学科", cls: "purple" },
    { text: "内置 Token 成本 & 缓存 ROI 算账器", cls: "amber" },
    { text: "14 天轻量化啃透计划 + 经典书单", cls: "green" }
  ],
  quizCat: "铁三角学科",
  chapters: [
    {
      id: "pil-1",
      tab: "方向一｜上下文治理",
      title: "上下文治理（Context Engineering）：把 LLM 当作一台受限内存的 CPU",
      summary: "Prompt 工程研究“怎么把一句话写漂亮”；上下文工程研究“在有限注意力预算下，每个推理瞬间该把哪几 KB 最具信噪比的信息装进工作内存”。",
      svgKey: "contextSurgery",
      items: [
        {
          name: "上下文治理扎根的 3 门母学科",
          cls: "",
          principle: "① 操作系统虚拟内存管理（把上下文窗口当 L1/RAM，把本地文件/向量库/数据库当磁盘，按需分页换入换出）；② 信息检索（IR：查准率 Precision 与查全率 Recall 的永恒权衡）；③ 认知负荷理论（无关干扰信息会指数级拉低推理准确率）。",
          analogy: "Andrej Karpathy 的著名类比：LLM 就是新一代操作系统的 CPU，上下文窗口就是极其昂贵的 RAM，而你的 Agent 框架就是管理内存调度与外设的内核（OS Kernel）。",
          pitfall: "把“模型支持 1M 上下文”误解为“可以把整个代码库无脑粘进去”。有效推理精度在超长上下文里会随无关噪音急剧退化。",
          rule: "核心信条：信息密度（Signal-to-Noise Ratio）永远大于信息总量。"
        },
        {
          name: "上下文治理 4 把标准手术刀（2025–2026 工程共识）",
          badge: "Write / Select / Compress / Isolate",
          cls: "green",
          principle: "① Write（外置落盘）：把中间计划、大块查询结果、长期事实写到上下文之外（Scratchpad / Memory / 文件），不长期占内存；② Select（按需精准拉取）：用混合检索、元数据过滤和按需加载 Skill，只把本步真要用的材料装进来；③ Compress（有损/无损压缩）：对超长工具输出做截断、对旧对话做结构化摘要（保留决策与约束，丢弃寒暄与废试探）；④ Isolate（沙箱隔离）：高噪音子任务扔给子 Agent 独立跑，主线只收摘要。",
          analogy: "外科手术台原则：只把此刻动刀要用的 4 把器械摆在台面上，其他全放器械柜，脏纱布随时清理出视野。",
          pitfall: "粗糙的暴力截断（只保留最后 5 轮对话），把第 1 轮用户定下的核心约束条件一刀切没了！压缩必须保留「不可丢弃状态锚点（目标、红线、已确认决策）」。",
          rule: "配合缓存：静态规则锁死在 Token 0 吃满 Prefix Caching，动态工作记忆在尾部滚动更新。"
        }
      ]
    },
    {
      id: "pil-2",
      tab: "方向二｜Token 单位经济学",
      title: "Token 单位经济学（AI FinOps）：用数学算清每一分钱与每一毫秒",
      summary: "能跑通 Demo 是玩具，能把单次任务成本压到业务毛利承受线以内、且在并发高峰下不崩，才是工程。",
      svgKey: "finopsFunnel",
      hasCalculator: true,
      items: [
        {
          name: "Token 经济学扎根的 3 门母学科",
          cls: "amber",
          principle: "① 云原生 FinOps（可归因成本、单任务单位经济 Unit Economics、预算熔断）；② 排队论与利特尔法则（Little's Law：并发数 = 吞吐率 × 平均停留时间，解释高并发下延迟雪崩）；③ 微观边际成本与帕累托分层（80% 的简单任务不需要 10 倍贵的旗舰模型）。",
          analogy: "外卖调度算账：每单配送成本必须算清骑手时薪、绕路里程和客单价毛利——如果送一单 20 元外卖花了 18 元算力，单量越大亏得越快。",
          pitfall: "多轮 Agent 的「二次方账单陷阱」：一个 15 轮循环的 Agent，如果不做摘要和缓存，每轮重传前面全部历史，总 Input Token 是等差数列求和 O(N²)，轻轻松松一单烧掉几块钱！",
          rule: "降本四连击：① 路由分层（小模型干 80% 粗活）；② 吃满 Prefix Caching（省 50%–90% Input 费）；③ 压缩冗余工具输出；④ 离线非实时任务一律走 Batch API（直降 50%）。"
        },
        {
          name: "模型路由分层与语义缓存（Model Routing & Semantic Caching）",
          badge: "降本主力",
          cls: "green",
          principle: "用轻量分类器或确定性规则在入口评估问题难度：简单意图分类、短摘要、固定格式提取直接发给 1/10 价格的小模型（如 Flash/Mini/Turbo）；仅当遇到跨文档推理、复杂代码修复或小模型置信度低时才升级路由至旗舰模型。对高频重复业务问答可叠加语义缓存（相似度 ≥0.96 直接返回缓存答案，延迟 <50ms 且零 Token 费用）。",
          analogy: "社区医院首诊分诊：感冒发烧在社区门诊 10 分钟看完花 20 块，真正疑难杂症才转诊三甲专家号，绝不让全国所有小病都去挂 500 块特需号。",
          pitfall: "把“所有需要高准确度的关键校验节点”也盲目换成了弱小模型，导致返工率上升、重试成本反而比直接用好模型更高。",
          rule: "算总账公式：单次有效任务成本 = (单次调用费 × 平均重试次数) + 人工兜底率 × 人工成本。"
        }
      ]
    },
    {
      id: "pil-3",
      tab: "方向三｜Agent 控制论与 Harness",
      title: "Agent 控制论（Cybernetics & Harness Engineering）：用确定性护栏驾驭概率引擎",
      summary: "AI 工程最核心的哲学矛盾：内核（LLM）是概率的、非确定性的；而生产业务要求确定性、可审计、可回滚。解决这个矛盾的学科就是控制论与 Harness 工程。",
      svgKey: "eddLoop",
      items: [
        {
          name: "3 条一听就拍大腿的经典控制论法则",
          badge: "维纳 / 艾什比 / 梅多斯",
          cls: "purple",
          principle: "① 负反馈闭环（Negative Feedback Loop，维纳控制论核心）：开环系统“发完指令听天由命”必崩；闭环系统必须引入客观外部反馈（编译器报错、单测结果、SQL 执行状态、Schema 校验器），不断把偏离目标的输出拉回正轨；② 必要多样性定律（Ashby's Law）：控制器的调节手段必须能覆盖系统可能出现的异常种类——只靠软提示词管不住复杂工具越权；③ 延迟反馈引发振荡（系统动力学，Meadows）：如果跑完 20 步才在最后验收，误差早已被层层放大，必须把校验前移到每一步（Fail Fast）。",
          analogy: "空调恒温器（负反馈）：不是盲目吹 30 分钟冷风，而是每分钟测一次室温，高于 26℃ 制冷、降到 26℃ 停机。给编程 Agent 挂上自动单测，就是给它装上了恒温传感器。",
          pitfall: "让大模型“自我反思检查对不对”却不给任何外部客观工具验证——没有真实环境反馈的纯嘴炮反思，经常越改越错（假闭环）。",
          rule: "Harness 工程公式：可靠 Agent = 强模型 × 确定性环境反馈（单测/Linter/Schema）× 最小权限沙箱 × 步数/预算熔断器。"
        },
        {
          name: "Harness 工程 4 件套：沙箱、熔断、幂等与人类审批（HITL）",
          badge: "防失控护城河",
          cls: "red",
          principle: "① 执行沙箱（Sandbox）：代码执行、文件读写和网络访问锁死在最小权限隔离容器内；② 双重熔断（Circuit Breaker）：给每个 Agent 运行硬编码 `MAX_STEPS`、`MAX_TOKENS` 和 `MAX_COST_USD` 上限，触发即停并上报现场；③ 幂等键（Idempotency Key）：外部写入 API（下单/退款/发通知）必须带唯一幂等键，防止网络超时重试扣两遍款；④ 分级审批（HITL）：只读自动放行，不可逆写入必须挂起等人类确认。",
          analogy: "家用电路的四道保险：漏电保护（沙箱）、空气开关过载跳闸（熔断）、防重复按钮（幂等）、总闸人工合闸（HITL）。",
          pitfall: "只在正常流程测试 Agent，从未演练过“工具持续超时 + 重复提交 + 预算超标”三种极端失控状态。",
          rule: "工程底线：把所有保护机制写在宿主机确定性代码里，永远不要指望 LLM 自觉踩刹车。"
        }
      ]
    },
    {
      id: "pil-4",
      tab: "14 天路线图与经典书单",
      title: "14 天轻量化啃透计划（每天 30 分钟）与硬核经典书单",
      summary: "不堆砌 100 本永远看不完的书单，只挑含金量最高、能直接转化为架构直觉的核心著作与免费公开资料。",
      table: {
        caption: "14 天铁三角渐进式推进表（按见效从快到深排）",
        headers: ["阶段", "聚焦主题", "每天 30 分钟核心动作", "阶段交付产出"],
        rows: [
          ["Day 1–3", "上下文治理与缓存布局", "精读 Anthropic Context Engineering 博文 + 重构 1 个现有 Prompt 实现静态前缀置顶", "一份可复用的「上下文分层模板」"],
          ["Day 4–6", "阿里云 ACP 高频核心攻坚", "过完本站 ACP 第 0–3 章（RAG/API/微调蒸馏）+ 跑通官方开源仓库 1 个 RAG Notebook", "吃透混合检索 + Rerank + LoRA 选型表"],
          ["Day 7–9", "Token 单位经济学与推理", "学完 API 架构章（Prefill/Decode/KV Cache）+ 用算账器核算 1 个真实业务的单任务成本", "一份「路由分层 + 缓存省钱测算表」"],
          ["Day 10–12", "Agent 控制论与评测闭环", "搭起 1 套 20 题种子测试集 + 体验 Promptfoo / Langfuse 定位 1 条真实翻车 Trace", "一套最小可用的自动化回归评测脚本"],
          ["Day 13–14", "全科刷题查漏补缺", "刷完本站全科 100+ 实战题库 + 复盘错题 + 用大白话复述 5 个核心架构取舍问题", "形成自己的稳定 AI 架构直觉地图"]
        ]
      },
      items: [
        {
          name: "核心书单 1｜《AI Engineering》（Chip Huyen, O'Reilly 2025）",
          badge: "当代必读圣经",
          cls: "green",
          principle: "目前全球评价最高的生产级 AI 应用工程教材，系统打通评测方法论、Prompt/RAG/微调选型、数据集工程、推理优化与用户反馈闭环，几乎没有废话。",
          analogy: "相当于 AI 应用工程时代的《设计数据密集型应用（DDIA）》。",
          pitfall: "不要试图一口气背完——建议先精读第 3–4 章（评测）和第 6 章（RAG 与 Agent）。",
          rule: "配套公开资源：GitHub `chiphuyen/aie-book` 有全书开源参考文献清单与章节要点。"
        },
        {
          name: "核心书单 2｜《数据密集型应用系统设计（DDIA）》（Martin Kleppmann）",
          badge: "系统底座",
          cls: "",
          principle: "虽然写的是分布式存储与数据系统，但里面讲的倒排索引、复制、分区、幂等性、一致性、流批处理，正是设计企业级 RAG 知识库、AI 网关与 Multi-Agent 状态存储的底层内功。",
          analogy: "练武先扎马步：懂了索引、缓存、队列和幂等，AI 架构里 70% 的工程难题都变成老熟人。",
          pitfall: "不用全书硬啃，优先看第 3 章（存储与检索）和第 11–12 章（流处理与数据系统未来）。",
          rule: "把传统分布式工程经验直接迁移到 AI 系统，是资深工程师最大的护城河。"
        },
        {
          name: "核心书单 3｜《系统之美（Thinking in Systems）》（Donella Meadows）",
          badge: "控制论启蒙",
          cls: "purple",
          principle: "极薄极好读的系统动力学与控制论入门经典：讲透存量、流量、增强回路（正反馈失控）、调节回路（负反馈稳定）与系统杠杆点。",
          analogy: "读完后看多 Agent 死循环、上下文雪崩、RAG 反馈飞轮，脑子里立刻自动浮现清晰的回路图。",
          pitfall: "别只当哲学书看，每读一个回路概念就拿它对照你手头的 Agent 工作流画一张图。",
          rule: "周末 3 小时就能读完，是性价比最高的一本跨学科思维升级书。"
        }
      ]
    }
  ],
  resources: [
    { type: "book", label: "工程教材", lang: "英文", title: "Chip Huyen: AI Engineering（GitHub 官方配套仓库）", desc: "全书章节参考文献、评测与推理优化一手开源资料总汇。", url: "https://github.com/chiphuyen/aie-book" },
    { type: "doc", label: "硬核公开课", lang: "英文", title: "Andrej Karpathy: Neural Networks Zero to Hero & LLM 讲座", desc: "第一性原理理解分词（Tokenizer）、Transformer、预训练与后训练（SFT/RL）的天花板级免费课程。", url: "https://karpathy.ai/zero-to-hero.html" },
    { type: "doc", label: "权威指南", lang: "英文", title: "Eugene Yan: Applied LLMs — What We've Learned From A Year of Building with LLMs", desc: "极接地气的生产级 LLM 工程实践总结，覆盖战术、运营与战略三层踩坑经验。", url: "https://applied-llms.org/" },
    { type: "book", label: "系统经典", lang: "中/英", title: "Martin Kleppmann: Designing Data-Intensive Applications (DDIA)", desc: "构建可靠、可扩展、可维护数据与 AI 基础设施的必读经典官网。", url: "https://dataintensive.net/" },
    { type: "book", label: "控制论入门", lang: "中/英", title: "Donella Meadows: Thinking in Systems（系统之美资源站）", desc: "负反馈回路、延迟效应与系统杠杆点的经典入门资料。", url: "https://donellameadows.org/systems-thinking-resources/" }
  ]
};
