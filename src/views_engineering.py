# -*- coding: utf-8 -*-

VIEW_API = """
    <!-- VIEW 2: API ARCHITECTURE, GATEWAY & COMPLIANCE -->
    <section class="view" id="v-api">
      <div class="hero">
        <h1>02｜大模型 API 架构、网关运维与隐私合规</h1>
        <p class="lead">整合原有 6.9 万字 Token 架构/中转站/合规深度笔记 + 中文区主流 AI 网关（Higress / New-API）与头部云厂（阿里云百炼 / 火山引擎方舟 / DeepSeek）生产实践，一次讲透性能、风控、合规与高可用架构。</p>
        <div class="meta-row">
          <span class="badge info">L2 → L3 进阶冲刺</span>
          <span class="badge ok">已融入中文区网关 &amp; 云厂实战</span>
          <span class="badge warn">含 15 分钟应急 SOP + 定制模拟方案</span>
        </div>
      </div>

      <div class="card">
        <h2>一、必须吃透的 6 个 API 性能与并发指标（大白话 + 排障口径）</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>指标</th><th>大白话含义</th><th>卡在哪 / 正常参考线</th><th>线上排障怎么调</th></tr></thead>
            <tbody>
              <tr><td><strong>TTFT</strong></td><td>首字延迟：发出去到蹦出第 1 个字等了多久</td><td>卡在 Prefill 算力；实时对话通常要求 <strong>&lt;1.5s</strong></td><td>开启 Prompt Cache、压减无用系统提示词、切近源节点</td></tr>
              <tr><td><strong>TPOT / TPS</strong></td><td>字间耗时 / 每秒吐多少字</td><td>卡在 GPU 显存带宽（Decode）；交互流式期望 <strong>≥30–50 tok/s</strong></td><td>用流式 SSE 改善体感，非复杂推理换 Flash/轻量模型</td></tr>
              <tr><td><strong>P50 / P95 / P99</strong></td><td>中位耗时与长尾耗时（95%/99% 请求不慢于此）</td><td>平均值极易被 5% 极慢请求掩盖；<strong>SLA 只认 P95/P99</strong></td><td>查上游拥堵、重型长文本混跑、超时重试叠加</td></tr>
              <tr><td><strong>RPM / TPM</strong></td><td>每分钟请求数 / 每分钟 Token 配额上限</td><td>撞墙立刻返 <code>HTTP 429</code></td><td>多上游通道池、指数退避重试、核心与测试业务分池隔离</td></tr>
              <tr><td><strong>SSE 流式</strong></td><td>像打字机一边算一边推给前端</td><td>怕长连接被反代缓冲或半路超时断连</td><td>Nginx/Higress 关 <code>proxy_buffering</code>，配首包与心跳超时</td></tr>
              <tr><td><strong>Cache Hit Rate</strong></td><td>缓存命中率（<code>cache_read / total_input</code>）</td><td>优秀生产配置可达 <strong>60%–85%+</strong></td><td>静态规则锁死在开头 + 网关配 <strong>Sticky 粘性路由</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>二、中文区一线 AI 网关 &amp; MaaS 平台生产选型对照表</h2>
        <p class="lead">生产环境绝不让业务代码直接硬编码某个厂商的 Key——中间必须插一层统一网关做路由、限额、脱敏和容灾。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>平台 / 工具</th><th>中文区定位</th><th>核心强项（实测口碑）</th><th>最适合谁 / 避坑点</th></tr></thead>
            <tbody>
              <tr><td><strong>New-API / One-API</strong></td><td>开源聚合分发网关</td><td>开箱兼容 OpenAI/Anthropic/Gemini 格式、按分组隔离渠道、按令牌限额、多上游自动重试切换</td><td>个人/中小企业自建聚合网关首选；高并发下需配合前置反代与数据库调优</td></tr>
              <tr><td><strong>Higress（阿里开源）</strong></td><td>云原生 AI 网关（Envoy 底座）</td><td>大并发 SSE 极低延迟、原生支持 AI 路由、Token 级限流、敏感词/PII 插件拦截</td><td>中大型企业/金融政企生产入口；学习曲线高于 New-API</td></tr>
              <tr><td><strong>LiteLLM / Portkey</strong></td><td>海外/多云开源与商软网关</td><td>多云协议转换全、预算熔断细、与 Langfuse 可观测无缝衔接</td><td>出海业务与多区域合规路由首选</td></tr>
              <tr><td><strong>DeepSeek 官方</strong></td><td>高性价比推理原厂</td><td>MLA 压缩 KV Cache + <strong>上下文硬盘缓存</strong>（命中省 80%–90%）+ <strong>夜间闲时错峰优惠</strong></td><td>高峰期偶尔并发紧张，生产务必配阿里云百炼/火山方舟作备路</td></tr>
              <tr><td><strong>阿里云百炼</strong></td><td>企业级 MaaS 平台</td><td>打通阿里云 RAM 权限与统一财务发票，同步支持 DeepSeek 闲忙时自动结算与企业合规</td><td>已上阿里云、重视财务开票与子账号权限的企业</td></tr>
              <tr><td><strong>火山引擎方舟</strong></td><td>高并发推理 MaaS 平台</td><td>经豆包万亿 Token 级并发锤炼，吞吐极稳，提供 Coding/Agent 长效资源包与专属实例</td><td>高并发、追求极低抖动与包年/包月锁价团队</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、上游渠道风控、纯真度探针与 15 分钟应急 SOP</h2>
        <div class="grid-2">
          <div class="box">
            <h4>怎么抓出“偷换/降智模型”的野鸡渠道？（纯真度探针）</h4>
            <ul>
              <li><strong>目录与延迟</strong>：测 <code>/v1/models</code>、流式 <code>TTFT</code>、总耗时与原生 <code>/v1/messages</code> 协议；</li>
              <li><strong>精确字符计数</strong>：如问 <code>eleemosynary</code> 中 <code>e</code> 的个数与 1-based 位置（3 个，<code>[1,3,4]</code>）；</li>
              <li><strong>确定性算术 + 严格 JSON</strong>：检验推理准确率与 Schema 遵循度，杜绝小模型套壳冒充旗舰。</li>
            </ul>
          </div>
          <div class="box">
            <h4>主力渠道突发 502 / 429 / 涨价：15 分钟应急 SOP</h4>
            <ol>
              <li><strong>0–2 分钟（止血）</strong>：网关切换预热备路（百炼/方舟/官方直连），不让前端改一行代码；</li>
              <li><strong>2–6 分钟（定性）</strong>：区分是网络出口抖动、参数校验 400、限流 429 还是推理挂起超时；</li>
              <li><strong>6–12 分钟（隔离）</strong>：暂停非核心批处理流量，保核心客户组配额与粘性缓存；</li>
              <li><strong>12–15 分钟（复盘留证）</strong>：记录回滚点、错误码与损失区间，严禁无验收冲动跨组开放未测渠道。</li>
            </ol>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>四、隐私合规硬核课：PII 脱敏与 ZDR（零数据留存）四大云厂暗坑</h2>
        <div class="grid-2">
          <div class="box">
            <h4>PII（个人可识别信息，非 PI）网关脱敏</h4>
            <p><strong>直接标识符</strong>：姓名、身份证、手机号、邮箱、银行卡号。</p>
            <p><strong>准标识符</strong>：出生日期 + 邮编 + 岗位，拼在一起仍能反推出具体个人。</p>
            <p><strong>网关做法</strong>：数据出网前在本地网关用正则 + 轻量 NER（如 Presidio）替换为 <code>[PERSON_1]</code>，模型返回后再自动还原。</p>
          </div>
          <div class="box">
            <h4>ZDR（零数据留存，非 CDR）的真实边界</h4>
            <p><strong>常见误区</strong>：普通商用 API 承诺“不用于训练”，但默认仍落盘正文 <strong>30–90 天</strong>做防滥用审计！过政企/出海法务关必须单独开启 ZDR。</p>
            <p><strong>绝不留存</strong>：Prompt 原文、输出正文、附件、人工复核队列。</p>
            <p><strong>必然留存</strong>：<code>request_id</code>、时间戳、模型名、Token 数、状态码、延迟等计费元数据。</p>
          </div>
        </div>
        <div class="callout warn">
          <strong>四大主流云平台 ZDR 配置暗坑（面试/售前必背）：</strong><br>
          · <strong>OpenAI</strong>：需申请 Org 级 ZDR 审批；有状态文件/向量库需独立管控。<br>
          · <strong>Anthropic</strong>：签署组织级 ZDR 时需核对部分前沿模型是否存在默认 30 天安全例外。<br>
          · <strong>AWS Bedrock</strong>：默认关闭调用日志 + 账号级留存设 <code>none</code>，最受企业法务青睐。<br>
          · <strong>Google Vertex AI</strong>：必须显式关闭隐式缓存（<code>disableCache: true</code>）防 24 小时落盘；开启联网搜索 Grounding 会触发 30 天留存。
        </div>

        <details class="sim-card" open>
          <summary>定制模拟方案｜多上游 AI 聚合网关高可用 + 错峰省钱 + ZDR 合规架构</summary>
          <div class="sim-body">
            <p><strong>业务背景（贴合自建聚合网关经验）</strong>：前端需要同时支持内部 Agent、跨境自动化脚本与对外企业客户调用多款旗舰/开源模型，要求不宕机、毛利不被吃光、核心客户数据不出合规红线。</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>架构分层</th><th>具体选型与配置</th><th>防什么坑</th></tr></thead>
                <tbody>
                  <tr><td><strong>入口网关层</strong></td><td>Higress / Nginx 反代（关 SSE 缓冲）+ New-API 统一协议分发</td><td>前端零改代码无感切上游；高并发流式不断连</td></tr>
                  <tr><td><strong>渠道分组隔离</strong></td><td>拆成「企业合规组（纯 ZDR 官方直连）」「生产高稳组（主备双云）」「离线省钱组（夜间错峰）」</td><td>绝不把廉价/高波动渠道与高优客户混用，防连坐 502</td></tr>
                  <tr><td><strong>缓存与路由层</strong></td><td>同会话开启 <strong>Sticky 粘性路由</strong> + 固定 System Prompt 前缀</td><td>避免轮询飘到不同上游节点把 Prompt Cache 全砸穿</td></tr>
                  <tr><td><strong>巡检与止损层</strong></td><td>只读脚本定期跑纯真度探针 + 单令牌日消费硬上限熔断</td><td>早于客户发现上游降智/挂起；防死循环一晚刷空余额</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_RAG = """
    <!-- VIEW 3: RAG, TEXT-TO-SQL & POC -->
    <section class="view" id="v-rag">
      <div class="hero">
        <h1>03｜RAG 非结构化清洗、Text-to-SQL 与企业 PoC 验收</h1>
        <p class="lead">彻底补齐此前空白的核心企业落地板块！结合中文区标杆开源与大厂实战（RAGFlow DeepDoc、阿里云百炼、Dify、美团 NL→MQL→SQL 语义层架构），把最容易“Demo 惊艳、上线翻车”的三件事拆成可签字的硬标准。</p>
        <div class="meta-row">
          <span class="badge ok">全新补齐核心板块</span>
          <span class="badge info">RAGFlow / 百炼 / Dify / 美团实战</span>
          <span class="badge warn">含 14 天 PoC 验收红线表 + 模拟方案 S8</span>
        </div>
      </div>

      <div class="card">
        <h2>一、中文企业级 RAG 最佳实践：为什么 80% 的 RAG 死在“数据清洗”？</h2>
        <p class="lead"><strong>大白话本质</strong>：RAG 不是“把 PDF 丢进向量库就完了”——垃圾进（Garbage In），幻觉出（Hallucination Out）。中文文档最难啃的是<strong>跨页表格、双栏扫描件、红头文件条款层级与过期版本</strong>。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>中文区主流方案</th><th>最擅长的场景</th><th>核心亮点（一线实测）</th><th>选型提醒</th></tr></thead>
            <tbody>
              <tr><td><strong>RAGFlow（DeepDoc）</strong></td><td>复杂排版 PDF、财报、标书、制造图纸、多栏扫描件</td><td>深度版面分析能完整还原合并单元格表格，带精确原文高亮引用溯源</td><td>对私有化部署、高精准文档问答口碑极佳；解析耗时略高，适合离线建库</td></tr>
              <tr><td><strong>阿里云百炼 Knowledge Studio</strong></td><td>企业多知识库聚合、快速上线、云上合规</td><td>毫秒级向量 + 关键词融合检索，内置全模态解析与全链路可观测</td><td>适合已用阿里云生态、不想自维护向量集群的企业</td></tr>
              <tr><td><strong>Dify</strong></td><td>轻量级业务知识库 + 可视化工作流编排</td><td>上手最快、工作流节点丰富、社区插件全，适合快速出原型</td><td>遇到极端复杂 PDF 表格时，建议前置接入 MinerU / Docling / RAGFlow 清洗</td></tr>
            </tbody>
          </table>
        </div>
        <div class="grid-3">
          <div class="box">
            <h4>1. 解析与切片铁律</h4>
            <p>PDF 表格转完整 Markdown；合同/制度按章节条款层级切分并附带父标题上下文（Parent-Child Chunking），绝不按死字数从表格中间腰斩。</p>
          </div>
          <div class="box">
            <h4>2. 混合检索 + 重排标准流水线</h4>
            <p>稠密向量（懂语义）+ BM25 稀疏检索（抓精确型号/编码）双路各召回 Top-50 → <strong>RRF 融合</strong> → <strong>Cross-Encoder Rerank</strong> 精排 Top-5 喂给 LLM。</p>
          </div>
          <div class="box">
            <h4>3. 元数据过滤 + RBAC 权限红线</h4>
            <p>每份切片打上 <code>部门/密级/生效日期/版本号</code> 标签；检索前先做<strong>权限前置过滤（Pre-filtering）</strong>，绝不能先搜出高密文档再靠提示词让模型闭嘴。</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>二、Text-to-SQL 对接数仓：为什么“让大模型直接写 SQL”死路一条？</h2>
        <p class="lead"><strong>美团等中文区大厂数据智能团队的血泪共识</strong>：直接让大模型写物理 SQL 连生产库，必然栽在三个坑——① 同名不同义（财务和运营对“毛利”算法不同）；② 几十张宽表塞进 Prompt 瞎编字段；③ 一句无 <code>LIMIT</code> 的全表 <code>JOIN</code> 直接把库打挂。</p>
        <div class="callout info">
          <strong>工业界破局架构：<code>NL（自然语言）→ Schema Linking → MQL（指标语义层 JSON）→ 编译器翻译标准 SQL → 5 层只读沙箱执行 → 报错自纠错</code></strong><br>
          大白话：别让大模型自己去翻厨房所有调料乱炒，只让它填一张<strong>标准点菜单（MQL JSON：查哪个标准指标、按哪个维度、哪段日期）</strong>，由确定的代码编译器翻译成绝对安全、口径唯一的 SQL！
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>安全与准确防线</th><th>具体落地做法</th><th>拦住什么事故</th></tr></thead>
            <tbody>
              <tr><td><strong>防线 1：Schema Linking</strong></td><td>先用 RAG 检索最相关的 Top-5 表结构、字段注释与同义词业务字典</td><td>防模型对着 100 张表瞎猜字段名</td></tr>
              <tr><td><strong>防线 2：MQL 指标语义层</strong></td><td>把“净毛利/复购率/退货率”固化成唯一指标 ID，模型只输出受 JSON Schema 校验的 MQL</td><td>彻底解决同一问题问两次口径打架</td></tr>
              <tr><td><strong>防线 3：只读账号 + 静态拦截</strong></td><td>数据库仅给 <code>SELECT</code> 只读视图权限，代码拦截一切 <code>DROP/DELETE/UPDATE/ALTER</code></td><td>物理杜绝删库或篡改数据</td></tr>
              <tr><td><strong>防线 4：行列级权限与资源帽</strong></td><td>中间件自动注入 <code>WHERE tenant_id/dept_id = ?</code>，强加 <code>LIMIT 500</code> 与 10 秒超时强杀</td><td>防止越权查别部门数据或慢查询拖垮数仓</td></tr>
              <tr><td><strong>防线 5：报错自纠错（限 2 轮）</strong></td><td>若 SQL 语法报错，把数据库原始 Error 拼回上下文限最多自修 2 轮，仍失败转人工提示</td><td>把“一次写错就崩”的可用率从 65% 拉升到 90%+</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、企业级 PoC（概念验证）14 天量化验收标准表</h2>
        <p class="lead">做 AI 售前/FDE 最怕“客户口头觉得还行，签单时扯皮”。动工前必须和业务方先签下面这张<strong>可量化的 PoC 验收表</strong>：</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>验收维度</th><th>❌ 伪验收（必返工）</th><th>✅ 出版级量化红线（写进 PoC 协议）</th></tr></thead>
            <tbody>
              <tr><td><strong>测试样本集</strong></td><td>拿 3 份干净纯文本演示</td><td>至少 <strong>50 条脱敏真实业务题</strong>，其中 ≥30% 含跨页表格、扫描 PDF 或口语化追问</td></tr>
              <tr><td><strong>RAG 检索召回</strong></td><td>只看最终生成的回答顺不顺</td><td>拆分验：文档解析准确率 ≥95% → Top-5 召回命中率 <strong>≥88%</strong> → 忠实度（无瞎编）≥95%</td></tr>
              <tr><td><strong>Text-to-SQL 准确</strong></td><td>跑通 2 条简单单表查询</td><td>核心指标口径一致率 <strong>100%</strong>、复杂多表可执行率 ≥90%、越权与写操作拦截率 <strong>100%</strong></td></tr>
              <tr><td><strong>性能与成本</strong></td><td>不测并发也不算账</td><td>P95 延迟满足业务体感（如问答 &lt;4s）、给出单次任务真实 Token 成本预估</td></tr>
              <tr><td><strong>业务省时基线</strong></td><td>宣称“大幅提效”</td><td>对比上线前人工耗时（如查单/做日报 60 分钟 → 压至 10 分钟内）与人工抽检满意度</td></tr>
            </tbody>
          </table>
        </div>

        <details class="sim-card" open>
          <summary>定制模拟方案 S8｜跨境电商/企业制度知识库 + 经营报表问数 14 天 PoC 落地方案</summary>
          <div class="sim-body">
            <p><strong>适用场景</strong>：你同时具备 B2B 政企售前 POC 经验与跨境电商经营体感。假设某 50 人跨境/制造企业希望 2 周内跑通“售后制度问答 + 老板自然语言查各站点退款率/毛利”。</p>
            <ul>
              <li><strong>Day 1–3（摸底与建表）</strong>：拿 30 份真实制度 PDF（含退换货表格）+ 脱敏订单宽表，定死 10 个核心经营指标口径与 50 题黄金评测集。</li>
              <li><strong>Day 4–7（双轨搭基座）</strong>：知识库走 RAGFlow/百炼做表格解析 + 混合检索 + 生效日期过滤；问数走只读视图 + MQL 指标层 + 5 层 SQL 安全沙箱。</li>
              <li><strong>Day 8–11（接评测与调优）</strong>：跑 50 题自动化回归，专门修掉“查错旧版制度”和“口径歧义”的 Bad Case，补齐无证据明确拒答话术。</li>
              <li><strong>Day 12–14（交付验收）</strong>：对着量化验收表逐项现场演示（含故意输入越权查询、删表注入、跨页表格提问），拿到业务负责人签字进入正式采购。</li>
            </ul>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_MULTI = """
    <!-- VIEW 4: MULTI-AGENT COLLABORATION -->
    <section class="view" id="v-multi">
      <div class="hero">
        <h1>04｜Multi-Agent 协作编排与中文区一线框架实战</h1>
        <p class="lead">剥开玄学外壳：单 Agent = 一个 <code>while</code> 循环；Multi-Agent = 把单体应用拆成微服务（独立上下文 + 共享精简 State + 外置熔断）。融合 14.3 万字个人多 Bot/电商 Skill 实战 + 阿里 AgentScope 2.0 / 字节 Coze / Datawhale 开源经验。</p>
        <div class="meta-row">
          <span class="badge warn">核心架构精讲</span>
          <span class="badge info">含交互式 4 步 ReAct 模拟器</span>
          <span class="badge ok">含跨境 4-Agent 模拟方案 S7</span>
        </div>
      </div>

      <div class="card">
        <h2>一、先看透单 Agent 底层：点击 4 步模拟器，打破“黑盒神话”</h2>
        <p class="lead">大模型自己既没有网络也没有数据库权限，真正干活的是外层代码写死的一个循环：</p>
        <div class="step-btns" id="loopBtns">
          <button class="step-btn active" data-s="0" type="button">1. 发 messages[] 给 LLM</button>
          <button class="step-btn" data-s="1" type="button">2. LLM 吐 tool_call</button>
          <button class="step-btn" data-s="2" type="button">3. 后端查库塞回结果</button>
          <button class="step-btn" data-s="3" type="button">4. 再发 LLM 得终答</button>
        </div>
        <div class="box" id="loopOut"></div>
      </div>

      <div class="card">
        <h2>二、什么时候该拆 Multi-Agent？什么时候千万别拆？</h2>
        <div class="callout warn">
          <strong>中文区一线大厂 2026 核心共识：「Workflow（确定性工作流）为主，Agent 为辅」</strong><br>
          如果单 Agent + 清晰工具 + 传统代码脚本就能稳稳搞定，硬拆 Multi-Agent 只会白白多烧 <strong>3–5 倍 Token</strong>、叠加网络延迟、还多出一堆互相甩锅的排障成本！
        </div>
        <div class="grid-2">
          <div class="box">
            <h4>必须拆分的 3 个物理触发信号</h4>
            <ol>
              <li><strong>Context Rot（上下文腐烂）</strong>：单任务跑十几轮，历史噪音淹没开头指令；</li>
              <li><strong>Tool 过载（&gt;15 个跨领域工具）</strong>：菜单太长导致模型选错工具或填错参数；</li>
              <li><strong>角色利益冲突</strong>：同一窗口既写方案又验收，模型会顺着上文自我合理化放水（必须独立盲审）。</li>
            </ol>
          </div>
          <div class="box">
            <h4>Agent 间传参防烧钱铁律（Typed State）</h4>
            <ul>
              <li><strong>严禁全量转发聊天记录</strong>：A 聊了 2 万字千万别整坨扔给 B；</li>
              <li><strong>只传强类型精简 JSON + 文件路径指针</strong>：像微服务接力棒，A 只交 10 行结构化结论与工件路径；</li>
              <li><strong>必配三道外置熔断</strong>：<code>max_turns</code> 步数锁 + <code>cost_budget</code> 费用锁 + 连续报错 2 次转人工。</li>
            </ul>
          </div>
        </div>

        <h3>4 种生产级协作拓扑选型对比表</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>拓扑模式</th><th>大白话类比</th><th>确定性 / 成本</th><th>最适合的业务场景</th></tr></thead>
            <tbody>
              <tr><td><strong>1. 流水线（Pipeline）</strong></td><td>工厂装配线：A 干完固定交 B，B 交 C</td><td><strong>确定性最高 · 最省钱</strong></td><td>跨境商品上架、日报生成、批量内容洗稿出图</td></tr>
              <tr><td><strong>2. 主管-工人（Supervisor）</strong></td><td>总管拆单派活，专职干完交 3 行汇报</td><td>中 · 灵活度高</td><td>个人数字总管、跨部门综合任务、复杂调研汇总</td></tr>
              <tr><td><strong>3. 路由移交（Handoff）</strong></td><td>医院前台分诊，直接把病人转专科医生</td><td>高 · 省主窗口</td><td>售前/售后/财务多入口客服，减少单窗工具数量</td></tr>
              <tr><td><strong>4. 生成-独立盲审（Critic）</strong></td><td>研发写代码，独立 QA 不看推导过程直接测</td><td>略增成本 · <strong>质量跃升</strong></td><td>网页/代码上线前验收、合同审核、高危配置变更</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、中文区主流 Multi-Agent 框架与学习资源对照表</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>框架 / 资料</th><th>出品方</th><th>核心特色</th><th>推荐怎么用</th></tr></thead>
            <tbody>
              <tr><td><strong>AgentScope 2.0</strong></td><td>阿里巴巴通义实验室</td><td>Brain-Hands 架构，主打 <strong>Durable 长时任务检查点恢复</strong>与云原生高并发多智能体</td><td>需要跑十几分钟以上的长周期异步多 Agent 任务时重点借鉴</td></tr>
              <tr><td><strong>扣子（Coze）</strong></td><td>字节跳动</td><td>低代码可视化编排 + 丰富插件 + 配套罗盘评测</td><td>业务部门快速验证多 Bot 协作原型与渠道分发</td></tr>
              <tr><td><strong>LangGraph</strong></td><td>LangChain 生态</td><td>基于显式状态机（StateGraph）精确控制环路、分支、人工断点与持久化</td><td>代码可控性极高，适合做严格的生产级 Workflow+Agent 混合编排</td></tr>
              <tr><td><strong>Hello-Agents / How-Agentic</strong></td><td>Datawhale 中文开源社区</td><td>不用黑盒框架，用原生 Python 从零带你手写 ReAct、记忆、MCP 与多 Agent</td><td><strong>最适合你补齐底层代码直觉</strong>，彻底告别“只会拖节点不懂原理”</td></tr>
            </tbody>
          </table>
        </div>

        <details class="sim-card" open>
          <summary>定制模拟方案 S7｜跨境电商“选品→多语文案→出图→独立盲审上架”4-Agent 流水线</summary>
          <div class="sim-body">
            <p><strong>脱敏原型</strong>：整合你已有的电商 Skill 资料库与主/监督 Agent 经验，把原本靠一个窗口折腾 60 分钟的跨境上品全流程拆成 <strong>Pipeline + 独立盲审</strong> 混合拓扑：</p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>节点角色</th><th>输入（精简 State）</th><th>只允许调的工具</th><th>输出工件（写盘交接）</th><th>硬熔断规则</th></tr></thead>
                <tbody>
                  <tr><td><strong>Node 1：选品与主档专员</strong></td><td>货源链接 + 目标站点</td><td>抓取脚本 + 利润核算 Python（禁模型心算）</td><td><code>product_master.json</code>（SKU/尺寸/净毛利）</td><td>毛利率 &lt; 阈值直接终止，不进下一步</td></tr>
                  <tr><td><strong>Node 2：多语文案专员</strong></td><td>仅读 <code>product_master.json</code></td><td>违禁词正则检查 + 模板 Skill</td><td><code>listing_copy.json</code>（英/西标题+5 卖点）</td><td>命中平台侵权/违禁词最多自修 2 次</td></tr>
                  <tr><td><strong>Node 3：商品出图专员</strong></td><td>主图素材 + 卖点摘要</td><td>出图 API（先出 2 张小样预览再放量）</td><td><code>images/</code> 目录路径列表</td><td>单品生图费用上限封顶，超时不无限重试</td></tr>
                  <tr><td><strong>Node 4：独立盲审验收员</strong></td><td>仅看最终主档 + 文案 + 预览图（<strong>不看前 3 步聊天</strong>）</td><td>Schema 校验 + 价格/尺码一致性脚本</td><td><code>qa_verdict.json</code>（通过 / 退回修改项）</td><td>涉及正式上架与改价：<strong>强制暂停等人工点确认</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_EVAL = """
    <!-- VIEW 5: AGENT EVALS & OBSERVABILITY -->
    <section class="view" id="v-eval">
      <div class="hero">
        <h1>05｜Agent 评测（Evals）与可观测性（Observability）</h1>
        <p class="lead">传统程序报错有行号，Agent 最可怕的是返回 <code>HTTP 200</code> 却悄悄调错工具或瞎编答案（静默失败）。融合你的模型纯真度探针、消融实验与独立盲审经验 + 中文区标杆（字节扣子罗盘 Coze Loop / Langfuse / 阿里云百炼 / Ragas）。</p>
        <div class="meta-row">
          <span class="badge warn">生产防翻车核心</span>
          <span class="badge info">含交互式 Trace/Span 排障探针</span>
          <span class="badge ok">含 50 题 Golden Set 模拟方案</span>
        </div>
      </div>

      <div class="card">
        <h2>一、30 秒看懂黑匣子：点击左侧 Trace 树，抓出“HTTP 200 幻觉”</h2>
        <p class="lead"><strong>工程类比</strong>：可观测性 = 飞机的黑匣子（Trace 是整趟航班，Span 是起飞/巡航/降落每个节点）；评测 = 驾校标准考场（每次改 Prompt 前必跑同一套考题防退化）。</p>
        <div class="trace-grid">
          <div>
            <button class="span-btn active" data-sp="root" type="button">Trace Root · tr_8921（HTTP 200 · 👎 差评）</button>
            <button class="span-btn child" data-sp="s1" type="button">├─ Span 1 · Retrieval 检索 SOP（210ms）</button>
            <button class="span-btn child" data-sp="s2" type="button">├─ Span 2 · LLM 选工具（单号去横杠 ⚠️）</button>
            <button class="span-btn child" data-sp="s3" type="button">├─ Span 3 · Tool 查订单（返回空 []）</button>
            <button class="span-btn child" data-sp="s4" type="button">└─ Span 4 · LLM 生成终答（编造明天发 ❌）</button>
          </div>
          <div class="box">
            <h4 id="spTitle"></h4>
            <p id="spDesc"></p>
            <pre id="spCode"></pre>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>二、三层评测漏斗（80 / 15 / 5）+ 裁判防 3 偏见</h2>
        <div class="grid-3">
          <div class="box">
            <h4>第一层（80%）：代码确定性断言</h4>
            <p><strong>0 Token、100% 稳定</strong>：JSON Schema 合法、SQL 可跑、必调工具命中、无敏感词、延迟与费用未超红线。能用代码判的绝不花钱叫模型判！</p>
          </div>
          <div class="box">
            <h4>第二层（15%）：LLM-as-a-Judge</h4>
            <p>给强裁判模型写 <strong>0/1 细粒度清单（Rubric）</strong> 判忠实度（Faithfulness）与相关性。严防 3 偏见：<strong>调换顺序测两次（位置偏见）、控字数（长度偏见）、换跨厂模型当裁判（自恋偏见）</strong>。</p>
          </div>
          <div class="box">
            <h4>第三层（5%）：人工抽检 + Golden Set</h4>
            <p>把线上真实差评 Trace 脱敏沉进 <strong>50–100 题黄金集</strong>。必须双维度同测：既测<strong>结果（Outcome）</strong>，也测<strong>轨迹（Trajectory：有没有多绕 8 步白烧钱）</strong>。</p>
          </div>
        </div>

        <h3>中文区一线可观测与评测工具栈对照表</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>平台 / 框架</th><th>定位与背景</th><th>核心能力</th><th>怎么落地最划算</th></tr></thead>
            <tbody>
              <tr><td><strong>扣子罗盘（Coze Loop）</strong></td><td>字节跳动全链路 AgentOps</td><td>Prompt 版本管理、自动化数据集评测、多模型效果 A/B 对比、线上观测闭环</td><td>国内团队做 Prompt 迭代 + 评测闭环的一站式参考标杆</td></tr>
              <tr><td><strong>Langfuse</strong></td><td>开源可观测事实标准</td><td>完美接入 LangChain/OpenAI/AgentScope，全链路 Trace、Token 费用统计与人工打标</td><td>代码级自建系统首选；大流量可结合国产数仓架构压低日志存储费</td></tr>
              <tr><td><strong>阿里云百炼评测</strong></td><td>云原生企业评测套件</td><td>与百炼知识库深度绑定，原生跑 RAG 召回/忠实度与安全合规基线</td><td>阿里云生态客户直接开箱复用</td></tr>
              <tr><td><strong>Ragas / DeepEval</strong></td><td>开源 RAG &amp; Agent 评测库</td><td>内置 Context Recall、Context Precision、Faithfulness 等标准学术/工业指标</td><td>放进 GitHub Actions / CI 流水线，改 Prompt 自动卡门禁</td></tr>
            </tbody>
          </table>
        </div>

        <div class="callout">
          <strong>把你的「消融实验」纳入评测飞轮（极强实战差异化）：</strong><br>
          很多团队的规则越加越长，却从不验证哪条规则真有用。正确做法：跑完 50 题 Golden Set 基线后，<strong>每次拿掉 1 条旧规则重跑</strong>——通过率不降反升或无变化的，立刻删掉省 Token；文字强调两遍仍反复失守的，立刻升级成代码/Hook 硬断言！
        </div>

        <details class="sim-card" open>
          <summary>定制模拟方案｜50 题 Golden Set 上线前 CI 回归与 Bad Case 进化闭环</summary>
          <div class="sim-body">
            <div class="table-wrap">
              <table>
                <thead><tr><th>飞轮环节</th><th>具体操作（1 人团队也能跑）</th><th>工具与频率</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. 埋点抓 Trace</strong></td><td>每次请求记录：用户输入、检索片段 ID、工具入参/出参、Token 耗量、最终状态与用户点踩</td><td>Langfuse / 本地 SQLite 结构化日志（全量常开）</td></tr>
                  <tr><td><strong>2. 捞坏例入库</strong></td><td>每周五捞出本周全部用户点踩、超时、重试 &gt;2 次的 Trace，脱敏后补上“预期工具 + 预期答案要点”</td><td>追加进 <code>golden_set.jsonl</code>（维持 50–100 题，覆盖 60% 高频 + 40% 刁钻边界）</td></tr>
                  <tr><td><strong>3. 改前跑漏斗</strong></td><td>每逢换模型、改系统提示词、改网关路由，先跑 80% 代码断言 + 15% 跨厂 Rubric 裁判</td><td>通过率下降 &gt;2% 或单任务成本上涨 &gt;15% → <strong>CI 自动阻断上线</strong></td></tr>
                  <tr><td><strong>4. 独立黑盒终验</strong></td><td>大版本发布前，交给不看过程日志的独立验收 Agent 按清单真机核验+截图留证</td><td>杜绝作者自己看自己页面的盲区</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
"""
