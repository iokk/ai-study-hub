(function () {
  const STORAGE_KEY = "ai_study_hub_v6_state";
  const DEFAULT_STATE = {
    theme: "light",
    deepMode: false, // 默认极简由浅入深模式：只露「一句话 + 例子」，原理/案例/微实验/表格/刷题默认折叠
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
    diagMod: "全部",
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
      ...D.pillars.chapters.map(c => ({ id: c.id, mod: "05 铁三角母学科", tab: "pillars", title: c.tab })),
      ...D.enterprise.chapters.map(c => ({ id: c.id, mod: "06 企业 AI 实战工坊", tab: "enterprise", title: c.tab }))
    ];
  }

  function updateGlobalBadges() {
    const all = getAllChapters();
    const doneCount = all.filter(c => state.doneChapters[c.id]).length;
    const pct = Math.round((doneCount / all.length) * 100);
    const quizTotal = window.HUB_DATA.tools.quiz.length;
    const quizCorrect = window.HUB_DATA.tools.quiz.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const diagTotal = window.HUB_DATA.diagrams.gallery.length;
    const glossTotal = window.HUB_DATA.tools.glossary.length;
    const resTotal = window.HUB_DATA.tools.extraResources.length;

    const elProg = document.getElementById("navProgBadge");
    const elDiag = document.getElementById("navDiagramCount");
    const elQuiz = document.getElementById("navQuizBadge");
    const elGloss = document.getElementById("navGlossCount");
    const elQuick = document.getElementById("quickSearchBtn");
    const elRes = document.getElementById("navResCount");
    const elFoot = document.getElementById("sidebarProgText");
    const elBar = document.getElementById("sidebarProgBar");

    if (elProg) elProg.textContent = pct + "%";
    if (elDiag) elDiag.textContent = diagTotal + "张SVG";
    if (elQuiz) elQuiz.textContent = quizCorrect + "/" + quizTotal;
    if (elGloss) elGloss.textContent = glossTotal + "词";
    if (elQuick) elQuick.textContent = glossTotal + "词秒搜";
    if (elRes) elRes.textContent = resTotal + "份";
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

  function renderModeBar() {
    return `
      <div class="mode-bar ${state.deepMode ? 'deep' : ''}">
        <div>
          ${state.deepMode
            ? '<strong>🔬 当前：深度全展开模式</strong>（同时展开底层原理、工程案例、动手微实验与随堂测验）'
            : '<strong>🌱 当前：极简由浅入深模式</strong>（每张卡先看「一句话 + 例子」，案例/实验/原理按需点开）'}
        </div>
        <button class="mode-switch-btn" id="toggleDepthBtn">
          ${state.deepMode ? '切回极简模式 🌱' : '一键展开全部深度解析 🔬'}
        </button>
      </div>
    `;
  }

  function renderChapterVocab(chapterId) {
    const vocab = (window.HUB_DATA.plainMap && window.HUB_DATA.plainMap.chapterVocab && window.HUB_DATA.plainMap.chapterVocab[chapterId]) || [];
    if (!vocab.length) return "";
    return `
      <div class="vocab-box">
        <div class="vocab-head">
          <strong>🔤 本章先认词（30 秒扫清英文缩写，往下读不卡壳）</strong>
          <span>共 ${vocab.length} 个核心词</span>
        </div>
        <div class="vocab-list">
          ${vocab.map(v => `
            <div class="vocab-item">
              <div class="vocab-top">
                <span class="vocab-abbr">${esc(v.abbr)}</span>
                <span class="vocab-full">${esc(v.full)}</span>
                <span class="vocab-mem">${esc(v.mem)}</span>
              </div>
              <div class="vocab-why">为什么这么简写：${esc(v.why)}</div>
              <div class="vocab-def">一句话意思：${esc(v.def)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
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
      ${tbl.caption ? `<h4 style="margin:6px 0 8px;font-size:15px;">${esc(tbl.caption)}</h4>` : ""}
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
    const map = (window.HUB_DATA.plainMap && window.HUB_DATA.plainMap.cards) || {};
    return `<div class="concept-grid">${items.map(it => {
      const p = map[it.name] || {};
      const simple = it.simple || p.simple || it.principle;
      const example = it.example || p.example || it.analogy;
      return `
        <div class="concept-card ${esc(it.cls || '')}">
          <div class="concept-top">
            <h4>${esc(it.name)}</h4>
            ${it.badge ? `<span class="c-badge">${esc(it.badge)}</span>` : ""}
          </div>
          <p class="simple-line">💡 一句话：${esc(simple)}</p>
          ${example ? `<div class="example-line"><strong>🍎 举个例子：</strong>${esc(example)}</div>` : ""}
          <details class="deep-fold" ${state.deepMode ? "open" : ""}>
            <summary>展开深挖：底层原理 · 常见踩坑 · 记忆口诀</summary>
            <div class="deep-body">
              <p><strong>底层原理：</strong>${esc(it.principle)}</p>
              ${it.pitfall ? `<div class="pitfall"><strong>常见踩坑：</strong>${esc(it.pitfall)}</div>` : ""}
              ${it.rule ? `<div class="rule-tip"><strong>记忆口诀：</strong>${esc(it.rule)}</div>` : ""}
            </div>
          </details>
        </div>
      `;
    }).join("")}</div>`;
  }

  function renderCaseDrawer(chapterId) {
    const c = window.HUB_DATA.chapterCases && window.HUB_DATA.chapterCases[chapterId];
    if (!c) return "";
    return `
      <details class="section-drawer" style="margin-top:14px;" ${state.deepMode ? "open" : ""}>
        <summary>
          <span>🏗️ 真实工程案例拆解：${esc(c.title)}</span>
          <span class="c-badge">${esc(c.tag || "实战复盘")}</span>
        </summary>
        <div class="case-body">
          ${c.metrics && c.metrics.length ? `
            <div class="case-metrics">
              ${c.metrics.map(m => `
                <div class="metric-chip">
                  <div class="m-label">${esc(m.k)}</div>
                  <div class="m-vals">
                    <span class="m-before">${esc(m.before)}</span>
                    <span>→</span>
                    <span class="m-after">${esc(m.after)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : ""}
          <p class="case-scenario"><strong>故障现场：</strong>${esc(c.scenario)}</p>
          <ol class="case-steps">
            ${c.steps.map(s => `<li>${esc(s)}</li>`).join("")}
          </ol>
          <div class="case-takeaway"><strong>💡 架构师复盘 takeaway：</strong>${esc(c.takeaway)}</div>
        </div>
      </details>
    `;
  }

  function renderLabDrawer(chapterId) {
    const lab = window.HUB_DATA.chapterLabs && window.HUB_DATA.chapterLabs[chapterId];
    if (!lab) return "";
    return `
      <details class="section-drawer" style="margin-top:14px;" ${state.deepMode ? "open" : ""}>
        <summary>
          <span>🧪 动手微实验：${esc(lab.title)}</span>
          <span class="c-badge">${esc(lab.time)}</span>
        </summary>
        <div class="lab-body">
          <div class="lab-meta-row">
            <p class="lab-goal"><strong>实验目标：</strong>${esc(lab.goal)}</p>
            <button class="copy-btn" data-copy-lab="${esc(chapterId)}">复制实验代码</button>
          </div>
          <div class="code-wrap">
            <pre class="code-block" id="lab-code-${esc(chapterId)}">${esc(lab.code)}</pre>
          </div>
          <div class="lab-expected"><strong>✅ 预期观察结果：</strong>${esc(lab.expected)}</div>
          <div class="break-it-box"><strong>💥 ${esc(lab.breakIt)}</strong></div>
        </div>
      </details>
    `;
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

  function renderInlineMicroQuiz(quizCat) {
    if (!quizCat) return "";
    const qs = window.HUB_DATA.tools.quiz.filter(q => q.cat === quizCat);
    if (!qs.length) return "";
    const doneRight = qs.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const preview = qs.slice(0, 3);
    return `
      <details class="section-drawer" ${state.deepMode ? "open" : ""}>
        <summary>
          <span>✏️ 顺手测 3 题检查懂了没（${esc(quizCat)} · 已答对 ${doneRight}/${qs.length}）</span>
          <span class="c-badge">点击展开刷题</span>
        </summary>
        <div style="margin-bottom:10px;display:flex;justify-content:flex-end;">
          <button class="mini-btn primary" data-jump-quiz-cat="${esc(quizCat)}">刷本模块全部 ${qs.length} 题 →</button>
        </div>
        ${preview.map((q, idx) => renderQuizItem(q, `随堂题 ${idx + 1} / ${preview.length}`)).join("")}
      </details>
    `;
  }

  function renderCalculator() {
    return `
      <div class="sim-box" id="finopsCalc">
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">互动算账器：拖滑块看「前缀缓存」每月省多少钱</div>
        <div class="calc-grid">
          <div class="calc-field">
            <label>静态前缀长度：<strong id="cPrefixVal">8,000</strong> Tokens</label>
            <input type="range" id="cPrefix" min="1000" max="32000" step="1000" value="8000" />
          </div>
          <div class="calc-field">
            <label>日均请求数：<strong id="cReqVal">5,000</strong> 次/天</label>
            <input type="range" id="cReq" min="500" max="50000" step="500" value="5000" />
          </div>
          <div class="calc-field">
            <label>缓存命中率：<strong id="cHitVal">80</strong>%</label>
            <input type="range" id="cHit" min="0" max="95" step="5" value="80" />
          </div>
        </div>
        <div class="calc-out">
          <div class="calc-stat"><span>无缓存月费（估）</span><strong id="cRawCost">$2,400</strong></div>
          <div class="calc-stat"><span>开启缓存后月费</span><strong id="cCacheCost" style="color:var(--green)">$672</strong></div>
          <div class="calc-stat"><span>每月直接省下</span><strong id="cSaveCost" style="color:var(--accent)">$1,728 (72%)</strong></div>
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
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">动手点一点：4 步看懂 Agent 底层其实就是一个 While 循环</div>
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
        <div style="font-weight:800;margin-bottom:8px;font-size:15px;">互动排障模拟：点开每一步，抓出“没报错却答错”的元凶</div>
        <div class="trace-list">
          ${spans.map((sp, idx) => `
            <div class="trace-row ${esc(sp.status)} ${idx === state.traceIdx ? 'active' : ''}" data-trace-idx="${idx}" style="margin-left:${sp.indent * 20}px">
              <span style="font-size:13.5px;font-weight:600;">${esc(sp.name)}</span>
              <span class="tag ${sp.status === 'err' ? 'hot' : sp.status === 'ok' ? 'done' : 'prog'}">${esc(sp.badge)}</span>
            </div>
          `).join("")}
        </div>
        <div class="callout ${cur.status === 'err' ? 'danger' : cur.status === 'ok' ? 'good' : 'warn'}" style="margin-top:12px;">
          <strong>节点诊断：</strong>${esc(cur.detail)}
        </div>
      </div>
    `;
  }

  function renderCourseModule(modKey, mod, extraTopHtml) {
    const chapters = mod.chapters;
    const activeId = state.subtabs[modKey] && chapters.some(c => c.id === state.subtabs[modKey])
      ? state.subtabs[modKey]
      : chapters[0].id;
    const ch = chapters.find(c => c.id === activeId) || chapters[0];
    const isDone = !!state.doneChapters[ch.id];
    const diagramSvg = ch.svgKey ? (window.HUB_DATA.diagrams[ch.svgKey] || "") : (ch.svg || "");
    const diagramGuide = ch.svgKey && window.HUB_DATA.plainMap && window.HUB_DATA.plainMap.diagrams[ch.svgKey];
    const hasItems = ch.items && ch.items.length > 0;

    let html = renderHero(mod);
    html += renderModeBar();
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
            <p style="margin:4px 0 0;font-size:14px;color:var(--text-2);">${esc(ch.summary)}</p>
          </div>
          <button class="done-toggle ${isDone ? 'checked' : ''}" data-toggle-done="${esc(ch.id)}">
            ${isDone ? "✓ 已掌握本章" : "○ 标记已掌握"}
          </button>
        </div>

        ${renderChapterVocab(ch.id)}

        ${diagramSvg ? `
          ${diagramGuide ? `<div class="diagram-tldr"><strong>🗺️ ${esc(diagramGuide)}</strong></div>` : ""}
          <div class="svg-box" data-zoom-svg="${esc(ch.svgKey || '')}" data-zoom-title="${esc(ch.title)}">
            <span class="svg-zoom-hint">点击放大 ⤢</span>
            ${diagramSvg}
          </div>
        ` : ""}

        ${modKey === "multi-agent" && ch.id === "ma-1" ? renderWhileSim(mod.simSteps) : ""}
        ${modKey === "evals" && ch.id === "ev-1" ? renderTraceSim(mod.traceSpans) : ""}
        ${ch.hasCalculator ? renderCalculator() : ""}

        ${renderConceptCards(ch.items)}

        ${renderCaseDrawer(ch.id)}
        ${renderLabDrawer(ch.id)}

        ${ch.code ? `
          <details class="section-drawer" style="margin-top:14px;" ${state.deepMode ? "open" : ""}>
            <summary><span>💻 展开看标准生产级代码示例</span><span class="c-badge">按需查看</span></summary>
            <pre class="code-block">${esc(ch.code)}</pre>
          </details>
        ` : ""}

        ${ch.table ? (
          hasItems
            ? `<details class="section-drawer" style="margin-top:14px;" ${state.deepMode ? "open" : ""}>
                 <summary><span>📋 展开速查表：${esc(ch.table.caption || '核心对照表')}</span><span class="c-badge">点击展开</span></summary>
                 ${renderTable(ch.table)}
               </details>`
            : renderTable(ch.table)
        ) : ""}
      </article>
    `;

    if (mod.quizCat) {
      html += renderInlineMicroQuiz(mod.quizCat);
    }

    if (mod.resources && mod.resources.length) {
      html += `
        <details class="section-drawer" ${state.deepMode ? "open" : ""}>
          <summary>
            <span>📚 想深挖？本模块精选官方与开源资料（${mod.resources.length} 份）</span>
            <span class="c-badge">点击展开直达</span>
          </summary>
          <div style="margin-bottom:10px;display:flex;justify-content:flex-end;">
            <button class="mini-btn" data-jump="resources">查看全站全部 ${window.HUB_DATA.tools.extraResources.length} 份资料 →</button>
          </div>
          ${renderResourcesGrid(mod.resources)}
        </details>
      `;
    }
    return html;
  }

  function renderOverview() {
    const all = getAllChapters();
    const done = all.filter(c => state.doneChapters[c.id]).length;
    const pct = Math.round((done / all.length) * 100);
    const quizTotal = window.HUB_DATA.tools.quiz.length;
    const quizRight = window.HUB_DATA.tools.quiz.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const diagTotal = window.HUB_DATA.diagrams.gallery.length;
    const caseTotal = Object.keys(window.HUB_DATA.chapterCases || {}).length;
    const labTotal = Object.keys(window.HUB_DATA.chapterLabs || {}).length;

    const moduleRows = [
      { tab: "foundations", stage: "第 1 步 · 必看", cls: "done", name: "00 基础概念科普馆", desc: "4 张图 + 3 个微实验：吃透 Token、向量/HNSW、注意力、量化与五级演进" },
      { tab: "acp", stage: "第 2 步 · 重点", cls: "hot", name: "01 阿里云 ACP 全套精讲", desc: "7 张架构图 + 真实 RAG/蒸馏案例：打穿 V2.1 六大考纲与 PAI 三剑客" },
      { tab: "api", stage: "第 3 步 · 进阶", cls: "prog", name: "02 大模型 API 架构与合规", desc: "Prefill/Decode 物理瓶颈、PagedAttention/前缀缓存省钱与企业网关" },
      { tab: "multi-agent", stage: "第 4 步 · 进阶", cls: "prog", name: "03 Multi-Agent 协作原理", desc: "While 模拟器 + 25 行手写 Agent 实验 + 5 大编排模式 + MCP/Skills/A2A" },
      { tab: "evals", stage: "第 5 步 · 进阶", cls: "prog", name: "04 Agent 评测与可观测性", desc: "Trace 排障模拟 + Promptfoo CI 微实验 + 三层评测金字塔" },
      { tab: "pillars", stage: "第 6 步 · 拔高", cls: "info", name: "05 铁三角母学科与书单", desc: "上下文 4 刀、Token 算账器与 FinOps 账本、控制论 Harness 护栏" },
      { tab: "enterprise", stage: "第 7 步 · 100x实战", cls: "hot", name: "06 企业 AI 方案落地工坊", desc: "Docling/MinerU 清洗、Text-to-SQL 语义层/RLS、PoC 量化验收与 10 类架构决策表" },
      { tab: "aca", stage: "已沉淀经验", cls: "done", name: "ACA 8 大核心难点经验库", desc: "MoE 稀疏路由图、数值计算外包、调优 4 级阶梯与过拟合止损" },
      { tab: "fde", stage: "已沉淀经验", cls: "done", name: "FDE 交付与 Agent 10 法则", desc: "验收先行、原子拆解、双轨隔离、事实核验与高危护栏（配 10 题专项测验）" }
    ];

    return `
      <section class="hero">
        <div class="eyebrow">AI ENGINEERING HUB · v6 100x 知识密度与由浅入深版</div>
        <h2>先看一句话 + 例子秒懂，再按需下钻 27 张架构图、工程案例与动手微实验</h2>
        <p class="lead">每章开头自带 <strong>30 秒先认词</strong>，正文默认零压感单列排布；想冲 100 倍工程深度，随时点开「真实案例前后对比」「可复制动手微实验（含故意搞坏对照）」和 <strong>${quizTotal} 题反泄露题库</strong>。</p>
        <div class="hero-meta">
          <button class="mini-btn primary" data-jump="foundations">零基础起步：00 概念科普馆 →</button>
          <button class="mini-btn" data-jump="enterprise">100x 实战：06 企业方案工坊</button>
          <button class="mini-btn" data-jump="diagrams">看全套 ${diagTotal} 张架构图</button>
          <button class="mini-btn" data-jump="quiz">刷 ${quizTotal} 题全科题库</button>
        </div>
      </section>

      ${renderModeBar()}

      <section class="kpi-grid">
        <div class="kpi">
          <div class="k-label">章节学习进度</div>
          <div class="k-val">${pct}%</div>
          <div class="k-sub">${done} / ${all.length} 章已掌握</div>
        </div>
        <div class="kpi">
          <div class="k-label">实战题库战绩</div>
          <div class="k-val">${quizRight} / ${quizTotal}</div>
          <div class="k-sub">覆盖全部 9 大模块 · 长度均衡</div>
        </div>
        <div class="kpi">
          <div class="k-label">SVG 架构图 / 案例 / 实验</div>
          <div class="k-val">${diagTotal}图 · ${caseTotal}案 · ${labTotal}实验</div>
          <div class="k-sub">浅深双主题 · 点击任意图放大</div>
        </div>
        <div class="kpi">
          <div class="k-label">术语词典 / 精选资料</div>
          <div class="k-val">${window.HUB_DATA.tools.glossary.length}词 · ${window.HUB_DATA.tools.extraResources.length}份</div>
          <div class="k-sub">33 章全配开篇先认词卡</div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <h3>由浅入深 9 大模块推荐阅读路径（点任意一行直接开始）</h3>
          <span class="pill green">单列大留白 · 每次只啃 1 小章</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>顺序</th><th>学习模块</th><th>这一块解决什么工程困惑</th><th>进入</th></tr></thead>
            <tbody>
              ${moduleRows.map(r => `<tr>
                <td><span class="tag ${r.cls}">${esc(r.stage)}</span></td>
                <td><strong>${esc(r.name)}</strong></td>
                <td>${esc(r.desc)}</td>
                <td><button class="mini-btn" data-jump="${r.tab}">开始</button></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderDiagramsPage() {
    const items = window.HUB_DATA.diagrams.gallery;
    const guides = (window.HUB_DATA.plainMap && window.HUB_DATA.plainMap.diagrams) || {};
    const mods = ["全部", ...Array.from(new Set(items.map(g => g.mod)))];
    const filtered = items.filter(g => state.diagMod === "全部" || g.mod === state.diagMod);

    return `
      <section class="hero">
        <div class="eyebrow">VISUAL ARCHITECTURE GALLERY · 27 张全栈双主题 SVG</div>
        <h2>${items.length} 张核心架构与流程图谱画廊（支持按模块筛选 + 点击放大）</h2>
        <p class="lead">覆盖从 Transformer 底层、RAG 混合检索、PAI 部署、KV Cache 显存分页、Multi-Agent 协议栈到 Text-to-SQL 与 PoC 验收的全链路视觉心智图。</p>
      </section>
      <section class="card">
        <div class="filter-bar">
          ${mods.map(m => `<button class="chip ${state.diagMod === m ? 'active' : ''}" data-diag-mod="${esc(m)}">${esc(m)}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-3);">当前展示 <strong>${filtered.length}</strong> / ${items.length} 张架构图（点击任意图可全屏高清放大预览）</div>
      </section>
      ${filtered.map(g => `
        <section class="card">
          <div class="card-head">
            <div>
              <span class="c-badge" style="margin-bottom:6px;display:inline-block;">${esc(g.mod)}</span>
              <h3>${esc(g.title)}</h3>
            </div>
            <button class="mini-btn" data-jump="${esc(g.tab)}">去读精讲与微实验 →</button>
          </div>
          ${guides[g.key] ? `<div class="diagram-tldr"><strong>🗺️ ${esc(guides[g.key])}</strong></div>` : ""}
          <div class="svg-box" data-zoom-svg="${esc(g.key)}" data-zoom-title="${esc(g.title)}">
            <span class="svg-zoom-hint">点击放大 ⤢</span>
            ${g.svg}
          </div>
        </section>
      `).join("")}
    `;
  }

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
        <div class="eyebrow">CURATED LEARNING RESOURCES · 全网一手权威资料</div>
        <h2>互联网精选学习资料库（${all.length} 份官方文档、开源框架与工程报告）</h2>
        <p class="lead">按模块点选或关键词检索，直达 Docling/MinerU、阿里云 ACP 官方开源仓、Anthropic/OpenAI 工程指南与开源评测工具文档。</p>
      </section>
      <section class="card">
        <div class="filter-bar">
          <input class="search-input" id="resSearchInput" placeholder="搜索：Docling、Text-to-SQL、ACP、vLLM、Anthropic、Langfuse..." value="${esc(state.resQuery)}" />
        </div>
        <div class="filter-bar">
          ${mods.map(m => `<button class="chip ${state.resMod === m ? 'active' : ''}" data-res-mod="${esc(m)}">${esc(m)}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-3);margin-bottom:8px;">匹配 <strong>${filtered.length}</strong> 份资料</div>
        ${renderResourcesGrid(filtered)}
      </section>
    `;
  }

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
        <div class="eyebrow">INSTANT ETYMOLOGY GLOSSARY · 遇到陌生词秒查</div>
        <h2>${all.length} 个核心缩写与工程名词词源秒搜字典</h2>
        <p class="lead">看到不认识的英文缩写（如 RRF、BM25、HNSW、Docling、RLS、TTFT、RLVR、pass^k），输进去 1 秒看懂全称、人话与考场/实战信号。</p>
      </section>
      <section class="card">
        <div class="filter-bar">
          <input class="search-input" id="glossSearchInput" placeholder="输缩写秒查：RRF、BM25、Docling、RLS、QLoRA、TTFT、MCP、pass^k..." value="${esc(state.glossQuery)}" />
        </div>
        <div class="filter-bar">
          ${cats.map(c => `<button class="chip ${state.glossCat === c ? 'active' : ''}" data-gloss-cat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
        <div style="font-size:12.5px;color:var(--text-3);margin-bottom:10px;">匹配 <strong>${filtered.length}</strong> 个词条</div>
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
        <div class="eyebrow">ACTIVE RECALL QUIZ · 反泄露均衡题库</div>
        <h2>全科分层实战题库（共 ${all.length} 题 · 覆盖全部 9 大模块）</h2>
        <p class="lead">严格平衡每题 4 个选项长度与答案分布，告别“看最长选答案”。建议学完哪一模块就筛选对应标签刷题，错题支持一键复盘。</p>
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

      ${filtered.length === 0 ? `<div class="card"><p style="margin:0;color:var(--text-2);">当前筛选下没有题目。</p></div>` : filtered.map((item, idx) => renderQuizItem(item, `第 ${idx + 1} / ${filtered.length} 题`)).join("")}
    `;
  }

  function openLightbox(svgKey, title) {
    const lb = document.getElementById("svgLightbox");
    const body = document.getElementById("lightboxBody");
    const titleEl = document.getElementById("lightboxTitle");
    if (!lb || !body) return;
    const svgHtml = (svgKey && window.HUB_DATA.diagrams[svgKey]) || "";
    if (!svgHtml) return;
    // 替换灯箱内 defs ID 加后缀避免与主页面同屏 ID 冲突
    const uniqueSvg = svgHtml
      .replace(/id="(dg[A-Za-z0-9_]+)"/g, 'id="$1_lb"')
      .replace(/url\(#(dg[A-Za-z0-9_]+)\)/g, 'url(#$1_lb)');
    if (titleEl) titleEl.textContent = title || "架构图放大预览";
    body.innerHTML = uniqueSvg;
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("svgLightbox");
    if (lb) lb.hidden = true;
  }

  function copyText(text, btn) {
    function markCopied() {
      const orig = btn.textContent;
      btn.textContent = "已复制 ✓";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = orig;
        btn.classList.remove("copied");
      }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb(); } catch (e) {}
    document.body.removeChild(ta);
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
        <details class="section-drawer">
          <summary><span>📊 展开查看：阿里云 ACP V2.1 考试规格与六大权重占比（80 分及格）</span><span class="c-badge">点击展开</span></summary>
          <div class="table-wrap">
            <table>
              <thead><tr><th>章节</th><th>核心模块</th><th>考纲权重</th><th>核心高频考点</th></tr></thead>
              <tbody>
                ${D.acp.examWeights.map(w => `<tr>
                  <td><strong>${esc(w.ch)}</strong></td>
                  <td><strong>${esc(w.mod)}</strong></td>
                  <td><span class="pill amber">${esc(w.weight)}</span></td>
                  <td>${esc(w.focus)}</td>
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
    else if (state.tab === "enterprise") html = renderCourseModule("enterprise", D.enterprise);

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
    const depthBtn = document.getElementById("toggleDepthBtn");
    if (depthBtn) {
      depthBtn.addEventListener("click", () => {
        state.deepMode = !state.deepMode;
        saveState();
        render();
      });
    }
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
    document.querySelectorAll("[data-diag-mod]").forEach(el => {
      el.addEventListener("click", () => {
        state.diagMod = el.dataset.diagMod;
        render();
      });
    });
    document.querySelectorAll("[data-zoom-svg]").forEach(el => {
      el.addEventListener("click", () => {
        if (el.dataset.zoomSvg) openLightbox(el.dataset.zoomSvg, el.dataset.zoomTitle);
      });
    });
    document.querySelectorAll("[data-copy-lab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const lab = window.HUB_DATA.chapterLabs && window.HUB_DATA.chapterLabs[btn.dataset.copyLab];
        if (lab) copyText(lab.code, btn);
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

  const lbClose = document.getElementById("lightboxCloseBtn");
  const lb = document.getElementById("svgLightbox");
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lb) lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

  applyTheme();
  render();
})();
