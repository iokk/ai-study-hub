# -*- coding: utf-8 -*-
CSS = r"""
  :root {
    --bg: #f6f5f0;
    --surface: #ffffff;
    --soft: #f0eee7;
    --soft-2: #e9e6dc;
    --border: #e2dfd5;
    --ink: #18181b;
    --sub: #474750;
    --muted: #71717a;
    --accent: #0f766e;
    --accent-soft: #ccfbf1;
    --accent-ink: #115e59;
    --blue: #1d4ed8;
    --blue-soft: #dbeafe;
    --warn: #b45309;
    --warn-soft: #fef3c7;
    --red: #be123c;
    --red-soft: #ffe4e6;
    --purple: #6d28d9;
    --purple-soft: #ede9fe;
    --shadow: 0 1px 3px rgba(15,23,42,.06), 0 8px 24px rgba(15,23,42,.04);
    --svg-bg: #f8fafc;
    --svg-grid: #e2e8f0;
    --svg-text: #0f172a;
    --svg-muted: #475569;
    --svg-arrow: #64748b;
  }
  [data-theme="dark"] {
    --bg: #0b1120;
    --surface: #111827;
    --soft: #1e293b;
    --soft-2: #273449;
    --border: #273449;
    --ink: #f1f5f9;
    --sub: #cbd5e1;
    --muted: #94a3b8;
    --accent: #2dd4bf;
    --accent-soft: rgba(45,212,191,.15);
    --accent-ink: #5eead4;
    --blue: #60a5fa;
    --blue-soft: rgba(96,165,250,.15);
    --warn: #fbbf24;
    --warn-soft: rgba(251,191,36,.15);
    --red: #fb7185;
    --red-soft: rgba(251,113,133,.15);
    --purple: #c4b5fd;
    --purple-soft: rgba(167,139,250,.16);
    --shadow: 0 2px 12px rgba(0,0,0,.38);
    --svg-bg: #0f172a;
    --svg-grid: #1e293b;
    --svg-text: #f8fafc;
    --svg-muted: #94a3b8;
    --svg-arrow: #94a3b8;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", sans-serif;
    font-size: 15px;
    line-height: 1.68;
  }

  .shell {
    display: grid;
    grid-template-columns: 276px 1fr;
    max-width: 1360px;
    margin: 0 auto;
    align-items: start;
  }

  .sidebar {
    position: sticky;
    top: 0;
    max-height: 100vh;
    overflow-y: auto;
    padding: 18px 14px 28px;
    background: var(--surface);
    border-right: 1px solid var(--border);
  }
  .brand { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; margin-bottom: 3px; }
  .brand-sub { font-size: 12px; color: var(--muted); margin-bottom: 12px; }
  .side-actions { display: flex; gap: 6px; margin-bottom: 10px; }
  .mini-btn {
    flex: 1; padding: 6px 9px; border-radius: 8px;
    border: 1px solid var(--border); background: var(--soft);
    color: var(--ink); font-size: 12px; font-weight: 600; cursor: pointer;
    transition: border-color .15s, background .15s;
  }
  .mini-btn:hover { border-color: var(--accent); }

  .nav-group {
    font-size: 11px; font-weight: 700; color: var(--muted);
    letter-spacing: 0.04em; margin: 13px 0 5px 6px;
    text-transform: uppercase;
  }
  .nav-btn {
    display: flex; align-items: center; justify-content: space-between;
    width: 100%; text-align: left; padding: 7.5px 10px; margin-bottom: 3px;
    border-radius: 9px; border: 1px solid transparent; background: transparent;
    color: var(--sub); font-size: 13px; font-weight: 600; cursor: pointer; gap: 6px;
    transition: background .15s, color .15s;
  }
  .nav-btn:hover { background: var(--soft); color: var(--ink); }
  .nav-btn.active { background: var(--accent); color: #fff; }
  [data-theme="dark"] .nav-btn.active { color: #042f2e; }
  .nav-tag {
    font-size: 10.5px; padding: 1px 6px; border-radius: 999px;
    background: rgba(127,127,127,.16); font-weight: 700; white-space: nowrap; flex-shrink: 0;
  }
  .nav-btn.active .nav-tag { background: rgba(255,255,255,.24); color: inherit; }

  .main { padding: 22px 26px 72px; min-width: 0; }
  .view { display: none; animation: fadeIn .18s ease-out; }
  .view.active { display: block; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }

  .hero {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 22px 24px; margin-bottom: 16px; box-shadow: var(--shadow);
    border-top: 4px solid var(--accent);
  }
  .hero h1 { margin: 0 0 8px; font-size: 22px; line-height: 1.3; letter-spacing: -0.01em; }
  .hero .lead { margin: 0 0 12px; color: var(--sub); font-size: 14.3px; }
  .meta-row { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 6px; }

  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 19px 22px; margin-bottom: 15px; box-shadow: var(--shadow);
  }
  .card h2 { margin: 0 0 8px; font-size: 17.5px; line-height: 1.35; }
  .card h3 { margin: 16px 0 8px; font-size: 15.2px; }
  .card p { margin: 0 0 10px; color: var(--sub); font-size: 14px; }
  .card p:last-child { margin-bottom: 0; }
  .lead { margin: 0 0 12px; color: var(--sub); font-size: 14px; }

  .badge {
    display: inline-block; padding: 2px 8px; border-radius: 999px;
    font-size: 11.5px; font-weight: 700; background: var(--soft);
    color: var(--sub); white-space: nowrap;
  }
  .badge.ok { background: var(--accent-soft); color: var(--accent-ink); }
  .badge.info { background: var(--blue-soft); color: var(--blue); }
  .badge.warn { background: var(--warn-soft); color: var(--warn); }
  .badge.bad { background: var(--red-soft); color: var(--red); }
  .badge.purple { background: var(--purple-soft); color: var(--purple); }

  .kpi-row {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr));
    gap: 10px; margin: 12px 0 4px;
  }
  .kpi {
    background: var(--soft); border: 1px solid var(--border);
    border-radius: 11px; padding: 12px 14px;
  }
  .kpi .l { font-size: 11.8px; color: var(--muted); font-weight: 600; }
  .kpi .v { font-size: 21px; font-weight: 800; margin: 2px 0; color: var(--ink); }
  .kpi .s { font-size: 11.8px; color: var(--sub); }

  .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin: 10px 0; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; margin: 10px 0; }
  .box {
    background: var(--soft); border: 1px solid var(--border);
    border-radius: 11px; padding: 13px 15px;
  }
  .box h4 { margin: 0 0 6px; font-size: 14.2px; color: var(--ink); }
  .box p { margin: 0 0 6px; font-size: 13.4px; color: var(--sub); }
  .box p:last-child { margin-bottom: 0; }
  .box ul, .box ol { margin: 4px 0 0; padding-left: 18px; font-size: 13.3px; color: var(--sub); }
  .box li { margin-bottom: 4px; }

  .callout {
    border-left: 4px solid var(--accent); background: var(--accent-soft);
    padding: 12px 15px; border-radius: 0 10px 10px 0; margin: 12px 0; font-size: 13.8px; color: var(--ink);
  }
  .callout.warn { border-left-color: var(--warn); background: var(--warn-soft); }
  .callout.info { border-left-color: var(--blue); background: var(--blue-soft); }
  .callout.purple { border-left-color: var(--purple); background: var(--purple-soft); }
  .callout.bad { border-left-color: var(--red); background: var(--red-soft); }

  .table-wrap { overflow-x: auto; margin: 10px 0; border: 1px solid var(--border); border-radius: 10px; }
  table { width: 100%; border-collapse: collapse; font-size: 13.2px; }
  th, td { text-align: left; padding: 9.5px 11px; border-bottom: 1px solid var(--border); vertical-align: top; }
  th { background: var(--soft); font-weight: 700; white-space: nowrap; color: var(--ink); }
  tr:last-child td { border-bottom: none; }
  tbody tr:hover { background: rgba(127,127,127,.04); }

  details.sim-card {
    border: 1px solid var(--border); border-radius: 12px;
    background: var(--soft); margin: 11px 0; overflow: hidden;
  }
  details.sim-card summary {
    padding: 13px 16px; cursor: pointer; font-weight: 700; font-size: 14.3px;
    list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 10px;
    background: var(--surface); border-bottom: 1px solid transparent;
  }
  details.sim-card[open] summary { border-bottom-color: var(--border); }
  details.sim-card summary::-webkit-details-marker { display: none; }
  details.sim-card summary::after { content: "展开方案 ▾"; font-size: 12px; color: var(--accent); font-weight: 700; flex-shrink: 0; }
  details.sim-card[open] summary::after { content: "收起 ▴"; }
  .sim-body { padding: 14px 16px; font-size: 13.6px; }
  .sim-body p { margin: 0 0 8px; }

  .diagram-frame {
    background: var(--svg-bg); border: 1px solid var(--border);
    border-radius: 12px; padding: 10px; margin: 12px 0; overflow-x: auto;
  }
  .diagram-frame svg { display: block; width: 100%; height: auto; min-width: 680px; }

  code {
    background: var(--soft-2); padding: 1px 5px; border-radius: 4px;
    font-size: 12.4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; color: var(--ink);
  }
  pre {
    background: var(--soft); border: 1px solid var(--border); border-radius: 9px;
    padding: 11px 13px; overflow-x: auto; font-size: 12.3px; line-height: 1.55;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; margin: 8px 0; color: var(--ink);
  }

  .step-btns, .chip-row { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 12px; }
  .step-btn, .chip {
    padding: 6px 11px; border-radius: 8px; border: 1px solid var(--border);
    background: var(--soft); color: var(--ink); font-size: 12.5px; font-weight: 700; cursor: pointer;
  }
  .step-btn.active, .chip.active { background: var(--accent); color: #fff; border-color: var(--accent); }
  [data-theme="dark"] .step-btn.active, [data-theme="dark"] .chip.active { color: #042f2e; }

  .link-btn {
    display: inline-block; padding: 4px 10px; border-radius: 7px;
    border: 1px solid var(--accent); background: var(--accent-soft);
    color: var(--accent-ink); font-size: 12px; font-weight: 700; cursor: pointer;
  }
  .link-btn:hover { background: var(--accent); color: #fff; }

  .trace-grid { display: grid; grid-template-columns: minmax(230px, 310px) 1fr; gap: 12px; }
  .span-btn {
    display: block; width: 100%; text-align: left; padding: 8px 11px; margin-bottom: 6px;
    border-radius: 8px; border: 1px solid var(--border); background: var(--soft);
    color: var(--ink); cursor: pointer; font-size: 12.6px;
  }
  .span-btn.child { margin-left: 14px; width: calc(100% - 14px); }
  .span-btn.active { border-color: var(--accent); background: var(--accent-soft); font-weight: 700; }

  .calc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px; margin: 10px 0; }
  .calc-field { background: var(--soft); border: 1px solid var(--border); border-radius: 10px; padding: 10px 12px; }
  .calc-field label { display: flex; justify-content: space-between; font-size: 12.6px; font-weight: 700; margin-bottom: 6px; color: var(--ink); }
  .calc-field input[type="range"] { width: 100%; accent-color: var(--accent); cursor: pointer; }

  .search {
    width: 100%; padding: 10px 13px; border-radius: 10px;
    border: 1px solid var(--border); background: var(--soft);
    color: var(--ink); font-size: 14px; margin-bottom: 10px;
  }

  .q-card { border: 1px solid var(--border); border-radius: 11px; padding: 14px 16px; margin-bottom: 12px; background: var(--surface); }
  .q-title { font-weight: 700; margin: 0 0 10px; font-size: 14px; }
  .opt {
    display: block; width: 100%; text-align: left; padding: 9px 12px; margin-bottom: 7px;
    border-radius: 8px; border: 1px solid var(--border); background: var(--soft);
    color: var(--ink); font-size: 13.3px; cursor: pointer; line-height: 1.48;
  }
  .opt:hover:not(:disabled) { border-color: var(--accent); }
  .opt.ok { background: var(--accent-soft); border-color: var(--accent); font-weight: 700; }
  .opt.bad { background: var(--red-soft); border-color: var(--red); }
  .fb { display: none; margin-top: 8px; padding: 9px 12px; border-radius: 8px; font-size: 13px; background: var(--soft); border-left: 3px solid var(--accent); }
  .fb.show { display: block; }

  .view-footer {
    display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;
    margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border);
  }

  .mobile-nav-toggle {
    display: none;
    width: 100%;
    padding: 9px 12px;
    margin-top: 8px;
    border-radius: 9px;
    border: 1px solid var(--accent);
    background: var(--accent-soft);
    color: var(--accent-ink);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    text-align: center;
  }

  @media (max-width: 900px) {
    .shell { grid-template-columns: 1fr; }
    .sidebar { position: sticky; top: 0; z-index: 30; max-height: none; border-right: none; border-bottom: 1px solid var(--border); padding: 12px 14px; }
    .brand-sub { margin-bottom: 8px; }
    .side-actions { margin-bottom: 0; }
    .mobile-nav-toggle { display: block; }
    .nav-list { display: none; flex-wrap: wrap; gap: 6px; margin-top: 10px; max-height: 62vh; overflow-y: auto; }
    .sidebar.mobile-open .nav-list { display: flex; }
    .nav-group { width: 100%; margin: 8px 0 2px 2px; }
    .nav-btn { width: auto; padding: 6.5px 10px; font-size: 12.4px; margin-bottom: 0; }
    .main { padding: 14px 14px 52px; }
    .trace-grid { grid-template-columns: 1fr; }
    .grid-3 { grid-template-columns: 1fr; }
  }
  @media (max-width: 680px) {
    .grid-2 { grid-template-columns: 1fr; }
  }
"""

SIDEBAR_HTML = """
  <aside class="sidebar">
    <div class="brand">AI 工程与架构学习站</div>
    <div class="brand-sub">v2.0 出版级方案 · 大白话 · 中文区一线实践</div>
    <div class="side-actions">
      <button class="mini-btn" id="themeBtn" type="button">切换深色</button>
      <button class="mini-btn" onclick="goView('v-dict')" type="button">秒搜 54 词</button>
    </div>
    <button class="mobile-nav-toggle" id="mobileNavBtn" type="button" aria-expanded="false">☰ 展开目录导航（14 个模块）</button>

    <div class="nav-list">
      <div class="nav-group">全局导航与盘点</div>
      <button class="nav-btn active" data-view="v-home" type="button">知识地图与资料盘点 <span class="nav-tag">总览</span></button>
      <button class="nav-btn" data-view="v-sim" type="button">定制模拟实战方案 <span class="nav-tag">8套方案</span></button>
      <button class="nav-btn" data-view="v-dict" type="button">全站高频术语秒搜 <span class="nav-tag">54词</span></button>
      <button class="nav-btn" data-view="v-quiz" type="button">全科 16 题自测 <span class="nav-tag" id="sideQuiz">0/16</span></button>

      <div class="nav-group">已完成 · 实战经验库</div>
      <button class="nav-btn" data-view="v-aca" type="button">ACA 核心难点避坑库 <span class="nav-tag">10难点</span></button>
      <button class="nav-btn" data-view="v-fde" type="button">FDE 交付与 Agent 10法则 <span class="nav-tag">已沉淀</span></button>

      <div class="nav-group">纯考证专项（应试）</div>
      <button class="nav-btn" data-view="v-acp" type="button">01 阿里云 ACP 考证专项 <span class="nav-tag">纯考试</span></button>

      <div class="nav-group">核心工程主课（中文实践）</div>
      <button class="nav-btn" data-view="v-api" type="button">02 API 架构、网关与合规 <span class="nav-tag">L2→L3</span></button>
      <button class="nav-btn" data-view="v-rag" type="button">03 RAG / Text-to-SQL / PoC <span class="nav-tag">新增</span></button>
      <button class="nav-btn" data-view="v-multi" type="button">04 Multi-Agent 协作编排 <span class="nav-tag">精讲</span></button>
      <button class="nav-btn" data-view="v-eval" type="button">05 Agent 评测与可观测性 <span class="nav-tag">精讲</span></button>

      <div class="nav-group">三大核心进阶（独立深讲）</div>
      <button class="nav-btn" data-view="v-ctx" type="button">06 上下文治理深讲 <span class="nav-tag">核心#1</span></button>
      <button class="nav-btn" data-view="v-finops" type="button">07 Token 单位经济学 <span class="nav-tag">核心#2</span></button>
      <button class="nav-btn" data-view="v-cyber" type="button">08 Agent 控制论深讲 <span class="nav-tag">核心#3</span></button>
    </div>
  </aside>
"""
