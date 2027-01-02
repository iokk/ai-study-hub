window.HUB_DATA.completed = {
  aca: {
    title: "ACA 大模型工程基础｜8 大核心难点与高频错题经验库",
    eyebrow: "COMPLETED KNOWLEDGE BASE · 已沉淀经验库",
    lead: "把入门级大模型工程最容易踩坑的 8 类核心机制压缩成「第一性原理 + 大白话类比 + 高频陷阱 + 决策口诀」，作为后续攻克 ACP 与生产架构的稳固底座。",
    pills: [
      { text: "8 大高频难点全拆解", cls: "green" },
      { text: "覆盖模型原理 / RAG / 调优 / 安全合规", cls: "blue" },
      { text: "纯实战经验沉淀", cls: "purple" }
    ],
    quizCat: "ACA 易错",
    chapters: [
      {
        id: "aca-1",
        tab: "架构与生成机制 (1-4)",
        title: "前 4 大核心难点：MoE、数值计算外包、调优阶梯与 RAG 失效诊断",
        summary: "入门阶段最容易靠死记硬背翻车的 4 个底层原理：搞懂它们，80% 的场景选型题能直接推理出答案。",
        svgKey: "moeRouting",
        items: [
          {
            name: "1. MoE（混合专家模型）为什么参数大却跑得快？",
            badge: "稀疏激活",
            cls: "",
            principle: "MoE（Mixture of Experts）把前馈网络（FFN）拆成多个子专家网络，每次推理时通过门控路由（Router）只激活 Top-1 或 Top-2 专家，其余参数休眠。",
            analogy: "大医院挂号分诊：全院 200 个科室（总参数巨大），但你来看牙只挂口腔科 2 位医生（激活参数很少），看病快、电费低。",
            pitfall: "常见误区：以为 MoE 会让所有专家同时算再投票。错！同时算叫集成学习（Ensemble），MoE 的核心是「稀疏路由」，显存仍需装下总参数，但计算量（FLOPs）只按激活参数算。",
            rule: "决策口诀：总参数决定「知识上限与显存门槛」，激活参数决定「推理速度与单次算力成本」。"
          },
          {
            name: "2. 为什么大模型做复杂算术、统计报表极易出错？",
            badge: "能力边界",
            cls: "amber",
            principle: "自回归大模型的本质是「基于概率预测下一个 Token」，内部没有精确 ALU 算术逻辑单元，多位乘除、跨表汇总、精确日期计算天然不可靠。",
            analogy: "让一位记忆力极好的语文老师心算 48392 × 79184：他可能会靠语感猜一个长得很像的数字，但只要递给他一台计算器（Tool Calling），100% 准确。",
            pitfall: "常见误区：试图靠「换更大的模型」或「微调一万道算术题」彻底解决财务/统计精度问题。生产中依然会有长尾幻觉。",
            rule: "决策口诀：凡是涉及精确计算、实时查询、SQL 聚合、状态变更，一律外包给 Python 解释器 / SQL 引擎 / 确定性 API。"
          },
          {
            name: "3. Prompt → RAG → 微调（SFT）成本与收益阶梯",
            badge: "选型铁律",
            cls: "green",
            principle: "工程优化必须遵循「投入最低、回滚最快、迭代最灵活」的顺序。能用 10 分钟改 Prompt 解决的，绝不花 3 天搭 RAG；能靠外挂知识库更新的，绝不花几周微调模型。",
            analogy: "考试拿高分三步法：① 先看清审题要求（Prompt）；② 允许带一本随时更新的参考书进考场（RAG）；③ 实在需要形成肌肉记忆的专业文风和推理套路，才闭关刷专项题（微调）。",
            pitfall: "高频陷阱：业务政策每周更新，却选择微调模型去“背诵”新规。结果模型刚训完规则又变了，而且新旧知识混在一起引发严重幻觉。",
            rule: "决策口诀：改指令用 Prompt；补实时/私有知识用 RAG；改语气、格式、专有推理习惯才用微调。"
          },
          {
            name: "4. RAG 系统 4 大典型失效模式（别只会调 Prompt）",
            badge: "排障核心",
            cls: "red",
            principle: "RAG 回答错误通常不是大模型笨，而是上游喂错了料：① 切片过碎（丢失上下文语义）；② 向量检索漏掉专有名词/型号；③ Top-K 塞入过多噪音淹没正确答案；④ 缺少忠实度约束导致模型自由发挥。",
            analogy: "给大厨端上切碎到认不出原料的菜（切片坏了）、拿错调料罐（召回错了）、或者桌子上堆满 30 盘废菜（Top-K 太大），再厉害的厨师也炒不出好菜。",
            pitfall: "高频陷阱：看到回答不准，直接把 Top-K 从 5 调到 30。结果无关段落暴涨，模型注意力被稀释（Lost in the Middle），效果反而更差。",
            rule: "决策口诀：查不到 → 调分块 + 混合检索（BM25+向量）；查得杂 → 加 Rerank 精排；乱编造 → 收紧 System Prompt 强制引用原文并允许拒答。"
          }
        ]
      },
      {
        id: "aca-2",
        tab: "训练、解码与合规 (5-8)",
        title: "后 4 大核心难点：过拟合诊断、概率解码、Skill 边界与安全合规",
        summary: "把训练调参、生成控制与企业级安全护栏变成肌肉记忆，直接对接 ACP 第 3、5、6 章高频题。",
        svgKey: "optLadder",
        items: [
          {
            name: "5. 微调过拟合（Overfitting）的典型症状与止损",
            badge: "训练诊断",
            cls: "red",
            principle: "当训练集 Loss 持续下降，但验证集（Eval/Val）Loss 拐头上升，说明模型不是学会了泛化规律，而是把训练样本死记硬背下来了，甚至出现灾难性遗忘（通用对话能力退化）。",
            analogy: "学生把 100 道模拟题答案背得滚瓜烂熟（训练集 100 分），考试换了个数字就交白卷（验证集暴跌）。",
            pitfall: "高频陷阱：把训练轮次（Epoch）盲目设到 15–20 轮，或者只喂单一领域窄数据导致模型丧失正常指令遵循能力。",
            rule: "决策口诀：早停（Early Stopping）+ 降低学习率/Epoch（SFT 常从 2–3 轮起测）+ 混入 10%–20% 通用高质量指令数据防遗忘。"
          },
          {
            name: "6. 解码参数与复读机抑制（Temperature / Top-P / Penalty）",
            badge: "推理采样",
            cls: "purple",
            principle: "大模型每次输出都在词表上生成概率分布。Temperature 控制分布平缓度（越低越保守确定）；Top-P（核采样）只保留累计概率前 P 的候选词；Presence/Frequency Penalty 惩罚已出现过的词，防止陷入死循环复读。",
            analogy: "点菜机制：Temperature=0 是永远只点评分第 1 名的招牌菜；Top-P=0.9 是只从最热门的前 90% 菜品里随机挑；Penalty 是“刚才吃过麻婆豆腐了，下一口别再夹同一道”。",
            pitfall: "高频陷阱：官方建议一般只调 Temperature 或 Top-P 其中之一，不要同时大幅拉偏两个参数；JSON 抽取/代码生成场景切忌高 Temperature。",
            rule: "决策口诀：严谨抽取/代码 → Temp 0~0.2；创意写作/头脑风暴 → Temp 0.7~0.9；防车轱辘话 → 适度调高 Repetition/Frequency Penalty。"
          },
          {
            name: "7. 工具 / Skill 描述与触发边界（为什么 Agent 总选错工具）",
            badge: "ACI 接口设计",
            cls: "",
            principle: "大模型不是靠看你的底层代码来决定调哪个工具的，而是完全依赖 Tool/Skill 的 Name、Description 和 JSON Parameter Schema 做语义路由。",
            analogy: "餐厅菜单上两道菜都叫「招牌套餐」，又不写清里面含什么菜，服务员（模型）每次下单都会点错。",
            pitfall: "高频陷阱：一次性塞入 40+ 个描述模糊、职责重叠的工具，导致模型选型准确率断崖式下跌，同时白白消耗数千 Input Token。",
            rule: "决策口诀：把工具说明当成写给新员工的操作手册——明确写清「什么时候用」「什么时候绝对不要用」「参数枚举值与格式示例」。"
          },
          {
            name: "8. 企业级数据安全、最小权限与事实核验底线",
            badge: "安全红线",
            cls: "amber",
            principle: "企业落地的核心底线不是“多聪明”，而是“不出事故”：输入侧防 PII 隐私泄露与 Prompt Injection（提示词注入），执行侧遵循最小权限原则（RBAC + 高危操作人工审批 HITL），输出侧防违规内容与幻觉背锅。",
            analogy: "银行柜员实习生（Agent）：可以帮客户查公开利率（只读权限），但绝不给他金库万能钥匙（最小权限），转账超过阈值必须由主管刷卡复核（HITL）。",
            pitfall: "高频陷阱：把数据库 Root 账号直接配给 Text-to-SQL Agent，或者把用户原始输入直接拼进 System Prompt 导致越权指令劫持。",
            rule: "决策口诀：读库用只读账号 + 字段脱敏；写操作/外发必加确认门禁；敏感业务优先 VPC 私有网络与零数据留存（ZDR）协议。"
          }
        ]
      }
    ],
    resources: [
      { type: "doc", label: "官方文档", lang: "中文", title: "阿里云百炼（Model Studio）官方开发文档", desc: "涵盖通义千问 API、RAG 知识库、应用编排与安全合规的官方一手文档。", url: "https://help.aliyun.com/zh/model-studio/" },
      { type: "github", label: "开源教程", lang: "中文", title: "Datawhale Happy-LLM：从零开始的大语言模型原理与实践", desc: "系统拆解 Transformer、预训练、SFT、RAG 与 Agent 底层原理的中文高星开源教材。", url: "https://github.com/datawhalechina/happy-llm" },
      { type: "doc", label: "官方指南", lang: "英文", title: "OpenAI Prompt Engineering Guide", desc: "最经典的提示词结构化策略、清晰分隔符、参考文本与复杂任务拆解官方手册。", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
      { type: "doc", label: "认证路径", lang: "中文", title: "阿里云认证中心（ACA / ACP 大模型系列）", desc: "查看官方最新考试大纲说明、实操实验环境与认证体系进阶路径。", url: "https://edu.aliyun.com/certification" }
    ]
  },

  fde: {
    title: "FDE 企业交付与 Agent 工程协作 10 法则",
    eyebrow: "COMPLETED PLAYBOOK · 生产交付经验库",
    lead: "把一线工程落地与多 Agent 协同中反复验证过的 10 条铁律结构化沉淀下来。它解决的不是「能不能跑通 Demo」，而是「上线后怎么不翻车、不失控、能复利」。",
    pills: [
      { text: "10 条一线工程铁律", cls: "green" },
      { text: "涵盖规格 / 验证 / 隔离 / 安全 / 复利", cls: "blue" },
      { text: "配实战案例与专项题库", cls: "purple" }
    ],
    quizCat: "FDE 交付法则",
    chapters: [
      {
        id: "fde-1",
        tab: "法则 1-5：规格、拆解与验证",
        title: "前半场：先把边界与验收标准钉死，再让 Agent 动手",
        summary: "绝大多数 Agent 返工，根源都在“需求没写清、颗粒度太大、没定义什么是对的”。",
        svgKey: "fdeLoop",
        items: [
          {
            name: "法则 01｜先写验收标准（Done When），再启动执行",
            badge: "结果导向",
            cls: "green",
            principle: "模型没有读心术。给模糊指令（“帮我优化一下”），它只能给平庸平均解；给可验证的完成条件（具体输入、输出格式、边界用例、性能红线），它才能闭环收敛。",
            analogy: "包工头验收房子前先签验房清单：墙面平整度误差 ≤2mm、水电打压 30 分钟不掉压，而不是一句“装好看点”。",
            pitfall: "反面坑：边写边改口，让 Agent 在 20 轮零散修补后把原有逻辑彻底改乱。",
            rule: "检查清单：每次派活至少写清 3 项——目标产物、硬性约束（不能碰什么）、客观验收命令或检查表。"
          },
          {
            name: "法则 02｜任务原子化：一次只打穿一个可回滚的小闭环",
            badge: "小步快跑",
            cls: "",
            principle: "大任务直接一把梭哈，单步准确率哪怕 90%，连跑 10 步整体成功率也会跌到 0.9¹⁰ = 34.8%。把长链路拆成带检查点的原子步骤，每步可单独重试和回滚。",
            analogy: "组装乐高按 1 号袋、2 号袋分包拼，拼错一包只拆这一包，绝不把 5000 块零件全倒地上混在一起。",
            pitfall: "反面坑：让单个 Agent 一次性改 15 个文件 + 改数据库 + 推生产，出错根本无法定位哪一步引入的 Bug。",
            rule: "检查清单：每个子任务执行完立刻做状态落盘或 Git Commit，保留清晰回滚点。"
          },
          {
            name: "法则 03｜确定性工作写代码，模糊判断才交给 LLM",
            badge: "工程分层",
            cls: "purple",
            principle: "LLM 擅长语义理解、非结构化归纳、意图路由；代码擅长精确计算、格式校验、并发调度、权限拦截。把二者混用是高成本和低可靠性的头号来源。",
            analogy: "让资深编辑负责审稿定调（LLM），让印刷机负责把 10 万份报纸一字不差地印出来（确定性脚本）。",
            pitfall: "反面坑：用大模型去逐行核对 500 条 CSV 账单求和，既慢又贵还会算错。",
            rule: "检查清单：写 Prompt 前先反问一句——这一步能不能用 15 行 Python / 正则 / SQL 100% 确定地完成？"
          },
          {
            name: "法则 04｜事实核验先于结论：永远不要相信“空口说好了”",
            badge: "证据闭环",
            cls: "red",
            principle: "大模型的语言自信度与事实准确度经常脱钩。没有实测退出码、HTTP 状态码、文件 Diff、数据库查询结果支撑的“已完成”，一律视为未完成。",
            analogy: "飞行员起飞前不会凭感觉说“油应该加满了”，而是必须盯着油表读数逐项勾选 Checklist。",
            pitfall: "反面坑：Agent 看了一眼配置就宣称“服务运行正常”，实际端口早已挂掉或配置未重载。",
            rule: "检查清单：要求所有关键动作输出「原始核验证据」（命令输出、测试通过率、截图/哈希），并显式列出「未核验项」。"
          },
          {
            name: "法则 05｜目标要敢于拉高上限，倒逼架构级解法",
            badge: "第一性原理",
            cls: "amber",
            principle: "小修小补式的目标只会诱导模型在旧架构里微调代码；提出数量级目标（如“延迟从 10 秒压到 500ms”），会迫使系统重新审视瓶颈（缓存、并发、预计算、模型降级）。",
            analogy: "问“怎么让马车快 10%”得到的是多喂草料；问“怎么快 10 倍”才会被迫换上内燃机。",
            pitfall: "反面坑：在明显架构错配的同步阻塞链路里反复微调 Prompt 字句，收益不到 3%。",
            rule: "检查清单：做性能优化前先画耗时分布（Profile），专砍占总耗时 70% 以上的那一段。"
          }
        ]
      },
      {
        id: "fde-2",
        tab: "法则 6-10：上下文、护栏与复利",
        title: "后半场：管住上下文、守住权限护栏、把经验沉淀成系统资产",
        summary: "决定一个 Agent 系统能不能长期稳定跑在生产里的 5 条核心治理法则。",
        items: [
          {
            name: "法则 06｜上下文是昂贵的 RAM，不是无限容量的垃圾桶",
            badge: "上下文洁癖",
            cls: "",
            principle: "上下文窗口越长，信噪比越低、注意力越分散、推理延迟与 Token 费用呈线性甚至超线性上涨。把长工具日志、过时尝试、无关文件全塞进历史记录，会迅速触发 Context Rot（上下文腐烂）。",
            analogy: "书桌只有 1 平米：只把当前要看的 3 页资料摊在桌上，用完的草稿立刻归档进抽屉，不要堆成两米高的纸山。",
            pitfall: "反面坑：把 5000 行报错日志原文直接扔进对话历史，接下来 10 轮每轮都要重复为这 5000 行付钱，还把真正规则冲淡了。",
            rule: "检查清单：大输出先落盘/截取关键 30 行；多阶段任务主动摘要交接；高频任务独立开新会话隔离上下文。"
          },
          {
            name: "法则 07｜多 Agent 协同传递「结构化 Brief」，不传裸聊天记录",
            badge: "契约通信",
            cls: "purple",
            principle: "子 Agent / 协作节点之间必须通过干净的输入契约（目标、约束、关键文件路径、完成标准）和结构化输出交接，实现关注点分离与上下文隔离。",
            analogy: "医院化验科只需要医生开的「检验单（Brief）」，不需要把门诊 30 分钟的闲聊录音全听一遍。",
            pitfall: "反面坑：把主会话几万字历史原封不动转发给下游，下游被无关噪音带偏甚至误解当前要求。",
            rule: "检查清单：用 JSON / Markdown 模板固化上游派单与下游回报格式，把中间推理留在各自沙箱内。"
          },
          {
            name: "法则 08｜高危操作加硬护栏（最小权限 + 人类确认门禁）",
            badge: "安全底线",
            cls: "red",
            principle: "不可逆动作（删库、发邮件给外部客户、资金扣款、覆盖生产配置、公开外发）绝对不能只靠 Prompt 里写一句“请小心”来约束，必须在代码/工具层做硬拦截。",
            analogy: "核按钮不是靠贴一张「请勿误触」的纸条防误按，而是靠双人物理钥匙 + 防护罩。",
            pitfall: "反面坑：给 Agent 完整生产写权限且无审批流，一次 Prompt 注入或幻觉就能造成真实业务事故。",
            rule: "检查清单：默认只读 + 沙箱干跑（Dry-run / Diff 预览）+ 不可逆动作强制人工 Confirm。"
          },
          {
            name: "法则 09｜把踩过的坑立刻固化成 Skill / 评测用例，而不是只记在脑子里",
            badge: "系统复利",
            cls: "green",
            principle: "单次口头纠正只能救这一次对话；把反复出现的规则写成可复用的 Skill（SOP）、把线上 Bad Case 写入回归评测集（Evals），系统才会随着时间越用越稳。",
            analogy: "工厂出了次品不是骂工人一顿了事，而是把防呆治具装到产线上，让同样错误物理上再也无法发生。",
            pitfall: "反面坑：同一个格式错误或业务坑每周都在聊天里重复提醒 Agent 三遍。",
            rule: "检查清单：同一类修正出现第 2 次时，立刻沉淀为 SOP 规则或自动化检查用例。"
          },
          {
            name: "法则 10｜可观测性先行：上线前先能看清每一步花了多少钱、卡在哪里",
            badge: "白盒交付",
            cls: "amber",
            principle: "企业交付最大的阻力是“黑盒不信任”。上线第一天就接入链路追踪（Trace/Span），能一眼看到每次任务走了哪几个节点、调用了什么工具、耗时多少、消耗多少 Token。",
            analogy: "给快递包裹贴上全程物流条码：丢件时一扫就知道卡在哪个分拨中心，而不是让客户盲猜。",
            pitfall: "反面坑：只向业务方展示“最终聊天框”，一旦答错既无法复盘原因，也无法向管理层核算 ROI。",
            rule: "检查清单：交付包默认包含 3 件套——业务 SOP、异常降级兜底方案、基础 Trace + 成本统计看板。"
          }
        ]
      }
    ],
    resources: [
      { type: "doc", label: "工程必读", lang: "英文", title: "Anthropic: Building Effective Agents", desc: "生产级 Agent 工程设计的行业基准文章：何时用 Workflow、何时用 Agent、ACI 工具接口设计原则。", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { type: "doc", label: "前沿架构", lang: "英文", title: "Anthropic: Effective Context Engineering for AI Agents", desc: "系统阐释注意力预算、前缀缓存布局、压缩与子 Agent 隔离的官方指南。", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" },
      { type: "doc", label: "实践手册", lang: "英文", title: "OpenAI: A Practical Guide to Building Agents", desc: "覆盖模型选型、工具封装、护栏设计（Guardrails）与单/多智能体演进路径的官方实操指南。", url: "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf" },
      { type: "doc", label: "工具标准", lang: "英文", title: "Model Context Protocol (MCP) 官方规范", desc: "AI 应用连接外部数据源与工具的统一开放协议，理解 Agent 生态解耦的关键。", url: "https://modelcontextprotocol.io/" }
    ]
  }
};
