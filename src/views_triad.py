# -*- coding: utf-8 -*-

VIEW_CTX = """
    <!-- VIEW 6: CONTEXT GOVERNANCE DEEP DIVE -->
    <section class="view" id="v-ctx">
      <div class="hero">
        <h1>06｜上下文治理（Context Engineering）深度精讲</h1>
        <p class="lead"><strong>最直白的一句话</strong>：别把大模型的上下文窗口当成无限垃圾桶——它是<strong>一张面积有限、按平米收租金的书桌（RAM）</strong>，而你的本地文件、数据库和知识库才是<strong>整屋子的档案柜（硬盘）</strong>。上下文治理就是决定“每一轮只把哪 3 页最关键的纸摆上桌面”。</p>
        <div class="meta-row">
          <span class="badge info">三大核心方向 #1</span>
          <span class="badge ok">你的隐藏降维优势：图书情报学知识组织</span>
          <span class="badge warn">含 SVG 架构图 + 中文区实战 + 2 套定制模拟方案</span>
        </div>
      </div>

      <div class="card">
        <h2>一、用最简单的话讲清楚：为什么资料塞得越多，AI 反而越傻？</h2>
        <div class="callout info">
          <strong>生活类比（10 秒秒懂）</strong>：你要请一位聪明律师审一份 2 页合同，结果你顺手把公司过去 3 年的快递单、聊天记录、报错日志、旧版废纸全堆满他整张办公桌。他不但翻得慢、按小时收你 10 倍律师费，还很容易把去年作废的条款当成今年的新规！<strong>这就是 90% 生产 Agent 翻车的真正元凶——不是模型笨，是你把桌面堆烂了。</strong>
        </div>

        <div class="diagram-frame">
          <svg viewBox="0 0 920 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="上下文治理三级冷热内存架构图">
            <rect x="0" y="0" width="920" height="330" fill="var(--svg-bg)"/>
            <text x="24" y="34" fill="var(--svg-text)" font-size="16" font-weight="700">操作系统虚拟内存 ↔ Agent 上下文三级冷热治理架构</text>
            <text x="24" y="55" fill="var(--svg-muted)" font-size="12">静态前缀锁死吃缓存 · 动态热区严控在 30%–40% 以内 · 大块原文外置硬盘按需检索</text>

            <!-- L1 Hot -->
            <rect x="20" y="76" width="286" height="224" rx="12" fill="rgba(15,118,110,0.12)" stroke="#0f766e" stroke-width="2"/>
            <text x="163" y="104" text-anchor="middle" fill="var(--svg-text)" font-size="14" font-weight="700">L1 热区：上下文窗口（RAM）</text>
            <text x="163" y="125" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="700">极贵 · 易腐烂 · 保持精瘦</text>
            <rect x="34" y="140" width="258" height="46" rx="7" fill="var(--surface)" stroke="#0f766e"/>
            <text x="163" y="160" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="700">头部固定前缀（锁死不改）</text>
            <text x="163" y="177" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">角色 + 红线 + 工具定义 → 命中 KV Cache</text>
            <rect x="34" y="196" width="258" height="46" rx="7" fill="var(--surface)" stroke="#0284c7"/>
            <text x="163" y="216" text-anchor="middle" fill="var(--svg-text)" font-size="12" font-weight="700">当前任务状态（todo / JSON 摘要）</text>
            <text x="163" y="233" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">近 3–5 轮有效对话 + 文件路径指针</text>
            <text x="163" y="276" text-anchor="middle" fill="var(--svg-muted)" font-size="11">达 30%–40% 阈值自动压缩老历史</text>

            <!-- Arrow 1 -->
            <line x1="310" y1="188" x2="344" y2="188" stroke="var(--svg-arrow)" stroke-width="2"/>
            <polygon points="344,183 354,188 344,193" fill="var(--svg-arrow)"/>
            <text x="331" y="174" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">按需换入</text>

            <!-- L2 Warm -->
            <rect x="358" y="76" width="252" height="224" rx="12" fill="rgba(29,78,216,0.10)" stroke="#1d4ed8" stroke-width="2"/>
            <text x="484" y="104" text-anchor="middle" fill="var(--svg-text)" font-size="14" font-weight="700">L2 温区：索引与技能目录</text>
            <text x="484" y="125" text-anchor="middle" fill="#1d4ed8" font-size="12" font-weight="700">按需加载 · 图书编目思想</text>
            <rect x="372" y="142" width="224" height="44" rx="7" fill="var(--surface)" stroke="#1d4ed8"/>
            <text x="484" y="168" text-anchor="middle" fill="var(--svg-text)" font-size="11.5">SKILL.md 目录（命中才读详情）</text>
            <rect x="372" y="196" width="224" height="44" rx="7" fill="var(--surface)" stroke="#1d4ed8"/>
            <text x="484" y="222" text-anchor="middle" fill="var(--svg-text)" font-size="11.5">主题记忆摘要 + 元数据标签表</text>
            <text x="484" y="276" text-anchor="middle" fill="var(--svg-muted)" font-size="11">信息密度极高，只放目录不塞全文</text>

            <!-- Arrow 2 -->
            <line x1="614" y1="188" x2="648" y2="188" stroke="var(--svg-arrow)" stroke-width="2"/>
            <polygon points="648,183 658,188 648,193" fill="var(--svg-arrow)"/>
            <text x="635" y="174" text-anchor="middle" fill="var(--svg-muted)" font-size="10.5">外置卸载</text>

            <!-- L3 Cold -->
            <rect x="662" y="76" width="238" height="224" rx="12" fill="rgba(180,83,9,0.10)" stroke="#b45309" stroke-width="2"/>
            <text x="781" y="104" text-anchor="middle" fill="var(--svg-text)" font-size="14" font-weight="700">L3 冷区：文件系统 / 向量库</text>
            <text x="781" y="125" text-anchor="middle" fill="#b45309" font-size="12" font-weight="700">无限容量 · 0 常驻 Token</text>
            <rect x="676" y="142" width="210" height="44" rx="7" fill="var(--surface)" stroke="#b45309"/>
            <text x="781" y="168" text-anchor="middle" fill="var(--svg-text)" font-size="11.5">32 万字知识库与历史原文</text>
            <rect x="676" y="196" width="210" height="44" rx="7" fill="var(--surface)" stroke="#b45309"/>
            <text x="781" y="222" text-anchor="middle" fill="var(--svg-text)" font-size="11.5">长网页 / 工具大日志 / PDF</text>
            <text x="781" y="276" text-anchor="middle" fill="var(--svg-muted)" font-size="11">靠 grep / glob / RAG 现用现取</text>
          </svg>
        </div>

        <h3>上下文的 3 大常见病症（一秒诊断你遇到的翻车）</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>病症英文名</th><th>大白话表现</th><th>真正病因</th><th>对症药方</th></tr></thead>
            <tbody>
              <tr><td><strong>Context Rot（上下文腐烂）</strong></td><td>聊到第 15 轮，模型开始忘记开头交代的格式要求，质量断崖下跌</td><td>有效信息被海量过程废话稀释，进入“笨拙区（Dumb Zone）”</td><td>定时做结构化摘要压缩（Compaction），重述核心约束</td></tr>
              <tr><td><strong>Context Poisoning（上下文污染）</strong></td><td>前面工具报了一次错，后面 5 轮模型一直顺着那个错误死磕</td><td>脏日志、错误假设留在历史里反复喂给模型当“事实”</td><td>报错日志截断外置，出错超 2 次直接开新子上下文重置</td></tr>
              <tr><td><strong>Lost in the Middle（迷失中间）</strong></td><td>喂了 10 篇文档，开头和结尾记得清，中间第 4–7 篇完全视而不见</td><td>Transformer 注意力机制对长文本中段天然衰减</td><td>把关键指令与目标放在<strong>最开头 + 最末尾</strong>（如 Manus 复述 <code>todo.md</code>）</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>二、生产落地的 4 把手术刀 + 中文区一线标杆经验对照</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>手术刀</th><th>大白话怎么干</th><th>中文区 &amp; 原厂标杆实证</th><th>立竿见影的效果</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 缩减（Reduce）</strong></td><td>查库返 200 行 JSON，先用代码裁剪只留统计 + 前 5 条异常再喂模型</td><td>上海交大 GAIR-NLP《Context-Engineering-2.0》&amp; <code>Context-Engineering-CN</code> Token 预算上限</td><td>砍掉 60%–80% 无效输入噪音</td></tr>
              <tr><td><strong>2. 外置（Offload）</strong></td><td>网页全文、中间草稿、长计划直接写硬盘文件，对话里只留路径指针</td><td><strong>Manus（季逸超）血泪课</strong>：把文件系统当无限内存，用 <code>todo.md</code> 写盘并末尾复述防跑偏</td><td>长跑 50 步依然记得最初目标</td></tr>
              <tr><td><strong>3. 隔离（Isolate）</strong></td><td>脏活/多文件阅读派给独立子 Agent 消化，主窗口只收 10 行结构化结论</td><td><strong>Anthropic《Effective Context Engineering》</strong>：Subagent 最小上下文子集原则</td><td>彻底杜绝调研噪音污染主决策窗口</td></tr>
              <tr><td><strong>4. 锁死前缀（KV Cache）</strong></td><td>系统规则、工具菜单锁在最前面一字不动；时间/余额等动态变量放末尾</td><td><strong>Manus 第一工程指标</strong>：严禁中途增删工具定义（改一个字就会把后面 KV Cache 全砸穿）</td><td>输入缓存命中率冲上 70%–85%，TTFT 和费用双降</td></tr>
              <tr><td><strong>5. 按需加载（JIT / Skills）</strong></td><td>别把 30 个规范全塞 System Prompt；只放目录，命中任务再读 <code>SKILL.md</code> 或 <code>grep</code></td><td><strong>Anthropic Skills + MCP</strong> 与开源 Coding Agent（Claude Code）即时探索模式</td><td>平时 0 废话，干专业活秒切专家状态</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、为你量身定制的 2 套上下文治理模拟方案（直接照抄落地）</h2>

        <details class="sim-card" open>
          <summary>模拟方案 S1｜把你的 32 万字 Obsidian 个人知识库 + 多 Bot 做成「三级冷热内存系统」</summary>
          <div class="sim-body">
            <p><strong>贴合你的真实痛点</strong>：你拥有 105 份（32 万字）AI/架构/运维/求职沉淀，又是图书情报学硕士——最忌讳每次开新对话要么“啥背景不给重头讲”，要么“一口气把 10 篇大文档全贴进去撑爆窗口”。</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>层级</th><th>放什么内容（对应你真实目录）</th><th>体积控制红线</th><th>怎么维护（0 心智负担）</th></tr></thead>
                <tbody>
                  <tr><td><strong>L1 热区（常驻窗口）</strong></td><td>极简 <code>SOUL.md</code>（≤400 字红线）+ <code>MEMORY.md</code> 高频偏好 + 当前任务 3 条核心结论</td><td>单聊窗口占用达 <strong>30%</strong> 即触发自动压缩，绝不拖到 80% 变笨</td><td>严禁把一次性任务细节塞进热区，用完即弃</td></tr>
                  <tr><td><strong>L2 温区（编目索引层）</strong></td><td>总索引表（如 <code>00_AI学习总表.md</code>、<code>brain/facts.md</code>、<code>SKILL.md</code> 摘要）+ 统一元数据标签（日期/主题/状态）</td><td>每份索引 ≤150 行，10 秒扫完定位目标文件</td><td>发挥你图情专业强项：每份新文档开头强制带 <code>title / updated / status / tags</code></td></tr>
                  <tr><td><strong>L3 冷区（硬盘原文库）</strong></td><td>全部 32 万字 Obsidian 原文、PDF 题库、历史复盘日志、完整网页源码</td><td><strong>无限容量，常驻占 0 Token</strong></td><td>需要时让 Agent 先查温区索引，再定向 <code>grep</code> / 读指定行号区间</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>预期收益</strong>：同样的个人知识库问答与多轮架构推导，单次输入 Token 压降 <strong>55%–70%</strong>，且再也不会出现“明明写过但模型视而不见”的漏读。</p>
          </div>
        </details>

        <details class="sim-card" open>
          <summary>模拟方案 S2｜政企售前读 20 份 PDF 标书 / 调研资料的「子 Agent 隔离瘦身方案」</summary>
          <div class="sim-body">
            <p><strong>模拟真实场景</strong>：你需要基于 20 份客户标书/技术规范书（合计 15 万字）写一份 B2B AI 解决方案架构与报价建议。</p>
            <ol>
              <li><strong>❌ 土办法（必翻车）</strong>：把 20 份 PDF 文本全塞进一个主窗口，上下文瞬间飙到 18 万 Token → 第 3 轮修改方案时每轮重算 18 万输入，花钱如流水还漏掉第 11 份里的安全合规硬指标。</li>
              <li><strong>✅ 上下文治理改法（4 步）</strong>：
                <ul>
                  <li><strong>第 1 步（代码预清洗）</strong>：先跑 Python/RAGFlow 脚本提取每份标书目录、评分表、否决项（★号条款），存为 20 个干净 Markdown；</li>
                  <li><strong>第 2 步（子 Agent 并行隔离）</strong>：每个子 Agent 只拿 2–3 份文档，强制按统一 JSON Schema 吐出「核心需求 / 否决红线 / 预算线索 / 原文页码」，写进 <code>extracted/</code>；</li>
                  <li><strong>第 3 步（主窗口高信噪比决策）</strong>：主窗口只读汇总后的 3,000 字结构化总表来搭方案骨架（固定系统提示词在前吃满 KV Cache）；</li>
                  <li><strong>第 4 步（按需回查原文）</strong>：仅当写到某一条具体技术应答时，按页码指针定向回读原文件那 30 行。</li>
                </ul>
              </li>
            </ol>
            <p><strong>前后账单对比</strong>：主窗口上下文从 <strong>180K 压至 18K</strong>，多轮修改总 Token 消耗直降 <strong>68%</strong>，关键★号条款漏检率从 ~25% 压至接近 <strong>0%</strong>。</p>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_FINOPS = """
    <!-- VIEW 7: TOKEN UNIT ECONOMICS DEEP DIVE -->
    <section class="view" id="v-finops">
      <div class="hero">
        <h1>07｜Token 单位经济学（AI FinOps）深度精讲</h1>
        <p class="lead"><strong>最直白的一句话</strong>：千万别只盯着“每百万 Token 降到 2 块钱”的牌面单价！做 AI 生意和省自己钱包，唯一要盯死的北极星指标只有一个：<strong>「办成 1 件真实业务结果（Cost Per Resolved Task）到底烧掉多少钱」</strong>。</p>
        <div class="meta-row">
          <span class="badge warn">三大核心方向 #2</span>
          <span class="badge ok">含可交互单任务算账器</span>
          <span class="badge info">DeepSeek / 百炼 / 方舟降本实证 + 2 套模拟方案</span>
        </div>
      </div>

      <div class="card">
        <h2>一、大白话讲透底层账本：为什么输出贵 3–5 倍？为什么单价跌了账单反涨？</h2>
        <div class="grid-3">
          <div class="box">
            <h4>1. Prefill（读题）= 餐厅批量切配</h4>
            <p>你把 1 万字文档发给模型，显卡能<strong>并行一口气算完</strong>（卡在算力）。而且只要开头内容不变，切好的菜（<strong>KV Cache</strong>）放冰箱缓存，下次直接复用，成本直降 <strong>50%–90%</strong>！</p>
          </div>
          <div class="box">
            <h4>2. Decode（写答案）= 厨师一道道现炒</h4>
            <p>模型吐答案只能<strong>一个字一个字串行蹦</strong>。每吐 1 个字都要把几百 GB 模型权重和缓存从显存搬一遍（卡在显存带宽），所以<strong>输出 Token 天然比输入贵 3–5 倍</strong>——让 AI 废话连篇就是在烧真金白银！</p>
          </div>
          <div class="box">
            <h4>3. 推理悖论（Inference Paradox）</h4>
            <p>牌面单价一年跌了一半，为什么很多企业 Agent 月账单反而翻了 3 倍？因为一个多步 Agent 跑 12 轮循环，每轮都把越滚越胖的历史重传一遍，再加上 20% 失败重试，总耗量涨了 <strong>8–10 倍</strong>！</p>
          </div>
        </div>
        <div class="callout warn">
          <strong>老板与架构师必背的 1 条核账公式：</strong><br>
          <code>单次任务真实成本 = Σ（每轮未命中输入 × 原价 + 缓存命中输入 × 折扣价 + 输出 × 高价） × (1 + 重试率) ÷ 一次成功率</code><br>
          <strong>核心顿悟</strong>：与其到处找便宜 10% 却老 502/降智的野鸡渠道，不如靠<strong>“提一次成功率 + 吃满缓存 + 砍掉废话输出 + 简单活分流小模型”</strong>直接省掉 60%–75%！
        </div>
      </div>

      <div class="card">
        <h2>二、动手算 10 秒：Token 单任务真实成本 &amp; 降本交互算账器</h2>
        <p class="lead">拖动滑块模拟真实 Agent 任务（基准按典型主力模型：输入 ¥10/百万、输出 ¥40/百万、缓存命中按 2 折、轻量模型按 1/8 价、夜间错峰按 5 折估算）：</p>
        <div class="calc-grid">
          <div class="calc-field">
            <label><span>每任务平均轮次（Turns）</span><span id="vTurns">8 轮</span></label>
            <input id="cTurns" type="range" min="1" max="20" value="8">
          </div>
          <div class="calc-field">
            <label><span>单轮平均输入（K Tokens）</span><span id="vIn">12 K</span></label>
            <input id="cIn" type="range" min="2" max="50" value="12">
          </div>
          <div class="calc-field">
            <label><span>单轮平均输出（K Tokens）</span><span id="vOut">1.2 K</span></label>
            <input id="cOut" type="range" min="2" max="40" value="12">
          </div>
          <div class="calc-field">
            <label><span>Prompt Cache 命中率</span><span id="vCache">70%</span></label>
            <input id="cCache" type="range" min="0" max="90" value="70">
          </div>
          <div class="calc-field">
            <label><span>简单步骤分流轻量模型</span><span id="vRoute">50%</span></label>
            <input id="cRoute" type="range" min="0" max="85" value="50">
          </div>
          <div class="calc-field">
            <label><span>离线夜间错峰比例（5 折）</span><span id="vOffpeak">40%</span></label>
            <input id="cOffpeak" type="range" min="0" max="100" value="40">
          </div>
        </div>
        <div class="kpi-row" id="calcResult">
          <div class="kpi"><div class="l">裸跑单任务成本（无优化）</div><div class="v" id="rBase">¥0.00</div><div class="s">按 15% 重试损耗计</div></div>
          <div class="kpi"><div class="l">FinOps 优化后单任务成本</div><div class="v" id="rOpt" style="color:var(--accent);">¥0.00</div><div class="s">缓存 + 路由 + 错峰叠加</div></div>
          <div class="kpi"><div class="l">综合降本幅度</div><div class="v" id="rSave" style="color:var(--accent);">0%</div><div class="s">不牺牲核心推理质量</div></div>
          <div class="kpi"><div class="l">月跑 10,000 次任务月省</div><div class="v" id="rMonth">¥0</div><div class="s">直接转化为毛利或预算安全边际</div></div>
        </div>
      </div>

      <div class="card">
        <h2>三、中文区一线大厂降本组合拳对照表（2026 实战验证）</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>降本杠杆</th><th>中文区标杆做法（真实出处）</th><th>适用场景</th><th>实测省钱幅度</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 上下文硬盘缓存</strong></td><td>DeepSeek 上下文硬盘缓存 + MLA 压缩 KV Cache；配合固定前缀与 Sticky 粘性路由</td><td>长系统提示词、多轮 Agent、固定 RAG 文档</td><td>输入成本直降 <strong>50%–90%</strong></td></tr>
              <tr><td><strong>2. 峰谷错峰 / Batch</strong></td><td>DeepSeek 官方 &amp; 阿里云百炼夜间/周末闲时 4–5 折自动结算；海外 OpenAI/Anthropic Batch API 5 折</td><td>每日复盘、批量翻译、电商商品打标、离线向量建库</td><td>直接腰斩 <strong>50%</strong></td></tr>
              <tr><td><strong>3. 大小模型分级路由</strong></td><td>网关层路由：70% 意图分类、字段提取、摘要走 Flash/轻量模型，30% 复杂决策走旗舰推理模型</td><td>客服分流、多 Bot 协作、信息采集清洗</td><td>综合账单降 <strong>45%–65%</strong></td></tr>
              <tr><td><strong>4. 确定性活归 0-Token 脚本</strong></td><td>日志抓取、数据核账、去重校验、定时空巡检全部先跑 Python 脚本，有真异常才唤醒 LLM</td><td>每日巡检、监控告警、表格统计、跨助手汇总</td><td>空转 Token 成本直降 <strong>90%+</strong></td></tr>
              <tr><td><strong>5. 输出硬帽与精简协议</strong></td><td>请求强制设 <code>max_tokens</code>；用精简 JSON 替代啰嗦客套散文，限制思考链无限发散</td><td>所有结构化 API 与多 Agent 内部接力</td><td>高价 Decode 成本压降 <strong>30%–50%</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>四、为你量身定制的 2 套 Token 经济学模拟方案（附量化账本）</h2>

        <details class="sim-card" open>
          <summary>模拟方案 S3｜多上游 AI 聚合网关「毛利保卫战与防亏算账方案」</summary>
          <div class="sim-body">
            <p><strong>脱敏原型</strong>：做多模型 API 聚合中转/企业 MaaS 时，最容易踩 3 个亏钱雷：① 同一模型乱轮询多个上游把缓存全砸穿，毛利被吃光；② 某个渠道倍率配错导致 0 计费白送；③ 客户脚本死循环一晚刷出异常高额账单。</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>治理动作</th><th>具体配置（直接可落地）</th><th>保护什么利润</th></tr></thead>
                <tbody>
                  <tr><td><strong>按租户/业务组独立算毛利</strong></td><td>每个客户分组显式绑定「上游进货单价 × 站内计费倍率」，严禁不同成本上游跨组混挂</td><td>杜绝高进低出隐性倒挂</td></tr>
                  <tr><td><strong>Sticky 粘性路由锁缓存</strong></td><td>同 API Key + 同对话前缀优先黏在同一上游节点（如 5 分钟内不漂移）</td><td>把上游真实缓存折扣吃进自家毛利</td></tr>
                  <tr><td><strong>异步队列切闲时通道</strong></td><td>对大客户非实时批处理接口单独走夜间闲时 5 折上游，报出比日间低 25% 报价仍赚 25% 差价</td><td>不做恶性价格战也能赢单</td></tr>
                  <tr><td><strong>单 Key 速率 + 日消费硬熔断</strong></td><td>超日预算 80% 告警、100% 自动拦截 + 异常单次输出暴涨告警</td><td>防客户代码死循环把中转站上游余额拖穿</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="sim-card" open>
          <summary>模拟方案 S4｜个人多 Bot 协作 + 跨境自动化「月账单瘦身 68% 改造模拟」</summary>
          <div class="sim-body">
            <p><strong>假设现状</strong>：每天跑 4 类自动化任务（服务器巡检、每日跨助手复盘汇总、跨境商品文案/选品、深度架构学习），若全部挂旗舰推理模型硬跑，模拟月开销约 <strong>¥620/月</strong>。</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>任务模块</th><th>改造前（全旗舰裸跑）</th><th>改造后（FinOps 分层方案）</th><th>模拟月费变化</th></tr></thead>
                <tbody>
                  <tr><td><strong>日常巡检与状态采集</strong></td><td>每小时唤醒模型查状态（大量“一切正常”空转）</td><td><strong>0-Token Python 脚本</strong>检测，仅真故障才唤醒模型</td><td>¥160 → <strong>¥12</strong>（-92%）</td></tr>
                  <tr><td><strong>每晚复盘与待办收集</strong></td><td>唤醒 7 个子 Bot 挨个汇报再汇总</td><td>本地脚本只读数据库/日志 0-Token 聚合，单模型 1 次出报告（走夜间错峰）</td><td>¥140 → <strong>¥28</strong>（-80%）</td></tr>
                  <tr><td><strong>跨境文案翻译与初筛</strong></td><td>全部走昂贵旗舰模型</td><td>轻量高性价比模型出初稿 + 规则脚本查违禁词 + 抽检精修</td><td>¥180 → <strong>¥52</strong>（-71%）</td></tr>
                  <tr><td><strong>深度架构思考与代码审查</strong></td><td>长对话拖到 80% 才清空，前缀乱变</td><td>保留旗舰模型保质量 + <strong>30% 自动压缩 + 固定前缀吃缓存</strong></td><td>¥140 → <strong>¥105</strong>（-25%）</td></tr>
                  <tr><td><strong>月度合计</strong></td><td><strong>¥620 / 月</strong></td><td><strong>¥197 / 月</strong>（核心质量零妥协）</td><td><strong>直省 68.2%</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_CYBER = """
    <!-- VIEW 8: AGENT CYBERNETICS & HARNESS DEEP DIVE -->
    <section class="view" id="v-cyber">
      <div class="hero">
        <h1>08｜Agent 控制论（Cybernetics &amp; Harness Engineering）深度精讲</h1>
        <p class="lead"><strong>最直白的一句话</strong>：大模型像一匹跑得极快但偶尔会受惊的野马，<strong>Harness（挽具/控制论工程）</strong>就是你给它套上的缰绳、赛道护栏和自动刹车器。它研究的核心问题只有一个：<strong>“怎么在一个充满不确定性和幻觉的环境里，不靠人眼累死累活逐行盯梢，也能让系统稳稳走到终点？”</strong></p>
        <div class="meta-row">
          <span class="badge purple">三大核心方向 #3</span>
          <span class="badge ok">含 SVG 闭环控制图 + 中文区大厂实践</span>
          <span class="badge warn">含 2 套贴身定制模拟方案（S5 / S6）</span>
        </div>
      </div>

      <div class="card">
        <h2>一、把 70 年控制论翻译成 4 句大白话（一听就拍大腿）</h2>
        <div class="grid-2">
          <div class="box">
            <h4>1. 维纳闭环负反馈（空调恒温器原理，1948）</h4>
            <p><strong>开环（新手用法）</strong>：发一句 Prompt → 祈祷它一次写对 → 看一眼顺眼就直接上线（极易静默翻车）。</p>
            <p><strong>闭环（工程用法）</strong>：产出 → 自动跑<strong>真实传感器</strong>（单测/浏览器截图/接口状态码/语法检查）拿到客观误差 → 把误差喂回 Agent 纠偏 → 直到误差归零。</p>
          </div>
          <div class="box">
            <h4>2. 艾什比必要多样性定律（人眼为什么必崩，1956）</h4>
            <p><strong>原话</strong>：“只有多样性才能吸收多样性。”</p>
            <p><strong>人话</strong>：AI 1 分钟能改 500 行代码、制造 100 种边缘情况；如果你靠<strong>肉眼逐行盯梢</strong>，人脑带宽远低于 AI 产出速度，你一定会漏看或累垮！唯一解法是<strong>升维到元层</strong>：人去造自动化安检门（Harness），让机器吸收 90% 日常波动，人只审 10% 不可逆高危动作。</p>
          </div>
          <div class="box">
            <h4>3. 斯塔福德·比尔 VSM（多 Agent 既放权又不失控）</h4>
            <p>大型组织不能事事请示 CEO，否则总控一定堵死。VSM 把系统分成「一线干活单元 + 日常协调 + 独立审计 + 顶层战略边界」：子 Agent 在明确边界内高度自治，只有突破红线或跨域冲突才上报总控。</p>
          </div>
          <div class="box">
            <h4>4. Anthropic Harness 减法原则（别把好马捆死）</h4>
            <p>老派工程师爱把流程焊死成 20 层死板 <code>if/else</code> 状态机，结果模型越变越强，死板流程反而捆住手脚。2026 最佳实践：<strong>锁死外部硬边界（权限/测试/验收/熔断），给中间繁琐编排做减法</strong>，让模型在安全赛道内自己找最优解。</p>
          </div>
        </div>

        <div class="diagram-frame">
          <svg viewBox="0 0 920 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Agent 闭环控制论与 Harness 架构图">
            <rect x="0" y="0" width="920" height="300" fill="var(--svg-bg)"/>
            <text x="24" y="32" fill="var(--svg-text)" font-size="16" font-weight="700">生产级 Agent 闭环控制环（Generator → 硬传感器/独立盲审 → 误差反馈 → 熔断/放行）</text>
            <text x="24" y="52" fill="var(--svg-muted)" font-size="12">软文字靠不住，靠外置 Harness（脚本/Hook/独立验证/预算锁）把黑箱不确定性压成确定性交付</text>

            <!-- Boxes -->
            <rect x="28" y="88" width="165" height="92" rx="11" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="2"/>
            <text x="110" y="122" text-anchor="middle" fill="var(--svg-text)" font-size="13.5" font-weight="700">1. 目标与硬边界</text>
            <text x="110" y="144" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">AGENTS.md / 验收清单</text>
            <text x="110" y="162" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">权限白名单 / 预算锁</text>

            <rect x="242" y="88" width="175" height="92" rx="11" fill="rgba(15,118,110,0.12)" stroke="#0f766e" stroke-width="2"/>
            <text x="329" y="122" text-anchor="middle" fill="var(--svg-text)" font-size="13.5" font-weight="700">2. 执行 Agent</text>
            <text x="329" y="144" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">（Generator 生成器）</text>
            <text x="329" y="162" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">写代码 / 查库 / 生成方案</text>

            <rect x="468" y="88" width="195" height="92" rx="11" fill="rgba(109,40,217,0.12)" stroke="#6d28d9" stroke-width="2"/>
            <text x="565" y="122" text-anchor="middle" fill="var(--svg-text)" font-size="13.5" font-weight="700">3. 硬传感器 &amp; 盲审</text>
            <text x="565" y="144" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">（Evaluator 校验器）</text>
            <text x="565" y="162" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">单测/Hook/真机截图核验</text>

            <rect x="714" y="88" width="178" height="92" rx="11" fill="rgba(180,83,9,0.13)" stroke="#b45309" stroke-width="2"/>
            <text x="803" y="122" text-anchor="middle" fill="var(--svg-text)" font-size="13.5" font-weight="700">4. 闸门与放行</text>
            <text x="803" y="144" text-anchor="middle" fill="var(--svg-muted)" font-size="11.5">可逆通过 → 自动交付</text>
            <text x="803" y="162" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700">高危/超限 → 人工接管</text>

            <!-- Forward arrows -->
            <line x1="193" y1="134" x2="234" y2="134" stroke="var(--svg-arrow)" stroke-width="2"/>
            <polygon points="234,129 242,134 234,139" fill="var(--svg-arrow)"/>
            <line x1="417" y1="134" x2="460" y2="134" stroke="var(--svg-arrow)" stroke-width="2"/>
            <polygon points="460,129 468,134 460,139" fill="var(--svg-arrow)"/>
            <line x1="663" y1="134" x2="706" y2="134" stroke="var(--svg-arrow)" stroke-width="2"/>
            <polygon points="706,129 714,134 706,139" fill="var(--svg-arrow)"/>

            <!-- Feedback loop -->
            <path d="M 565 180 L 565 242 L 329 242 L 329 188" fill="none" stroke="#be123c" stroke-width="2" stroke-dasharray="6 4"/>
            <polygon points="324,188 329,180 334,188" fill="#be123c"/>
            <rect x="358" y="226" width="180" height="30" rx="6" fill="var(--surface)" stroke="#be123c"/>
            <text x="448" y="245" text-anchor="middle" fill="#be123c" font-size="11.5" font-weight="700">未通过：误差回灌纠偏（限≤3轮）</text>
          </svg>
        </div>
      </div>

      <div class="card">
        <h2>二、中文区一线工程实践 &amp; 四级控制闸门设计表</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>实践来源（中文区 + 原厂）</th><th>核心做法</th><th>给你的直接启发</th></tr></thead>
            <tbody>
              <tr><td><strong>美团技术团队</strong>（大规模代码重构）</td><td>绝不把几十万行库裸抛给 Agent；先建标准化 Rule 库 + 重构 SOP + <strong>Pre-PR 自动化强校验</strong></td><td>先定规则与自动检查器，再放手让 Agent 批量干活</td></tr>
              <tr><td><strong>Thoughtworks 中国</strong>（Agentic 控制论）</td><td>把传统 CI/CD 升级为 <strong>Eval-driven 质量门禁</strong>，工程师从手写代码转为设计规则与测试护城河</td><td>用架构门禁替代人工肉眼 Code Review 琐碎细节</td></tr>
              <tr><td><strong>字节跳动生产平台</strong>（流控与熔断）</td><td>全链路埋点实时盯 Tool Call、重复报错与 Token 飙升，触线自动熔断或降级兜底</td><td>熔断逻辑必须写在 Agent 外面的代码里，绝不靠模型自觉停下</td></tr>
              <tr><td><strong>Anthropic &amp; 开源 Harness 四件套</strong></td><td><code>AGENTS.md</code>（机器可读导航）+ <code>init.sh</code>（环境校验）+ 自动测试闭环 + <code>progress.md</code>（跨窗口交接）</td><td>长任务不怕断流或换窗口，靠文件账本无损续跑</td></tr>
            </tbody>
          </table>
        </div>

        <h3>四级控制闸门对比（什么时候用软约束，什么时候必须上硬拦截？）</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>控制等级</th><th>实现手段</th><th>可靠性</th><th>适用场景</th></tr></thead>
            <tbody>
              <tr><td><strong>L1 软约束</strong></td><td>Prompt / Skill 文字说明</td><td>~75%（长对话易忘）</td><td>文风、格式偏好、思考框架等容错高的指导</td></tr>
              <tr><td><strong>L2 代码/Hook 硬拦截</strong></td><td>Linter、JSON Schema、正则脱敏、只读账号、步数/预算锁</td><td><strong>100% 确定</strong></td><td>重复出错 2 次的规范、禁泄密钥、防删库、防死循环</td></tr>
              <tr><td><strong>L3 独立盲审（Evaluator）</strong></td><td>新开空白上下文验收 Agent，不给推导过程直接真机/跑测查验</td><td>极高（破除自恋偏见）</td><td>网页/代码大改、客户交付方案、出版级文档</td></tr>
              <tr><td><strong>L4 人工高危闸门</strong></td><td>暂停执行、列明影响与回滚点，等人类确认</td><td>终极底线</td><td>对外发送、付款、改价、删生产数据、改团队权限</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、为你量身定制的 2 套 Agent 控制论模拟方案</h2>

        <details class="sim-card" open>
          <summary>模拟方案 S5｜个人多 Bot 数字团队「闭环 Harness 控制论升级蓝图」</summary>
          <div class="sim-body">
            <p><strong>贴合你的现有底座</strong>：你已经有了「总控路由 + 专职执行 Bot + 独立黑盒验收助手 + 消融实验」的极佳雏形。用控制论视角补齐最后 4 颗螺丝，就能把人工盯梢时间再砍 70%：</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>控制论要素</th><th>你已有的好基础</th><th>补齐动作（本周可落地）</th></tr></thead>
                <tbody>
                  <tr><td><strong>规则导航层（Sensor Baseline）</strong></td><td>统一 <code>SOUL.md</code>（极简红线）+ 按领域 Skill</td><td>每个关键 Skill 补齐<strong>「显性停止点 + 反例黑名单 + 失败兜底」</strong>，消灭模糊指令</td></tr>
                  <tr><td><strong>硬熔断层（Circuit Breaker）</strong></td><td>不无限重试的口头规矩</td><td>所有自动化脚本内置<strong>超时上限 + 连续失败 2 次自动暂停告警</strong>，绝不静音死循环</td></tr>
                  <tr><td><strong>写验分离层（Evaluator）</strong></td><td>独立验收助手（只验不改、新上下文真机截图）</td><td>凡对外发布/网页重构/生产脚本，一律强制走「修改 → 验收助手出阻断清单 → 整改复验 → 通过签字」闭环</td></tr>
                  <tr><td><strong>负反馈进化层（Evolution）</strong></td><td>每晚复盘 + 消融实验</td><td>同一纠正出现第 2 次 → 固化进对应 Skill；每季度做 1 次消融测试，删掉 0 收益废规则</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>

        <details class="sim-card" open>
          <summary>模拟方案 S6｜生产运维 &amp; 电商自动改价/上架「五级防事故控制论方案」</summary>
          <div class="sim-body">
            <p><strong>真实高危痛点</strong>：让 AI 碰生产 VPS 反代配置、数据库、或跨境店铺批量改价/下架，最怕 AI 自信地改错一行导致全站 502 或标错 $0.99 被薅秃。</p>
            <ol>
              <li><strong>第 1 关：只读探测（先摸清现状）</strong>——强制先读当前配置文件/线上状态并留痕，禁止盲改。</li>
              <li><strong>第 2 关：变更前快照（必留退路）</strong>——自动备份旧配置到带时间戳的恢复点，并提前写出验证过的一键回滚命令。</li>
              <li><strong>第 3 关：沙箱/小样预演（先测 1%）</strong>——Nginx 先跑 <code>nginx -t</code>，批量调价先出 3 个 SKU 对比表，不直接全量覆盖。</li>
              <li><strong>第 4 关：人工不可逆闸门（二八法则）</strong>——涉及对外生效、资金或删数据，列清「改什么、影响谁、怎么回滚」，获确认后再执行。</li>
              <li><strong>第 5 关：独立探针验真（打破幻觉）</strong>——改完不信“命令返回 0”，必须由独立 HTTP/浏览器探针拉真实页面、核验状态码与核心业务表单可用，异常超阈值自动触发回滚。</li>
            </ol>
          </div>
        </details>
      </div>
    </section>
"""
