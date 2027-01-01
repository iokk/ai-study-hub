(function () {
  const STORAGE_KEY = "ai_study_hub_v4_state";
  const DEFAULT_STATE = {
    theme: "light",
    tab: "overview",
    subtabs: {},
    doneChapters: { "aca-1": true, "aca-2": true, "fde-1": true, "fde-2": true },
    quizAnswers: {},
    glossCat: "全部",
    glossQuery: "",
    quizCat: "全部",
    quizOnlyWrong: false,
    resMod: "全部",
    resQuery: "",
    simStep: 0,
    traceIdx: 2
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 收集全站章节 ID（用于全局进度统计）
  function getAllChapters() {
    const D = window.HUB_DATA;
    return [
      ...D.foundations.chapters.map(c => ({ id: c.id, mod: "00 基础概念科普馆", tab: "foundations", title: c.tab })),
      ...D.completed.aca.chapters.map(c => ({ id: c.id, mod: "ACA 难点经验库", tab: "aca", title: c.tab })),
      ...D.completed.fde.chapters.map(c => ({ id: c.id, mod: "FDE 交付 10 法则", tab: "fde", title: c.tab })),
      ...D.acp.chapters.map(c => ({ id: c.id, mod: "01 阿里云 ACP 精讲", tab: "acp", title: c.tab })),
      ...D.api.chapters.map(c => ({ id: c.id, mod: "02 大模型 API 架构", tab: "api", title: c.tab })),
      ...D.agents.multiAgent.chapters.map(c => ({ id: c.id, mod: "03 Multi-Agent 原理", tab: "multi-agent", title: c.tab })),
      ...D.agents.evals.chapters.map(c => ({ id: c.id, mod: "04 评测与可观测性", tab: "evals", title: c.tab })),
      ...D.pillars.chapters.map(c => ({ id: c.id, mod: "05 铁三角母学科", tab: "pillars", title: c.tab }))
    ];
  }

  function updateGlobalBadges() {
    const all = getAllChapters();
    const doneCount = all.filter(c => state.doneChapters[c.id]).length;
    const pct = Math.round((doneCount / all.length) * 100);
    const quizTotal = window.HUB_DATA.tools.quiz.length;
    const quizCorrect = window.HUB_DATA.tools.quiz.filter(q => state.quizAnswers[q.id] === q.ans).length;

    const elProg = document.getElementById("navProgBadge");
    const elQuiz = document.getElementById("navQuizBadge");
    const elGloss = document.getElementById("navGlossCount");
    const elRes = document.getElementById("navResCount");
    const elFoot = document.getElementById("sidebarProgText");
    const elBar = document.getElementById("sidebarProgBar");

    if (elProg) elProg.textContent = pct + "%";
    if (elQuiz) elQuiz.textContent = quizCorrect + "/" + quizTotal;
    if (elGloss) elGloss.textContent = window.HUB_DATA.tools.glossary.length + "词";
    if (elRes) elRes.textContent = window.HUB_DATA.tools.extraResources.length + "份";
    if (elFoot) elFoot.textContent = doneCount + " / " + all.length + " 章";
    if (elBar) elBar.style.width = pct + "%";

    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const txt = state.theme === "dark" ? "切换浅色" : "切换深色";
    const b1 = document.getElementById("themeBtn");
    const b2 = document.getElementById("mobileThemeBtn");
    if (b1) b1.textContent = txt;
    if (b2) b2.textContent = state.theme === "dark" ? "浅色" : "深色";
  }

  function renderResourcesGrid(list) {
    return `<div class="res-grid">${list.map(r => `
      <a class="res-card" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
        <div>
          <div class="res-top">
            <span class="res-type ${esc(r.type || '')}">${esc(r.label)}</span>
            <span class="res-lang">${esc(r.mod ? r.mod + ' · ' : '')}${esc(r.lang)}</span>
          </div>
          <div class="res-title">${esc(r.title)}</div>
          <p class="res-desc">${esc(r.desc)}</p>
        </div>
        <div class="res-link">打开原始学习资料 ↗</div>
      </a>
    `).join("")}</div>`;
  }

  function renderTable(tbl) {
    if (!tbl) return "";
    return `
      ${tbl.caption ? `<h4 style="margin:14px 0 8px;font-size:15px;">${esc(tbl.caption)}</h4>` : ""}
      <div class="table-wrap">
        <table>
          <thead><tr>${tbl.headers.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${tbl.rows.map(row => `<tr>${row.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    `;
  }

  function renderConceptCards(items) {
    if (!items || !items.length) return "";
    return `<div class="concept-grid">${items.map(it => `
      <div class="concept-card ${esc(it.cls || '')}">
        <div class="concept-top">
          <h4>${esc(it.name)}</h4>
          ${it.badge ? `<span class="c-badge">${esc(it.badge)}</span>` : ""}
        </div>
        <p><strong>第一性原理：</strong>${esc(it.principle)}</p>
        ${it.analogy ? `<div class="analogy"><strong>大白话类比：</strong>${esc(it.analogy)}</div>` : ""}
        ${it.pitfall ? `<div class="pitfall"><strong>高频踩坑：</strong>${esc(it.pitfall)}</div>` : ""}
        ${it.rule ? `<div class="rule-tip"><strong>工程/考场口诀：</strong>${esc(it.rule)}</div>` : ""}
      </div>
    `).join("")}</div>`;
  }

  function renderHero(mod) {
    return `
      <section class="hero">
        <div class="eyebrow">${esc(mod.eyebrow)}</div>
        <h2>${esc(mod.title)}</h2>
        <p class="lead">${esc(mod.lead)}</p>
        ${mod.pills ? `<div class="hero-meta">${mod.pills.map(p => `<span class="pill ${esc(p.cls || '')}">${esc(p.text)}</span>`).join("")}</div>` : ""}
      </section>
    `;
  }

  function renderQuizItem(item, indexLabel) {
    const picked = state.quizAnswers[item.id];
    const answered = picked !== undefined;
    const isRight = picked === item.ans;
    return `
      <div class="q-card">
        <div class="q-meta">
          <span class="c-badge">${esc(item.cat)}</span>
          <span>${esc(indexLabel)}</span>
        </div>
        <div class="q-title">${esc(item.q)}</div>
        <div class="q-opts">
          ${item.opts.map((opt, oi) => {
            let cls = "";
            if (answered) {
              if (oi === item.ans) cls = "correct";
              else if (oi === picked) cls = "wrong";
            }
            return `<button class="q-opt ${cls}" data-qid="${esc(item.id)}" data-oid="${oi}">
              <strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}
            </button>`;
          }).join("")}
        </div>
        ${answered ? `<div class="q-exp ${isRight ? 'ok' : 'bad'}">
          <strong>${isRight ? '✓ 回答正确！' : '✗ 回答有误（正确答案：' + String.fromCharCode(65 + item.ans) + '）'}</strong><br/>
          ${esc(item.exp)}
        </div>` : ""}
      </div>
    `;
  }

  // 模块底部随堂自测（学完立刻练，遵循 teach 主动回忆闭环）
  function renderInlineMicroQuiz(quizCat) {
    if (!quizCat) return "";
    const qs = window.HUB_DATA.tools.quiz.filter(q => q.cat === quizCat);
    if (!qs.length) return "";
    const doneRight = qs.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const preview = qs.slice(0, 3);
    return `
      <section class="card">
        <div class="card-head">
          <div>
            <h3>本模块随堂自测（${esc(quizCat)} · 已答对 ${doneRight} / ${qs.length} 题）</h3>
            <p style="margin:4px 0 0;font-size:13px;color:var(--text-3);">学完立刻检测存储强度，下方先刷前 ${preview.length} 题，或一键进入本模块完整专项题库</p>
          </div>
          <button class="mini-btn primary" data-jump-quiz-cat="${esc(quizCat)}">刷本模块全部 ${qs.length} 题 →</button>
        </div>
        ${preview.map((q, idx) => renderQuizItem(q, `随堂题 ${idx + 1} / ${preview.length}`)).join("")}
      </section>
    `;
  }

  function renderCalculator() {
    return `
      <div class="sim-box" id="finopsCalc">
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">互动算账器：前缀缓存（Prefix Caching）能帮你省多少钱？</div>
        <div class="calc-grid">
          <div class="calc-field">
            <label>静态前缀长度：<strong id="cPrefixVal">8,000</strong> Tokens（System+工具+公共文档）</label>
            <input type="range" id="cPrefix" min="1000" max="32000" step="1000" value="8000" />
          </div>
          <div class="calc-field">
            <label>日均请求数：<strong id="cReqVal">5,000</strong> 次/天</label>
            <input type="range" id="cReq" min="500" max="50000" step="500" value="5000" />
          </div>
          <div class="calc-field">
            <label>缓存命中率：<strong id="cHitVal">80</strong>%（假设缓存 Input 打 1 折）</label>
            <input type="range" id="cHit" min="0" max="95" step="5" value="80" />
          </div>
        </div>
        <div class="calc-out">
          <div class="calc-stat"><span>无缓存月度前缀费用（按 $2/1M Input 估）</span><strong id="cRawCost">$2,400</strong></div>
          <div class="calc-stat"><span>开启前缀缓存后月度费用</span><strong id="cCacheCost" style="color:var(--green)">$672</strong></div>
          <div class="calc-stat"><span>每月直接省下预算</span><strong id="cSaveCost" style="color:var(--accent)">$1,728 (72%)</strong></div>
        </div>
      </div>
    `;
  }

  function bindCalculator() {
    const pEl = document.getElementById("cPrefix");
    const rEl = document.getElementById("cReq");
    const hEl = document.getElementById("cHit");
    if (!pEl || !rEl || !hEl) return;
    function calc() {
      const prefix = Number(pEl.value);
      const req = Number(rEl.value);
      const hit = Number(hEl.value) / 100;
      document.getElementById("cPrefixVal").textContent = prefix.toLocaleString();
      document.getElementById("cReqVal").textContent = req.toLocaleString();
      document.getElementById("cHitVal").textContent = Math.round(hit * 100);
      const monthlyTokensM = (prefix * req * 30) / 1e6;
      const pricePerM = 2.0;
      const raw = monthlyTokensM * pricePerM;
      const cached = monthlyTokensM * ((1 - hit) * pricePerM + hit * pricePerM * 0.1);
      const save = raw - cached;
      const pct = raw > 0 ? Math.round((save / raw) * 100) : 0;
      document.getElementById("cRawCost").textContent = "$" + Math.round(raw).toLocaleString();
      document.getElementById("cCacheCost").textContent = "$" + Math.round(cached).toLocaleString();
      document.getElementById("cSaveCost").textContent = "$" + Math.round(save).toLocaleString() + " (" + pct + "%)";
    }
    pEl.addEventListener("input", calc);
    rEl.addEventListener("input", calc);
    hEl.addEventListener("input", calc);
    calc();
  }

  function renderWhileSim(steps) {
    const cur = steps[state.simStep] || steps[0];
    return `
      <div class="sim-box">
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">动手点一点：拆解 1 轮真实 Agent 请求的 While 循环与 JSON 报文</div>
        <div class="sim-btns">
          ${steps.map((s, idx) => `<button class="sim-btn ${idx === state.simStep ? 'active' : ''}" data-sim-step="${idx}">${esc(s.label)}</button>`).join("")}
        </div>
        <div class="sim-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;">
            <strong>${esc(cur.label)}</strong>
            <span class="pill blue">${esc(cur.badge)}</span>
          </div>
          <p style="margin:0 0 10px;font-size:14px;color:var(--text-2);">${esc(cur.desc)}</p>
          <pre class="code-block">${esc(cur.code)}</pre>
        </div>
      </div>
    `;
  }

  function renderTraceSim(spans) {
    const cur = spans[state.traceIdx] || spans[0];
    return `
      <div class="sim-box">
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">互动排障模拟：点开 1 条表面 HTTP 200 却实际翻车的 Trace 树</div>
        <div class="trace-list">
          ${spans.map((sp, idx) => `
            <div class="trace-row ${esc(sp.status)} ${idx === state.traceIdx ? 'active' : ''}" data-trace-idx="${idx}" style="margin-left:${sp.indent * 22}px">
              <span style="font-size:13.5px;font-weight:600;">${esc(sp.name)}</span>
              <span class="tag ${sp.status === 'err' ? 'hot' : sp.status === 'ok' ? 'done' : 'prog'}">${esc(sp.badge)}</span>
            </div>
          `).join("")}
        </div>
        <div class="callout ${cur.status === 'err' ? 'danger' : cur.status === 'ok' ? 'good' : 'warn'}" style="margin-top:12px;">
          <strong>节点诊断详情：</strong>${esc(cur.detail)}
        </div>
      </div>
    `;
  }

  // 通用深度模块渲染器（带二级章节标签 + SVG 图解 + 打卡 + 随堂自测 + 资料库）
  function renderCourseModule(modKey, mod, extraTopHtml) {
    const chapters = mod.chapters;
    const activeId = state.subtabs[modKey] && chapters.some(c => c.id === state.subtabs[modKey])
      ? state.subtabs[modKey]
      : chapters[0].id;
    const ch = chapters.find(c => c.id === activeId) || chapters[0];
    const isDone = !!state.doneChapters[ch.id];
    const diagramSvg = ch.svgKey ? (window.HUB_DATA.diagrams[ch.svgKey] || "") : (ch.svg || "");

    let html = renderHero(mod);
    if (extraTopHtml) html += extraTopHtml;

    html += `<div class="subtabs">${chapters.map(c => {
      const done = !!state.doneChapters[c.id];
      return `<button class="subtab-btn ${c.id === activeId ? 'active' : ''}" data-subtab-mod="${esc(modKey)}" data-subtab-id="${esc(c.id)}">
        <span>${esc(c.tab)}</span>${done ? '<span class="check-dot">✓</span>' : ''}
      </button>`;
    }).join("")}</div>`;

    html += `
      <article class="card">
        <div class="card-head">
          <div>
            <h3>${esc(ch.title)}</h3>
            <p style="margin:4px 0 0;font-size:13.8px;color:var(--text-2);">${esc(ch.summary)}</p>
          </div>
          <button class="done-toggle ${isDone ? 'checked' : ''}" data-toggle-done="${esc(ch.id)}">
            ${isDone ? "✓ 已掌握本章（点击取消）" : "○ 标记本章已掌握"}
          </button>
        </div>
        ${diagramSvg ? `<div class="svg-box">${diagramSvg}</div>` : ""}
        ${modKey === "multi-agent" && ch.id === "ma-1" ? renderWhileSim(mod.simSteps) : ""}
        ${modKey === "evals" && ch.id === "ev-1" ? renderTraceSim(mod.traceSpans) : ""}
        ${ch.hasCalculator ? renderCalculator() : ""}
        ${renderConceptCards(ch.items)}
        ${ch.code ? `<h4 style="margin:14px 0 6px;font-size:14.5px;">标准生产级代码示例</h4><pre class="code-block">${esc(ch.code)}</pre>` : ""}
        ${renderTable(ch.table)}
      </article>
    `;

    // 随堂自测
    if (mod.quizCat) {
      html += renderInlineMicroQuiz(mod.quizCat);
    }

    if (mod.resources && mod.resources.length) {
      html += `
        <section class="card">
          <div class="card-head">
            <div>
              <h3>本模块精选在线学习资料（官方一手文档 &amp; 高星开源教程）</h3>
              <p style="margin:4px 0 0;font-size:13px;color:var(--text-3);">学完概念后可直接点开权威原文与开源仓库动手实操</p>
            </div>
            <button class="mini-btn" data-jump="resources">查看全站全部 ${window.HUB_DATA.tools.extraResources.length} 份资料 →</button>
          </div>
          ${renderResourcesGrid(mod.resources)}
        </section>
      `;
    }
    return html;
  }

  // 页面 1：总控地图
  function renderOverview() {
    const all = getAllChapters();
    const done = all.filter(c => state.doneChapters[c.id]).length;
    const pct = Math.round((done / all.length) * 100);
    const quizTotal = window.HUB_DATA.tools.quiz.length;
    const quizAnsCount = Object.keys(state.quizAnswers).length;
    const quizRight = window.HUB_DATA.tools.quiz.filter(q => state.quizAnswers[q.id] === q.ans).length;

    const moduleRows = [
      { tab: "foundations", stage: "新 · 零基础必看", cls: "done", name: "00 基础概念科普馆", desc: "Token / Embedding / Attention / 预训练三阶段 / 量化显存速算 / 向量库 HNSW / 四代演进与多模态", chs: window.HUB_DATA.foundations.chapters },
      { tab: "aca", stage: "已完成 · 经验库", cls: "done", name: "ACA 核心难点与高频错题库", desc: "8 大高频原理与错题坑位（MoE/计算外包/调优阶梯/RAG 失效/过拟合/合规）", chs: window.HUB_DATA.completed.aca.chapters },
      { tab: "fde", stage: "已完成 · 经验库", cls: "done", name: "FDE 交付与 Agent 协作 10 法则", desc: "规格先行、任务原子化、证据核验、上下文洁癖、最小权限护栏与系统复利", chs: window.HUB_DATA.completed.fde.chapters },
      { tab: "acp", stage: "重点攻坚中", cls: "hot", name: "01 阿里云 ACP V2.1 全套精讲", desc: "第 0 课难词急救 + 六大权重模块全章深讲 + 微调/时序流程图 + 14 组红黑避坑榜", chs: window.HUB_DATA.acp.chapters },
      { tab: "api", stage: "进行中 · 核心", cls: "prog", name: "02 大模型 API 架构、性能与合规", desc: "Prefill/Decode 物理层、TTFT/TPOT、PagedAttention/Prefix Caching、AI 网关与 ZDR 合规", chs: window.HUB_DATA.api.chapters },
      { tab: "multi-agent", stage: "进行中 · 核心", cls: "prog", name: "03 Multi-Agent 协作原理", desc: "While 循环模拟器、单 Agent 三大瓶颈、Anthropic 五大编排拓扑图、State 隔离与 MCP/A2A", chs: window.HUB_DATA.agents.multiAgent.chapters },
      { tab: "evals", stage: "进行中 · 核心", cls: "prog", name: "04 Agent 评测与可观测性", desc: "Trace 树翻车排障模拟、三层评测金字塔、EDD 闭环流程图、Outcome vs Trajectory 与工具矩阵", chs: window.HUB_DATA.agents.evals.chapters },
      { tab: "pillars", stage: "进阶母学科", cls: "info", name: "05 AI 工程铁三角母学科与书单", desc: "上下文治理、Token 单位经济学（含缓存算账器）、Agent 控制论与 14 天路线图", chs: window.HUB_DATA.pillars.chapters }
    ];

    return `
      <section class="hero">
        <div class="eyebrow">AI ENGINEERING KNOWLEDGE PORTAL · 纯技术公开学习站</div>
        <h2>AI 工程与架构深度学习站（零基础科普 · 8 大架构流程图 · 50 题实战库）</h2>
        <p class="lead">从最底层的 Token、向量、注意力机制一路打通到阿里云 ACP、API 推理网关、Multi-Agent 与评测体系。每章配大白话类比、双主题 SVG 流程图、随堂测验与官方权威资料。</p>
        <div class="hero-meta">
          <button class="mini-btn primary" data-jump="foundations">零基础先看：00 概念科普馆 →</button>
          <button class="mini-btn" data-jump="diagrams">一屏看遍 8 张架构流程图</button>
          <button class="mini-btn" data-jump="acp">直奔 01 阿里云 ACP 精讲</button>
          <button class="mini-btn" data-jump="quiz">刷 50 题全科题库</button>
        </div>
      </section>

      <section class="kpi-grid">
        <div class="kpi">
          <div class="k-label">章节学习总进度</div>
          <div class="k-val">${pct}%</div>
          <div class="k-sub">已打卡 ${done} / ${all.length} 个深度章节</div>
        </div>
        <div class="kpi">
          <div class="k-label">全科实战题库战绩</div>
          <div class="k-val">${quizRight} / ${quizTotal}</div>
          <div class="k-sub">已作答 ${quizAnsCount} 题 · 支持错题筛查</div>
        </div>
        <div class="kpi">
          <div class="k-label">双主题架构流程图</div>
          <div class="k-val">${window.HUB_DATA.diagrams.gallery.length} 张</div>
          <div class="k-sub">暗亮自适配离线 SVG 图谱</div>
        </div>
        <div class="kpi">
          <div class="k-label">术语词典 / 资料库</div>
          <div class="k-val">${window.HUB_DATA.tools.glossary.length}词 · ${window.HUB_DATA.tools.extraResources.length}份</div>
          <div class="k-sub">词源秒搜 + 全网一手开源资料</div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <h3>全站学习模块总表（从零基础科普一路通到架构实战）</h3>
          <span class="pill blue">每模块自带：深度课文 + SVG 流程图 + 随堂自测 + 外部资料</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>状态</th><th>学习模块</th><th>核心覆盖内容</th><th>章节打卡</th><th>操作</th></tr></thead>
            <tbody>
              ${moduleRows.map(r => {
                const d = r.chs.filter(c => state.doneChapters[c.id]).length;
                return `<tr>
                  <td><span class="tag ${r.cls}">${esc(r.stage)}</span></td>
                  <td><strong>${esc(r.name)}</strong></td>
                  <td>${esc(r.desc)}</td>
                  <td style="white-space:nowrap;"><strong>${d} / ${r.chs.length}</strong> 章</td>
                  <td><button class="mini-btn" data-jump="${r.tab}">进入学习</button></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <h3>推荐学习切入路径（每次只专注 10–15 分钟）</h3>
          <span class="pill green">小步快跑 · 立刻自测</span>
        </div>
        <div class="concept-grid">
          <div class="concept-card green">
            <div class="concept-top"><h4>路径 1｜先补齐底层概念直觉</h4><span class="c-badge">10 分钟</span></div>
            <p>先看 <strong>00 基础概念科普馆</strong> 的图 1（吐字流水线）与图 3（五级架构演进），顺手做完页底 3 道随堂科普题。</p>
            <button class="mini-btn primary" data-jump="foundations">打开基础概念科普馆 →</button>
          </div>
          <div class="concept-card">
            <div class="concept-top"><h4>路径 2｜直奔阿里云 ACP 与核心流程图</h4><span class="c-badge">15 分钟</span></div>
            <p>在 <strong>架构图谱画廊</strong> 一次扫完 8 张核心流程图，再切到 <strong>01 阿里云 ACP</strong> 刷第 1 章 RAG 与 16 道专项题。</p>
            <button class="mini-btn primary" data-jump="diagrams">打开 8 大流程图画廊 →</button>
          </div>
        </div>
      </section>
    `;
  }

  // 新页面：架构图谱与流程画廊（8 张 baoyu-diagram SVG 全集）
  function renderDiagramsPage() {
    const items = window.HUB_DATA.diagrams.gallery;
    return `
      <section class="hero">
        <div class="eyebrow">VISUAL ARCHITECTURE &amp; FLOW GALLERY · 图像流程规划总览</div>
        <h2>全站 8 大核心架构图与流程图画廊（深浅双主题离线 SVG）</h2>
        <p class="lead">一屏看清从大模型内部 6 步吐字流水线、三阶段训练、五级应用演进、微调与蒸馏对比、Function Calling 安全时序，到企业网关、Multi-Agent 拓扑与 EDD 负反馈闭环。</p>
      </section>
      ${items.map(g => `
        <section class="card">
          <div class="card-head">
            <div>
              <span class="c-badge" style="margin-bottom:6px;display:inline-block;">${esc(g.mod)}</span>
              <h3>${esc(g.title)}</h3>
            </div>
            <button class="mini-btn" data-jump="${esc(g.tab)}">跳去精讲该模块 →</button>
          </div>
          <div class="svg-box">${g.svg}</div>
        </section>
      `).join("")}
    `;
  }

  // 页面 2：互联网精选资料总库
  function renderResourcesPage() {
    const all = window.HUB_DATA.tools.extraResources;
    const mods = ["全部", ...Array.from(new Set(all.map(r => r.mod)))];
    const q = state.resQuery.trim().toLowerCase();
    const filtered = all.filter(r => {
      const okMod = state.resMod === "全部" || r.mod === state.resMod;
      const okQ = !q || (r.title + " " + r.desc + " " + r.mod + " " + r.label).toLowerCase().includes(q);
      return okMod && okQ;
    });

    return `
      <section class="hero">
        <div class="eyebrow">CURATED INTERNET LEARNING RESOURCES · 全网高质量资料总索引</div>
        <h2>互联网精选学习资料库（${all.length} 份一手官方文档、开源教程与经典书单）</h2>
        <p class="lead">覆盖零基础动画科普、阿里云 ACP 官方开源代码库、Anthropic/OpenAI 工程指南、vLLM/SGLang 推理文档、Langfuse/Promptfoo 评测工具及经典母学科著作。</p>
      </section>
      <section class="card">
        <div class="filter-bar">
          <input class="search-input" id="resSearchInput" placeholder="搜索资料关键词：如 3Blue1Brown、ACP、RAG、vLLM、Anthropic、Langfuse..." value="${esc(state.resQuery)}" />
        </div>
        <div class="filter-bar">
          ${mods.map(m => `<button class="chip ${state.resMod === m ? 'active' : ''}" data-res-mod="${esc(m)}">${esc(m)}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-3);margin-bottom:8px;">当前匹配：<strong>${filtered.length}</strong> 份权威外部资料（点击卡片新标签页打开）</div>
        ${renderResourcesGrid(filtered)}
      </section>
    `;
  }

  // 页面 3：66 词秒搜词典
  function renderGlossaryPage() {
    const all = window.HUB_DATA.tools.glossary;
    const cats = ["全部", ...Array.from(new Set(all.map(g => g.cat)))];
    const q = state.glossQuery.trim().toLowerCase();
    const filtered = all.filter(g => {
      const okCat = state.glossCat === "全部" || g.cat === state.glossCat;
      const okQ = !q || (g.term + " " + g.full + " " + g.plain + " " + g.exam).toLowerCase().includes(q);
      return okCat && okQ;
    });

    return `
      <section class="hero">
        <div class="eyebrow">INSTANT ETYMOLOGY GLOSSARY · 全站术语秒搜</div>
        <h2>${all.length} 个核心 AI 底层概念与 ACP 术语词源秒搜词典</h2>
        <p class="lead">不靠死记硬背英文缩写：每条直接给出「英文全称 + 一句话大白话直觉 + 考试/生产信号」。</p>
      </section>
      <section class="card">
        <div class="filter-bar">
          <input class="search-input" id="glossSearchInput" placeholder="输入任意缩写或中文秒搜：Token、HNSW、VLM、BM25、QLoRA、DSW、TTFT、MCP..." value="${esc(state.glossQuery)}" />
        </div>
        <div class="filter-bar">
          ${cats.map(c => `<button class="chip ${state.glossCat === c ? 'active' : ''}" data-gloss-cat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-3);margin-bottom:10px;">共匹配 <strong>${filtered.length}</strong> 个词条</div>
        <div class="gloss-grid">
          ${filtered.map(g => `
            <div class="gloss-card">
              <div class="gloss-head">
                <span class="gloss-term">${esc(g.term)}</span>
                <span class="c-badge">${esc(g.cat)}</span>
              </div>
              <div class="gloss-full">${esc(g.full)}</div>
              <div class="gloss-plain">${esc(g.plain)}</div>
              <div class="gloss-exam">⚡ ${esc(g.exam)}</div>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  // 页面 4：全科分层题库（50 题）
  function renderQuizPage() {
    const all = window.HUB_DATA.tools.quiz;
    const cats = ["全部", ...Array.from(new Set(all.map(q => q.cat)))];
    const filtered = all.filter(q => {
      const okCat = state.quizCat === "全部" || q.cat === state.quizCat;
      const ans = state.quizAnswers[q.id];
      const okWrong = !state.quizOnlyWrong || (ans !== undefined && ans !== q.ans);
      return okCat && okWrong;
    });

    const totalAnswered = Object.keys(state.quizAnswers).length;
    const totalCorrect = all.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const wrongCount = all.filter(q => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.ans).length;

    return `
      <section class="hero">
        <div class="eyebrow">ACTIVE RECALL QUIZ ENGINE · 费曼主动回忆检测</div>
        <h2>全科分层实战题库（共 ${all.length} 题，选项等长防蒙题 + 错题专攻）</h2>
        <p class="lead">覆盖基础概念科普（10题）、ACP V2.1 专项（16题）、ACA 易错（5题）、API 与推理（6题）、Multi-Agent（5题）、评测可观测（4题）与铁三角学科（4题）。</p>
        <div class="hero-meta">
          <span class="pill green">已答对：${totalCorrect} / ${all.length}</span>
          <span class="pill blue">已作答：${totalAnswered} 题</span>
          <span class="pill amber">当前错题：${wrongCount} 题</span>
        </div>
      </section>

      <section class="card">
        <div class="filter-bar">
          ${cats.map(c => `<button class="chip ${state.quizCat === c ? 'active' : ''}" data-quiz-cat="${esc(c)}">${esc(c)}</button>`).join("")}
          <button class="chip ${state.quizOnlyWrong ? 'active' : ''}" id="toggleWrongBtn">只看错题 (${wrongCount})</button>
          <button class="mini-btn" id="clearQuizBtn" style="margin-left:auto;">清空刷题记录</button>
        </div>
      </section>

      ${filtered.length === 0 ? `<div class="card"><p style="margin:0;color:var(--text-2);">当前筛选条件下没有题目（如果是「只看错题」，说明你还没有错题，继续保持！）。</p></div>` : filtered.map((item, idx) => renderQuizItem(item, `第 ${idx + 1} / ${filtered.length} 题`)).join("")}
    `;
  }

  function render() {
    const root = document.getElementById("contentRoot");
    const D = window.HUB_DATA;
    let html = "";

    if (state.tab === "overview") html = renderOverview();
    else if (state.tab === "diagrams") html = renderDiagramsPage();
    else if (state.tab === "resources") html = renderResourcesPage();
    else if (state.tab === "glossary") html = renderGlossaryPage();
    else if (state.tab === "quiz") html = renderQuizPage();
    else if (state.tab === "foundations") html = renderCourseModule("foundations", D.foundations);
    else if (state.tab === "aca") html = renderCourseModule("aca", D.completed.aca);
    else if (state.tab === "fde") html = renderCourseModule("fde", D.completed.fde);
    else if (state.tab === "acp") {
      const weightHtml = `
        <details class="fold">
          <summary>展开查看：阿里云大模型高级工程师 ACP V2.1 考试规格与六大权重全景表（80 分及格）</summary>
          <div class="table-wrap" style="margin-top:8px;">
            <table>
              <thead><tr><th>章节</th><th>核心模块</th><th>考纲权重</th><th>核心高频考点</th><th>备考难度提示</th></tr></thead>
              <tbody>
                ${D.acp.examWeights.map(w => `<tr>
                  <td><strong>${esc(w.ch)}</strong></td>
                  <td><strong>${esc(w.mod)}</strong></td>
                  <td><span class="pill amber">${esc(w.weight)}</span></td>
                  <td>${esc(w.focus)}</td>
                  <td>${esc(w.diff)}</td>
                </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </details>
      `;
      html = renderCourseModule("acp", D.acp, weightHtml);
    }
    else if (state.tab === "api") html = renderCourseModule("api", D.api);
    else if (state.tab === "multi-agent") html = renderCourseModule("multi-agent", D.agents.multiAgent);
    else if (state.tab === "evals") html = renderCourseModule("evals", D.agents.evals);
    else if (state.tab === "pillars") html = renderCourseModule("pillars", D.pillars);

    root.innerHTML = html;
    updateGlobalBadges();
    bindDynamicEvents();
  }

  function closeMobileDrawer() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("backdrop").classList.remove("open");
  }

  function switchTab(tabName) {
    state.tab = tabName;
    saveState();
    closeMobileDrawer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindDynamicEvents() {
    document.querySelectorAll("[data-jump]").forEach(el => {
      el.addEventListener("click", () => switchTab(el.dataset.jump));
    });
    document.querySelectorAll("[data-jump-quiz-cat]").forEach(el => {
      el.addEventListener("click", () => {
        state.quizCat = el.dataset.jumpQuizCat;
        state.quizOnlyWrong = false;
        switchTab("quiz");
      });
    });
    document.querySelectorAll("[data-subtab-mod]").forEach(el => {
      el.addEventListener("click", () => {
        state.subtabs[el.dataset.subtabMod] = el.dataset.subtabId;
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-toggle-done]").forEach(el => {
      el.addEventListener("click", () => {
        const cid = el.dataset.toggleDone;
        state.doneChapters[cid] = !state.doneChapters[cid];
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-sim-step]").forEach(el => {
      el.addEventListener("click", () => {
        state.simStep = Number(el.dataset.simStep);
        saveState();
        render();
      });
    });
    document.querySelectorAll("[data-trace-idx]").forEach(el => {
      el.addEventListener("click", () => {
        state.traceIdx = Number(el.dataset.traceIdx);
        saveState();
        render();
      });
    });
    bindCalculator();

    const resInput = document.getElementById("resSearchInput");
    if (resInput) {
      resInput.addEventListener("input", e => {
        state.resQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const ni = document.getElementById("resSearchInput");
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    document.querySelectorAll("[data-res-mod]").forEach(el => {
      el.addEventListener("click", () => {
        state.resMod = el.dataset.resMod;
        render();
      });
    });

    const glossInput = document.getElementById("glossSearchInput");
    if (glossInput) {
      glossInput.addEventListener("input", e => {
        state.glossQuery = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const ni = document.getElementById("glossSearchInput");
        if (ni) { ni.focus(); ni.setSelectionRange(pos, pos); }
      });
    }
    document.querySelectorAll("[data-gloss-cat]").forEach(el => {
      el.addEventListener("click", () => {
        state.glossCat = el.dataset.glossCat;
        render();
      });
    });

    document.querySelectorAll("[data-quiz-cat]").forEach(el => {
      el.addEventListener("click", () => {
        state.quizCat = el.dataset.quizCat;
        render();
      });
    });
    const wrongBtn = document.getElementById("toggleWrongBtn");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", () => {
        state.quizOnlyWrong = !state.quizOnlyWrong;
        render();
      });
    }
    const clearQuizBtn = document.getElementById("clearQuizBtn");
    if (clearQuizBtn) {
      clearQuizBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        state.quizOnlyWrong = false;
        saveState();
        render();
      });
    }
    document.querySelectorAll("[data-qid]").forEach(el => {
      el.addEventListener("click", () => {
        state.quizAnswers[el.dataset.qid] = Number(el.dataset.oid);
        saveState();
        render();
      });
    });
  }

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }
  document.getElementById("themeBtn").addEventListener("click", toggleTheme);
  document.getElementById("mobileThemeBtn").addEventListener("click", toggleTheme);
  document.getElementById("quickSearchBtn").addEventListener("click", () => {
    switchTab("glossary");
    setTimeout(() => { const i = document.getElementById("glossSearchInput"); if (i) i.focus(); }, 60);
  });
  document.getElementById("mobileSearchBtn").addEventListener("click", () => {
    switchTab("glossary");
    setTimeout(() => { const i = document.getElementById("glossSearchInput"); if (i) i.focus(); }, 60);
  });
  document.getElementById("menuBtn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("backdrop").classList.add("open");
  });
  document.getElementById("backdrop").addEventListener("click", closeMobileDrawer);
  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
    applyTheme();
    render();
  });

  applyTheme();
  render();
})();
