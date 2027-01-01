#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, ROOT)

from src.layout import CSS, SIDEBAR_HTML
from src.views_overview import VIEW_HOME, VIEW_SIM, VIEW_ACA, VIEW_FDE, VIEW_ACP
from src.views_engineering import VIEW_API, VIEW_RAG, VIEW_MULTI, VIEW_EVAL
from src.views_triad import VIEW_CTX, VIEW_FINOPS, VIEW_CYBER
from src.data_interactive import build_dict_view, VIEW_QUIZ, build_script

OUT_INDEX = os.path.join(ROOT, "index.html")
OUT_OBSIDIAN = "/Users/qi/Documents/Obsidian Vault/06_学习资料/ai-study-hub.html"

def build():
    view_order = [
        ("v-home", "知识地图与资料盘点", VIEW_HOME),
        ("v-sim", "定制模拟实战方案", VIEW_SIM),
        ("v-aca", "ACA 核心难点避坑库", VIEW_ACA),
        ("v-fde", "FDE 交付与 Agent 10法则", VIEW_FDE),
        ("v-acp", "01 阿里云 ACP 考证专项", VIEW_ACP),
        ("v-api", "02 API 架构、网关与合规", VIEW_API),
        ("v-rag", "03 RAG / Text-to-SQL / PoC", VIEW_RAG),
        ("v-multi", "04 Multi-Agent 协作编排", VIEW_MULTI),
        ("v-eval", "05 Agent 评测与可观测性", VIEW_EVAL),
        ("v-ctx", "06 上下文治理深讲", VIEW_CTX),
        ("v-finops", "07 Token 单位经济学", VIEW_FINOPS),
        ("v-cyber", "08 Agent 控制论深讲", VIEW_CYBER),
        ("v-dict", "全站高频术语秒搜（54 词）", build_dict_view()),
        ("v-quiz", "全科 16 题自测", VIEW_QUIZ),
    ]
    rendered_views = []
    for idx, (vid, vtitle, vhtml) in enumerate(view_order):
        prev_btn = (
            f'<button class="mini-btn" style="flex:0 0 auto;" onclick="goView(\'{view_order[idx-1][0]}\')" type="button">← 上一页：{view_order[idx-1][1]}</button>'
            if idx > 0 else '<span></span>'
        )
        next_btn = (
            f'<button class="link-btn" onclick="goView(\'{view_order[idx+1][0]}\')" type="button">下一页：{view_order[idx+1][1]} →</button>'
            if idx < len(view_order) - 1 else
            '<button class="link-btn" onclick="goView(\'v-home\')" type="button">返回知识地图总览 ↑</button>'
        )
        footer = f'\n      <div class="view-footer">{prev_btn}{next_btn}</div>\n    </section>'
        rendered_views.append(re.sub(r"</section>\s*$", footer, vhtml.rstrip(), count=1))
    views_html = "\n".join(rendered_views)

    html = f"""<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI 工程与架构学习站 v2.0｜中文区一线实践 · 铁三角深讲 · 定制模拟方案</title>
<style>
{CSS}
</style>
</head>
<body>
<div class="shell">
{SIDEBAR_HTML}
  <main class="main">
{views_html}
  </main>
</div>
{build_script()}
</body>
</html>
"""

    with open(OUT_INDEX, "w", encoding="utf-8") as f:
        f.write(html)
    shutil.copyfile(OUT_INDEX, OUT_OBSIDIAN)

    # Automated self-checks
    nav_targets = set(re.findall(r'data-view="([^"]+)"', html))
    view_ids = set(re.findall(r'<section class="view[^"]*" id="([^"]+)"', html))
    assert nav_targets == view_ids, f"Nav/View mismatch! nav={nav_targets - view_ids}, view={view_ids - nav_targets}"

    # Check JS syntax with node
    js_match = re.search(r"<script>(.*?)</script>", html, flags=re.S)
    assert js_match, "Missing <script> block"
    tmp_js = os.path.join(ROOT, ".check_tmp.js")
    with open(tmp_js, "w", encoding="utf-8") as f:
        f.write(js_match.group(1))
    try:
        res = subprocess.run(["node", "--check", tmp_js], capture_output=True, text=True)
        assert res.returncode == 0, f"JS syntax error: {res.stderr}"
    finally:
        if os.path.exists(tmp_js):
            os.remove(tmp_js)

    # Privacy / secrets scan
    forbidden = [
        r"sk-[A-Za-z0-9]{10,}",
        r"刘启国",
        r"汇量",
        r"铂子",
        r"嘉为",
        r"AbodeAura",
        r"bozzii",
        r"82\.158\.226\.119",
        r"192\.129\.183\.153",
        r"104\.250\.109\.184",
        r"ACA13261202799020L",
    ]
    for pat in forbidden:
        m = re.search(pat, html, flags=re.I)
        assert not m, f"Privacy/secret leak detected: pattern={pat}, match={m.group(0)}"

    # Stats per view
    print(f"Built OK: {OUT_INDEX} ({len(html.encode('utf-8')):,} bytes)")
    print(f"Synced OK: {OUT_OBSIDIAN}")
    total_chars = 0
    for vid, body in re.findall(r'<section class="view[^"]*" id="([^"]+)">(.*?)</section>', html, flags=re.S):
        clean = re.sub(r"<[^>]+>", "", body)
        clean = re.sub(r"\s+", "", clean)
        total_chars += len(clean)
        print(f"  {vid:10s}: {len(clean):5d} chars")
    print(f"TOTAL VISIBLE STATIC CHARS (excl. JS dynamic quiz/sim): {total_chars:,}")

if __name__ == "__main__":
    build()
