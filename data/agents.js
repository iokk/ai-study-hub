window.HUB_DATA.agents = {
  multiAgent: {
    title: "03｜Multi-Agent 协作原理与生产编排模式",
    eyebrow: "MODULE 03 · AGENTIC WORKFLOWS & MULTI-AGENT SYSTEMS",
    lead: "剥开所有营销外壳：Agent 底层不过是一个带工具的 while 循环。本模块讲透单 Agent 的 3 个物理天花板、Anthropic 5 大经典编排模式、State 状态隔离机制，以及 MCP / A2A / Skills 协议生态。",
    pills: [
      { text: "含 4 步 While 循环交互模拟器", cls: "blue" },
      { text: "Anthropic 5 大模式全拆解", cls: "purple" },
      { text: "状态隔离 + 反模式排雷", cls: "green" }
    ],
    quizCat: "Multi-Agent",
    simSteps: [
      {
        label: "Step 1｜用户输入 + 挂载工具清单",
        badge: "宿主机发起",
        desc: "应用程序把 System 指令、用户问题以及可用工具的 JSON Schema 打包发给大模型。此时没有任何外部操作发生。",
        code: `// 宿主机 → LLM 请求体（简化）
{
  "messages": [
    {"role": "system", "content": "你是运维排障助手，查数据必须调工具，禁止猜测。"},
    {"role": "user", "content": "帮我查一下订单服务近 10 分钟错误率是否超标"}
  ],
  "tools": [{
    "name": "query_metrics",
    "description": "查询指定服务近 N 分钟的 5xx 错误率",
    "parameters": {"service": "string", "minutes": "integer"}
  }]
}`
      },
      {
        label: "Step 2｜模型决定调工具（吐出结构化意图）",
        badge: "LLM 只出嘴",
        desc: "模型识别到缺少实时数据，返回 finish_reason='tool_calls' 和结构化参数 JSON。注意：模型绝对没有自己连你的监控库！",
        code: `// LLM → 宿主机 响应体
{
  "finish_reason": "tool_calls",
  "tool_calls": [{
    "id": "call_9f2a",
    "name": "query_metrics",
    "arguments": {"service": "order-api", "minutes": 10}
  }]
}`
      },
      {
        label: "Step 3｜宿主机安全执行 + 回填 Observation",
        badge: "代码真动手",
        desc: "宿主机校验权限与参数合法性后，真正调用 Prometheus/监控 API，拿到原始结果，压缩成短 JSON 作为 role='tool' 追加进上下文。",
        code: `// 宿主机执行真实 API 后，追加到 messages 再次发给 LLM
{
  "role": "tool",
  "tool_call_id": "call_9f2a",
  "content": "{\\"service\\":\\"order-api\\",\\"error_rate\\":0.042,\\"threshold\\":0.01,\\"status\\":\\"ALERT\\"}"
}`
      },
      {
        label: "Step 4｜循环收敛，输出最终结论（跳出 while）",
        badge: "Loop 结束",
        desc: "模型看到工具返回的真实数据（4.2% > 1% 阈值），判断信息已完整，返回 finish_reason='stop' 和自然语言结论，宿主机结束 while 循环。",
        code: `// 伪代码揭示本质：整个 Agent 核心就是下面 8 行 while 循环
while step < MAX_STEPS:
    resp = llm.chat(messages, tools=TOOLS)
    if resp.finish_reason == "stop":
        return resp.content          # 拿到最终回答，跳出循环
    for call in resp.tool_calls:
        obs = execute_tool_safely(call.name, call.arguments)
        messages.append({"role": "tool", "tool_call_id": call.id, "content": obs})
    step += 1`
      }
    ],
    chapters: [
      {
        id: "ma-1",
        tab: "1. 单 Agent 底层循环与 3 大瓶颈",
        title: "先懂单体，再拆多体：为什么不能一个超级 Agent 干所有事？",
        summary: "不要为了炫技上 Multi-Agent！先看清单个 Agent 在复杂度升高后会撞上的 3 堵物理墙。",
        svgKey: "agentWhileLoop",
        items: [
          {
            name: "瓶颈 1｜Context Rot（上下文腐烂与注意力稀释）",
            badge: "内存墙",
            cls: "red",
            principle: "即使模型标称支持 200K 甚至 1M 上下文，有效推理注意力并不是均匀分布的（存在 Lost in the Middle 现象）。当一个 Agent 既读了代码、又读了财报、又塞了 20 轮工具报错日志后，早期 System 规则的权重被严重稀释，幻觉率和遗漏率陡增。",
            analogy: "把策划案、财务凭证、运维日志、法务合同全摊在同一个人的办公桌上，他看第 50 页时早就忘了第 1 页的禁忌。",
            pitfall: "误以为“上下文窗口变大 = 不需要做上下文治理和子任务隔离”。",
            rule: "解法：把高噪音的调研、检索、代码扫描拆给子 Agent，在独立干净的沙箱上下文里干完，只把 200 字结构化结论交回主线。"
          },
          {
            name: "瓶颈 2｜工具箱爆炸（Tool Selection Degradation）",
            badge: "路由墙",
            cls: "amber",
            principle: "当挂给同一个 Agent 的工具超过 15–20 个且语义接近时，两件事会同时恶化：① 所有 Tool Schema 本身就吃掉几千上万 Input Token；② 模型选错工具或填错参数的概率显著飙升。",
            analogy: "给厨师面前摆 80 把长得很像的刀，他光挑刀就花了半天，还老拿错水果刀去砍骨头。",
            pitfall: "把公司全部 60 个内部 API 一股脑全注册给同一个万能机器人。",
            rule: "解法：按领域分角色（每个 Specialist Agent 只拿 3–7 个强相关工具），或者采用动态工具发现（Tool Search / Progressive Disclosure）。"
          },
          {
            name: "瓶颈 3｜权限混合与指令冲突（角色精神分裂）",
            badge: "安全与认知墙",
            cls: "purple",
            principle: "同一段 System Prompt 里既要求它“极具创意发散地写方案”，又要求它“绝对保守逐字审查合规风险”，两种目标在概率空间里互相拉扯；同时让“写代码/改数据”与“独立质检”由同一个上下文承担，极易产生确认偏误（自己夸自己没 Bug）。",
            analogy: "既当运动员又当裁判员，永远不如独立质检员客观。",
            pitfall: "在生产系统中把只读调研权限和高危写入权限绑在同一个自由发挥的 Agent 上。",
            rule: "解法：拆分「执行者（Generator/Worker）」与「审查者（Evaluator/Verifier）」，物理隔离权限与上下文。"
          }
        ]
      },
      {
        id: "ma-2",
        tab: "2. Anthropic 5 大编排模式 vs 自主 Agent",
        title: "生产级架构选型：优先用确定性 Workflow，按需才升到自主 Agent",
        summary: "Anthropic 工程团队的黄金忠告：Workflow 是代码定好路径、LLM 填内容；Agent 是 LLM 自己定路径。越可控越便宜的方案越先用。",
        svgKey: "agentPatterns",
        table: {
          caption: "6 种主流 Agentic 架构模式全景对比（从简单可控到高度自主）",
          headers: ["模式名称", "核心机制（大白话）", "最佳适用场景", "核心风险与防线"],
          rows: [
            ["1. Prompt Chaining（顺序流水线）", "大任务拆成固定步骤 A→B→C，上一步输出经代码校验后喂给下一步", "文档翻译+校对、先列大纲再写正文、固定多步审批", "每步之间加确定性门禁（Gate），前置出错立刻拦停"],
            ["2. Routing（意图路由分流）", "入口先用轻量小模型分类，把请求精准分派给不同专用提示词/模型", "客服分流（退换货/技术故障/账单）、难易题分流降本", "兜底“未知意图”分支，持续监控分类混淆矩阵"],
            ["3. Parallelization（并行扇出）", "把互不依赖的子任务同时并发跑（Sectioning），或跑多份投票（Voting）", "同时查 5 个数据源、并行做内容安全审核+主回答、多模型投票", "设置统一超时与部分失败降级策略"],
            ["4. Orchestrator-Workers（总控-专员）", "总控动态拆解未知子任务派给各专员执行，最后由总控汇总合并", "跨多文件复杂代码重构、多维度行业深度研报", "只传结构化 Brief 与产物，不传全量聊天历史；限制最大并发与深度"],
            ["5. Evaluator-Optimizer（生成-评审闭环）", "A 负责生成初稿，B 按明确 Rubric 打分挑刺，打回 A 迭代直到过线", "高质量翻译、代码生成+单测修复、精准 SQL 纠错", "必须设死最大迭代轮数（如 ≤3 轮），防止死循环烧钱"],
            ["6. Autonomous Agent（开放式自主循环）", "环境反馈驱动，LLM 自主决定下一步调什么工具、何时结束", "开放式排障、探索性研究、无法提前写死路径的复杂任务", "必须配沙箱隔离 + 步数/费用熔断 + 高危动作人类确认（HITL）"]
          ]
        }
      },
      {
        id: "ma-3",
        tab: "3. 状态传递、协议生态与反模式",
        title: "落地深水区：State 契约传递、MCP / A2A / Skills 与常见反模式",
        summary: "把 Multi-Agent 当成分布式微服务来设计：接口靠契约，状态靠结构化 State，工具靠标准协议。",
        svgKey: "mcpA2aStack",
        items: [
          {
            name: "核心工程原则：只传结构化 State，绝不裸传全量对话",
            badge: "微服务思维",
            cls: "green",
            principle: "在 LangGraph 或自研编排框架中，多个节点共享一个显式定义的 Typed State（如 `{goal, retrieved_docs, draft, review_notes, retry_count}`）。每个子 Agent 只读取自己需要的字段，干完活只写回目标字段，内部几十轮试错和冗余工具日志在子沙箱结束后直接丢弃。",
            analogy: "微服务之间通过 Protobuf/JSON DTO 传参，绝不会把 A 服务的全套 JVM 内存快照直接塞给 B 服务。",
            pitfall: "很多初学者做 Multi-Agent 时把整个聊天记录数组原封不动传给 4 个 Agent 轮流接龙——Token 费用乘 4 倍，噪音叠 4 层。",
            rule: "检查标准：画出你的 State Schema，确保每个 Agent 的输入只包含“完成本步所需的最小充分上下文”。"
          },
          {
            name: "三大协议/抽象分工：Function Calling vs MCP vs A2A vs Skills",
            badge: "2025-2026 生态全景",
            cls: "",
            principle: "① Function Calling：单次模型调用的底层原语（吐出工具名和参数 JSON）；② MCP（Model Context Protocol）：Agent 连接外部数据与工具的标准协议（USB-C），解决“怎么接工具”；③ A2A（Agent-to-Agent Protocol）：不同框架/厂商的独立 Agent 之间互相发现能力卡片（Agent Card）、委派长任务与同步状态的协作协议，解决“Agent 之间怎么对话”；④ Skills：按需动态加载的领域 SOP 与脚本包（渐进式披露，平时只占几十 Token 摘要，命中才读全文）。",
            analogy: "Function Calling 是插座里的电流信号；MCP 是统一 Type-C 线；Skills 是按需翻开的操作手册；A2A 是两家不同公司员工之间互发工单的行业标准。",
            pitfall: "把几十个工具的完整说明和全部 SOP 一次性静态塞进 System Prompt，白白浪费上下文预算。",
            rule: "分层设计：原子能力走 MCP，流程经验沉淀为按需加载的 Skill，跨系统自治协同看 A2A。"
          },
          {
            name: "Multi-Agent 3 大经典反模式（上线前必排雷）",
            badge: "避坑指南",
            cls: "red",
            principle: "① 多智能体剧场（Over-Engineering）：明明 1 个 Prompt + 2 个工具能 3 秒搞定的事，硬拆成“产品经理+架构师+程序员+测试”4 个 Agent 互相吹捧，延迟翻 5 倍、出错率翻倍；② 电话传话失真（Telephone Game）：串联 6 层 Agent 互相转述，原始用户约束传到第 4 层已经面目全非；③ 无状态回退的递归死循环：A 派给 B，B 觉得不对又打回 A，没有最大跳数和人工兜底。",
            analogy: "为了买一瓶酱油成立 5 人跨部门委员会开 3 轮评审会。",
            pitfall: "用“Agent 数量多”作为系统高级的衡量标准——真实工程里，能用最少节点达成最高准确率才是高手。",
            rule: "黄金法则：默认先用单 Agent + 好工具 + 清晰 Workflow；只有实测撞上「上下文污染 / 工具混淆 / 权限隔离 / 并行提速」四个明确瓶颈之一，才拆 Multi-Agent。"
          }
        ]
      }
    ],
    resources: [
      { type: "doc", label: "行业圣经", lang: "英文", title: "Anthropic: Building Effective Agents", desc: "必读！清晰界定 Workflow 五大模式与自主 Agent 的适用边界。", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { type: "doc", label: "编排框架", lang: "英文", title: "LangGraph 官方文档（状态图、持久化与 HITL）", desc: "学习有向循环图（StateGraph）、Checkpoint 断点恢复与人类确认中断机制的最佳框架文档。", url: "https://langchain-ai.github.io/langgraph/" },
      { type: "doc", label: "官方 SDK", lang: "英文", title: "OpenAI Agents SDK 文档（Handoffs & Guardrails）", desc: "极简轻量级 Multi-Agent 交接（Handoffs）、护栏与内置追踪实现参考。", url: "https://openai.github.io/openai-agents-python/" },
      { type: "doc", label: "开放协议", lang: "英文", title: "Model Context Protocol (MCP) & Google A2A 规范", desc: "理解 Agent 连接工具（MCP）与跨智能体协同（A2A）两大开放标准。", url: "https://google.github.io/A2A/" },
      { type: "github", label: "中文开源书", lang: "中文", title: "Datawhale Hello-Agents：从零构建智能体系统", desc: "中文社区高口碑 Agent 原理与多智能体实战开源教程，配有完整可运行代码。", url: "https://github.com/datawhalechina/hello-agents" }
    ]
  },

  evals: {
    title: "04｜Agent 评测（Evals）与可观测性（Observability）",
    eyebrow: "MODULE 04 · EVALS, TRACING & PRODUCTION RELIABILITY",
    lead: "传统软件坏了会抛 500 异常，Agent 坏了会笑着返回 HTTP 200 并一本正经胡说八道。本模块建立「Trace 追踪树 + 三层评测金字塔 + 评测驱动开发（EDD）」完整质量体系。",
    pills: [
      { text: "含交互式 Trace 翻车排障器", cls: "amber" },
      { text: "三层评测金字塔 + 双维度指标", cls: "blue" },
      { text: "Langfuse / DeepEval / Ragas / Promptfoo", cls: "green" }
    ],
    quizCat: "评测与可观测",
    traceSpans: [
      {
        id: "sp0",
        indent: 0,
        name: "Trace #8841 · 客服退款咨询（HTTP 200 · 总耗时 4.82s · $0.014）",
        status: "warn",
        badge: "表面成功 · 实际答错",
        detail: "用户提问：「我买错尺码 10 天了，没拆吊牌还能退吗？」系统返回 HTTP 200，回答「已超过 7 天，无法退货」——用户点了👎。点下方 4 个 Span 定位到底哪一步坏了！"
      },
      {
        id: "sp1",
        indent: 1,
        name: "Span 1 · Query Rewrite（qwen-turbo · 280ms · 120 tok）",
        status: "ok",
        badge: "正常 ✓",
        detail: "输入：「买错尺码 10 天了没拆吊牌能退吗」→ 改写输出：「服装尺码不合适 10 天未拆吊牌 退换货政策」。指代清晰，耗时极短，此处无问题。"
      },
      {
        id: "sp2",
        indent: 1,
        name: "Span 2 · Vector Search Only（Top-K=3 · 95ms）",
        status: "err",
        badge: "根因在这里 ✗",
        detail: "【故障定位！】只查了通用旧版《7 天无理由退货总则》（相似度 0.84），漏掉了上周更新的《服饰类 15 天未拆吊牌专项换退规则》（因为未开启元数据版本过滤 + 缺少 Rerank，新规则排在第 7 名被 Top-K=3 截断了！）。"
      },
      {
        id: "sp3",
        indent: 1,
        name: "Span 3 · LLM Generation（qwen-plus · 3.95s · 1840 tok）",
        status: "ok",
        badge: "忠实但被误导",
        detail: "大模型严格依据 Span 2 喂给它的旧版《7 天规则》回答了“不能退”。Faithfulness（忠实度）其实高达 1.0！说明千万别盲目去改生成 Prompt，真正该修的是 Span 2 的检索召回与旧文档清理！"
      },
      {
        id: "sp4",
        indent: 1,
        name: "Span 4 · Output Guardrail（正则/合规检查 · 45ms）",
        status: "ok",
        badge: "正常 ✓",
        detail: "无敏感词、无隐私泄露，放行。复盘动作：① 把本条 Trace 一键加入 Golden Dataset；② 清理过期文档并把检索改为「Hybrid Top-15 + Rerank Top-3」；③ 在 CI 里跑 Promptfoo / DeepEval 回归验证通过再发版。"
      }
    ],
    chapters: [
      {
        id: "ev-1",
        tab: "1. 可观测性底层：Trace 与 Span",
        title: "为什么传统 APM 救不了 Agent？用 Trace → Span 穿透黑盒",
        summary: "传统监控只管“进程活着没、接口 200 没、延迟多少”；AI 可观测性必须同时看清「每一步的输入、输出、检索片段、工具参数、Token 与费用」。",
        svgKey: "traceSpanTree",
        items: [
          {
            name: "核心数据模型：Session → Trace → Span / Generation",
            badge: "类比分布式链路",
            cls: "",
            principle: "① Session：一次完整多轮会话；② Trace：用户发出的一条请求到最终回复的全生命链路；③ Span：链路里的每一个具体步骤（Query 改写、向量检索、Rerank、外部工具 API 调用、护栏检查）；④ Generation：特殊的 LLM 调用 Span，额外记录 model、temperature、prompt_tokens、cached_tokens、completion_tokens、TTFT 与估算成本。",
            analogy: "做过微服务运维的同学一秒秒懂：这正是分布式追踪（Jaeger / SkyWalking / OpenTelemetry）在 AI 时代的自然延伸，只是每个 Span 里装的是 Prompt、检索块和 Token 账单。",
            pitfall: "只在最后打印最终回答日志，不记录中间检索出来的 5 个 Chunk——用户投诉答错时，你根本分不清是“知识库没查到”还是“模型自己瞎编”。",
            rule: "接入标准：优先采用 OpenTelemetry GenAI 语义规范上报到 Langfuse 或 Arize Phoenix，避免被单一商业平台锁定。"
          },
          {
            name: "线上必盯的 5 维可观测看板",
            badge: "生产监控",
            cls: "amber",
            principle: "① 延迟分布：TTFT / TPOT / E2E 的 P50 与 P95；② 成本与缓存：单次任务平均成本、Cache Hit Rate（缓存命中率）、异常超长循环告警；③ 工具健康度：各 Tool 调用成功率、参数解析失败率、超时率；④ 质量信号：用户点赞/点踩率、人工接管率、拒答率；⑤ 安全信号：注入拦截次数与输出护栏触发率。",
            analogy: "飞机驾驶舱仪表盘：高度表、油量表、引擎温度、航向仪缺一不可，绝不能只装一个“引擎是否熄火”的指示灯。",
            pitfall: "只看总费用不看「单次任务成本分位数」——往往是 1% 的死循环异常 Trace 烧掉了全站 40% 的预算。",
            rule: "上线第一周必配两项告警：单 Trace 步数 > 阈值告警 + 单 Trace 成本 > 阈值熔断。"
          }
        ]
      },
      {
        id: "ev-2",
        tab: "2. 评测三层金字塔与双维度指标",
        title: "告别“肉眼试 3 条觉得还行”：给概率型 AI 建一套 CI/CD 考场",
        summary: "每次改 Prompt、换模型、调分块参数，如果没有自动化评测集，你根本不知道是“改好了 1 个案例，同时弄坏了另外 20 个”。",
        svgKey: "eddLoop",
        items: [
          {
            name: "评测三层金字塔（从快省稳到人脑兜底）",
            badge: "分层质检",
            cls: "green",
            principle: "【L1 确定性代码断言（最底层，CI 每次必跑，0 成本毫秒级）】：校验 JSON Schema 合法性、必填字段非空、是否调用了正确工具名、延迟与 Token 是否越界、是否包含违禁词；【L2 LLM-as-a-Judge（中层，批量自动化）】：用强模型依据具体评分量表（Rubric）打分（如 1–5 分或 Pass/Fail）或做 Pairwise A/B 对比；【L3 人类专家抽检与校准（顶层，小样本高价值）】：标注 50–200 条黄金测试集（Golden Dataset），定期核对 L2 裁判模型与人工判断的一致率（Cohen's Kappa / 精确率）。",
            analogy: "软件测试金字塔的 AI 翻版：L1 = 单元测试（每次提交秒跑）；L2 = 自动化集成评审；L3 = 资深 QA 发版前验收与校准测试脚本。",
            pitfall: "直接让 LLM-as-a-Judge 给一个模糊打分“请给这段回答打 1 到 10 分”——结果极不稳定，还带有严重的「偏爱长回答（Verbosity Bias）」和「偏爱排在前面选项（Position Bias）」！",
            rule: "写好 Judge 的 3 个秘诀：① 尽量改用二元 Pass/Fail 明确检查项替代模糊 10 分制；② 要求先输出评审理由再给结论（CoT Judge）；③ 做 Pairwise 对比时交换 A/B 位置测两次消除位置偏置。"
          },
          {
            name: "Agent 必须分清两个评测维度：Outcome vs Trajectory",
            badge: "结果与过程",
            cls: "purple",
            principle: "① Outcome Eval（终局结果评测）：最终答案对不对、数据库状态改对没有、代码跑通单元测试没有（不关心中间绕没绕路）；② Trajectory Eval（轨迹过程评测）：工具选得对不对、参数传错没、有没有多余的无效循环、有没有越权调高危接口、耗时和 Token 成本合不合理。",
            analogy: "考驾照：Outcome 看车最后停进车位没；Trajectory 看你中间有没有压实线、撞杆、倒了 8 把才进去。",
            pitfall: "只测 Outcome 忽略 Trajectory：某版 Prompt 虽然最终答对了，但多调了 4 次多余工具、把耗时和费用拉高了 3 倍，上线直接亏损。",
            rule: "综合判定：Outcome 决定能不能交付，Trajectory 决定稳不稳定、划不划算。"
          },
          {
            name: "评测驱动开发闭环（EDD：Eval-Driven Development）",
            badge: "持续进化",
            cls: "",
            principle: "① 先从真实业务痛点攒 30–50 条高质量种子用例（覆盖常见题 + 边界题 + 恶意注入/拒答题）；② 任何 Prompt / RAG / 模型改动必须跑通基线回归评测，不退化才能合入；③ 上线后每周捞取 Langfuse 里的线上 Bad Case，脱敏转化成新的回归测试用例；④ 评测集随业务一起滚动增长，形成真正的质量护城河。",
            analogy: "把每一次线上翻车都做成疫苗打进 CI 流水线里，确保同样的坑永远不会踩第二次。",
            pitfall: "企图一上来花两个月造 10,000 条完美测试集才开始写代码——永远起不来！30 条真实难例就足以暴露 80% 的核心缺陷。",
            rule: "起步行动：先建 30 条覆盖核心路径与历史坑点的 JSONL 测试集，跑起第一条自动化回归脚本。"
          }
        ]
      },
      {
        id: "ev-3",
        tab: "3. 主流工具选型矩阵",
        title: "生产栈怎么拼：Langfuse、DeepEval、Ragas、Promptfoo 与 OpenTelemetry",
        summary: "不要找一个“包打天下”的工具，现代生产栈的标准组合是「标准化埋点 + CI 回归测试 + 生产追踪闭环」。",
        table: {
          caption: "主流可观测与评测工具职责分工对照表",
          headers: ["工具名称", "核心定位", "最擅长做什么", "典型使用阶段", "开源协议"],
          rows: [
            ["OpenTelemetry GenAI", "开放遥测协议标准", "统一 LLM Span / Token / 错误属性埋点，彻底防厂商锁定", "全链路底层插桩", "Apache 2.0"],
            ["Langfuse", "生产可观测 & Prompt 管理", "可视化 Trace 树排障、成本统计、在线用户反馈收集、回流建数据集", "测试与生产运行期（可 Docker 自托管）", "MIT Core"],
            ["Arize Phoenix", "开源追踪 & RAG 诊断", "兼容 OpenTelemetry，强于向量检索可视化与嵌入漂移分析", "RAG 调试与生产监控", "ELv2 / Open"],
            ["Promptfoo", "CI/CD Prompt 回归 & 红队安全", "声明式 YAML 批量对比多模型/多 Prompt，内置提示词注入与越狱红队测试", "本地开发与 GitHub Actions CI", "MIT"],
            ["DeepEval", "Python / Pytest 原生单测框架", "像写 pytest 一样给 Agent 多轮对话、工具轨迹与幻觉写代码断言", "Python 工程单元与集成测试", "Apache 2.0"],
            ["Ragas", "RAG 专项定量评测", "开箱即用计算 Faithfulness / Context Recall / Precision 及合成测试数据", "RAG 索引与检索调优期", "Apache 2.0"]
          ]
        }
      }
    ],
    resources: [
      { type: "doc", label: "评测必读", lang: "英文", title: "Hamel Husain: Your AI Product Needs Evals", desc: "全网口碑第一的实战 Evals 入门与落地指南，手把手教你从看日志（Error Analysis）建出靠谱评测集。", url: "https://hamel.dev/blog/posts/evals/" },
      { type: "doc", label: "官方指南", lang: "英文", title: "Anthropic: Demystifying Evals for AI Agents", desc: "深入拆解多轮 Agent 轨迹评测、非确定性通过率（pass@k / pass^k）与评测集维护方法论。", url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents" },
      { type: "doc", label: "追踪平台", lang: "英文", title: "Langfuse 官方文档（Tracing / Datasets / Docker 自托管）", desc: "开源 LLM 可观测平台标杆文档，涵盖 OpenAI/LangGraph/MCP 接入与线上回流闭环。", url: "https://langfuse.com/docs" },
      { type: "doc", label: "CI 与安全", lang: "英文", title: "Promptfoo 官方文档（回归测试与 Red-Teaming 红队评测）", desc: "用 YAML 快速搭出多模型对比矩阵与自动化 Prompt Injection 安全防线。", url: "https://www.promptfoo.dev/docs/intro/" },
      { type: "doc", label: "单测框架", lang: "英文", title: "DeepEval & Ragas 官方文档", desc: "结合 Pytest 做 Agent 断言测试（DeepEval）与 RAG 四维指标评测（Ragas）。", url: "https://docs.confident-ai.com/" },
      { type: "doc", label: "开放标准", lang: "英文", title: "OpenTelemetry Semantic Conventions for GenAI", desc: "云原生时代 AI 可观测性的统一数据协议规范。", url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/" }
    ]
  }
};
