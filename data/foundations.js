window.HUB_DATA.foundations = {
  title: "00｜零基础 AI 底层概念科普馆（先通直觉，再学架构）",
  eyebrow: "MODULE 00 · FIRST-PRINCIPLES AI FOUNDATIONS",
  lead: "把大模型最容易听得云里雾里的底层概念——Token、Embedding、Attention、预训练、量化显存、向量相似度、四代应用架构与多模态图像原理——全部拆成小孩都能秒懂的生活比喻和清晰流程图。",
  pills: [
    { text: "4 大零基础入门章", cls: "green" },
    { text: "4 张核心底层流程架构图", cls: "blue" },
    { text: "配概念科普随堂测验 + 微实验", cls: "purple" }
  ],
  quizCat: "基础概念科普",
  chapters: [
    {
      id: "fd-1",
      tab: "1. 大模型如何读懂与吐字",
      title: "第 1 课：剥开神秘外壳——大模型怎么“看懂”问题并一个字一个字吐出来？",
      summary: "先搞清这 6 个最基础的积木（Token / Embedding / Attention / 上下文窗口 / 自回归 / 幻觉），后面所有 RAG、微调和调参瞬间就不再是玄学。",
      svgKey: "llmPipeline",
      items: [
        {
          name: "Token（词元）为什么不等于一个汉字或一个单词？",
          badge: "最小计费与计算单位",
          cls: "",
          principle: "大模型不能直接算文字，必须先经 Tokenizer（分词器）把句子切成常见碎片再映射成整数 ID。英文常用词（如 apple）通常占 1 个 Token；中文在不同词表下，约 1 个常用汉字或 1 个高频词占 1–2 个 Token，生僻字和代码符号切得更碎。",
          analogy: "乐高积木块：常见词组是一整块预制件（省块数），生僻字得拆成两三块基础小颗粒拼起来。API 计费和上下文上限全部按“积木块数（Token）”算，不是按字数算。",
          pitfall: "按“中文字数 = Token 数”粗算上下文长度，结果塞入大量 JSON 符号、表格或生僻代码时突然触发 max_context 截断报错。",
          rule: "快速心算经验：英文 1,000 Token ≈ 750 词；中文 1,000 Token ≈ 500–800 汉字（含标点与格式符会更少）。"
        },
        {
          name: "Embedding（词嵌入/向量）：把文字变成地图经纬度",
          badge: "语义数字化",
          cls: "purple",
          principle: "整数编号（如“猫=381，狗=992”）看不出词之间的远近关系。Embedding 把每个词或段落映射成一串包含几百到几千个小数的坐标（向量），语义越相近的文字，在高维地图上的位置越挨着。",
          analogy: "超市货架坐标：把「苹果」「香蕉」放在水果区相邻坐标，把「扳手」「螺丝刀」放在五金区。哪怕字面完全不同，看坐标距离就知道它们是一类东西。",
          pitfall: "不同模型生成的 Embedding 空间坐标系完全不同！换了 Embedding 模型，历史向量库必须全部重新向量化入库，不能混查。",
          rule: "一句话记牢：Embedding 就是把人类语言翻译成计算机能算距离的“语义坐标”。"
        },
        {
          name: "Transformer 与 Self-Attention（自注意力机制）",
          badge: "现代大模型心脏",
          cls: "green",
          principle: "早期模型（RNN）像单行道逐字读句子，读到句尾就忘了开头。Transformer 引入 Self-Attention，让句子里的每个词同时和前后所有词建立关联权重，一眼算出“谁修饰谁、代词指代谁”。",
          analogy: "读这句话：「动物没有过马路，因为它太累了。」人脑一眼把“它”和“动物”连线；如果改成“因为它太宽了”，注意力立刻连到“马路”。Attention 就是模型自动划重点、连关系线的能力。",
          pitfall: "Attention 的原始计算量随输入长度呈平方级增长 O(L²)，这就是为什么上下文一拉长，显存占用和首字等待时间会明显飙升。",
          rule: "直觉理解：Attention 解决的是「在当前语境下，该把注意力分配给前面哪些词」。"
        },
        {
          name: "Context Window（上下文窗口）与“金鱼记忆”",
          badge: "工作内存上限",
          cls: "amber",
          principle: "上下文窗口是模型单次推理能同时看到的 Token 总容量（包含 System Prompt + 历史对话 + 检索资料 + 工具结果 + 本次输出）。超出窗口最早的内容会被顶掉，模型彻底失忆。",
          analogy: "教室里只有一块固定大小的黑板：老师讲新题写满后，必须擦掉最左边旧内容才能继续写。模型平时不长新脑子，它“记住你刚才说的话”全靠把历史重新抄回黑板上。",
          pitfall: "以为 128K 窗口就能塞满 128K 毫不掉精度——实际存在“中间遗忘效应（Lost in the Middle）”，放在开头和结尾的关键规则最受重视，埋在中间 5 万字里的细节最容易漏看。",
          rule: "实用技巧：最重要的核心规则放在 System 开头，关键约束在 User 末尾再重申一次。"
        },
        {
          name: "Next-Token Prediction（自回归接龙）与幻觉的物理根源",
          badge: "为什么会一本正经胡说",
          cls: "red",
          principle: "大模型生成回答不是去百科全书查证，而是根据前面所有词，计算词表里每个候选词出现的概率，抽样吐出 1 个词，再拼回末尾猜下一个词。当遇到训练语料少见、过时或私有事实时，它依然会挑“听起来最顺口、概率最高”的词接下去——这就是幻觉（Hallucination）。",
          analogy: "成语接龙高手被逼着回答你家冰箱里还剩几个鸡蛋：他根本没看过，但为了接得流利自然，会顺嘴编出一个“大概还剩 3 个”。",
          pitfall: "认为“模型语气非常自信 = 结论肯定正确”。语言流畅度与事实准确度在概率模型里是两码事。",
          rule: "防幻觉三板斧：外挂事实依据（RAG / 工具查库）+ 允许明确拒答 + 关键结论做可验证交叉核对。"
        }
      ]
    },
    {
      id: "fd-2",
      tab: "2. 训练三阶段、参数量与量化",
      title: "第 2 课：大模型是怎么练出来的？7B / 70B 与量化显存一眼算清",
      summary: "看懂开源模型名字里的 `Qwen2.5-32B-Instruct-AWQ-INT4` 每一段到底代表什么，以及本地或云端部署需要多大显卡。",
      svgKey: "trainingStages",
      items: [
        {
          name: "Base 基座模型 vs Instruct 对话模型 vs Reasoning 推理模型",
          badge: "读懂模型后缀",
          cls: "",
          principle: "① Base（预训练基座）：只擅长续写文章，不擅长听指令问答，主要给算法团队继续做微调打底；② Instruct / Chat（指令微调版）：经过 SFT + 人类偏好对齐，开箱就能听话对话、遵循格式；③ Reasoning（深度推理版，如 R1 / QwQ / o3）：经过可验证结果的强化学习（RLVR），输出前会先展开长思维链自我验证纠错。",
          analogy: "Base 是读完百科全书的书呆子；Instruct 是受过专业客服与办公培训的职场熟手；Reasoning 是做题前先在草稿纸上列方程验算三遍的竞赛选手。",
          pitfall: "直接拿 Base 基座模型接聊天机器人——你问它“怎么退货”，它可能会顺着续写“怎么换货、怎么开发票”一串问题而不给你答案。",
          rule: "直接做应用一律选 Instruct / Chat 或 Reasoning 模型；只有做深度持续训练才碰 Base。"
        },
        {
          name: "参数量（7B / 32B / 72B）与量化（FP16 / INT8 / INT4）显存速算",
          badge: "硬件直觉公式",
          cls: "green",
          principle: "“B”代表 Billion（10 亿个浮点数权重）。每个参数在 FP16/BF16 半精度下占 2 字节；量化（Quantization）就是把高精度小数四舍五入压缩成更省空间的整数（INT8 占 1 字节，INT4 仅占 0.5 字节），用极小的精度损失换取 2–4 倍显存节省与更快的显存读取速度。",
          analogy: "高清无损图片（FP16）转成高质量压缩 JPG（INT4）：肉眼几乎看不出画质差别，但硬盘体积直接小了四分之三，加载快了一倍。",
          pitfall: "只算模型权重显存，忘了给 KV Cache、激活值和并发请求留余量！比如 7B 模型 FP16 权重占 14GB，但实际跑高并发长上下文至少要准备 24GB 显存。",
          rule: "实用显存速算公式：纯权重显存(GB) ≈ 参数量(B) × 精度字节数（FP16 ×2、INT8 ×1、INT4 ×0.5），生产总显存再乘 1.3~1.5 倍留给 KV Cache。"
        }
      ],
      table: {
        caption: "常见参数规模与量化显存速查对照表（含部署定位）",
        headers: ["模型规模", "FP16 权重显存", "INT4/AWQ 权重显存", "典型能力定位", "常见部署方式"],
        rows: [
          ["7B / 8B", "约 14–16 GB", "约 4–5 GB", "轻量分类、摘要、端侧/单卡快响应", "单张消费级 24G 卡或边缘端"],
          ["14B / 32B", "约 28–64 GB", "约 8–18 GB", "企业私有化性价比甜点，代码与 RAG 很稳", "单卡 24G/48G（量化）或双卡"],
          ["70B / 72B", "约 140 GB", "约 36–40 GB", "强综合推理与复杂指令遵循", "2×80G 卡或 4×40G 集群（PAI-EAS）"],
          ["MoE 大模型（如 235B/671B）", "总参数需多卡装", "INT4/FP8 多卡部署", "旗舰级智力，但激活参数少吞吐极高", "优先调用云端官方 API 或多机推理集群"]
        ]
      }
    },
    {
      id: "fd-3",
      tab: "3. 向量空间、相似度与数据库",
      title: "第 3 课：向量数据库到底存了什么？为什么能毫秒级从百万文档找到最像的一句？",
      summary: "彻底祛魅“向量库”：它不是什么魔法黑盒，核心就三件事——把语义变坐标、用夹角算相似度、用多层导航图跳过 99% 无关数据。",
      svgKey: "vectorHnsw",
      items: [
        {
          name: "余弦相似度（Cosine Similarity）：为什么比夹角不比长度？",
          badge: "核心度量公式",
          cls: "purple",
          principle: "两段话转成向量后，就像从原点出发的两根箭头。余弦相似度算的是两根箭头之间夹角的余弦值（范围 -1 到 1）：夹角 0°（方向完全一致）得分 1.0，正交 90°（毫无关系）得分 0。它只看语义方向，不受文章长短重复次数干扰。",
          analogy: "两根手电筒光束：一束照向正北 10 米（短句），另一束照向正北 100 米（长文），虽然长度差 10 倍，但方向完全一致（夹角 0°），说明主题高度相关。",
          pitfall: "很多系统直接返回的是欧氏距离（L2 Distance，越小越像）或内积，写过滤阈值前一定要先看清向量库配置的距离度量类型，防止把大小判断写反。",
          rule: "文本语义检索默认首选「余弦相似度（或归一化后的点积）」。"
        },
        {
          name: "ANN 与 HNSW：为什么 100 万条向量不用逐条比对也能 5 毫秒查完？",
          badge: "索引加速原理",
          cls: "green",
          principle: "如果把问题向量和库里 100 万条逐个算一遍（暴力精确搜索 Flat），并发一高 CPU/内存立刻炸裂。向量数据库采用 ANN（近似最近邻）算法，最主流的是 HNSW（分层可导航小世界图）：用极微小的召回精度折损（如 98% 召回），换取百倍以上的查询速度。",
          analogy: "跨省导航去另一座城市的某条小巷：绝不会一条条小路逐个走过去，而是先走全国高速网（顶层稀疏大图）跨省直达，再下城市快速路（中层），最后进街区精确找门牌号（底层）。HNSW 就是给高维向量建多层高速公路网。",
          pitfall: "数据量只有几千条的小知识库硬上重型分布式向量集群，运维成本远高于收益；反之千万级向量不建 HNSW/IVF 索引直接全表扫会拖垮延迟。",
          rule: "选型直觉：小规模/已有 PostgreSQL 可直接上 `pgvector`；中大型企业搜索且要原生混合检索（向量+BM25）看 OpenSearch / Elasticsearch / DashVector / Milvus。"
        }
      ],
      table: {
        caption: "三类数据库在 AI 系统里的职责分工（别用错锤子）",
        headers: ["数据库类型", "代表产品", "最擅长查什么", "短板", "在 AI 系统里的典型角色"],
        rows: [
          ["关系型数据库", "MySQL / PostgreSQL", "精确账单、订单状态、强事务关联（Text-to-SQL）", "听不懂自然语言同义词", "存业务真值数据、用户权限、会话状态"],
          ["全文搜索引擎", "Elasticsearch / OpenSearch", "关键词、产品型号、报错码（BM25 倒排索引）", "纯字面匹配，难理解跨词语义", "Hybrid Search 的稀疏检索一路 + 日志检索"],
          ["向量数据库", "DashVector / Milvus / Qdrant / pgvector", "自然语言模糊语义相似度匹配（HNSW）", "查精准编号弱、不适合复杂事务", "RAG 语义知识库核心索引引擎"]
        ]
      }
    },
    {
      id: "fd-4",
      tab: "4. 四代演进与多模态基础",
      title: "第 4 课：AI 应用五级演进地图 + 图像/语音多模态底层原理科普",
      summary: "一张演进路线图帮你看懂「Prompt → Workflow → RAG → Agent → Multi-Agent」各自边界，顺便把视觉 VLM、扩散画图和语音处理一次讲透。",
      svgKey: "appEvolution",
      items: [
        {
          name: "大模型是怎么“看懂图片”的？（Patch 切片 + Vision Encoder）",
          badge: "多模态理解 VLM",
          cls: "",
          principle: "视觉语言模型（VLM，如 Qwen-VL / GPT-4o / Gemini）把一张图片像切棋盘一样切成很多小方块（Patch，例如 14×14 像素），经过视觉编码器（ViT）转成一串「视觉 Token」，再经投影层对齐到和文字相同的语义空间，和大模型一起做注意力计算。",
          analogy: "把一张照片剪成 256 块拼图，把每块拼图的特征翻译成大模型能懂的“视觉词汇”，然后和你的提问文字排成一排一起读。",
          pitfall: "图片分辨率越高、切出的视觉 Token 越多，Token 费用和首字耗时也成倍增加；纯文字密集的百页扫描合同，用专业 OCR 版面还原往往比把 100 张高清大图直接塞进多模态模型更便宜精准。",
          rule: "选型法则：纯文字/密集表格提取先用专业 OCR/版面解析；看图表趋势、识别商品外观、理解截图 UI 缺陷首选 VLM。"
        },
        {
          name: "AI 画图（Diffusion 扩散模型）和写字大模型有什么本质区别？",
          badge: "多模态生成",
          cls: "amber",
          principle: "写字大模型靠「从左到右逐个猜下一个词」（自回归）；主流高质量生图/生视频模型多基于扩散机制（Diffusion / Flow Matching）：训练时学习怎么把清晰图一步步加噪变成纯雪花点，生成时从一团随机雪花噪点出发，根据你的文字条件一步步“擦除噪点、雕刻出高清画面”。",
          analogy: "雕塑家看着你的文字描述，把一块粗糙的大理石毛坯（纯噪点）一锤一锤雕琢成清晰细腻的雕像（去噪步数 Steps）。",
          pitfall: "生图模型传统弱项是“在图里渲染大片精准小号中文汉字”和“精确几何布局”——需要高保真文字排版、架构图、流程图时，优先用 HTML/SVG 代码渲染而不是让扩散模型硬画字。",
          rule: "工程组合拳：创意视觉/摄影质感走生图模型；严谨结构/架构图/信息卡片走 SVG + HTML 渲染。"
        },
        {
          name: "语音处理两条路线：级联管道（ASR→LLM→TTS）vs 端到端语音模型",
          badge: "语音多模态",
          cls: "green",
          principle: "① 传统级联：先用 ASR（语音识别）转文字 → 文本 LLM 思考 → 再用 TTS（语音合成）念出来，架构成熟可控、方便插 RAG 和护栏，但三段串联延迟较高且丢失语气情绪；② 端到端语音（Native Audio）：音频 Token 直接进出大模型，支持毫秒级打断、听懂开心/焦虑语气并带情绪回复。",
          analogy: "级联像“听写员抄下来 → 交给专家写纸条 → 播音员照着念”；端到端像真人直接打电话对答。",
          pitfall: "做实时语音客服却忘了开启“流式 ASR + 流式 LLM + 按句切片流式 TTS”，导致用户说完话要干等 6 秒才能听到第一声回复。",
          rule: "对严谨业务/知识库问答，流式级联架构目前最稳最可控；对强情感陪伴/实时口语陪练，优先原生端到端语音模型。"
        }
      ]
    }
  ],
  resources: [
    { type: "doc", label: "动画图解", lang: "英文", title: "3Blue1Brown: But what is a GPT?（Transformer 视觉化神作）", desc: "全网公认最直观的 Embedding、Attention 与 Transformer 几何动画讲解，零公式压力。", url: "https://www.3blue1brown.com/topics/neural-networks" },
    { type: "doc", label: "互动拆解", lang: "英文", title: "Jay Alammar: The Illustrated Transformer", desc: "经典图文版 Transformer 原理科普，用色彩卡片一步步拆解自注意力矩阵。", url: "https://jalammar.github.io/illustrated-transformer/" },
    { type: "doc", label: "科普长课", lang: "英文", title: "Andrej Karpathy: Deep Dive into LLMs like ChatGPT", desc: "3 小时一口气讲透 Tokenizer、预训练、SFT、RL、幻觉与工具使用的全网神课。", url: "https://karpathy.ai/zero-to-hero.html" },
    { type: "github", label: "中文开源书", lang: "中文", title: "Datawhale Happy-LLM（零基础到大模型全栈原理）", desc: "从注意力机制、向量检索到 Agent 实操的免费中文系统入门教材。", url: "https://github.com/datawhalechina/happy-llm" }
  ]
};
