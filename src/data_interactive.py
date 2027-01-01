# -*- coding: utf-8 -*-
import json

GLOSSARY = [
    # ACA
    ("MoE（混合专家模型）", "ACA", "门控路由每次只稀疏激活少数擅长专家，总知识容量大但单次推理只烧小部分算力"),
    ("Overfitting（过拟合）", "ACA", "微调时把训练题死记硬背下来，遇到线上新分布数据表现一塌糊涂"),
    ("Few-shot（少样本提示）", "ACA", "在提示词里直接放 2–3 个标准输入输出样例，比写一大段抽象规矩更稳"),
    ("Prompt Injection", "ACA", "提示词注入：恶意网页或文档里夹带伪造指令，企图劫持 Agent 越权执行动作"),
    ("Lost in the Middle", "ACA", "迷失在中间：长上下文里模型最记得开头和结尾，容易忽略中间段落"),
    # FDE
    ("Idempotency（幂等性）", "FDE", "同一外部写请求因超时重试两次，靠幂等键确保不会重复扣款或重复写入"),
    ("最小无 AI 闭环", "FDE", "先用传统代码跑通导入、校验、落库与查询，再把 LLM 当可插拔模块接入"),
    ("PoC 量化验收表", "FDE", "动工前与业务方签定的硬指标表（样本量、召回率、延迟、安全拦截、省时基线）"),
    # ACP
    ("PAI-DSW / DLC / EAS", "ACP", "阿里云 PAI 三件套：Workshop 交互开发 / Containers 分布式训练 / Service 在线推理部署"),
    ("LoRA / QLoRA", "ACP", "冻住底座只训旁边低秩小矩阵；QLoRA 先 4-bit（NF4）量化底座再挂 LoRA 极省显存"),
    ("Knowledge Distillation", "ACP", "知识蒸馏：用强教师模型产出高质量数据去训练轻量学生模型，兼顾低延迟与效果"),
    ("Dense / Sparse / BM25", "ACP", "稠密向量懂近义词；稀疏/BM25 精准命中型号、报错码、专有名词；混合检索互补"),
    ("RRF + Rerank", "ACP", "倒数排名融合多路召回结果，再用 Cross-Encoder 精排筛出最高相关度 Top-5"),
    ("Temperature / Top-P / Top-K", "ACP", "控制抽词发散度：严谨任务温度压低（0–0.2），创意发散调高；Top-P 按累计概率动态截断"),
    ("Chunk Overlap", "ACP", "文本切片重叠窗口，防止关键句子刚好在切分边界被拦腰截断"),
    # API & Gateway
    ("TTFT（首字延迟）", "API", "从发请求到吐出第 1 个字的等待时间，受 Prefill 计算影响，交互场景常要求 <1.5s"),
    ("TPOT / TPS", "API", "每吐出 1 个 Token 的耗时 / 每秒吐字数，卡在 GPU 显存带宽（Decode 阶段）"),
    ("P50 / P95 / P99", "API", "50%/95%/99% 请求都不慢于该耗时；线上 SLA 必看 P95/P99，绝不被平均值骗"),
    ("RPM / TPM & HTTP 429", "API", "每分钟请求数与 Token 配额上限，触发限流即返 429，靠多渠道池与退避重试扛峰"),
    ("SSE（流式输出）", "API", "服务端逐字推送生成结果；反代网关需关闭缓冲防整包卡死"),
    ("Sticky Routing（粘性路由）", "API", "同一会话固定打到同一上游节点，避免轮询漂移把服务端 KV Cache 全部砸穿"),
    ("PII（个人可识别信息）", "API", "含直接标识符（姓名/手机/身份证）与准标识符（生日+邮编），出网前在网关脱敏"),
    ("ZDR（零数据留存）", "API", "正文内存阅后即焚，消除 30–90 天安全审核落盘；仅留计费与 SLA 元数据"),
    ("模型纯真度探针", "API", "用字符计数、精确算术、原生协议与 JSON 校验自动化抓出偷换/降智上游渠道"),
    # RAG & Text-to-SQL
    ("DeepDoc / 版面解析", "RAG&SQL", "如 RAGFlow 的深度文档理解技术，用于还原跨页复杂 PDF 表格与双栏扫描件"),
    ("Pre-filtering（权限前置过滤）", "RAG&SQL", "检索前先按用户 RBAC 部门/密级标签过滤向量库，物理杜绝低权搜出高密文档"),
    ("Schema Linking", "RAG&SQL", "Text-to-SQL 第一步：用检索先筛出与提问最相关的 Top-K 表和字段注释"),
    ("MQL（指标语义层）", "RAG&SQL", "美团等大厂破局法：大模型不裸写 SQL，先输出标准指标 JSON 再编译为安全 SQL"),
    ("只读 SQL 五层防线", "RAG&SQL", "只读账号 + 关键字拦截 + 自动拼租户条件 + 强制 LIMIT/超时 + 限次自纠错"),
    # Multi-Agent
    ("ReAct 循环", "Multi-Agent", "外层 while 循环驱动模型“思考 → 输出 tool_call → 后端执行 → 结果回填 → 再思考”"),
    ("Typed State（强类型状态）", "Multi-Agent", "Agent 间只交接精简结构化 JSON 与文件路径指针，严禁全量转发聊天记录烧钱"),
    ("Supervisor / Pipeline / Handoff", "Multi-Agent", "三种主流编排：总管拆单 / 固定流水线（最稳最省） / 前台分诊后移交控制权"),
    ("Critic / 独立盲审", "Multi-Agent", "写与验分家：开全新空白上下文不看前文推导，独立按清单挑刺防自我合理化"),
    ("Durable Checkpoint", "Multi-Agent", "如阿里 AgentScope 2.0 支持的长时任务断点持久化，网络抖动或重启后无缝续跑"),
    ("Workflow 为主 Agent 为辅", "Multi-Agent", "中文区生产共识：确定步骤写死成 DAG 流程，只把模糊理解与动态选工具交给 Agent"),
    # Evals & Observability
    ("Trace / Span", "评测", "Trace 是一次请求的完整黑匣子链路，Span 是链上检索/LLM/工具调用的独立子步骤"),
    ("Silent Failure（静默失败）", "评测", "接口返回 HTTP 200 没报错，但内部悄悄传错参数、查空结果并编造回答"),
    ("Golden Set（黄金评测集）", "评测", "50–100 条真实脱敏核心与翻车用例，每次改 Prompt 或换模型前必跑 CI 回归"),
    ("Outcome vs Trajectory", "评测", "结果评测看终答对错；轨迹评测查中间选工具、参数、步数与成本是否合理"),
    ("LLM-as-a-Judge & Rubric", "评测", "AI 裁判按 0/1 细粒度清单打分；防位置、长度、自恋三种偏见（换序/控长/跨厂）"),
    ("Faithfulness（忠实度）", "评测", "衡量生成回答是否严格忠于检索或工具证据，是防幻觉的核心量化指标"),
    ("消融实验（Ablation）", "评测", "逐条拿掉旧规则重跑基准集，删掉 0 收益废话规则，把管不住的升级为硬拦截"),
    # Context Governance
    ("Context Rot（上下文腐烂）", "上下文治理", "长会话塞满噪音后模型进入笨拙区，注意力被稀释、忘记开头硬性规则"),
    ("Context Poisoning（污染）", "上下文治理", "历史里的报错日志或错误假设反复喂给模型，导致后续多轮沿着错路死磕"),
    ("Context Offloading（外置）", "上下文治理", "把大块网页、日志、计划写进文件系统，上下文窗口只留精简摘要与路径指针"),
    ("JIT 按需上下文探索", "上下文治理", "拒绝一口气塞全库，让 Agent 靠目录索引 + grep/glob 按需精准读取片段"),
    ("KV Prefix Stability", "上下文治理", "静态系统指令与工具定义锁死在前缀一字不动，动态变量放末尾吃满缓存"),
    # Token Unit Economics
    ("Prefill vs Decode", "Token经济学", "Prefill 读题并行算（算力受限，可缓存）；Decode 逐字串行吐（显存带宽受限，贵 3–5 倍）"),
    ("Cost Per Resolved Task", "Token经济学", "AI FinOps 唯一北极星指标：办成 1 件真实业务结果所花的全部 Token 与重试成本"),
    ("Inference Paradox（推理悖论）", "Token经济学", "Token 单价腰斩，但多步 Agent 滚雪球膨胀上下文与重试导致单任务总账单反涨"),
    ("MLA 与上下文硬盘缓存", "Token经济学", "DeepSeek 等通过多头潜在注意力压缩 KV Cache + 硬盘缓存命中直降 80%–90% 费用"),
    # Agent Cybernetics
    ("Law of Requisite Variety", "控制论", "艾什比必要多样性定律：人眼盯梢必崩，必须建自动化 Harness 吸收 90% 日常变化"),
    ("Harness Engineering（挽具工程）", "控制论", "给黑箱模型套上缰绳：AGENTS.md + 权限/测试硬门禁 + 独立验证反馈环 + 熔断器"),
    ("Circuit Breaker（熔断器）", "控制论", "写在 Agent 外层的硬开关：超最大轮次、超预算或连续同错立刻强停转人工"),
]

QUIZ_DATA = [
    {
        "mod": "上下文治理",
        "q": "1.【上下文治理】把操作系统虚拟内存类比到 Agent 上下文治理时，以下哪一项对应关系最准确？",
        "opts": [
            "大模型的上下文窗口就像面积有限且昂贵的内存条，外部文件系统与知识库则像按需读取的硬盘。",
            "大模型的上下文窗口就像无限容量的冷归档硬盘，本地文件系统则像每轮自动清空的临时缓冲池。",
            "大模型的系统提示词就像不需要加载的离线日志，每次工具报错堆栈则应该永久固定在窗口最开头。",
            "大模型的上下文治理就是把全部历史网页与整库文档一次性塞进窗口，彻底取消中间的按需检索。"
        ],
        "ans": 0,
        "exp": "窗口 = 有限且昂贵的 RAM（塞满即腐烂）；文件系统/知识库 = 硬盘，用温区目录索引按需换入，才能兼顾质量与省钱。"
    },
    {
        "mod": "上下文治理",
        "q": "2.【上下文治理】Manus 与 Anthropic 生产实践都强调“锁死静态前缀、严禁中途动态改工具定义”，核心目的是什么？",
        "opts": [
            "为了让工程师在排查故障时更容易人工背诵每条提示词的顺序，减少翻看版本历史记录的工作量。",
            "为了维持前缀字面完全一致以持续命中服务端 KV Cache，大幅压低重复预填充延迟与输入费用。",
            "为了让模型在多轮交互里彻底忽略用户最新补充的业务变更，确保每轮输出文案与首轮保持一致。",
            "为了让网关自动把包含固定系统提示词的实时请求全部转发至离线批处理队列，次日再统一返回。"
        ],
        "ans": 1,
        "exp": "只要前缀里插了一个实时时间戳或改了一行工具定义，后续 KV Cache 全部失效重算；前缀稳定是吃满 50%–90% 缓存折扣的前提。"
    },
    {
        "mod": "Token经济学",
        "q": "3.【Token 单位经济学】为什么官方每百万 Token 单价大跌，企业上线多步 Agent 后月账单却往往暴涨（推理悖论）？",
        "opts": [
            "因为云厂商在调低每百万字公开牌价的同时，统一对所有企业接口额外加收了十倍的网络专线接入费。",
            "因为多轮循环让每步上下文滚雪球膨胀，叠加高价输出与失败重试，导致单次任务总消耗量成倍飙升。",
            "因为大模型在逐字生成答案阶段完全不受显存带宽限制，平台只能靠人为调高计费倍率来限制调用并发。",
            "因为企业普遍停用了全部传统统计脚本，改让大模型在每轮对话里手动逐行计算财务明细表的加减法。"
        ],
        "ans": 1,
        "exp": "单价降 50%，但 12 轮滚雪球上下文 + 重试让总耗量涨 8 倍，结果总账单反涨。所以必须盯 Cost Per Resolved Task。"
    },
    {
        "mod": "Token经济学",
        "q": "4.【Token 单位经济学】在 AI FinOps 降本组合拳中，对“每小时巡检但 95% 时间无异常”的任务，哪项改造省钱最狠？",
        "opts": [
            "保留每小时唤醒旗舰推理模型的机制，仅把输出语言从中文改成英文以期减少百分之十的字符总数。",
            "改用零 Token 的确定性脚本先做状态采集与阈值判断，只有检测到真实异常时才唤醒模型分析排障。",
            "把每小时巡检改成每十分钟高频巡检一次，寄希望于高频请求能把所有历史日志全部留在内存缓存里。",
            "将旗舰模型直接替换成开源大模型但把整台服务器过去七天的完整原始日志每次都全量塞进提示词。"
        ],
        "ans": 1,
        "exp": "能用确定性脚本干的活绝不烧 Token！脚本 0 Token 过滤掉 95% 正常空转，往往能直接砍掉 90%+ 无效巡检成本。"
    },
    {
        "mod": "Agent控制论",
        "q": "5.【Agent 控制论】用艾什比“必要多样性定律”看，为什么不能靠人类程序员肉眼逐行盯梢高产出的 AI Agent？",
        "opts": [
            "因为人类工程师缺乏理解代码语法的基本能力，应该直接把所有生产合并与上线审批权全盘交给模型。",
            "因为机器产生变化的速度远超人脑带宽，人必须升维到元层建造自动化测试与护栏来吸收日常波动。",
            "因为艾什比定律证明复杂软件系统天生无法建立反馈控制，团队只能彻底放弃使用任何自动化智能体。",
            "因为只要把系统提示词扩写到三万字，就能在完全不写自动化测试的前提下彻底消除所有运行偏差。"
        ],
        "ans": 1,
        "exp": "只有多样性才能吸收多样性：让自动化 Harness（单测/Hook/权限沙箱/独立盲审）吸收 90% 日常变化，人只管 10% 高危闸门。"
    },
    {
        "mod": "Agent控制论",
        "q": "6.【Agent 控制论】当某条团队规范用文字提示词强调两遍后 Agent 仍偶尔违规，最符合控制论的升级做法是？",
        "opts": [
            "在系统提示词里把这条规范用全大写加三个感叹号重复粘贴五遍，期待模型下次能更加认真阅读。",
            "把这条软规范升级为代码、Hook、JSON Schema 或服务端权限拦截等外置硬闸门，确保违规物理不可发生。",
            "立刻换一个参数量更大、价格贵五倍的前沿模型重跑，但不修改任何工具权限与发布前的校验脚本。",
            "把这条规范直接从文档里删除，改成每次生成结果后完全依靠人工逐字通读来肉眼挑出隐藏违规。"
        ],
        "ans": 1,
        "exp": "软文字靠概率遵循，硬闸门靠代码 100% 兜底。反复失守的底线规则必须从 L1 软提示升级到 L2 代码/Hook 硬拦截。"
    },
    {
        "mod": "API与网关",
        "q": "7.【API 架构与合规】企业法务要求客户合同正文绝不能在云端留存 30 天做安全审计，架构上必须确认什么？",
        "opts": [
            "只需确认上游官网首页写着默认不用于模型训练即可，无需核对安全审核日志留存或隐式缓存开关。",
            "必须单独签署或开启 ZDR 零数据留存，并在本地网关先做 PII 脱敏及关闭云端隐式缓存与联网留存。",
            "只需把所有中文合同先用机器翻译成英文再调用普通按量接口，上游平台就会自动免除全部日志落盘。",
            "只需在每条请求的提示词末尾加上一句请帮我阅后即焚，云厂商底层存储系统就会自动遵守该声明。"
        ],
        "ans": 1,
        "exp": "“不用于训练”≠“零落盘（ZDR）”，普通接口常留 30–90 天审核日志；过企业法务关必配 ZDR + 本地 PII 脱敏 + 关隐式缓存。"
    },
    {
        "mod": "API与网关",
        "q": "8.【API 架构与合规】怀疑某便宜第三方中转渠道偷偷把旗舰模型换成廉价小模型（降智套壳），最靠谱的核查手段是？",
        "opts": [
            "直接发一句请问你是什么模型，只要对方在对话里自称是最新旗舰模型就可以百分之百放行上线。",
            "用标准化纯真度探针自动化实测流式 TTFT、原生协议接口、精确字符计数、算术与严格 JSON 遵循度。",
            "只检查 /v1/models 模型列表里有没有出现目标模型名称，只要接口返回状态码两百就说明完全正常。",
            "让客服在网页上随机闲聊两句天气预报，凭肉眼感觉语气比较礼貌就直接切入全部核心生产客户组。"
        ],
        "ans": 1,
        "exp": "模型自报家门极易伪造，/v1/models 正常也不代表推理真实；必须用可复现的纯真度探针脚本测协议、精度与延迟。"
    },
    {
        "mod": "RAG与SQL",
        "q": "9.【RAG 与 Text-to-SQL】中文区大厂（如美团）为什么强调企业问数要从 NL→SQL 升级为 NL→MQL→SQL？",
        "opts": [
            "因为现有关系型数据库全部停止支持标准 SQL 查询语法，企业必须强制更换为全新的专有查询语言。",
            "为了通过指标语义层统一业务口径、拦截瞎编字段，并配合只读账号与五层沙箱防全表扫描和越权。",
            "为了让大模型在生成每条查询语句时多消耗三倍的输出字数，从而把数仓的查询延迟拉长到一分钟。",
            "为了绕开企业现有的部门数据权限隔离体系，让所有普通员工都能一句话直接导出全公司财务明账。"
        ],
        "ans": 1,
        "exp": "直接让模型裸写 SQL 会遭遇同名不同义、瞎编字段、越权与拖垮生产库；MQL 语义层 + 5 层只读沙箱是企业问数正道。"
    },
    {
        "mod": "RAG与SQL",
        "q": "10.【RAG 与 Text-to-SQL】在企业级 RAG 中，如何从根本上防止低权限实习生通过问答套出高密级薪酬文档？",
        "opts": [
            "在系统提示词里反复叮嘱大模型看到机密文件时请礼貌拒绝，同时把全部文档都混在同一个向量索引里。",
            "在向量与全文检索执行前就按用户 RBAC 身份与密级标签做前置过滤，让无权片段物理上无法被召回。",
            "把高密级文档的文件名改成随机乱码后再照常导入公共知识库，相信用户猜不到原文件名就搜不到。",
            "关闭所有来源引用溯源功能，让大模型只吐出汇总后的数字而不展示具体出自哪一份内部保密制度。"
        ],
        "ans": 1,
        "exp": "权限控制绝不能靠 Prompt 自觉！必须做 Pre-filtering（检索前按 RBAC 元数据硬过滤），无权文档根本不进上下文。"
    },
    {
        "mod": "Multi-Agent",
        "q": "11.【Multi-Agent 协作】以下哪种场景最不应该硬拆成多个 Agent 互相自由群聊？",
        "opts": [
            "流程固定明确、步骤确定性高，单个 Agent 配合两个脚本工具就能稳定一次跑通的简单格式化任务。",
            "单个窗口已经挂载二十多个跨领域工具且反复选错函数，同时还要兼顾编写方案与独立黑盒挑刺验收。",
            "需要并行阅读二十份互不相关的长文档并分别抽取结构化字段，防止原始文档把主控窗口直接撑爆。",
            "跨境电商上架流程需要把选品算毛利、多语文案、生图预览与最终上线前独立合规核查物理隔离开。"
        ],
        "ans": 0,
        "exp": "遵循“Workflow 为主、Agent 为辅”与奥卡姆剃刀：单 Agent + 清晰工具能稳跑的活硬拆多 Agent，只会多烧 3–5 倍 Token。"
    },
    {
        "mod": "Multi-Agent",
        "q": "12.【Multi-Agent 协作】A、B 两个专职 Agent 交接中间成果时，哪种传参方式既最省 Token 又最防污染？",
        "opts": [
            "把 A 与用户之前长达两万字的完整对话记录及所有工具报错堆栈原封不动打包转发给 B 重新通读。",
            "由 A 把长内容落盘到指定路径，仅通过强类型精简 JSON 状态账本向 B 传递核心结论与文件路径指针。",
            "让 A 用纯口语散文写一篇三千字工作感悟发给 B，且不规定任何必填字段和校验规则让 B 自由发挥。",
            "禁止两个 Agent 之间传递任何结构化状态或文件路径，强制让 B 自己把前面所有的网页重新抓取一遍。"
        ],
        "ans": 1,
        "exp": "Typed State（强类型精简 JSON）+ 工件路径指针 = 微服务标准接口，彻底避免聊天垃圾滚雪球烧预算。"
    },
    {
        "mod": "评测与可观测",
        "q": "13.【评测与可观测性】线上客服 Agent 返回了 HTTP 200 却因去掉订单号横杠查空后编造发货时间，怎么最快定位根因？",
        "opts": [
            "只看服务器 CPU 利用率和接口 HTTP 200 成功率大盘，如果均显示绿色就判定系统没有发生任何故障。",
            "沿该次请求的 Trace 树逐个检查 Retrieval、LLM 选工具入参、Tool 返回值与终答 Span 的真实输入输出。",
            "直接把生产环境的主模型随机换成另一家厂商的接口，不留日志也不建测试用例直接重新发布观察几天。",
            "让同一个模型在原对话窗口里自己评价刚才的回答是否准确，只要它自评满分就关闭用户的差评工单。"
        ],
        "ans": 1,
        "exp": "这就是典型的 Silent Failure（静默失败）：必须靠全链路 Trace/Span 黑匣子一眼揪出“Span 2 传错单号 + Span 4 编造结论”。"
    },
    {
        "mod": "评测与可观测",
        "q": "14.【评测与可观测性】用 LLM-as-a-Judge 自动化打分时，怎样有效防范位置偏见、长度偏见与自恋偏见？",
        "opts": [
            "只给裁判模型一句请给这个回答打一到十分，且始终让同一家同款模型去给自己生成的长文章打分。",
            "改用 0/1 细粒度清单打分、对比评测时调换候选顺序测两次、控字数并优先选用跨厂商强模型当裁判。",
            "把所有候选项故意扩写到三千字以上再交给裁判模型，确保每个回答都能拿到足够高的基础印象分。",
            "彻底放弃所有自动化代码断言与黄金测试集，每次改动都只靠人工凭直觉随机抽问两句话就决定上线。"
        ],
        "ans": 1,
        "exp": "防 3 偏见标准三件套：调换顺序（位置偏见）、0/1 细粒度 Rubric + 控长（长度偏见）、跨厂模型裁判（自恋偏见）。"
    },
    {
        "mod": "阿里云ACP",
        "q": "15.【阿里云 ACP 考证】在阿里云 PAI 平台进行多机多卡大规模微调训练，以及后续高并发在线 API 部署，应分别选？",
        "opts": [
            "大规模训练选 PAI-EAS，高并发在线 API 推理服务选 PAI-DSW，日常交互写代码选 PAI-DLC。",
            "大规模分布式训练选 PAI-DLC，高并发在线 API 推理服务选 PAI-EAS，交互式开发调试选 PAI-DSW。",
            "所有交互调试、分布式训练与在线高并发生产部署均只使用 PAI-DSW 单实例直接对外暴露公网端口。",
            "大规模分布式微调训练选对象存储 OSS，高并发在线推理部署选纯离线批处理工具而不用 PAI 组件。"
        ],
        "ans": 1,
        "exp": "字母速记：DSW（Workshop 交互开发）、DLC（Containers 多卡分布式训练）、EAS（Service 在线弹性推理服务）。"
    },
    {
        "mod": "阿里云ACP",
        "q": "16.【阿里云 ACP 考证】企业知识库经常更新且员工常按精确产品型号或报错码搜索，最标准的方案组合是？",
        "opts": [
            "每周对底层大模型做一次全量参数重新微调，同时完全禁用关键词检索仅靠纯稠密向量直接输出。",
            "采用 RAG 混合检索（稠密向量 + BM25 稀疏检索）经 RRF 融合与 Rerank 重排，并配合文档更新机制。",
            "把系统提示词的温度参数 Temperature 调高到零点九五，让模型充分发挥想象力去补全缺失的型号。",
            "把所有历史旧版制度与新版制度不加时间戳混在一起切片，同时把 Top_K 盲目调大到两百全部塞入。"
        ],
        "ans": 1,
        "exp": "知识常更新 → 必选 RAG；精确型号/报错码 → 必加 BM25 混合检索；去噪提准 → 必加 Rerank 重排。"
    }
]

def build_dict_view():
    cats = ["全部", "上下文治理", "Token经济学", "控制论", "API", "RAG&SQL", "Multi-Agent", "评测", "ACP", "ACA", "FDE"]
    chips = "\n".join(
        f'          <button class="chip{" active" if i == 0 else ""}" data-gcat="{c}" type="button">{c}</button>'
        for i, c in enumerate(cats)
    )
    rows = []
    for term, cat, desc in GLOSSARY:
        rows.append(
            f'              <tr data-gcat="{cat}"><td><strong>{term}</strong></td><td><span class="badge">{cat}</span></td><td>{desc}</td></tr>'
        )
    rows_html = "\n".join(rows)
    return f"""
    <!-- VIEW: GLOBAL GLOSSARY -->
    <section class="view" id="v-dict">
      <div class="hero">
        <h1>全站高频术语一键秒搜（{len(GLOSSARY)} 个核心词）</h1>
        <p class="lead">覆盖上下文治理、Token 经济学、Agent 控制论、API 合规、RAG/Text-to-SQL、Multi-Agent、评测与阿里云考证 10 大分类，支持关键词 + 标签双过滤。</p>
      </div>
      <div class="card">
        <input class="search" id="dictSearch" type="text" placeholder="输入关键词秒搜，例如：KV Cache、MQL、ZDR、Ashby、Prefill、Trace、DeepDoc、DLC、熔断...">
        <div class="chip-row" id="dictCats">
{chips}
        </div>
        <div style="font-size:12.5px;color:var(--muted);margin-bottom:8px;" id="dictCount">当前显示 {len(GLOSSARY)} / {len(GLOSSARY)} 条术语</div>
        <div class="table-wrap">
          <table id="dictTable">
            <thead><tr><th>术语</th><th>分类</th><th>最直白一句话懂</th></tr></thead>
            <tbody>
{rows_html}
            </tbody>
          </table>
        </div>
      </div>
    </section>
"""

VIEW_QUIZ = """
    <!-- VIEW: 16-QUESTION QUIZ -->
    <section class="view" id="v-quiz">
      <div class="hero">
        <h1>全科 16 题出版级自测（8 大核心板块 × 每板块 2 题）</h1>
        <p class="lead">所有题目严格控制 4 个选项等长防猜题，答完自动生成分模块得分诊断与大白话解析，进度本地自动保存。</p>
      </div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <strong id="qScoreLine">已完成 0 / 16 · 正确 0</strong>
          <button class="mini-btn" style="flex:0 0 auto;" id="qReset" type="button">重置重测</button>
        </div>
        <div id="qModSummary" class="chip-row" style="margin-bottom:14px;"></div>
        <div id="qArea"></div>
      </div>
    </section>
"""

def build_script():
    quiz_json = json.dumps(QUIZ_DATA, ensure_ascii=False)
    return f"""
<script>
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  if (localStorage.getItem('hub_v2_theme') === 'dark') {{
    root.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '切换浅色';
  }}
  themeBtn.onclick = () => {{
    const d = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', d ? 'light' : 'dark');
    themeBtn.textContent = d ? '切换深色' : '切换浅色';
    localStorage.setItem('hub_v2_theme', d ? 'light' : 'dark');
  }};

  // 2. Navigation + Hash Sync + Mobile Collapsible Drawer
  const sidebarEl = document.querySelector('.sidebar');
  const mobileNavBtn = document.getElementById('mobileNavBtn');
  function setMobileNav(open) {{
    sidebarEl.classList.toggle('mobile-open', open);
    mobileNavBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileNavBtn.textContent = open ? '✕ 收起目录导航' : '☰ 展开目录导航（14 个模块）';
  }}
  mobileNavBtn.onclick = () => setMobileNav(!sidebarEl.classList.contains('mobile-open'));

  function goView(id, pushHash = true) {{
    const target = document.getElementById(id);
    if (!target) return;
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === id));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === id));
    if (window.innerWidth <= 900) setMobileNav(false);
    if (pushHash) {{
      try {{ history.replaceState(null, '', '#' + id); }} catch (e) {{}}
    }}
    window.scrollTo({{ top: 0, behavior: 'smooth' }});
  }}
  document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => goView(b.dataset.view));
  if (location.hash && location.hash.length > 1) {{
    const hid = location.hash.slice(1);
    if (document.getElementById(hid)) goView(hid, false);
  }}

  // 3. Home Reference Table Filter
  const refBtns = document.querySelectorAll('#refFilterRow .chip');
  const refRows = document.querySelectorAll('#refMasterTable tbody tr');
  refBtns.forEach(btn => {{
    btn.onclick = () => {{
      refBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.ref;
      refRows.forEach(tr => {{
        tr.style.display = (cat === 'all' || tr.dataset.cat === cat) ? '' : 'none';
      }});
    }};
  }});

  // 4. ReAct 4-Step Simulator (Module 04)
  const loopSteps = [
    {{
      t: '第 1 步：把 messages[] 和工具菜单打包发给 LLM',
      d: '大模型既没有数据库账号也没有网络权限。它收到的是一段纯文本 JSON：系统规则 + 可选工具菜单 + 用户问题。',
      c: '{{\\n  "messages": [{{"role": "user", "content": "查订单 OD-9921 为什么还没发货？"}}],\\n  "tools": [{{"name": "query_order", "params": {{"order_id": "string"}}}}]\\n}}'
    }},
    {{
      t: '第 2 步：LLM 不猜答案，而是吐出结构化 tool_call 指令',
      d: '大模型读完菜单，判断自己缺实时订单数据，于是暂停生成最终回复，只输出一个 JSON 函数调用请求。',
      c: '{{\\n  "finish_reason": "tool_calls",\\n  "tool_calls": [{{"id": "call_01", "name": "query_order", "arguments": "{{\\"order_id\\": \\"OD-9921\\"}}"}}]\\n}}'
    }},
    {{
      t: '第 3 步：你的后端代码校验权限、查库，把结果塞回 messages[]',
      d: '这一步完全由传统确定性代码执行：鉴权 → 查只读订单表 → 裁剪无关字段 → 以 role="tool" 追加回对话数组。',
      c: '{{\\n  "role": "tool",\\n  "tool_call_id": "call_01",\\n  "content": "{{\\"order_id\\": \\"OD-9921\\", \\"status\\": \\"address_invalid\\", \\"note\\": \\"邮编缺失1位\\"}}"\\n}}'
    }},
    {{
      t: '第 4 步：再次调用 LLM，基于真实证据写出大白话回复',
      d: 'while 循环进入第二轮，LLM 拿到真实查库结果后不再需要工具，生成有据可查的最终回复，循环结束。',
      c: '{{\\n  "finish_reason": "stop",\\n  "content": "订单 OD-9921 暂未发货，系统标记为收货地址异常（邮编缺失 1 位）。建议联系客户补全邮编后重新推单。"}}'
    }}
  ];
  const loopOut = document.getElementById('loopOut');
  const loopBtns = document.querySelectorAll('#loopBtns .step-btn');
  function renderLoop(i) {{
    const s = loopSteps[i];
    loopBtns.forEach((b, idx) => b.classList.toggle('active', idx === i));
    loopOut.innerHTML = `<h4>${{s.t}}</h4><p>${{s.d}}</p><pre>${{s.c}}</pre>`;
  }}
  loopBtns.forEach((b, idx) => b.onclick = () => renderLoop(idx));
  renderLoop(0);

  // 5. Trace / Span Debugger (Module 05)
  const spans = {{
    root: {{
      t: 'Trace Root · tr_8921（表面 HTTP 200，实际静默翻车）',
      d: '传统接口监控全绿，但用户点了差评。展开下方 4 个 Span，10 秒就能抓到“传错单号 + 无中生有”的真凶。',
      c: 'trace_id: tr_8921\\nhttp_status: 200 OK\\ntotal_latency: 2,480 ms\\ntotal_tokens: 4,310 (input 3,890 / output 420)\\nuser_feedback: 👎 "根本没发，客服瞎说"'
    }},
    s1: {{
      t: 'Span 1 · Retrieval 检索售后 SOP（正常）',
      d: '混合检索成功命中《异常订单处理规范》第 3 条，规定“查无此单必须向用户核对单号，严禁承诺发货时间”。',
      c: 'span_type: retrieval\\nduration: 210 ms\\ntop_hit: "SOP_售后_v3.md#L42" (score: 0.91)\\nrule: "query_order 返回空时必须反问核对单号"'
    }},
    s2: {{
      t: 'Span 2 · LLM 选工具（⚠️ 根因 #1：自作聪明去掉了横杠）',
      d: '用户问的是 OD-9921，模型生成工具参数时擅自去掉了横杠传成 OD9921，导致下游精确查询失败。',
      c: 'span_type: llm_generation\\ntool_call: query_order({{"order_id": "OD9921"}})  // ⚠️ 原输入为 OD-9921\\n修复方案: 在工具代码层做单号正则归一化，不靠模型自觉'
    }},
    s3: {{
      t: 'Span 3 · Tool 查订单接口（返回空列表）',
      d: '数据库按 OD9921 精确匹配，查不到记录，老实返回空数组 []。接口本身没报错（HTTP 200）。',
      c: 'span_type: tool_call\\nendpoint: GET /internal/orders/OD9921\\nhttp_status: 200\\nresponse: {{"items": [], "count": 0}}'
    }},
    s4: {{
      t: 'Span 4 · LLM 生成终答（❌ 根因 #2：违背 SOP 编造承诺）',
      d: '拿到空数组后模型没按 SOP 反问核对，反而顺嘴编了一句“预计明天发出”。把这条 Trace 脱敏加入 Golden Set + 忠实度门禁，永不复发！',
      c: 'span_type: llm_generation\\noutput: "您的订单正在打包，预计明天发出。"  // ❌ Faithfulness = 0\\naction: 加入 golden_set.jsonl #48 + 代码断言查空禁出承诺词'
    }}
  }};
  const spanBtns = document.querySelectorAll('.span-btn');
  function renderSpan(k) {{
    const s = spans[k];
    spanBtns.forEach(b => b.classList.toggle('active', b.dataset.sp === k));
    document.getElementById('spTitle').textContent = s.t;
    document.getElementById('spDesc').textContent = s.d;
    document.getElementById('spCode').textContent = s.c;
  }}
  spanBtns.forEach(b => b.onclick = () => renderSpan(b.dataset.sp));
  renderSpan('root');

  // 6. Token Unit Economics Calculator (Module 07)
  function recalcFinOps() {{
    const turns = +document.getElementById('cTurns').value;
    const inK = +document.getElementById('cIn').value;
    const outK = +document.getElementById('cOut').value / 10;
    const cachePct = +document.getElementById('cCache').value / 100;
    const routePct = +document.getElementById('cRoute').value / 100;
    const offpeakPct = +document.getElementById('cOffpeak').value / 100;

    document.getElementById('vTurns').textContent = turns + ' 轮';
    document.getElementById('vIn').textContent = inK + ' K';
    document.getElementById('vOut').textContent = outK.toFixed(1) + ' K';
    document.getElementById('vCache').textContent = Math.round(cachePct * 100) + '%';
    document.getElementById('vRoute').textContent = Math.round(routePct * 100) + '%';
    document.getElementById('vOffpeak').textContent = Math.round(offpeakPct * 100) + '%';

    // Prices per 1M tokens (CNY reference): flagship input 10, output 40; cache read 0.2x; light model 0.125x; offpeak 0.5x
    // Both baseline and optimized use identical 1.15 retry multiplier so 0/0/0 optimization yields exact 0.0% savings & ¥0 saved.
    const inPrice = 10 / 1000;   // per 1K
    const outPrice = 40 / 1000;  // per 1K
    const retryFactor = 1.15;

    const baseTask = turns * (inK * inPrice + outK * outPrice) * retryFactor;
    const effInFactor = (1 - cachePct) * 1.0 + cachePct * 0.2;
    const routeFactor = (1 - routePct) * 1.0 + routePct * 0.125;
    const offpeakFactor = (1 - offpeakPct) * 1.0 + offpeakPct * 0.5;
    const optTask = turns * (inK * inPrice * effInFactor + outK * outPrice) * routeFactor * offpeakFactor * retryFactor;

    const savePct = baseTask > 0 ? Math.max(0, (1 - optTask / baseTask) * 100) : 0;
    const monthSave = Math.max(0, (baseTask - optTask) * 10000);

    document.getElementById('rBase').textContent = '¥' + baseTask.toFixed(2);
    document.getElementById('rOpt').textContent = '¥' + optTask.toFixed(2);
    document.getElementById('rSave').textContent = savePct.toFixed(1) + '%';
    document.getElementById('rMonth').textContent = '¥' + Math.round(monthSave).toLocaleString('zh-CN');
  }}
  ['cTurns', 'cIn', 'cOut', 'cCache', 'cRoute', 'cOffpeak'].forEach(id => {{
    document.getElementById(id).addEventListener('input', recalcFinOps);
  }});
  recalcFinOps();

  // 7. Glossary Search + Category Filter
  let activeGcat = '全部';
  const dictSearch = document.getElementById('dictSearch');
  const dictRows = document.querySelectorAll('#dictTable tbody tr');
  const dictCatBtns = document.querySelectorAll('#dictCats .chip');
  function filterDict() {{
    const q = dictSearch.value.trim().toLowerCase();
    let shown = 0;
    dictRows.forEach(tr => {{
      const catOk = (activeGcat === '全部' || tr.dataset.gcat === activeGcat);
      const txtOk = (!q || tr.textContent.toLowerCase().includes(q));
      const vis = catOk && txtOk;
      tr.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }});
    document.getElementById('dictCount').textContent = `当前显示 ${{shown}} / ${{dictRows.length}} 条术语`;
  }}
  dictSearch.addEventListener('input', filterDict);
  dictCatBtns.forEach(btn => {{
    btn.onclick = () => {{
      dictCatBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGcat = btn.dataset.gcat;
      filterDict();
    }};
  }});

  // 8. 16-Question Quiz with Module Breakdown
  const quizData = {quiz_json};
  let qState = {{}};
  try {{ qState = JSON.parse(localStorage.getItem('hub_v2_quiz16') || '{{}}'); }} catch (e) {{}}

  function renderQuiz() {{
    const area = document.getElementById('qArea');
    area.innerHTML = '';
    let done = 0, ok = 0;
    const modStats = {{}};
    quizData.forEach((item, idx) => {{
      if (!modStats[item.mod]) modStats[item.mod] = {{ total: 0, done: 0, ok: 0 }};
      modStats[item.mod].total++;
      const picked = qState[idx];
      if (picked !== undefined) {{
        done++; modStats[item.mod].done++;
        if (picked === item.ans) {{ ok++; modStats[item.mod].ok++; }}
      }}
      const card = document.createElement('div');
      card.className = 'q-card';
      card.innerHTML = `<p class="q-title">${{item.q}}</p>`;
      item.opts.forEach((opt, oi) => {{
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt';
        btn.textContent = `${{String.fromCharCode(65 + oi)}}. ${{opt}}`;
        if (picked !== undefined) {{
          btn.disabled = true;
          if (oi === item.ans) btn.classList.add('ok');
          else if (oi === picked) btn.classList.add('bad');
        }}
        btn.onclick = () => {{
          qState[idx] = oi;
          try {{ localStorage.setItem('hub_v2_quiz16', JSON.stringify(qState)); }} catch (e) {{}}
          renderQuiz();
        }};
        card.appendChild(btn);
      }});
      const fb = document.createElement('div');
      fb.className = 'fb' + (picked !== undefined ? ' show' : '');
      if (picked !== undefined) {{
        fb.style.borderLeftColor = (picked === item.ans) ? 'var(--accent)' : 'var(--red)';
        fb.innerHTML = `<strong>${{picked === item.ans ? '答对了：' : '答错了，正确答案是 ' + String.fromCharCode(65 + item.ans) + '：'}}</strong>${{item.exp}}`;
      }}
      card.appendChild(fb);
      area.appendChild(card);
    }});

    document.getElementById('qScoreLine').textContent = `已完成 ${{done}} / ${{quizData.length}} · 正确 ${{ok}}`;
    document.getElementById('sideQuiz').textContent = `${{done}}/${{quizData.length}}`;
    document.getElementById('homeQuiz').textContent = `${{done}} / ${{quizData.length}}`;

    const modWrap = document.getElementById('qModSummary');
    modWrap.innerHTML = '';
    Object.entries(modStats).forEach(([m, st]) => {{
      const sp = document.createElement('span');
      sp.className = 'badge' + (st.done === st.total ? (st.ok === st.total ? ' ok' : ' warn') : '');
      sp.textContent = `${{m}} ${{st.ok}}/${{st.total}}`;
      modWrap.appendChild(sp);
    }});
  }}
  document.getElementById('qReset').onclick = () => {{
    qState = {{}};
    try {{ localStorage.removeItem('hub_v2_quiz16'); }} catch (e) {{}}
    renderQuiz();
  }};
  renderQuiz();
</script>
"""
