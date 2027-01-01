window.HUB_DATA.api = {
  title: "02｜大模型 API 架构、推理性能与企业级合规",
  eyebrow: "MODULE 02 · LLM INFERENCE & GATEWAY ARCHITECTURE",
  lead: "彻底打通从底层 GPU 推理物理瓶颈（Prefill / Decode / KV Cache）到上层企业 AI 网关（路由、限流、熔断、前缀缓存、数据合规）的全栈技术视角。",
  pills: [
    { text: "推理物理层 + 显存优化", cls: "blue" },
    { text: "vLLM vs SGLang 架构对比", cls: "purple" },
    { text: "企业网关 + ZDR 合规护栏", cls: "green" }
  ],
  quizCat: "API 与推理",
  chapters: [
    {
      id: "api-1",
      tab: "1. 推理物理层与核心延迟指标",
      title: "剥开推理引擎：为什么 Prefill 吃算力、Decode 吃显存带宽？",
      summary: "不懂 Prefill 与 Decode 的物理差异，就永远看不懂为什么长输入卡首字（TTFT）、大并发卡吐字速度（TPOT），也不知道钱到底花在哪。",
      svg: `<svg viewBox="0 0 960 225" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="apiAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,1 L10,5 L0,9 Z" fill="#64748b"/>
          </marker>
        </defs>
        <text x="16" y="24" fill="currentColor" font-size="14" font-weight="800">一次 LLM API 请求的两段物理生命（奶奶都能懂的厨房比喻）</text>

        <rect x="16" y="46" width="210" height="118" rx="10" fill="rgba(37,99,235,0.10)" stroke="#2563eb" stroke-width="1.5"/>
        <text x="121" y="72" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">阶段 A：Prefill（预填充）</text>
        <text x="121" y="94" text-anchor="middle" fill="#64748b" font-size="11.5">并行读完整篇 Prompt</text>
        <text x="121" y="114" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="700">瓶颈：GPU 算力 (Compute-Bound)</text>
        <text x="121" y="135" text-anchor="middle" fill="#64748b" font-size="11">决定指标：TTFT 首字延迟</text>
        <text x="121" y="152" text-anchor="middle" fill="#64748b" font-size="10.5">比喻：厨师一口气看完长订单备好菜</text>
        <line x1="226" y1="105" x2="262" y2="105" stroke="#64748b" stroke-width="1.6" marker-end="url(#apiAr)"/>

        <rect x="266" y="46" width="196" height="118" rx="10" fill="rgba(124,58,237,0.10)" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="364" y="72" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">产物：KV Cache 显存</text>
        <text x="364" y="94" text-anchor="middle" fill="#64748b" font-size="11.5">把读过的记忆存进 HBM 显存</text>
        <text x="364" y="114" text-anchor="middle" fill="#7c3aed" font-size="11.5" font-weight="700">可复用：Prefix Caching</text>
        <text x="364" y="135" text-anchor="middle" fill="#64748b" font-size="11">PagedAttention 消除显存碎片</text>
        <text x="364" y="152" text-anchor="middle" fill="#64748b" font-size="10.5">比喻：切好的配菜放保温盒随取</text>
        <line x1="462" y1="105" x2="498" y2="105" stroke="#64748b" stroke-width="1.6" marker-end="url(#apiAr)"/>

        <rect x="502" y="46" width="224" height="118" rx="10" fill="rgba(180,83,9,0.10)" stroke="#d97706" stroke-width="1.5"/>
        <text x="614" y="72" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">阶段 B：Decode（逐字解码）</text>
        <text x="614" y="94" text-anchor="middle" fill="#64748b" font-size="11.5">串行 1 个 Token 接 1 个吐出</text>
        <text x="614" y="114" text-anchor="middle" fill="#d97706" font-size="11.5" font-weight="700">瓶颈：显存带宽 (Memory-Bound)</text>
        <text x="614" y="135" text-anchor="middle" fill="#64748b" font-size="11">决定指标：TPOT / ITL 吐字速度</text>
        <text x="614" y="152" text-anchor="middle" fill="#64748b" font-size="10.5">比喻：服务员每次只能端一盘走走廊</text>
        <line x1="726" y1="105" x2="762" y2="105" stroke="#64748b" stroke-width="1.6" marker-end="url(#apiAr)"/>

        <rect x="766" y="46" width="178" height="118" rx="10" fill="rgba(5,150,105,0.10)" stroke="#059669" stroke-width="1.5"/>
        <text x="855" y="72" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">最终用户体感</text>
        <text x="855" y="96" text-anchor="middle" fill="#059669" font-size="12" font-weight="700">E2E = TTFT + N × TPOT</text>
        <text x="855" y="118" text-anchor="middle" fill="#64748b" font-size="11">总成本：Output 单价通常</text>
        <text x="855" y="136" text-anchor="middle" fill="#64748b" font-size="11">比 Input 贵 3~5 倍</text>
        <text x="855" y="152" text-anchor="middle" fill="#64748b" font-size="10.5">（因为 Decode 极度浪费算力）</text>

        <text x="16" y="198" fill="#64748b" font-size="11.5">核心洞察：Output Token 之所以比 Input 贵 3–5 倍，正是因为 Prefill 能一次并行跑满 GPU 算力，而 Decode 每吐一个字都要把整套权重从显存搬一遍。</text>
      </svg>`,
      items: [
        {
          name: "Prefill（预填充） vs Decode（逐字解码）",
          badge: "核心物理差异",
          cls: "",
          principle: "Prefill 把整个输入 Prompt 一次性做大矩阵乘法，高度并行，瓶颈是 GPU 算力（FLOPs / Compute-Bound），顺带算出整段输入的 KV Cache。Decode 必须自回归一个字接一个字生成，每吐一个 Token 都要把几十 GB 模型权重和累积的 KV Cache 从 HBM 显存搬进计算单元一次，GPU 大部分时间在等数据搬运，瓶颈是显存带宽（Memory-Bandwidth-Bound）。",
          analogy: "Prefill 是「大货车拉满一整车砖头进工地（一次并行高效）」；Decode 是「每砌一块砖都得跑回十公里外仓库搬一整套工具再跑回来（走廊带宽卡死）」。",
          pitfall: "把普通吞吐压测和单请求延迟混为一谈：加大 Batch Size 可以摊薄显存搬运成本、大幅提升系统总吞吐（Tokens/s），但单用户的 TPOT 会略微变慢。",
          rule: "优化口诀：TTFT 慢 → 砍 Prompt 长度、开 Prefix Caching、上 Chunked Prefill；TPOT 慢 → 量化（FP8/AWQ）、投机解码（Speculative Decoding）、换更高显存带宽卡。"
        },
        {
          name: "性能监控 4 大黄金指标（TTFT / TPOT / E2E / P95）",
          badge: "SLA 度量",
          cls: "amber",
          principle: "① TTFT（Time to First Token）：发出请求到收到第 1 个字的时间，决定对话“秒回感”，生产交互建议 <1.5s；② TPOT / ITL（Time Per Output Token / Inter-Token Latency）：相邻两个字之间的平均间隔，人眼阅读舒适线约 30~50ms/token（20~35 tokens/s）；③ E2E Latency = TTFT + 输出 Token 数 × TPOT；④ P50 / P95 / P99 分位数：绝不只看平均值（平均值会被长尾掩盖），生产 SLA 一律盯 P95/P99。",
          analogy: "餐厅体验：TTFT＝点完菜多久上第一口凉菜；TPOT＝后面每道菜间隔多久；P99＝最倒霉的 1% 顾客等了多久才吃上饭。",
          pitfall: "只测单并发平均耗时就签 SLA：真实线上晚高峰并发一上来，排队时间暴涨，P99 延迟可能是 P50 的 8 倍！",
          rule: "基准测试必须标明：输入长度 / 输出长度 / 并发数 / 是否命中缓存 / P50 与 P95 数据。"
        }
      ]
    },
    {
      id: "api-2",
      tab: "2. KV Cache、前缀缓存与推理引擎",
      title: "现代推理引擎核心黑科技：PagedAttention、Prefix Caching 与 PD 分离",
      summary: "理解 vLLM 与 SGLang 如何把同一张 GPU 的吞吐拉高 5–10 倍，以及你在写 Prompt 时怎样才能吃到 50%–90% 的缓存折扣。",
      items: [
        {
          name: "PagedAttention（vLLM 革命性显存管理）",
          badge: "虚拟内存分页",
          cls: "purple",
          principle: "传统推理引擎要给每个请求提前预留一块连续的最大长度显存，但没人知道模型最终会回复 50 字还是 4000 字，导致 60%–80% 显存被白白浪费。vLLM 借鉴操作系统的虚拟内存分页机制，把 KV Cache 切成一个个固定大小的物理块（如每块 16 个 Token），按需非连续分配，显存浪费降到 4% 以下。",
          analogy: "传统做法＝给每个食客直接包下整张 20 人大圆桌；PagedAttention＝用可拼接的小方桌，来 2 人拼 1 张、吃着吃着又加菜再动态加 1 张。",
          pitfall: "不是装上 vLLM 就自动满血——仍需根据模型权重和最大并发合理配置 gpu_memory_utilization 和 max_model_len。",
          rule: "核心价值：释放出来的显存用来塞入更大 Batch Size，直接把集群并发吞吐拉高数倍。"
        },
        {
          name: "Automatic Prefix Caching（自动前缀缓存）与“缓存破坏陷阱”",
          badge: "省钱 50%~90%",
          cls: "green",
          principle: "多轮对话、Agent 系统和 RAG 里，前面几千 Token（System Prompt + 工具定义 JSON + 公共背景文档）几乎一字不改。推理引擎（vLLM 的 Hash Block / SGLang 的 RadixAttention 前缀树）把这段公共前缀的 KV Cache 留在显存里，后续请求只要从 Token 0 开始完全一致，就跳过 Prefill 直接复用，首字延迟暴降，主流云厂商 API 还给缓存命中 Token 打 5 折甚至 1 折！",
          analogy: "考试卷前面 5 页阅读材料全班都一样：老师只需要读一次记住（KV Cache），后面改每个学生的不同问答题时直接跳过前 5 页。",
          pitfall: "最致命的「前缀失效陷阱」：把动态变化的时间戳（如 `当前时间：14:32:18`）或随机 Request ID 放在 System Prompt 第 1 行！哪怕只改了第 5 个字符，整棵前缀缓存树从头全部失效，白交全价并拖慢 TTFT！",
          rule: "缓存友好布局铁律：静态不变的放最前（System 规则 → Tool Schemas → 公共文档），动态变化的放最后（当前时间、用户最新提问）。"
        },
        {
          name: "Continuous Batching、Chunked Prefill 与 PD 分离",
          badge: "调度三板斧",
          cls: "",
          principle: "① Continuous Batching（连续批处理）：以单个 Decode Step 为粒度动态插队与退役请求，消灭短请求干等长请求的“木桶效应”；② Chunked Prefill（分块预填充）：把超长 Prompt 切成小块穿插在 Decode 之间执行，防止一个 64K 长文档把全服其他用户的吐字卡死；③ Disaggregated Prefill/Decode（PD 分离）：超大规模集群直接把 Prefill 节点和 Decode 节点物理拆到不同 GPU 池，各自针对算力与带宽独立扩缩容。",
          analogy: "超市收银优化：把推满两车货的大单拆成几小篮穿插结账（Chunked Prefill），或者干脆开专用大宗通道和快速通道（PD 分离）。",
          pitfall: "如果不开启 Chunked Prefill，高并发下只要偶发几个长文档请求，就会让全站用户的 TPOT 出现剧烈毛刺抖动。",
          rule: "引擎选型直觉：通用企业部署、多硬件生态看 vLLM；复杂多轮 Agent、高度复用树状前缀与受限 JSON 解码看 SGLang。"
        }
      ],
      table: {
        caption: "主流开源推理引擎对比：vLLM vs SGLang",
        headers: ["对比维度", "vLLM", "SGLang"],
        rows: [
          ["核心架构创新", "PagedAttention（虚拟内存分页管理 KV Cache）", "RadixAttention（基数树自动前缀缓存与 LRU 淘汰）"],
          ["前缀缓存机制", "基于 Token 块内容哈希匹配（APC）", "原生树状前缀共享，天然适配多轮对话与 Tree-of-Thought"],
          ["结构化输出加速", "支持 Guided Decoding（Outlines / XGrammar）", "深度融合压缩有限状态机，JSON / 正则约束解码极快"],
          ["硬件与生态兼容", "生态最广（NVIDIA / AMD / TPU / 国产卡适配快）", "在 NVIDIA H100/H200/DeepSeek 等大规模部署中性能表现顶尖"],
          ["典型适用场景", "通用企业标准化 OpenAI API 推理底座", "高并发 Agent 多轮工作流、长系统前缀、严格 JSON 输出场景"]
        ]
      }
    },
    {
      id: "api-3",
      tab: "3. 企业级 AI 网关与合规治理",
      title: "生产必经之路：AI Gateway（路由/限流/熔断/计量）与数据安全合规",
      summary: "业务代码绝不能裸连某一家模型 API Key。企业级 AI 网关就像微服务架构里的 Nginx / Envoy + 财务审计台。",
      svgKey: "gatewayInference",
      items: [
        {
          name: "AI 网关 5 大核心职责（对标微服务 API Gateway）",
          badge: "统一控制面",
          cls: "",
          principle: "① 协议归一化：对内统一暴露标准 OpenAI / Anthropic 协议，屏蔽底层各家模型差异；② 智能路由与熔断降级（Fallback & Circuit Breaker）：主上游超时或 5xx/429 飙升时自动切备用上游或轻量模型；③ 双维度限流：按租户/应用隔离配额，同时控制 RPM（每分钟请求数）与 TPM（每分钟 Token 数）；④ 语义/前缀缓存与成本归因（FinOps）：精确记录每次调用的 prompt_tokens、cached_tokens、completion_tokens 并分摊到部门成本中心；⑤ 安全护栏与审计留痕。",
          analogy: "大楼总配电箱：外面接入多路市政电网和备用发电机（多上游模型），屋里所有电器只插统一国标插座（统一协议），哪间房超载就单独跳闸不连累整栋楼（租户限流），每间房有独立电表（Token 计费归因）。",
          pitfall: "重试风暴（Retry Storm）：上游已经 429 限流了，业务代码还在无延迟疯狂 `while True` 立即重试，直接把上游和自己网关双双打死！必须用「指数退避 + 随机抖动（Exponential Backoff with Jitter）」+ 熔断器。",
          rule: "工程规范：所有业务系统禁止硬编码供应商 Key，一律走内部网关签发的虚拟 Key（Virtual Key）带预算上限。"
        },
        {
          name: "数据合规与企业安全 4 道硬红线",
          badge: "企业落地门槛",
          cls: "red",
          principle: "① 数据留存与训练承诺（ZDR, Zero Data Retention）：企业 API 合同需明确上游不存储请求正文、不将客户数据用于后续模型训练；② PII 前置脱敏：身份证、手机号、病历号、合同金额在离开企业网关前先做掩码替换（如 `<PHONE_1>`），收到模型回复后再还原；③ 网络隔离与数据主权：金融/政务/医疗核心数据需满足数据驻留（如境内合规区域 / VPC PrivateLink 专线 / 私有化本地部署）；④ 审计与越权阻断：全链路保留脱敏后的调用审计日志，高危工具调用强制二次校验。",
          analogy: "涉密文档外发翻译：先把真名和金额贴上马赛克编号（PII 脱敏）再交出去，译完拿回来自己对照编号填回真数据。",
          pitfall: "混淆消费级网页端和企业级 API 协议：很多模型的免费网页版默认可能使用对话改进模型，但正规企业 API 通道有独立数据处理协议（DPA / ZDR），必须逐条核实。",
          rule: "安全分层：公开/脱敏数据走云端合规 API；核心机密数据走 VPC 专属实例或私有化部署（PAI-EAS / vLLM）。"
        }
      ]
    }
  ],
  resources: [
    { type: "doc", label: "推理引擎", lang: "英文", title: "vLLM 官方文档（PagedAttention & Automatic Prefix Caching）", desc: "深入理解显存分页、连续批处理、Chunked Prefill 与生产调优参数的权威手册。", url: "https://docs.vllm.ai/" },
    { type: "doc", label: "推理引擎", lang: "英文", title: "SGLang 官方文档（RadixAttention & 高性能推理）", desc: "学习前缀树缓存、结构化约束解码与 PD 分离部署的一手技术文档。", url: "https://docs.sglang.ai/" },
    { type: "doc", label: "缓存指南", lang: "英文", title: "Anthropic Prompt Caching 官方文档", desc: "最清晰的缓存命中的前缀设计原则、TTL 生命周期与 90% 成本节省测算指南。", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching" },
    { type: "doc", label: "API 规范", lang: "英文", title: "OpenAI Prompt Caching & Rate Limits 指南", desc: "掌握自动前缀缓存、Batch API、RPM/TPM 限流机制与指数退避重试最佳实践。", url: "https://platform.openai.com/docs/guides/prompt-caching" },
    { type: "doc", label: "开源网关", lang: "英文", title: "LiteLLM Proxy（企业级 AI 网关文档）", desc: "研究统一模型路由、Virtual Key 预算控制、熔断降级与成本归因架构的开源标杆。", url: "https://docs.litellm.ai/" },
    { type: "doc", label: "底层优化", lang: "英文", title: "Hugging Face: Optimizing LLMs for Speed and Memory", desc: "从量化（INT8/INT4/FP8）、FlashAttention 到 KV Cache 显存公式的系统图文教程。", url: "https://huggingface.co/docs/transformers/llm_optims" }
  ]
};
