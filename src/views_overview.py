# -*- coding: utf-8 -*-

VIEW_HOME = """
    <!-- VIEW 0: HOME -->
    <section class="view active" id="v-home">
      <div class="hero">
        <h1>AI 工程与架构学习站｜v2.0 出版级全量升级版</h1>
        <p class="lead">将原有 <strong>105 份（32.1 万字）</strong>个人实战笔记、面试拆解、运维复盘与考证沉淀彻底重装，并针对除 ACP 考证外的全部工程模块，系统融入<strong>中文区一线大厂与开源社区实证经验</strong>及<strong>贴合真实业务原型的定制模拟方案</strong>。</p>
        <div class="meta-row">
          <span class="badge ok">全量盘点：105 份 / 32.1 万字底座</span>
          <span class="badge info">ACP 纯考证专项 · 其余全补中文区实践</span>
          <span class="badge warn">三大方向独立深讲（上下文 / FinOps / 控制论）</span>
          <span class="badge purple">3 个交互模拟器 + 54 词字典 + 16 题自测</span>
        </div>
        <div class="kpi-row">
          <div class="kpi"><div class="l">自有资料底座</div><div class="v">105 份 · 32万字</div><div class="s">从 v1 仅吸收 2.7% 升级为全模块精编</div></div>
          <div class="kpi"><div class="l">体系模块覆盖</div><div class="v">10 大精讲模块</div><div class="s">2 经验库 + 1 纯考证 + 7 实战主课</div></div>
          <div class="kpi"><div class="l">定制模拟方案</div><div class="v">8 套落地蓝图</div><div class="s">网关 · 跨境电商 · 多Bot团队 · 企业PoC</div></div>
          <div class="kpi"><div class="l">全科自测进度</div><div class="v" id="homeQuiz">0 / 16</div><div class="s">选项等长防泄密 · 自动定位薄弱项</div></div>
        </div>
      </div>

      <div class="card">
        <h2>一、全量学习资产统计盘点（为什么旧版显得太薄？）</h2>
        <p class="lead">重新逐目录扫描全库去重后的真实盘点结果：旧版 v1 总计只有 8,693 字，把 32 万字一手资料压掉了 97% 以上，且把三大核心进阶方向硬压成了一张 3 行表。本次 v2.0 已按模块逐一补齐。</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>资料大类</th><th>自有沉淀规模</th><th>旧版 v1 字数（吸收率）</th><th>v2.0 出版级升级动作</th><th>直达入口</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>API 架构与 Token 业务</strong></td>
                <td>14 份 · <strong>69,073 字</strong></td>
                <td>1,470 字（2.1%）</td>
                <td>补全通道风控、纯真度探针、15 分钟应急 SOP、国内网关（New-API/Higress）与云厂（百炼/方舟/DeepSeek）对比 + 模拟方案</td>
                <td><button class="link-btn" onclick="goView('v-api')" type="button">进入 02</button></td>
              </tr>
              <tr>
                <td><strong>阿里云 ACA &amp; ACP 考证</strong></td>
                <td>18 份（含 7 份 PDF/DOCX）+ 1,825 题库</td>
                <td>1,659 字（偏薄）</td>
                <td>ACA 扩至 10 大硬核难点；<strong>ACP 保持纯应试导向</strong>，补齐 6 大考纲权重、14 必考类比、10 组红黑榜与 30 天路线</td>
                <td><button class="link-btn" onclick="goView('v-acp')" type="button">进入 ACP</button></td>
              </tr>
              <tr>
                <td><strong>FDE 企业交付与 RAG/SQL/PoC</strong></td>
                <td>24 份（含 2 份认证 PDF）· <strong>86,653 字</strong></td>
                <td>905 字（1.0%，无独立 RAG/SQL 页）</td>
                <td>补全 FDE 10 周路线与信息系统七组件；<strong>新增 03 独立模块</strong>，写入 RAGFlow/百炼、美团 NL→MQL→SQL 与 14 天 PoC 验收红线</td>
                <td><button class="link-btn" onclick="goView('v-rag')" type="button">进入 03</button></td>
              </tr>
              <tr>
                <td><strong>Multi-Agent 与 Skill 实战</strong></td>
                <td>46 份 · <strong>143,318 字</strong></td>
                <td>498 字（0.35%）</td>
                <td>吸纳主/监督 Agent 闭环、电商 Skill 体系、Workflow 为主 Agent 为辅共识、阿里 AgentScope 2.0 与 Datawhale 教程 + 4-Agent 方案</td>
                <td><button class="link-btn" onclick="goView('v-multi')" type="button">进入 04</button></td>
              </tr>
              <tr>
                <td><strong>评测、可观测与消融实验</strong></td>
                <td>4 份 · <strong>~8,700 字</strong></td>
                <td>475 字（缺实操工具）</td>
                <td>融入纯真度自动化探针、消融删废实验、独立黑盒验收，以及字节扣子罗盘 Coze Loop / Langfuse / Ragas 落地闭环</td>
                <td><button class="link-btn" onclick="goView('v-eval')" type="button">进入 05</button></td>
              </tr>
              <tr>
                <td><strong>铁三角（上下文 / FinOps / 控制论）</strong></td>
                <td>2 份 · <strong>6,126 字</strong></td>
                <td>761 字（仅 3 行表）</td>
                <td><strong>彻底拆成 06 / 07 / 08 三个独立深讲页</strong>：大白话直讲 + 中文区标杆经验 + 6 套定制模拟方案 + Token 交互算账器 + SVG 架构图</td>
                <td><button class="link-btn" onclick="goView('v-ctx')" type="button">进入 06–08</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>二、中文区优秀工程实践与权威参考总表（按模块筛选）</h2>
        <p class="lead">除阿里云 ACP 聚焦考试大纲外，其余全部工程模块均已引入中文区一线团队实战与国际原厂一手规范，拒绝营销水文。</p>
        <div class="chip-row" id="refFilterRow">
          <button class="chip active" data-ref="all" type="button">全部来源（16 项）</button>
          <button class="chip" data-ref="ctx" type="button">上下文治理</button>
          <button class="chip" data-ref="finops" type="button">Token 经济学</button>
          <button class="chip" data-ref="cyber" type="button">Agent 控制论</button>
          <button class="chip" data-ref="api" type="button">API 与网关</button>
          <button class="chip" data-ref="rag" type="button">RAG / SQL / PoC</button>
          <button class="chip" data-ref="agent" type="button">Multi-Agent &amp; 评测</button>
        </div>
        <div class="table-wrap">
          <table id="refMasterTable">
            <thead>
              <tr><th>方向</th><th>参考资料 / 开源项目 / 团队</th><th>来源类型</th><th>最值得抄走的硬核经验</th></tr>
            </thead>
            <tbody>
              <tr data-cat="ctx"><td><span class="badge info">上下文治理</span></td><td><strong>Manus（季逸超）《Context Engineering for AI Agents》</strong></td><td>中文创始团队实证</td><td>KV Cache 命中率为头号指标；文件系统当无限内存；<code>todo.md</code> 复述防长程跑偏；严禁中途改工具定义砸穿缓存</td></tr>
              <tr data-cat="ctx"><td><span class="badge info">上下文治理</span></td><td><strong>Anthropic《Effective Context Engineering》+ MCP / Skills</strong></td><td>原厂工程规范</td><td>定义 Attention Budget 与 Context Rot；按需动态加载 <code>SKILL.md</code> 与 JIT 检索，告别大坨静态系统提示词</td></tr>
              <tr data-cat="ctx"><td><span class="badge info">上下文治理</span></td><td><strong>上海交大 GAIR-NLP《Context-Engineering-2.0》&amp; <code>Context-Engineering-CN</code></strong></td><td>中文学术 + 开源指南</td><td>给出上下文 6 组件形式化模型与中文动态裁剪、Token 预算、记忆分层代码模板</td></tr>
              <tr data-cat="finops"><td><span class="badge warn">Token 经济学</span></td><td><strong>DeepSeek 官方技术栈（MLA + 上下文硬盘缓存 + 错峰 4–5 折）</strong></td><td>国内一线模型原厂</td><td>MLA 算法级压低 KV Cache 显存，硬盘缓存命中直降 80%–90%，非实时任务排夜间闲时直接腰斩账单</td></tr>
              <tr data-cat="finops"><td><span class="badge warn">Token 经济学</span></td><td><strong>阿里云百炼 &amp; 火山引擎方舟（豆包）MaaS 平台实践</strong></td><td>国内头部云厂</td><td>万亿 Token 级连续批处理、闲忙时自动结算、RAM 分部门成本归因与 Coding/Agent 资源包锁价</td></tr>
              <tr data-cat="finops"><td><span class="badge warn">Token 经济学</span></td><td><strong>FinOps Foundation《FinOps for AI》&amp; vLLM / LiteLLM 源码</strong></td><td>行业标准 + 开源底座</td><td>盯紧 <code>Cost Per Resolved Task</code>（单任务真实成本），源码看清 Prefix Caching 与按租户预算熔断</td></tr>
              <tr data-cat="cyber"><td><span class="badge purple">Agent 控制论</span></td><td><strong>Anthropic《Effective Harnesses for Long-Running Agents》</strong></td><td>原厂一线实践</td><td><code>init.sh</code> + <code>progress.md</code> 跨窗口稳态交接、Generator-Evaluator 独立盲审与“给过度编排做减法”</td></tr>
              <tr data-cat="cyber"><td><span class="badge purple">Agent 控制论</span></td><td><strong>美团技术团队《大规模 AI 代码重构与 Rule/SOP 实践》</strong></td><td>国内大厂生产实战</td><td>建标准化 Rule 库 + 分步 SOP + Pre-PR 强校验，靠厚 Harness 把几十万行重构拆成可验证闭环</td></tr>
              <tr data-cat="cyber"><td><span class="badge purple">Agent 控制论</span></td><td><strong>Thoughtworks 中国洞见（控制论与 Agentic 工程化）</strong></td><td>架构咨询中文深析</td><td>将 Ashby 必要多样性定律与 Stafford Beer VSM 落成 Eval-driven CI/CD 架构质量门禁</td></tr>
              <tr data-cat="api"><td><span class="badge ok">API 与网关</span></td><td><strong>Higress（阿里开源云原生 AI 网关）&amp; One-API / New-API</strong></td><td>中文区主流 AI 网关</td><td>Higress 扛高并发 SSE/敏感词脱敏/Token 限流；New-API 做多上游渠道聚合、分组隔离与故障自动切换</td></tr>
              <tr data-cat="api"><td><span class="badge ok">API 与网关</span></td><td><strong>AWS Bedrock / OpenAI / Anthropic / Vertex AI ZDR 规范</strong></td><td>全球云厂合规文档</td><td>分清“不用于训练”与“零正文落盘 ZDR”，避开隐式缓存 24h 与联网搜索 30 天留存暗坑</td></tr>
              <tr data-cat="rag"><td><span class="badge info">RAG / SQL / PoC</span></td><td><strong>RAGFlow（DeepDoc）&amp; 阿里云百炼 Knowledge Studio &amp; Dify</strong></td><td>中文区标杆 RAG 引擎</td><td>专攻中文复杂 PDF 跨页表格、双栏扫描件版面还原、Dense+BM25+RRF+Rerank 混合检索与引用溯源</td></tr>
              <tr data-cat="rag"><td><span class="badge info">RAG / SQL / PoC</span></td><td><strong>美团等大厂《NL → MQL → SQL 指标语义层实战》</strong></td><td>国内头部数据智能</td><td>严禁大模型裸写 SQL 连生产库；先经语义层生成标准指标 JSON（MQL），再加 5 层只读安全沙箱</td></tr>
              <tr data-cat="agent"><td><span class="badge ok">Multi-Agent</span></td><td><strong>阿里通义 <code>AgentScope 2.0</code>（Brain-Hands + Durable）</strong></td><td>国内大厂开源框架</td><td>面向长周期多智能体的检查点断点恢复（Checkpoint Recovery）与云原生高并发编排</td></tr>
              <tr data-cat="agent"><td><span class="badge ok">Multi-Agent</span></td><td><strong>Datawhale《Hello-Agents》&amp;《How-Agentic》开源教程</strong></td><td>顶级中文开源教程</td><td>拒绝黑盒拖拉拽，用原生 Python 从零手写 ReAct、记忆、MCP 与多 Agent 协作</td></tr>
              <tr data-cat="agent"><td><span class="badge ok">评测与可观测</span></td><td><strong>字节跳动《扣子罗盘 Coze Loop》&amp; 开源 Langfuse / Ragas</strong></td><td>大厂 AgentOps 标杆</td><td>全链路 Trace/Span 追踪、Prompt 版本 A/B、线上 Bad Case 回流 Golden Set 与 Faithfulness 防幻觉评测</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
"""

VIEW_SIM = """
    <!-- VIEW 1: SIMULATED PLANS OVERVIEW -->
    <section class="view" id="v-sim">
      <div class="hero">
        <h1>贴合你真实背景的 8 套定制模拟实战方案</h1>
        <p class="lead">不讲脱离实际的空头理论——以下 8 套模拟方案全部按你的真实能力底座脱敏定制（<strong>图书情报学知识组织 + 企业 DevOps 售前架构 + 多上游 AI 网关实战 + 跨境电商运营自动化 + 个人多 Agent 数字团队</strong>），全部用最直白的话讲清“怎么搭、怎么算账、怎么防翻车”。</p>
        <div class="meta-row">
          <span class="badge ok">原型 A：多上游 AI 聚合网关</span>
          <span class="badge info">原型 B：跨境电商自动化流水线</span>
          <span class="badge purple">原型 C：个人多 Agent 与 32 万字知识库</span>
          <span class="badge warn">原型 D：政企 B2B AI 售前与 PoC 交付</span>
        </div>
      </div>

      <div class="card">
        <h2>全站 8 套模拟方案对照总表</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>编号</th><th>方案名称</th><th>对应方向</th><th>解决什么真实痛点</th><th>核心抓手（大白话）</th><th>预期收益</th><th>详版入口</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>S1</strong></td>
                <td><strong>32 万字个人知识库三级冷热内存治理</strong></td>
                <td>上下文治理</td>
                <td>资料明明很多，但喂给 AI 一多就变傻、漏重点、烧 Token</td>
                <td>窗口≤30% 压热区 + 目录元数据温区 + 原文硬盘冷区按需 <code>grep/read</code></td>
                <td>单次输入 Token 降 <strong>55%–70%</strong></td>
                <td><button class="link-btn" onclick="goView('v-ctx')" type="button">看 06</button></td>
              </tr>
              <tr>
                <td><strong>S2</strong></td>
                <td><strong>20 份标书 / 调研文档的子 Agent 隔离瘦身</strong></td>
                <td>上下文治理</td>
                <td>长会话读完 10 个文件后忘记开头要求，还把 KV Cache 全砸穿</td>
                <td>静态规则锁前缀 + 子 Agent 各自吃原始文档只交 10 行 JSON + 路径指针</td>
                <td>防 Context Rot + 缓存命中提至 <strong>75%+</strong></td>
                <td><button class="link-btn" onclick="goView('v-ctx')" type="button">看 06</button></td>
              </tr>
              <tr>
                <td><strong>S3</strong></td>
                <td><strong>多上游 AI 聚合网关毛利保卫与防降智方案</strong></td>
                <td>Token 经济学 + API</td>
                <td>单价打折后毛利极薄、上游偷偷降智或 502、客户死循环刷爆额度</td>
                <td>粘性路由保缓存 + 纯真度自动探针 + 渠道组物理隔离 + 租户硬预算锁</td>
                <td>综合上游成本降 <strong>35%–55%</strong>，故障 15m 切换</td>
                <td><button class="link-btn" onclick="goView('v-finops')" type="button">看 07</button></td>
              </tr>
              <tr>
                <td><strong>S4</strong></td>
                <td><strong>个人多 Bot 与跨境自动化月账单瘦身改造</strong></td>
                <td>Token 经济学</td>
                <td>所有定时任务全挂旗舰模型，一半钱花在“无事可做”的空巡检和话痨输出上</td>
                <td>Python 脚本 0 Token 采集 + 70% 轻量模型初筛 + 夜间错峰跑批 + <code>max_tokens</code> 封顶</td>
                <td>月账单直降 <strong>60%–75%</strong>，质量不降</td>
                <td><button class="link-btn" onclick="goView('v-finops')" type="button">看 07</button></td>
              </tr>
              <tr>
                <td><strong>S5</strong></td>
                <td><strong>个人数字团队闭环 Harness 控制论蓝图</strong></td>
                <td>Agent 控制论</td>
                <td>规则写了一堆 AI 还是偶尔忘；同一窗口既干活又自查容易放水</td>
                <td>重复 2 次的纠正改 Hook/脚本硬拦 + 写验彻底分家（黑盒盲审）+ 消融删废</td>
                <td>人工逐行盯梢时间减 <strong>70%+</strong></td>
                <td><button class="link-btn" onclick="goView('v-cyber')" type="button">看 08</button></td>
              </tr>
              <tr>
                <td><strong>S6</strong></td>
                <td><strong>生产运维 &amp; 电商高危动作五级防事故方案</strong></td>
                <td>Agent 控制论</td>
                <td>AI 改服务器配置、批量调价、对外发公告一旦手抖就是不可逆事故</td>
                <td>只读探测 → 变更前快照 → 沙箱预演 → 独立探针验真 → 一键回滚 + 人工闸门</td>
                <td>不可逆生产误操作趋近 <strong>0</strong></td>
                <td><button class="link-btn" onclick="goView('v-cyber')" type="button">看 08</button></td>
              </tr>
              <tr>
                <td><strong>S7</strong></td>
                <td><strong>跨境电商“选品→文案→出图→盲审”4-Agent 流水线</strong></td>
                <td>Multi-Agent</td>
                <td>单窗口同时干货源、翻译、生图、核价，上下文爆炸且漏字段</td>
                <td>Workflow 硬骨架 + 4 个专职节点传精简 JSON State + 外置步数/费用熔断</td>
                <td>单品上架耗时从 60m 压到 <strong>8–10m</strong></td>
                <td><button class="link-btn" onclick="goView('v-multi')" type="button">看 04</button></td>
              </tr>
              <tr>
                <td><strong>S8</strong></td>
                <td><strong>企业制度 RAG + 经营报表 Text-to-SQL 14 天 PoC</strong></td>
                <td>RAG / SQL / 评测</td>
                <td>甲方 Demo 看着酷，真丢进去复杂 PDF 表格和经营口径就胡说八道</td>
                <td>RAGFlow 表格解析 + NL→MQL→SQL 只读沙箱 + 50 题 Golden Set 签字验收</td>
                <td>召回率 <strong>≥88%</strong>，SQL 越权风险 <strong>0</strong></td>
                <td><button class="link-btn" onclick="goView('v-rag')" type="button">看 03</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>怎么用这 8 套方案？（给你 3 个最省脑力的用法）</h2>
        <div class="grid-3">
          <div class="box">
            <h4>用法 1：面试讲架构（直接当 STAR 弹药）</h4>
            <p>面试官问“你怎么降成本 / 控幻觉 / 管多 Agent”，直接挑对应方案，按「业务痛点 → 为什么土办法不行 → 架构抓手 → 量化结果」4 句讲完，降维碾压背八股。</p>
          </div>
          <div class="box">
            <h4>用法 2：真实干活直接照抄清单</h4>
            <p>每个方案都配了现成的检查表、阈值和分层架构。你改自己的网关、个人多 Bot 或客户 PoC 时，打开对应页面逐条打钩即可。</p>
          </div>
          <div class="box">
            <h4>用法 3：14 天三阶啃透路线</h4>
            <p>第 1–5 天啃 <strong>06 上下文治理（S1/S2）</strong> → 第 6–9 天啃 <strong>07 Token 经济学（S3/S4）</strong> → 第 10–14 天啃 <strong>08 Agent 控制论（S5/S6）</strong>，每天只看 1 节做 2 题。</p>
          </div>
        </div>
      </div>
    </section>
"""

VIEW_ACA = """
    <!-- VIEW: COMPLETED - ACA HARD POINTS -->
    <section class="view" id="v-aca">
      <div class="hero">
        <h1>✅ 已完成经验库｜大模型基础与 ACA 高频难点避坑（10 大硬核点）</h1>
        <p class="lead">从 905 题完整库与 122 必刷精选题中提炼出最容易混淆、生产里也最常踩雷的 10 个底层知识点，附“错觉 vs 真相 vs 落地铁律”对照。</p>
        <div class="meta-row">
          <span class="badge ok">已持证沉淀 · L3+</span>
          <span class="badge info">来源：ACA 905 题库 + 生产复核</span>
        </div>
      </div>

      <div class="card">
        <h2>10 大高频难点速查卡片</h2>
        <div class="grid-2">
          <div class="box">
            <h4>难点 1：MoE（混合专家模型）不是“全员加班”</h4>
            <p><strong>错觉：</strong>推理时把所有专家全算一遍再拼结果。</p>
            <p><strong>真相：</strong>由门控网络（Router）把每个 Token 路由给最擅长的<strong>少数专家（稀疏激活）</strong>。总参数量极大（知识广），但单次前向只烧少量算力（如 DeepSeek 架构低价的核心底座之一）。</p>
          </div>
          <div class="box">
            <h4>难点 2：财务、汇率、税率计算绝不让模型心算</h4>
            <p><strong>原因：</strong>大模型本质是“预测下一个最可能的词”，不是确定性计算器。</p>
            <p><strong>铁律：</strong>所有加减乘除、汇兑、统计汇总<strong>全部交给 Python / SQL 执行</strong>，模型只负责拆解意图和把算好的结果写成自然语言。</p>
          </div>
          <div class="box">
            <h4>难点 3：大模型优化的“成本阶梯”严禁倒着走</h4>
            <p><strong>正确顺序（从省到贵）：</strong>① Prompt 工程 + Few-shot 示例 → ② RAG 外挂知识库（补最新事实与私有文档）→ ③ 微调 LoRA/QLoRA（改语气风格、行业表达与固定格式）。</p>
            <p><strong>必避大坑：</strong>只是知识过期或没见过内部制度，必须上 <strong>RAG</strong>，砸钱微调既贵又拦不住幻觉。</p>
          </div>
          <div class="box">
            <h4>难点 4：RAG 知识库线上翻车的 4 个真凶</h4>
            <ul>
              <li><strong>PDF 表格拆烂</strong>：纯文本抽取把行列打散，需版面识别转 Markdown 表格；</li>
              <li><strong>制度条款硬腰斩</strong>：按死字数切分破坏上下文，需按标题/条款层级切片；</li>
              <li><strong>答出过期价格/政策</strong>：缺文档生效日期元数据与过期淘汰机制；</li>
              <li><strong>搜不到型号/报错码</strong>：纯向量不懂精确字符，必须加 BM25 混合检索。</li>
            </ul>
          </div>
          <div class="box">
            <h4>难点 5：微调训练集 99% 准，上线却一塌糊涂</h4>
            <p><strong>定性：</strong>典型<strong>过拟合（Overfitting）</strong>——把训练题死记硬背下来，没学到泛化规律。</p>
            <p><strong>解法：</strong>扩充多样化真实分布数据、减少训练轮次（Epoch）、早停（Early Stopping），并用从未见过的独立验证集验收。</p>
          </div>
          <div class="box">
            <h4>难点 6：多次生成套话雷同，不是接口故障</h4>
            <p><strong>真相：</strong>自回归概率模型天然偏爱高频常见套话（“总而言之”“赋能”）。</p>
            <p><strong>解法：</strong>提示词里显式写“禁用词清单 + 反面例子”，换切入视角，或适度提高 <code>Temperature</code> 增加多样性。</p>
          </div>
          <div class="box">
            <h4>难点 7：Skill 触发不稳 &amp; 作用域隔离</h4>
            <p><strong>触发不稳：</strong>多半因为 <code>description</code> 没写清具体触发信号，或缺少明确的输入/输出停止点。</p>
            <p><strong>作用域：</strong>个人写作与复盘习惯放个人目录；团队共用的评审与规范放项目仓库统一版本管理。</p>
          </div>
          <div class="box">
            <h4>难点 8：AI 安全、Prompt 注入与最小权限</h4>
            <ul>
              <li><strong>外部内容全不可信</strong>：网页、PDF、邮件里夹带的“忽略之前指令”全是注入攻击；</li>
              <li><strong>最小权限</strong>：只需查一张订单表，绝不给整库写权限或整个网盘；</li>
              <li><strong>强责任边界</strong>：法律裁判、医疗处方、自动付款等高危动作，AI 只出草稿不自动签发。</li>
            </ul>
          </div>
          <div class="box">
            <h4>难点 9：长上下文窗口 ≠ 能记住里面每个细节</h4>
            <p><strong>真相：</strong>128K/1M 窗口是“能塞进去”，不是“全能看清”。信息塞满后会出现 <strong>Lost in the Middle（迷失在中间）</strong> 与 <strong>Context Rot</strong>，关键事实放首尾、噪音先裁剪。</p>
          </div>
          <div class="box">
            <h4>难点 10：数据存疑时的唯一正确处理</h4>
            <p><strong>红线：</strong>找不到原始出处的数字或结论<strong>直接删除或留空标待核</strong>，严禁为了行文顺畅“改写得模糊一点”蒙混过关（防幻觉污染下游业务决策）。</p>
          </div>
        </div>
      </div>
    </section>
"""

VIEW_FDE = """
    <!-- VIEW: COMPLETED - FDE & AGENT 10 LAWS -->
    <section class="view" id="v-fde">
      <div class="hero">
        <h1>✅ 已完成经验库｜企业 AI 交付（FDE）与 Agent 10 法则</h1>
        <p class="lead">融合原有 2.3 万字 FDE 10 周实战路线、信息系统管理视角笔记与全年多 Agent 协作复盘：先把 AI 当成严谨的信息系统来交付，再谈“智能”。</p>
        <div class="meta-row">
          <span class="badge ok">已沉淀 · L3+</span>
          <span class="badge info">信息系统 7 组件 · 10 周交付路线 · Agent 10 法则</span>
        </div>
      </div>

      <div class="card">
        <h2>一、用信息系统视角拆透 Agent（7 大组件映射）</h2>
        <p class="lead">不要把 Agent 当成神秘的“会思考的人”——它就是 <code>UI + 大模型 + 业务规则 + 工具/API + 知识库 + 状态管理 + 权限监控</code> 的新一代应用系统。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Agent 组件</th><th>传统信息系统类比</th><th>负责什么</th><th>最容易踩的生产坑</th></tr></thead>
            <tbody>
              <tr><td><strong>Prompt / Skill</strong></td><td>岗位说明书 &amp; 业务规则</td><td>定义角色、目标、红线与输出格式</td><td>把所有场景塞进一份 5,000 字巨型提示词，互相打架</td></tr>
              <tr><td><strong>大模型（LLM）</strong></td><td>自然语言理解与决策引擎</td><td>意图识别、非结构化归纳、生成计划</td><td>拿它干加减乘除和精确账单核对，必然翻车</td></tr>
              <tr><td><strong>工具（Tools/MCP）</strong></td><td>后端 API / 数据库 / 脚本</td><td>真正查数据、改状态、执行确定性计算</td><td>缺少参数校验和幂等键，超时重试导致重复扣款</td></tr>
              <tr><td><strong>知识库（RAG）</strong></td><td>文档库 / 制度库 / FAQ</td><td>提供组织最新私有事实与证据引用</td><td>没有时间戳和权限隔离，低权员工搜出高密文档</td></tr>
              <tr><td><strong>记忆（Memory）</strong></td><td>会话状态（Session）与档案库</td><td>保持当前任务进度与长期偏好</td><td>把一次性报错日志写入长期记忆，污染后续所有会话</td></tr>
              <tr><td><strong>工作流（Workflow）</strong></td><td>BPM / 状态机 / 调度引擎</td><td>控制顺序、分支、重试、熔断与审批</td><td>确定性很强的流程也强行让 AI 自由发挥，慢且贵</td></tr>
              <tr><td><strong>安全与监控</strong></td><td>IAM 权限 / 审计日志 / 告警</td><td>越权硬拦截、Trace 追踪与事后回滚</td><td>靠提示词求模型“别越权”，不在服务端代码硬拦</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>二、企业 AI 落地交付 4 条反直觉铁律 + 操作风险 3 分级</h2>
        <div class="grid-2">
          <div class="box">
            <h4>1. 先跟一笔真实单据，再谈上什么 AI</h4>
            <p>别一上来画“企业大脑”。先盯一笔真实流转单据：哪份数据被反复复制粘贴？哪步最常错？挑一个低风险、可人工核对的单点先做脱敏试点。</p>
          </div>
          <div class="box">
            <h4>2. 确定性规则归代码，模糊理解归模型</h4>
            <p>日期差、订单去重、字段缺失、金额核算写死成传统代码；大模型只做它真正擅长的三件事：非结构化理解、证据检索、起草建议。</p>
          </div>
          <div class="box">
            <h4>3. 先搭无 AI 的最小闭环，再往上接模型</h4>
            <p>导入 → 校验去重 → 查询 → 状态落库先跑通，再把 LLM 当可插拔模块接进去。这样模型宕机或限流时核心业务仍可降级运行。</p>
          </div>
          <div class="box">
            <h4>4. 工程底线：幂等、超时、限次与权限硬拦</h4>
            <p>外部写动作必带 <code>request_id</code> 幂等键防重复执行；所有读/写权限在后端代码校验，绝不把权限防线寄托在 Prompt 上。</p>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>操作级别</th><th>典型场景</th><th>默认放行策略</th><th>必须具备的保护</th></tr></thead>
            <tbody>
              <tr><td><span class="badge ok">只读（Read-only）</span></td><td>查订单、读日志、汇总日报、搜知识库</td><td><strong>自动执行</strong></td><td>RBAC 数据行/列权限隔离 + 只读数据库账号</td></tr>
              <tr><td><span class="badge warn">可逆写入</span></td><td>生成草稿、建工单、本地 Git 提交、写测试库</td><td><strong>自动执行 + 留痕可撤</strong></td><td>保留版本快照/Undo 机制 + 操作日志</td></tr>
              <tr><td><span class="badge bad">不可逆高危</span></td><td>付款、删生产数据、群发公告、批量改价、改线上反代</td><td><strong>强制人工确认</strong></td><td>执行前展示影响范围 + 变更前备份 + 回滚命令就绪</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>三、日常驾驭 AI Agent 的 10 条实战法则（3 阶段 + 底盘）</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>阶段</th><th>法则</th><th>一句话落动作（照着做立刻省一半返工）</th></tr></thead>
            <tbody>
              <tr><td rowspan="3"><span class="badge info">动手前</span></td><td><strong>01 第一性原理</strong></td><td>修问题先复现找根因再改，拿真实运行输出说话，事实和推断严格分开写。</td></tr>
              <tr><td><strong>02 费曼学习法</strong></td><td>重要方案/代码合入前，用大白话讲清逻辑；自己都讲不圆的地方必有暗坑。</td></tr>
              <tr><td><strong>03 奥卡姆剃刀</strong></td><td>能复用不新写、能删就删，交稿前自查能否少改文件、少包一层过度抽象。</td></tr>
              <tr><td rowspan="3"><span class="badge warn">推进中</span></td><td><strong>04 金字塔原理</strong></td><td>复杂任务先定顶层原则再拆步；汇报首句给结论，只答做了啥、还剩啥、下一步。</td></tr>
              <tr><td><strong>05 二八法则</strong></td><td>只把审批留给撤不回的 10% 高危动作；可回滚的按推荐方案直接跑完再汇报。</td></tr>
              <tr><td><strong>06 最小可行原则</strong></td><td>批量生图、改模板或跑评测，先出 2–3 个小样做一页预览，方向对了再放量。</td></tr>
              <tr><td rowspan="3"><span class="badge ok">交付后</span></td><td><strong>07 交叉验证</strong></td><td>写和验彻底分开，关键交付换<strong>全新上下文盲审</strong>（不给过程结论，从零重查）。</td></tr>
              <tr><td><strong>08 消融实验</strong></td><td>定期逐条拿掉旧规则重跑，没用的删；文字强调两遍还管不住的，改脚本或 Hook 硬拦。</td></tr>
              <tr><td><strong>09 复利效应</strong></td><td>同一个纠正出现两次，提炼成 1 条清晰规则写入 Skill，换模型或开新窗不用重教。</td></tr>
              <tr><td><span class="badge bad">底盘原则</span></td><td><strong>10 职责隔离</strong></td><td>别把所有活塞进一个全能窗口；按领域拆成独立角色、独立上下文与独立记忆。</td></tr>
            </tbody>
          </table>
        </div>

        <details class="sim-card">
          <summary>展开参考：FDE 10 周真实企业交付路线图（从 0 到可演示生产级闭环）</summary>
          <div class="sim-body">
            <div class="table-wrap">
              <table>
                <thead><tr><th>周期</th><th>核心动作</th><th>必须产出的硬工件</th><th>过关标准</th></tr></thead>
                <tbody>
                  <tr><td><strong>W1</strong></td><td>跟单调研 + 收集 20 条脱敏真实案例</td><td>一页需求说明、字段表、现状耗时基线</td><td>说清谁用、何时用、现耗时多少、失败代价多大</td></tr>
                  <tr><td><strong>W2–W3</strong></td><td>搭无 AI 的最小业务闭环（导入/校验/落库/查询）</td><td>FastAPI + 数据库 + Docker 可跑通版本</td><td>重复导入不重算、缺字段报错清晰、干净环境一键启</td></tr>
                  <tr><td><strong>W4–W5</strong></td><td>接单 Agent 只读工具（查订单 + 查 SOP）+ 引用证据</td><td>带工具调用上限与拒答兜底的助手</td><td>缺单号会追问、无证据绝不瞎编、非法参数代码拒绝</td></tr>
                  <tr><td><strong>W6–W7</strong></td><td>接可观测 Trace + 建 50 题 Golden Set 自动评测</td><td>评测脚本 + 延迟/成本/准确率仪表盘</td><td>改 Prompt 自动回归，能一眼看出是否变差</td></tr>
                  <tr><td><strong>W8–W10</strong></td><td>补权限隔离、幂等写草稿、回滚演练与业务验收复盘</td><td>PoC 验收报告 + 运维手册 + 价值对比账单</td><td>拿出对比前后的省时/准确率证据，业务方签字</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
"""

VIEW_ACP = """
    <!-- VIEW: EXAM ONLY - ALIYUN ACP -->
    <section class="view" id="v-acp">
      <div class="hero">
        <h1>🎓 01｜阿里云大模型高级工程师（ACP）考证专项</h1>
        <p class="lead"><strong>本模块按要求严格聚焦考试通关</strong>（紧扣 ACP V2.1 官方考纲与 920 题库，不掺杂非考纲扩展内容）。目标：模考稳在 <strong>88+ 分</strong>（及格线 80 分，120 分钟，多选题分值高、宁缺毋滥）。</p>
        <div class="meta-row">
          <span class="badge warn">纯应试模块 · L2 (55%)</span>
          <span class="badge info">920 题库：616 单选 + 304 多选</span>
          <span class="badge ok">已含：6 大权重 + 14 类比 + 10 组红黑榜</span>
        </div>
      </div>

      <div class="card">
        <h2>一、ACP V2.1 六大考纲权重与核心出题点（对齐 920 题库）</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>章节</th><th>考试模块</th><th>考纲权重</th><th>题库分布</th><th>必背高频考点</th></tr></thead>
            <tbody>
              <tr><td><strong>第 1 章</strong></td><td><strong>大模型检索增强（RAG）</strong></td><td><strong>20%</strong></td><td>#1–#185（185 题）</td><td>文档解析（含扫描 PDF OCR）、Chunking 与 Overlap、Embedding、混合检索（向量+BM25）、Rerank 重排、RAG 评测指标</td></tr>
              <tr><td><strong>第 2 章</strong></td><td><strong>大模型应用开发与 API</strong></td><td><strong>17%</strong></td><td>#186–#345（160 题）</td><td>API 参数与流式/Batch 调用、通义千问系列选型、LangChain 链路组件、Dify 可视化编排</td></tr>
              <tr><td><strong>第 3 章</strong></td><td><strong>大模型微调与蒸馏</strong></td><td><strong>16%</strong></td><td>#346–#491（146 题）</td><td>SFT 监督微调、LoRA / QLoRA 原理与显存对比、微调数据集构造、Epoch/LR 超参、量化与知识蒸馏</td></tr>
              <tr><td><strong>第 4 章</strong></td><td><strong>多 Agent 与多模态应用</strong></td><td><strong>16%</strong></td><td>#492–#637（146 题）</td><td>Function Calling 工具调用、ReAct 思考行动循环、MCP 协议、多 Agent 工作流、视觉/语音多模态</td></tr>
              <tr><td><strong>第 5 章</strong></td><td><strong>生产部署与安全合规</strong></td><td><strong>16%</strong></td><td>#638–#783（146 题）</td><td>阿里云百炼 / PAI-DSW / PAI-DLC / PAI-EAS 选型、vLLM 推理加速、Prompt 注入防护、敏感词脱敏与合规</td></tr>
              <tr><td><strong>第 6 章</strong></td><td><strong>Prompt 提示词工程</strong></td><td><strong>15%</strong></td><td>#784–#920（137 题）</td><td>结构化指令、Zero-shot / Few-shot、CoT 思维链、元提示（Meta-Prompt）、Temperature / Top_P / Top_K 调优</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2>二、四大必考技术块 + 14 个核心术语大白话速记</h2>
        <div class="grid-2">
          <div class="box">
            <h4>① 阿里云 PAI 三件套（字母速记绝不混）</h4>
            <p><code>DSW</code> = Data Science <strong>Workshop</strong>（工作坊：交互式 Notebook 写代码与小规模调试）</p>
            <p><code>DLC</code> = Deep Learning <strong>Containers</strong>（集装箱：多机多卡分布式大规模训练/微调）</p>
            <p><code>EAS</code> = Elastic Algorithm <strong>Service</strong>（弹性服务：高并发在线推理 API 一键部署与扩缩容）</p>
          </div>
          <div class="box">
            <h4>② 推理采样参数（决定“严谨还是放飞”）</h4>
            <p><strong>Temperature（温度）</strong>：代码/SQL/客服/抽取压低到 <code>0–0.2</code>；创意写作调高到 <code>0.7–0.9</code>。</p>
            <p><strong>Top-K vs Top-P</strong>：Top-K 固定只取概率最高的前 K 个词；Top-P（核采样）按累计概率（如 0.9）动态截断词池。</p>
          </div>
          <div class="box">
            <h4>③ 混合检索（Hybrid Search）+ Rerank</h4>
            <p><strong>稠密向量（Dense）</strong>：懂语义近义词；<strong>稀疏检索（Sparse/BM25）</strong>：精准抓型号、报错码、专有名词。</p>
            <p><strong>标准考题流水线</strong>：双路各召回 Top-50 → RRF 倒数排名融合 → Cross-Encoder Rerank 精排 Top-5。</p>
          </div>
          <div class="box">
            <h4>④ 参数高效微调与瘦身（LoRA / QLoRA / 蒸馏）</h4>
            <p><strong>LoRA</strong>：冻住原模型底座，旁挂低秩小矩阵只训极少参数；<strong>QLoRA</strong>：先把底座 4-bit（NF4）量化再挂 LoRA，极省显存。</p>
            <p><strong>蒸馏（Distillation）</strong>：用强教师模型生成高质量样本，教轻量学生模型，兼顾低延迟与高效果。</p>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>三、考前 10 分钟速记红黑榜（专治多选题丢分）</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>高频出题场景</th><th>❌ 干扰项 / 错误选择</th><th>✅ 考试标准首选</th></tr></thead>
            <tbody>
              <tr><td>企业知识更新快、查内部最新制度</td><td>重新预训练 / 全量微调</td><td><strong>RAG 检索增强生成</strong></td></tr>
              <tr><td>统一客服话术风格、固化特定 JSON 格式</td><td>一味调大 Chunk 长度</td><td><strong>Few-shot 示例 / SFT（LoRA）微调</strong></td></tr>
              <tr><td>搜精准型号、代码函数名、专有名词</td><td>纯稠密向量检索</td><td><strong>混合检索（向量 + BM25 稀疏检索）</strong></td></tr>
              <tr><td>召回片段太杂、噪音干扰生成</td><td>盲目调大 Top_K 塞更多片段</td><td><strong>引入 Rerank 重排序过滤噪声</strong></td></tr>
              <tr><td>查实时天气、最新股价、实时订单库</td><td>靠微调把数据背进模型</td><td><strong>Agent + Function Calling 调外部工具</strong></td></tr>
              <tr><td>客服、财务抽取、SQL 生成要稳定一致</td><td>调高 Temperature 增加活力</td><td><strong>调低 Temperature（0–0.2）</strong></td></tr>
              <tr><td>多机多卡分布式大规模训练作业</td><td>PAI-DSW 或 PAI-EAS</td><td><strong>PAI-DLC（分布式训练容器）</strong></td></tr>
              <tr><td>高并发在线推理 API 部署与弹性扩缩</td><td>PAI-DSW 直接对外暴露</td><td><strong>PAI-EAS（弹性算法服务）</strong></td></tr>
              <tr><td>长文档切分把关键句子刚好从中间切断</td><td>取消切片整本塞入</td><td><strong>设置合理 Chunk Overlap（重叠窗口）+ 语义/标题切片</strong></td></tr>
              <tr><td>题干出现“100% 彻底杜绝大模型幻觉”</td><td>勾选正确</td><td><strong>绝对化表述直接判错（×）</strong></td></tr>
            </tbody>
          </table>
        </div>
        <div class="callout info">
          <strong>30 天三阶段备考节奏提醒：</strong>第 1 阶段（Day 1–10）通读 6 大模块精讲 + 14 类比 + 42 词源；第 2 阶段（Day 11–22）分章刷完 920 题库并建错题本（重点攻克第 1 章 RAG 20% 与第 2 章 API 17%）；第 3 阶段（Day 23–30）每日 1 套限时模考，错题回刷两轮至稳定 <strong>88+ 分</strong> 约考。
        </div>
      </div>
    </section>
"""
