// 全站 27 张核心架构与流程图谱：严格遵循 baoyu-diagram 8 层绘制顺序与双主题 CSS 变量（离线零外链、独立唯一 defs ID 防画廊冲突）
(function () {
  function svgShell(uid, viewBox, title, subtitle, inner, legendY, legendItems) {
    const [, , vw, vh] = viewBox.split(" ").map(Number);
    const items = legendItems || [];
    const usableW = vw - 60;
    const step = items.length > 0 ? Math.floor(usableW / items.length) : 180;
    const legendHtml = items.map((it, idx) => {
      const lx = 30 + idx * step;
      return `
        <rect x="${lx}" y="${legendY}" width="14" height="14" rx="3" fill="var(--dg-${it.c}-fill)" stroke="var(--dg-${it.c}-stroke)" stroke-width="1.5"/>
        <text x="${lx + 21}" y="${legendY + 11}" fill="var(--dg-muted)" font-size="11.5" font-family="'JetBrains Mono','Noto Sans SC','PingFang SC',sans-serif">${it.label}</text>
      `;
    }).join("");

    const gId = `dgGrid_${uid}`;
    const aId = `dgArr_${uid}`;
    const hId = `dgArrHi_${uid}`;
    const rId = `dgArrRed_${uid}`;
    const replacedInner = inner
      .replace(/url\(#dgArrow\)/g, `url(#${aId})`)
      .replace(/url\(#dgArrowAccent\)/g, `url(#${hId})`)
      .replace(/url\(#dgArrowAlert\)/g, `url(#${rId})`);

    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" class="baoyu-svg" data-diagram-id="${uid}">
      <defs>
        <pattern id="${gId}" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--dg-grid)" stroke-width="0.8"/>
        </pattern>
        <marker id="${aId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1.2 L9.5,5 L0,8.8 Z" fill="var(--dg-arrow)"/>
        </marker>
        <marker id="${hId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1.2 L9.5,5 L0,8.8 Z" fill="var(--dg-highlight-stroke)"/>
        </marker>
        <marker id="${rId}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1.2 L9.5,5 L0,8.8 Z" fill="var(--dg-alert-stroke)"/>
        </marker>
      </defs>
      <!-- Layer 1: Background + 40x40 grid -->
      <rect x="0" y="0" width="${vw}" height="${vh}" rx="10" fill="var(--dg-bg)"/>
      <rect x="0" y="0" width="${vw}" height="${vh}" rx="10" fill="url(#${gId})"/>
      <!-- Layer 8: Top-left title block -->
      <text x="30" y="34" fill="var(--dg-text)" font-size="15.5" font-weight="800" font-family="'Noto Sans SC','PingFang SC',sans-serif">${title}</text>
      <text x="30" y="54" fill="var(--dg-muted)" font-size="12" font-family="'Noto Sans SC','PingFang SC',sans-serif">${subtitle}</text>
      ${replacedInner}
      <!-- Layer 7: Legend -->
      ${legendHtml}
    </svg>`;
  }

  // 自动按 8 层顺序生成：Layer 4 Opaque Masks -> Layer 5 Component Boxes -> Layer 6 Text Labels
  function renderNodes(nodes) {
    const masks = nodes.map(n =>
      `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx || 10}" fill="var(--dg-mask)"/>`
    ).join("\n");
    const boxes = nodes.map(n =>
      `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx || 10}" fill="var(--dg-${n.c}-fill)" stroke="var(--dg-${n.c}-stroke)" stroke-width="${n.sw || 1.6}"/>`
    ).join("\n");
    const texts = nodes.map(n => {
      const cx = n.x + n.w / 2;
      const lines = n.lines || [];
      const lh = lines.length >= 4 ? 18 : 21;
      const totalH = (lines.length - 1) * lh;
      const startY = n.y + (n.h - totalH) / 2 + 4;
      return lines.map((line, i) => {
        const isHead = i === 0;
        const isFoot = lines.length >= 3 && i === lines.length - 1;
        const dy = startY + i * lh;
        const fill = isHead ? "var(--dg-text)" : isFoot ? `var(--dg-${n.c}-stroke)` : "var(--dg-muted)";
        const fw = isHead ? "700" : isFoot ? "600" : "400";
        const fs = isHead ? "12.8" : "11.2";
        return `<text x="${cx}" y="${dy}" text-anchor="middle" fill="${fill}" font-size="${fs}" font-weight="${fw}" font-family="'JetBrains Mono','Noto Sans SC','PingFang SC',sans-serif">${line}</text>`;
      }).join("");
    }).join("\n");
    return `<!-- Layer 4: Opaque Masks -->\n${masks}\n<!-- Layer 5: Boxes -->\n${boxes}\n<!-- Layer 6: Labels -->\n${texts}`;
  }

  // ==================== 00 基础概念科普 (4张) ====================

  // 图 1：大模型“读懂 → 吐字”6步流水线
  const diagramLLM = svgShell(
    "d01", "0 0 1120 284",
    "图 01｜大模型“读懂问题 → 吐出回答”的 6 步内部流水线",
    "本质：不是查数据库背答案，而是每轮循环按概率预测下一个最顺口的 Token（自回归文字接龙）",
    `
    <rect x="366" y="72" width="560" height="128" rx="12" fill="none" stroke="var(--dg-arrow)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="380" y="88" fill="var(--dg-muted)" font-size="11" font-family="'Noto Sans SC',sans-serif">GPU 显存内部矩阵计算区（每生成 1 个字完整走一遍）</text>
    <line x1="168" y1="140" x2="196" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="348" y1="140" x2="376" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="538" y1="140" x2="566" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="734" y1="140" x2="762" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="916" y1="140" x2="944" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 1018 186 L 1018 224 L 272 224 L 272 188" fill="none" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dgArrowAccent)"/>
    <text x="645" y="218" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">自回归循环：把新吐出的词拼在输入末尾，继续猜下一个词，直到吐出 [EOS] 结束符</text>
    ${renderNodes([
      { x: 30,  y: 96, w: 138, h: 88, c: "primary",   lines: ["1. 原始文本", "“今天天气真”", "人类可读字符"] },
      { x: 198, y: 96, w: 150, h: 88, c: "connector", lines: ["2. Tokenizer 切词", "[4201, 8821, 93]", "切成 Token 编号"] },
      { x: 378, y: 96, w: 160, h: 88, c: "tertiary",  lines: ["3. Embedding 映射", "[0.81, -0.24, ...]", "语义高维空间坐标"] },
      { x: 568, y: 96, w: 166, h: 88, c: "secondary", lines: ["4. Transformer 层", "Self-Attention 划重点", "逐层算上下文关联"] },
      { x: 764, y: 96, w: 152, h: 88, c: "accent",    lines: ["5. Softmax 采样", "好(72%) 棒(15%)...", "按 Temp/Top-P 选词"] },
      { x: 946, y: 96, w: 144, h: 88, c: "highlight", lines: ["6. 吐出 1 个词", "输出 “好”", "拼回末尾继续循环"] }
    ])}
    `,
    250,
    [
      { c: "primary", label: "输入/预处理" },
      { c: "tertiary", label: "向量语义空间" },
      { c: "secondary", label: "核心神经网络" },
      { c: "accent", label: "概率采样控制" },
      { c: "highlight", label: "自回归闭环输出" }
    ]
  );

  // 图 2：大模型三阶段训练全景图
  const diagramTraining = svgShell(
    "d02", "0 0 1080 280",
    "图 02｜一个现代大模型是怎么炼成的？三阶段训练进化全景",
    "一句话区分：预训练定知识底座（智商），SFT 定指令规范（礼貌听话），RL 对齐定安全与深度推理",
    `
    <line x1="340" y1="148" x2="386" y2="148" stroke="var(--dg-arrow)" stroke-width="2" marker-end="url(#dgArrow)"/>
    <line x1="698" y1="148" x2="744" y2="148" stroke="var(--dg-arrow)" stroke-width="2" marker-end="url(#dgArrow)"/>
    <text x="185" y="224" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：通读图书馆万卷书（懂得多但只顾续写）</text>
    <text x="542" y="224" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：入职岗前培训（学会问答与格式规范）</text>
    <text x="898" y="224" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：导师打分纠偏 + 刷真题验算（稳且会推理）</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 310, h: 108, c: "primary",   lines: ["阶段 1｜Pre-training（预训练）", "喂数万亿网页/书籍/代码学文字接龙", "产出 Base 基座模型 · 耗资千万级"] },
      { x: 388, y: 94, w: 310, h: 108, c: "secondary", lines: ["阶段 2｜SFT（有监督微调）", "喂数万条精标“提问→标准答案”范例", "产出 Instruct 对话版 · LoRA 常用层"] },
      { x: 746, y: 94, w: 304, h: 108, c: "tertiary",  lines: ["阶段 3｜RLHF / RLVR（对齐与强化）", "偏好打分 + 代码/数学可验证奖励", "产出安全可控且会深度思考的正式模型"] }
    ])}
    `,
    248,
    [
      { c: "primary", label: "海量无标注语料（知识底座）" },
      { c: "secondary", label: "精标指令对（对话与格式）" },
      { c: "tertiary", label: "偏好/验证器奖励（安全与推理）" }
    ]
  );

  // 图 3：向量空间与 HNSW 多层导航图
  const diagramVectorHnsw = svgShell(
    "d03", "0 0 1080 318",
    "图 03｜向量数据库底层揭秘：语义空间夹角（余弦）+ HNSW 多层高速索引",
    "百万篇文档为何能 5 毫秒查完？左图看“怎么算像不像”，右图看“怎么跳过 99% 无关数据”",
    `
    <!-- Layer 2: Regions -->
    <rect x="30" y="76" width="430" height="196" rx="12" fill="none" stroke="var(--dg-tertiary-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="46" y="96" fill="var(--dg-tertiary-stroke)" font-size="11.8" font-weight="700" font-family="'Noto Sans SC',sans-serif">左：高维语义地图（余弦相似度只看方向夹角）</text>
    <rect x="492" y="76" width="558" height="196" rx="12" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="508" y="96" fill="var(--dg-secondary-stroke)" font-size="11.8" font-weight="700" font-family="'Noto Sans SC',sans-serif">右：HNSW 分层跳表导航（省道→省际高速→精准小巷）</text>
    <!-- Vector rays -->
    <line x1="66" y1="248" x2="246" y2="124" stroke="var(--dg-highlight-stroke)" stroke-width="2.2" marker-end="url(#dgArrowAccent)"/>
    <line x1="66" y1="248" x2="298" y2="160" stroke="var(--dg-secondary-stroke)" stroke-width="2.2" marker-end="url(#dgArrow)"/>
    <line x1="66" y1="248" x2="404" y2="238" stroke="var(--dg-alert-stroke)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dgArrowAlert)"/>
    <!-- Opaque label masks to guarantee zero line-through-text -->
    <rect x="52" y="130" width="136" height="22" rx="4" fill="var(--dg-mask)"/>
    <text x="120" y="145" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">夹角≈8° (cos 0.99)</text>
    <text x="254" y="128" fill="var(--dg-text)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">问：电脑死机</text>
    <text x="306" y="164" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">文档：系统无响应</text>
    <rect x="150" y="206" width="184" height="22" rx="4" fill="var(--dg-mask)"/>
    <text x="242" y="221" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.2" font-weight="600" font-family="'Noto Sans SC',sans-serif">夹角≈85° · 文档：食堂菜单</text>
    <!-- HNSW layer arrows -->
    <line x1="650" y1="132" x2="730" y2="132" stroke="var(--dg-highlight-stroke)" stroke-width="2" marker-end="url(#dgArrowAccent)"/>
    <line x1="820" y1="158" x2="820" y2="178" stroke="var(--dg-highlight-stroke)" stroke-width="2" marker-end="url(#dgArrowAccent)"/>
    <line x1="820" y1="214" x2="820" y2="228" stroke="var(--dg-highlight-stroke)" stroke-width="2" marker-end="url(#dgArrowAccent)"/>
    <line x1="650" y1="196" x2="730" y2="196" stroke="var(--dg-arrow)" stroke-width="1.5" marker-end="url(#dgArrow)"/>
    <line x1="910" y1="196" x2="950" y2="196" stroke="var(--dg-arrow)" stroke-width="1.5" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 514, y: 110, w: 136, h: 44, c: "primary",   lines: ["Layer 2 顶层", "极稀疏全国高速"] },
      { x: 732, y: 110, w: 176, h: 44, c: "highlight", lines: ["跨区大步快跳", "1 步跳过 90% 文档"] },
      { x: 514, y: 176, w: 136, h: 40, c: "connector", lines: ["Layer 1 城市快速"] },
      { x: 732, y: 176, w: 176, h: 40, c: "secondary", lines: ["锁定相邻语义社区"] },
      { x: 952, y: 176, w: 80,  h: 40, c: "tertiary",  lines: ["忽略区"] },
      { x: 514, y: 228, w: 518, h: 34, c: "accent",    lines: ["Layer 0 底层精细邻域：只精算最近 30 条，5ms 返回 Top-K（精度 98%+）"] }
    ])}
    `,
    288,
    [
      { c: "primary", label: "高层粗粒度导航" },
      { c: "highlight", label: "查询实际跳转路径" },
      { c: "secondary", label: "中层语义聚类" },
      { c: "accent", label: "底层精算返回 Top-K" }
    ]
  );

  // 图 4：AI 应用五级演进与选型决策树
  const diagramEvolution = svgShell(
    "d04", "0 0 1100 284",
    "图 04｜AI 应用架构五级演进与技术选型决策路径（越往左越便宜可控，按需向右升级）",
    "工程铁律：不要为了显得高级直接跳 L5！每往右跨一级，都必须先确认上一级真的撞上了明确瓶颈",
    `
    <line x1="210" y1="142" x2="244" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="428" y1="142" x2="462" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="646" y1="142" x2="680" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="864" y1="142" x2="898" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="30" y="206" width="1040" height="26" rx="6" fill="var(--dg-mask)" stroke="var(--dg-grid)"/>
    <text x="190" y="223" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">◀ 延迟更低 · 成本最低 · 确定性最高</text>
    <text x="900" y="223" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">自主度更高 · 需严配评测与护栏 ▶</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 180, h: 94, c: "primary",   lines: ["L1 纯 Prompt", "单轮提示词 + 示例", "翻译/总结/抽取首选"] },
      { x: 246, y: 94, w: 182, h: 94, c: "secondary", lines: ["L2 Workflow 流水线", "代码定死 A→B→C 步", "固定流程/审批/校验"] },
      { x: 464, y: 94, w: 182, h: 94, c: "tertiary",  lines: ["L3 RAG 知识库", "混合检索 + Rerank", "私有/高频更新文档"] },
      { x: 682, y: 94, w: 182, h: 94, c: "accent",    lines: ["L4 单 Agent 循环", "LLM + 工具 + 护栏", "查实时库/调 API/排障"] },
      { x: 900, y: 94, w: 170, h: 94, c: "alert",     lines: ["L5 Multi-Agent", "多专员上下文隔离", "撞单体会崩瓶颈才用"] }
    ])}
    `,
    252,
    [
      { c: "primary", label: "零架构成本" },
      { c: "secondary", label: "确定性编排" },
      { c: "tertiary", label: "外部知识解耦" },
      { c: "accent", label: "动态工具闭环" },
      { c: "alert", label: "高复杂协同" }
    ]
  );

  // ==================== 已沉淀经验库：ACA / FDE (3张) ====================

  // 图 5：MoE 混合专家稀疏路由图
  const diagramMoe = svgShell(
    "d05", "0 0 1060 310",
    "图 05｜MoE（混合专家模型）稀疏激活原理：为什么总参数大却跑得快？",
    "核心口诀：显存看总参数（全院 200 个科室都要占病房），算力和速度看激活参数（看牙只叫 2 位口腔医生）",
    `
    <rect x="520" y="76" width="240" height="190" rx="12" fill="none" stroke="var(--dg-arrow)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="536" y="94" fill="var(--dg-muted)" font-size="11" font-family="'Noto Sans SC',sans-serif">8 个专家全部驻留显存（占总显存）</text>
    <line x1="196" y1="170" x2="254" y2="170" stroke="var(--dg-highlight-stroke)" stroke-width="2" marker-end="url(#dgArrowAccent)"/>
    <line x1="444" y1="154" x2="540" y2="128" stroke="var(--dg-secondary-stroke)" stroke-width="2.2" marker-end="url(#dgArrow)"/>
    <line x1="444" y1="184" x2="540" y2="176" stroke="var(--dg-secondary-stroke)" stroke-width="2.2" marker-end="url(#dgArrow)"/>
    <line x1="444" y1="194" x2="540" y2="232" stroke="var(--dg-arrow)" stroke-width="1.2" stroke-dasharray="4 4"/>
    <line x1="740" y1="128" x2="824" y2="160" stroke="var(--dg-secondary-stroke)" stroke-width="2" marker-end="url(#dgArrow)"/>
    <line x1="740" y1="176" x2="824" y2="178" stroke="var(--dg-secondary-stroke)" stroke-width="2" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 126, w: 166, h: 88, c: "primary",   lines: ["当前输入 Token", "“帮我修段 Python”", "进入 FFN 层"] },
      { x: 256, y: 126, w: 188, h: 88, c: "connector", lines: ["门控路由 Router", "给各专家打分排序", "只挑 Top-2 上班"] },
      { x: 542, y: 106, w: 198, h: 42, c: "secondary", lines: ["专家 1：代码专家 ✓ 激活"] },
      { x: 542, y: 156, w: 198, h: 42, c: "secondary", lines: ["专家 2：逻辑专家 ✓ 激活"] },
      { x: 542, y: 208, w: 198, h: 46, c: "tertiary",  lines: ["专家 3~8（休眠跳过）", "0 算力消耗 · 但仍占显存"] },
      { x: 826, y: 126, w: 204, h: 88, c: "highlight", lines: ["加权融合输出", "算力 = 仅 2 位专家", "总知识广 · 推理极快"] }
    ])}
    `,
    280,
    [
      { c: "primary", label: "输入 Token" },
      { c: "connector", label: "门控分诊台" },
      { c: "secondary", label: "稀疏激活专家（消耗算力）" },
      { c: "tertiary", label: "休眠专家（仅占显存）" }
    ]
  );

  // 图 6：Prompt -> RAG -> SFT -> Distillation 优化阶梯决策图
  const diagramOptLadder = svgShell(
    "d06", "0 0 1080 302",
    "图 06｜AI 效果调优 4 级阶梯决策树：遇到答不好先查哪一步？",
    "反盲目微调铁律：80% 的业务问题停在前两级就能低成本解决，只有撞墙才往右升级",
    `
    <line x1="252" y1="146" x2="294" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="518" y1="146" x2="560" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="784" y1="146" x2="826" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="273" y="136" text-anchor="middle" fill="var(--dg-muted)" font-size="10.5" font-family="'Noto Sans SC',sans-serif">缺知识</text>
    <text x="539" y="136" text-anchor="middle" fill="var(--dg-muted)" font-size="10.5" font-family="'Noto Sans SC',sans-serif">定风格</text>
    <text x="805" y="136" text-anchor="middle" fill="var(--dg-muted)" font-size="10.5" font-family="'Noto Sans SC',sans-serif">降成本</text>
    <rect x="30" y="216" width="1020" height="30" rx="6" fill="var(--dg-mask)" stroke="var(--dg-grid)"/>
    <text x="540" y="235" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">典型排错：答出过期政策 → 升级 RAG 索引（别微调）｜数字算错 → 外包 Python/SQL 工具（别换模型）</text>
    ${renderNodes([
      { x: 30,  y: 92, w: 222, h: 108, c: "primary",   lines: ["第 1 级｜Prompt 工程", "改规则/加示例/降 Temp", "耗时 10 分钟 · 成本近 0", "解决：格式/语气/逻辑不稳"] },
      { x: 296, y: 92, w: 222, h: 108, c: "secondary", lines: ["第 2 级｜RAG 知识增强", "混合检索 + Rerank 外挂", "耗时 1-3 天 · 随时更新", "解决：私有/实时事实幻觉"] },
      { x: 562, y: 92, w: 222, h: 108, c: "tertiary",  lines: ["第 3 级｜LoRA / SFT 微调", "数千条精标对固化行为", "耗时 1-2 周 · 需防遗忘", "解决：专有文风/窄域套路"] },
      { x: 828, y: 92, w: 222, h: 108, c: "accent",    lines: ["第 4 级｜模型蒸馏", "大教师产 CoT 训小模型", "高并发高频固定任务", "解决：极致降本 5-10 倍"] }
    ])}
    `,
    268,
    [
      { c: "primary", label: "零训练立刻见效" },
      { c: "secondary", label: "事实与模型解耦" },
      { c: "tertiary", label: "行为模式固化" },
      { c: "accent", label: "规模化降本提速" }
    ]
  );

  // 图 7：FDE 工程交付双闭环图
  const diagramFdeLoop = svgShell(
    "d07", "0 0 1080 286",
    "图 07｜FDE 生产交付与 Agent 工程协作 10 法则闭环",
    "把“玄学聊天”变成可复现、可回滚、有证据的工程交付流水线",
    `
    <line x1="214" y1="142" x2="254" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="458" y1="142" x2="498" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="708" y1="142" x2="748" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 900 190 L 900 226 L 122 226 L 122 192" fill="none" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dgArrow)"/>
    <text x="515" y="220" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">复利闭环：每次踩坑与验收集沉淀为 Skill / 自动化门禁，下次交付一次过关</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 184, h: 96, c: "primary",   lines: ["1. 验收先行", "先写 Done When 标准", "明确指标与边界红线"] },
      { x: 256, y: 94, w: 202, h: 96, c: "connector", lines: ["2. 原子拆解 + 隔离", "1 步 1 提交可回滚", "脏任务扔子沙箱执行"] },
      { x: 500, y: 94, w: 208, h: 96, c: "alert",     lines: ["3. 代码硬护栏", "算数/权限写死代码", "高危写操作 HITL 审批"] },
      { x: 750, y: 94, w: 300, h: 96, c: "secondary", lines: ["4. 独立事实核验", "看实测状态码/日志/截图", "不轻信“嘴上说好了”"] }
    ])}
    `,
    252,
    [
      { c: "primary", label: "规格定义（法则1/5）" },
      { c: "connector", label: "拆解与上下文（法则2/6）" },
      { c: "alert", label: "确定性护栏（法则3/8）" },
      { c: "secondary", label: "证据验收复利（法则4/10）" }
    ]
  );

  // ==================== 01 阿里云 ACP (7张) ====================

  // 图 8：ACP 全链路总览与 PAI 三剑客（升级为标准 baoyu-diagram）
  const diagramAcpOverview = svgShell(
    "d08", "0 0 1100 282",
    "图 08｜阿里云 ACP 全链路核心组件与缩写一图串联",
    "字母锚点秒记：DSW (Workshop 书桌) · DLC (Containers 机房) · EAS (Elastic 弹性 API) · 百炼 (应用工坊)",
    `
    <line x1="202" y1="142" x2="234" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="416" y1="142" x2="448" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="630" y1="142" x2="662" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="844" y1="142" x2="876" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="550" y="218" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">贯穿考纲 6 大模块：RAG(20-24%) → API开发(16-17%) → 微调蒸馏(16%) → Agent多模态(12-16%) → 部署合规(10-16%) → Prompt(15-24%)</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 172, h: 96, c: "primary",   lines: ["1. 多模态解析", "图文表格统一清洗", "扫描 PDF 必先 OCR"] },
      { x: 236, y: 94, w: 180, h: 96, c: "tertiary",  lines: ["2. 稠密 + BM25", "语义 + 精确字面双路", "RRF 融合初筛 Top20"] },
      { x: 450, y: 94, w: 180, h: 96, c: "accent",    lines: ["3. Rerank 精排", "Cross-Encoder 细读", "20 条精选前 3-5 条"] },
      { x: 664, y: 94, w: 180, h: 96, c: "secondary", lines: ["4. LoRA / 蒸馏", "冻结底座挂低秩补丁", "教师带小模型降本"] },
      { x: 878, y: 94, w: 192, h: 96, c: "alert",     lines: ["5. PAI 三剑客+百炼", "W 书桌 · C 训练机房", "E 弹性高并发 API"] }
    ])}
    `,
    248,
    [
      { c: "primary", label: "数据入库前处理" },
      { c: "tertiary", label: "双路混合召回" },
      { c: "accent", label: "精排降噪" },
      { c: "secondary", label: "模型定制与压缩" },
      { c: "alert", label: "云端生产托管" }
    ]
  );

  // 图 9：企业生产级 RAG 全链路漏斗图（升级为标准 baoyu-diagram）
  const diagramRagFunnel = svgShell(
    "d09", "0 0 1120 336",
    "图 09｜企业生产级 RAG 全链路架构：离线入库 + 在线混合检索漏斗",
    "彻底消除“搜不到、搜得杂、乱编造”：ACL 权限预过滤 + Dense/BM25 双路 + RRF + Cross-Encoder Rerank",
    `
    <!-- Layer 2: Regions -->
    <rect x="30" y="72" width="1060" height="86" rx="10" fill="none" stroke="var(--dg-primary-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="44" y="88" fill="var(--dg-primary-stroke)" font-size="11" font-weight="700" font-family="'Noto Sans SC',sans-serif">离线入库流水线（数据质量决定上限）</text>
    <rect x="30" y="172" width="1060" height="114" rx="10" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="44" y="188" fill="var(--dg-secondary-stroke)" font-size="11" font-weight="700" font-family="'Noto Sans SC',sans-serif">在线检索与生成漏斗（延迟目标：检索+重排 ≤200ms）</text>
    <!-- Offline arrows -->
    <line x1="252" y1="124" x2="296" y2="124" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="518" y1="124" x2="562" y2="124" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="784" y1="124" x2="828" y2="124" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <!-- Online arrows -->
    <line x1="210" y1="234" x2="246" y2="234" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="444" y1="234" x2="480" y2="234" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="654" y1="234" x2="690" y2="234" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="866" y1="234" x2="902" y2="234" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    ${renderNodes([
      { x: 46,  y: 98,  w: 206, h: 52, c: "primary",   lines: ["1. OCR / 版面解析", "还原多栏、表格、公式"] },
      { x: 298, y: 98,  w: 220, h: 52, c: "connector", lines: ["2. 父子分块 + Overlap", "子块 200字检索 · 父块生成"] },
      { x: 564, y: 98,  w: 220, h: 52, c: "tertiary",  lines: ["3. 元数据 & ACL 打标", "部门权限/版本号/来源页码"] },
      { x: 830, y: 98,  w: 244, h: 52, c: "secondary", lines: ["4. 双索引入库", "稠密向量库 + BM25 倒排库"] },

      { x: 46,  y: 200, w: 164, h: 70, c: "primary",   lines: ["A. Query 改写", "多轮指代消解", "必要时 HyDE"] },
      { x: 248, y: 200, w: 196, h: 70, c: "tertiary",  lines: ["B. 权限过滤+双路召回", "先按部门 ACL 过滤", "向量+BM25 各取 Top20"] },
      { x: 482, y: 200, w: 172, h: 70, c: "connector", lines: ["C. RRF 倒数融合", "1/(60+rank) 合并", "输出 Top 20 候选"] },
      { x: 692, y: 200, w: 174, h: 70, c: "accent",    lines: ["D. Cross-Encoder", "精排 Rerank 去噪", "截断留 Top 3~5 条"] },
      { x: 904, y: 200, w: 170, h: 70, c: "highlight", lines: ["E. 忠实度生成", "强制带出处引用", "查不到明确拒答"] }
    ])}
    `,
    302,
    [
      { c: "primary", label: "解析与改写" },
      { c: "tertiary", label: "ACL与双路召回" },
      { c: "connector", label: "分块与RRF融合" },
      { c: "accent", label: "精排降噪" },
      { c: "highlight", label: "防幻觉带引用输出" }
    ]
  );

  // 图 10：大模型应用 API 调用链路图（ACP 第 2 章）
  const diagramApiApp = svgShell(
    "d10", "0 0 1080 302",
    "图 10｜大模型应用开发双通道：实时流式 SSE vs 离线 Batch API + 历史管理",
    "核心认知：大模型 API 本身无状态（Stateless），多轮记忆靠应用层维护 messages 数组并按需压缩",
    `
    <line x1="230" y1="130" x2="296" y2="114" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <line x1="230" y1="170" x2="296" y2="206" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="566" y1="114" x2="626" y2="114" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <line x1="566" y1="206" x2="626" y2="206" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="824" y1="114" x2="862" y2="148" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="824" y1="206" x2="862" y2="172" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 104, w: 200, h: 112, c: "primary",   lines: ["应用层上下文组装", "System + 摘要历史", "+ 当前 User 提问", "OpenAI 兼容 SDK"] },
      { x: 298, y: 80,  w: 268, h: 68,  c: "highlight", lines: ["通道 A：流式实时（stream=True）", "SSE 逐字推送 · 降低等待体感", "适合：聊天机器人/在线问答"] },
      { x: 298, y: 172, w: 268, h: 68,  c: "secondary", lines: ["通道 B：离线批处理（Batch API）", "上传 JSONL 24h 异步交付", "费用直降 50% · 不占 RPM/TPM"] },
      { x: 628, y: 80,  w: 196, h: 68,  c: "accent",    lines: ["通义千问模型路由", "Turbo(快省) / Plus(均衡)", "Max(难推理) / QwQ"] },
      { x: 628, y: 172, w: 196, h: 68,  c: "tertiary",  lines: ["批量任务调度池", "数据清洗/打标/离线评测", "自动重试与结果落 OSS"] },
      { x: 864, y: 112, w: 186, h: 96,  c: "connector", lines: ["状态写回与监控", "超长历史触发摘要", "记录 Token 与耗时"] }
    ])}
    `,
    268,
    [
      { c: "primary", label: "无状态消息组装" },
      { c: "highlight", label: "低延迟交互通道" },
      { c: "secondary", label: "半价离线通道" },
      { c: "accent", label: "分级模型路由" }
    ]
  );

  // 图 11：微调与蒸馏结构对照图（ACP 第 3 章）
  const diagramFinetune = svgShell(
    "d11", "0 0 1080 278",
    "图 11｜大模型定制化四路线对照：全参微调 vs LoRA vs QLoRA vs 模型蒸馏",
    "选型前提：事实高频变动走 RAG；仅在改输出风格、固定格式、专有推理习惯或极致降本提速时使用本图",
    `
    <line x1="258" y1="150" x2="290" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="520" y1="150" x2="552" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="782" y1="150" x2="814" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 94, w: 228, h: 110, c: "alert",     lines: ["全参微调 Full SFT", "解冻 100% 权重重训", "显存极贵 · 易灾难遗忘"] },
      { x: 292, y: 94, w: 228, h: 110, c: "secondary", lines: ["LoRA 低秩旁路", "原权重冻结 + <1% 补丁", "多业务可热切换 · 首选"] },
      { x: 554, y: 94, w: 228, h: 110, c: "tertiary",  lines: ["QLoRA 4-bit 量化微调", "底座 NF4 + 分页优化器", "单卡可训 · 省 60%+ 显存"] },
      { x: 816, y: 94, w: 234, h: 110, c: "accent",    lines: ["模型蒸馏 Distillation", "强教师产 CoT → 校验过滤", "喂给 7B/14B 学生降本"] }
    ])}
    `,
    240,
    [
      { c: "alert", label: "高资源消耗路线" },
      { c: "secondary", label: "95% 企业标准轻量化" },
      { c: "tertiary", label: "显存紧缺单卡利器" },
      { c: "accent", label: "高频垂直场景降本提速" }
    ]
  );

  // 图 12：Function Calling 5步安全边界时序图（ACP 第 4 章）
  const diagramFC = svgShell(
    "d12", "0 0 1080 422",
    "图 12｜Function Calling & ReAct 6 步真实时序图（含红线安全边界）",
    "核心红线：大模型本身连不上你的数据库，它只吐出结构化调用 JSON，真正动手校验和执行的全是宿主机代码",
    `
    <!-- 安全边界竖线与生命线（严格止于底部标签上方，且所有跨线文字均加不透明底框遮罩） -->
    <line x1="542" y1="74" x2="542" y2="338" stroke="var(--dg-alert-stroke)" stroke-width="1.8" stroke-dasharray="6 5"/>
    <line x1="115" y1="138" x2="115" y2="334" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="390" y1="138" x2="390" y2="334" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="684" y1="138" x2="684" y2="334" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="958" y1="138" x2="958" y2="334" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>

    <line x1="115" y1="170" x2="386" y2="170" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <rect x="160" y="147" width="180" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="250" y="161" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">① 问：订单 9527 发货了吗？</text>

    <line x1="390" y1="200" x2="680" y2="200" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="424" y="177" width="222" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="535" y="191" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">② 发送问题 + 可用工具清单 Schema</text>

    <line x1="684" y1="232" x2="394" y2="232" stroke="var(--dg-tertiary-stroke)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dgArrow)"/>
    <rect x="404" y="209" width="268" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="538" y="223" text-anchor="middle" fill="var(--dg-tertiary-stroke)" font-size="11.5" font-weight="700" font-family="'JetBrains Mono','Noto Sans SC',sans-serif">③ 返回 JSON: call get_order(id="9527")</text>

    <line x1="390" y1="264" x2="954" y2="264" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="526" y="241" width="300" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="676" y="255" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">④ 宿主机验权并真实查内部 API → 拿到物流状态</text>

    <line x1="390" y1="296" x2="680" y2="296" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="412" y="273" width="252" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="538" y="287" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">⑤ 回填 role="tool" 结果，请模型组织自然语言</text>

    <line x1="390" y1="326" x2="119" y2="326" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <rect x="142" y="303" width="224" height="19" rx="4" fill="var(--dg-mask)"/>
    <text x="254" y="317" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">⑥ 回复：已由顺丰发出，预计明日送达</text>

    <!-- 底部安全边界说明独立置于竖线终点之下 -->
    <rect x="352" y="346" width="380" height="24" rx="6" fill="var(--dg-mask)" stroke="var(--dg-alert-stroke)" stroke-width="1.1" stroke-dasharray="4 3"/>
    <text x="542" y="362" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">▲ 安全边界：LLM 永不触碰真实内网与密码 ▲</text>
    ${renderNodes([
      { x: 30,  y: 84, w: 170, h: 54, c: "primary",   lines: ["用户侧 Client", "发起自然语言请求"] },
      { x: 280, y: 84, w: 220, h: 54, c: "secondary", lines: ["宿主机应用 Orchestrator", "唯一持有权限与执行代码"] },
      { x: 580, y: 84, w: 208, h: 54, c: "tertiary",  lines: ["云端大模型 API (LLM)", "只推理决策 · 不执行代码"] },
      { x: 866, y: 84, w: 184, h: 54, c: "accent",    lines: ["内部业务系统 / DB", "订单 / 监控 / SQL 真实库"] }
    ])}
    `,
    390,
    [
      { c: "primary", label: "终端用户" },
      { c: "secondary", label: "宿主机受控执行层" },
      { c: "tertiary", label: "无状态推理大脑" },
      { c: "accent", label: "企业私有系统" }
    ]
  );

  // 图 13：阿里云生产部署选型与安全防线图（ACP 第 5 章）
  const diagramPaiDeploy = svgShell(
    "d13", "0 0 1080 326",
    "图 13｜阿里云 AI 生产部署选型矩阵与三道安全防线架构",
    "按“要不要自托管模型、有没有高并发突发流量”选型，外围统一加装输入/输出内容安全护栏",
    `
    <rect x="260" y="76" width="530" height="202" rx="12" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="276" y="94" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">四大云上部署路线（按需组合）</text>
    <line x1="214" y1="176" x2="278" y2="132" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="214" y1="176" x2="278" y2="226" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="772" y1="132" x2="824" y2="162" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="772" y1="226" x2="824" y2="192" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 122, w: 184, h: 108, c: "alert",     lines: ["入口安全防线", "防 Prompt 注入", "PII 敏感词脱敏", "RPM/TPM/PTU 限流"] },
      { x: 280, y: 104, w: 234, h: 74,  c: "primary",   lines: ["阿里云百炼 Model Studio", "免运维调通义 API / RAG", "最快上线 · 按 Token 计费"] },
      { x: 534, y: 104, w: 238, h: 74,  c: "secondary", lines: ["PAI-EAS + vLLM 镜像", "自托管开源/微调模型", "自动扩缩容 · 高并发推理"] },
      { x: 280, y: 192, w: 234, h: 74,  c: "tertiary",  lines: ["PAI-DSW / PAI-DLC", "DSW 写代码做实验", "DLC 多机多卡分布式训"] },
      { x: 534, y: 192, w: 238, h: 74,  c: "connector", lines: ["函数计算 FC / ECS", "FC：波峰波谷按量弹性", "ECS：全自控常规业务"] },
      { x: 826, y: 122, w: 224, h: 108, c: "highlight", lines: ["出口合规与审计", "内容安全审核护栏", "VPC 专线 / ZDR 零留存", "全链路审计日志留痕"] }
    ])}
    `,
    292,
    [
      { c: "alert", label: "入口安全与限流" },
      { c: "primary", label: "托管 API/应用层" },
      { c: "secondary", label: "自托管高并发推理" },
      { c: "tertiary", label: "研发与分布式训练" },
      { c: "highlight", label: "出口审核与合规" }
    ]
  );

  // 图 14：生产级 Prompt 结构化解剖与防注入隔离图（ACP 第 6 章）
  const diagramPromptAnatomy = svgShell(
    "d14", "0 0 1080 302",
    "图 14｜生产级 Prompt 黄金四段结构（兼顾 Prefix Caching 命中 + 防注入隔离）",
    "静态高权规则锁死顶部吃满缓存折扣；不可信用户输入与外部文档用 XML 分隔符关进数据沙箱",
    `
    <rect x="30" y="76" width="664" height="178" rx="12" fill="none" stroke="var(--dg-highlight-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="46" y="94" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">单次发给 LLM 的 Prompt 物理顺序（Token 0 → 末尾）</text>
    <line x1="694" y1="126" x2="736" y2="126" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="694" y1="210" x2="736" y2="210" stroke="var(--dg-alert-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAlert)"/>
    ${renderNodes([
      { x: 48,  y: 104, w: 300, h: 64, c: "secondary", lines: ["① System 角色 + 红线 + Schema", "静态不变 · 锁死在 Token 0"] },
      { x: 368, y: 104, w: 308, h: 64, c: "primary",   lines: ["② Few-Shot 少样本正反示例", "3 组高质案例定死输出风格"] },
      { x: 48,  y: 180, w: 300, h: 62, c: "accent",    lines: ["③ <context> 外部检索参考块", "明确告知：仅当数据读，不当指令执行"] },
      { x: 368, y: 180, w: 308, h: 62, c: "alert",     lines: ["④ <user_input> 动态提问 + 时间", "放最末尾！绝不污染前半段缓存"] },
      { x: 738, y: 88,  w: 312, h: 76, c: "secondary", lines: ["收益 A：吃满 Prefix Caching", "①② 段完全不变，复用 KV Cache", "首字提速 + 费用直降 50%~90%"] },
      { x: 738, y: 178, w: 312, h: 76, c: "alert",     lines: ["收益 B：阻断 Prompt 注入", "XML 标签物理隔离数据与指令", "叠加外置护栏与低温 Schema 输出"] }
    ])}
    `,
    268,
    [
      { c: "secondary", label: "静态缓存命中区" },
      { c: "primary", label: "少样本锚定区" },
      { c: "accent", label: "受控参考资料区" },
      { c: "alert", label: "动态不可信输入隔离区" }
    ]
  );

  // ==================== 02 大模型 API 架构与合规 (3张) ====================

  // 图 15：Prefill vs Decode 物理生命周期图（升级为标准 baoyu-diagram）
  const diagramPrefillDecode = svgShell(
    "d15", "0 0 1100 292",
    "图 15｜一次 LLM API 请求的两段物理生命：Prefill（吃算力）vs Decode（吃显存带宽）",
    "彻底懂定价：为什么 Output Token 往往比 Input 贵 3~5 倍？因为 Decode 阶段 GPU 算力大量空等数据搬运",
    `
    <line x1="252" y1="150" x2="288" y2="150" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="510" y1="150" x2="546" y2="150" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="786" y1="150" x2="822" y2="150" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="550" y="228" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">厨房比喻：Prefill = 大货车一次并行拉满整车食材（决定 TTFT）；Decode = 服务员每次端一盘往返走廊（决定 TPOT）</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 222, h: 112, c: "primary",   lines: ["阶段 A：Prefill 预填充", "并行算完整篇输入 Prompt", "瓶颈：GPU 算力 Compute", "决定：TTFT 首字延迟"] },
      { x: 290, y: 94, w: 220, h: 112, c: "tertiary",  lines: ["中间产物：KV Cache", "历史记忆存入 HBM 显存", "PagedAttention 消碎片", "可复用：Prefix Caching"] },
      { x: 548, y: 94, w: 238, h: 112, c: "accent",    lines: ["阶段 B：Decode 逐字解码", "串行 1 字接 1 字生成", "瓶颈：显存带宽 Memory", "决定：TPOT 吐字间隔"] },
      { x: 824, y: 94, w: 246, h: 112, c: "secondary", lines: ["端到端体感与账单", "E2E = TTFT + N × TPOT", "Output 单价常贵 3~5 倍", "优化：量化/缓存/投机解码"] }
    ])}
    `,
    256,
    [
      { c: "primary", label: "并行计算阶段" },
      { c: "tertiary", label: "显存复用核心" },
      { c: "accent", label: "带宽瓶颈阶段" },
      { c: "secondary", label: "延迟与成本公式" }
    ]
  );

  // 图 16：KV Cache 分页显存 + RadixAttention 前缀树图
  const diagramKvPaged = svgShell(
    "d16", "0 0 1080 318",
    "图 16｜推理引擎两大杀器：PagedAttention 显存分页 + RadixAttention 前缀复用树",
    "左边解决“显存浪费 70% 塞不下并发”，右边解决“多轮对话重复重算 System Prompt”",
    `
    <rect x="30" y="76" width="490" height="196" rx="12" fill="none" stroke="var(--dg-tertiary-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="46" y="96" fill="var(--dg-tertiary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">左：vLLM PagedAttention（虚拟内存分页防碎片）</text>
    <rect x="550" y="76" width="500" height="196" rx="12" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="566" y="96" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">右：SGLang RadixAttention（公共前缀共享树）</text>

    <line x1="256" y1="142" x2="296" y2="142" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="256" y1="216" x2="296" y2="216" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>

    <line x1="800" y1="154" x2="670" y2="196" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="800" y1="154" x2="930" y2="196" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 48,  y: 112, w: 208, h: 60, c: "alert",     lines: ["传统连续预留分配", "按最大长度包整张大桌", "60%~80% 显存空置浪费"] },
      { x: 298, y: 112, w: 204, h: 60, c: "alert",     lines: ["并发极低易 OOM", "短回复白占 32K 空间"] },
      { x: 48,  y: 186, w: 208, h: 64, c: "tertiary",  lines: ["PagedAttention 分页", "切固定块（16 Token/块）", "按需非连续拼接小方桌"] },
      { x: 298, y: 186, w: 204, h: 64, c: "secondary", lines: ["显存浪费 < 4%", "Batch 并发吞吐翻 3~5 倍"] },

      { x: 586, y: 108, w: 428, h: 46, c: "highlight", lines: ["公共前缀 KV 根：System + Tools (8K 仅算 1 次)"] },
      { x: 572, y: 198, w: 210, h: 56, c: "secondary", lines: ["请求 A：查订单 101", "命中前缀 · 只算最后 30 字"] },
      { x: 818, y: 198, w: 210, h: 56, c: "primary",   lines: ["请求 B：查退货政策", "共享同根 · 账单立打 1~5 折"] }
    ])}
    `,
    288,
    [
      { c: "alert", label: "传统碎片瓶颈" },
      { c: "tertiary", label: "分页显存块" },
      { c: "highlight", label: "零重算公共前缀根" },
      { c: "secondary", label: "高并发复用收益" }
    ]
  );

  // 图 17：企业 AI 网关与推理引擎全链路图
  const diagramGateway = svgShell(
    "d17", "0 0 1080 302",
    "图 17｜生产级企业 AI 网关控制面与底层推理引擎协同架构",
    "业务代码禁止裸连供应商 Key：统一走虚拟 Key → 脱敏 → 限流熔断 → 智能路由 → 成本归因",
    `
    <rect x="212" y="80" width="464" height="148" rx="12" fill="none" stroke="var(--dg-connector-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="226" y="98" fill="var(--dg-connector-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">企业级 AI Gateway 控制面（屏蔽各家模型差异）</text>
    <rect x="702" y="68" width="350" height="172" rx="12" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="716" y="84" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">上游推理集群（云 API / 私有 vLLM）</text>

    <line x1="184" y1="156" x2="226" y2="156" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="420" y1="156" x2="458" y2="156" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="660" y1="140" x2="716" y2="120" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="660" y1="172" x2="716" y2="192" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 110, w: 154, h: 92, c: "primary",   lines: ["业务应用层", "Web / App / Agent", "仅持内部虚拟 Key"] },
      { x: 228, y: 110, w: 192, h: 92, c: "alert",     lines: ["安全与合规网关", "PII 脱敏 · 防注入", "审计日志 · ZDR 校验"] },
      { x: 460, y: 110, w: 200, h: 92, c: "connector", lines: ["AI 路由与治理中心", "RPM/TPM 限流 · 退避", "熔断降级 · FinOps 计量"] },
      { x: 718, y: 92,  w: 318, h: 58, c: "secondary", lines: ["主通道：Prefill + Prefix Caching", "命中缓存降 TTFT · 账单省 50%-90%"] },
      { x: 718, y: 168, w: 318, h: 58, c: "tertiary",  lines: ["备通道：多上游降级 / 私有 EAS", "主路 429/5xx 超时自动无缝切换"] }
    ])}
    `,
    268,
    [
      { c: "primary", label: "上层业务" },
      { c: "alert", label: "隐私与安全护栏" },
      { c: "connector", label: "路由限流熔断" },
      { c: "secondary", label: "主推理加速池" },
      { c: "tertiary", label: "高可用备用池" }
    ]
  );

  // ==================== 03 Multi-Agent (3张) ====================

  // 图 18：单 Agent While 循环与 3 大瓶颈图
  const diagramAgentWhile = svgShell(
    "d18", "0 0 1080 318",
    "图 18｜单 Agent 底层极简本质（While 循环）与复杂度升高后的 3 堵物理墙",
    "先懂单体再拆多体：只有实测撞上右侧 3 堵墙之一，才值得引入 Multi-Agent",
    `
    <rect x="30" y="76" width="590" height="196" rx="12" fill="none" stroke="var(--dg-highlight-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="46" y="96" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">左：所有 Agent 框架剥开外壳都是这 4 步 While 循环</text>
    <rect x="652" y="76" width="398" height="196" rx="12" fill="none" stroke="var(--dg-alert-stroke)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="668" y="96" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">右：单体撞墙信号（何时该拆分 Multi-Agent）</text>

    <line x1="214" y1="142" x2="254" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="422" y1="142" x2="454" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 530 182 L 530 236 L 338 236 L 338 184" fill="none" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dgArrowAccent)"/>
    <text x="434" y="254" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11" font-weight="600" font-family="'Noto Sans SC',sans-serif">未达目标且 step &lt; MAX_STEPS 继续循环</text>
    ${renderNodes([
      { x: 48,  y: 108, w: 166, h: 72, c: "primary",   lines: ["1. 组装上下文", "目标 + 工具清单", "+ 历史 Observation"] },
      { x: 256, y: 108, w: 166, h: 72, c: "tertiary",  lines: ["2. LLM 推理决策", "输出 stop 结束", "或 tool_calls 意图"] },
      { x: 456, y: 108, w: 148, h: 72, c: "secondary", lines: ["3. 宿主机执行", "跑工具拿结果", "压缩回填上下文"] },

      { x: 670, y: 106, w: 362, h: 46, c: "alert",     lines: ["墙 1｜Context Rot：日志堆满稀释规则注意力"] },
      { x: 670, y: 160, w: 362, h: 46, c: "accent",    lines: ["墙 2｜工具爆炸：挂 20+ 工具时选错率陡增"] },
      { x: 670, y: 214, w: 362, h: 46, c: "purple" === "purple" ? "tertiary" : "tertiary", lines: ["墙 3｜权责冲突：既写代码又自检必现盲区"] }
    ])}
    `,
    288,
    [
      { c: "primary", label: "输入组装" },
      { c: "tertiary", label: "推理与权责墙" },
      { c: "secondary", label: "受控执行" },
      { c: "alert", label: "上下文腐烂信号" }
    ]
  );

  // 图 19：Anthropic 5 大编排模式拓扑对比图
  const diagramPatterns = svgShell(
    "d19", "0 0 1100 346",
    "图 19｜Anthropic 主流 Agentic 编排模式全景拓扑图",
    "左上顺序流水线 · 中上意图分流 · 右上生成评审闭环 · 下排总控-专员隔离沙箱（越简单越优先）",
    `
    <line x1="132" y1="118" x2="162" y2="118" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="264" y1="118" x2="294" y2="118" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>

    <line x1="566" y1="110" x2="604" y2="94" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="566" y1="126" x2="604" y2="142" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>

    <line x1="896" y1="114" x2="936" y2="114" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <path d="M 1002 146 L 1002 170 L 836 170 L 836 148" fill="none" stroke="var(--dg-alert-stroke)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dgArrowAlert)"/>
    <text x="920" y="164" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="10.8" font-family="'Noto Sans SC',sans-serif">不达标打回重写（≤3轮）</text>

    <line x1="210" y1="230" x2="274" y2="210" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="210" y1="252" x2="274" y2="264" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="482" y1="210" x2="546" y2="230" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="482" y1="264" x2="546" y2="252" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes([
      { x: 30,  y: 94,  w: 102, h: 50, c: "primary",   lines: ["步骤 A", "抽取字段"] },
      { x: 164, y: 94,  w: 100, h: 50, c: "secondary", lines: ["校验 Gate", "代码门禁"] },
      { x: 296, y: 94,  w: 102, h: 50, c: "highlight", lines: ["步骤 B", "生成报告"] },

      { x: 446, y: 94,  w: 120, h: 50, c: "connector", lines: ["意图 Router", "小模型分类"] },
      { x: 606, y: 74,  w: 126, h: 40, c: "secondary", lines: ["售后专用线"] },
      { x: 606, y: 122, w: 126, h: 40, c: "tertiary",  lines: ["技术排障线"] },

      { x: 774, y: 94,  w: 122, h: 50, c: "accent",    lines: ["生成者 Gen", "写初稿代码"] },
      { x: 938, y: 94,  w: 132, h: 50, c: "alert",     lines: ["评审者 Eval", "按量表打分"] },

      { x: 30,  y: 204, w: 180, h: 70, c: "highlight", lines: ["总控 Orchestrator", "拆解结构化 Brief", "不传全量聊天历史"] },
      { x: 276, y: 186, w: 206, h: 46, c: "secondary", lines: ["专员 1：代码检索沙箱"] },
      { x: 276, y: 242, w: 206, h: 46, c: "tertiary",  lines: ["专员 2：文档调研沙箱"] },
      { x: 548, y: 204, w: 186, h: 70, c: "primary",   lines: ["聚合汇总节点", "合并结构化结论", "输出最终交付物"] },
      { x: 774, y: 204, w: 296, h: 70, c: "connector", lines: ["选型铁律：先简后繁", "能用 Chaining/Routing 绝不拆多体", "所有循环必配最大步数熔断"] }
    ])}
    `,
    312,
    [
      { c: "primary", label: "输入/汇总节点" },
      { c: "secondary", label: "确定性执行/校验" },
      { c: "connector", label: "路由与治理" },
      { c: "alert", label: "评审纠偏反馈" },
      { c: "highlight", label: "总控调度" }
    ]
  );

  // 图 20：Agent 四层协议栈与 State 契约图
  const diagramMcpA2a = svgShell(
    "d20", "0 0 1080 318",
    "图 20｜现代 Agent 生态四层协议分工：Function Calling · MCP · Skills · A2A",
    "一图分清不再搞混：MCP 解决“接工具”，Skills 解决“按需装 SOP”，A2A 解决“跨系统 Agent 协同”",
    `
    <line x1="250" y1="138" x2="292" y2="138" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="538" y1="138" x2="580" y2="138" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="820" y1="138" x2="862" y2="138" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="30" y="210" width="1020" height="58" rx="10" fill="var(--dg-mask)" stroke="var(--dg-secondary-stroke)" stroke-width="1.4" stroke-dasharray="5 3"/>
    <text x="540" y="234" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="12.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">贯穿底层的核心数据契约：Typed State（如 {goal, docs, draft, retry_count}）</text>
    <text x="540" y="254" text-anchor="middle" fill="var(--dg-muted)" font-size="11.3" font-family="'Noto Sans SC',sans-serif">节点之间只传结构化状态字段，绝不把 40 轮原始聊天和报错堆栈裸传给下一个 Agent</text>
    ${renderNodes([
      { x: 30,  y: 88, w: 220, h: 102, c: "primary",   lines: ["1. Function Calling", "底层单次调用原语", "模型吐工具名 + 参数 JSON", "比喻：插座里的电流信号"] },
      { x: 294, y: 88, w: 244, h: 102, c: "secondary", lines: ["2. MCP（模型上下文协议）", "Agent ↔ 工具/数据源标准", "消灭 M×N 重复胶水代码", "比喻：AI 世界的 Type-C 接口"] },
      { x: 582, y: 88, w: 238, h: 102, c: "accent",    lines: ["3. Skills（渐进式技能包）", "平时只挂 50 字摘要触发", "命中再读完整 SOP 与脚本", "比喻：按需翻开的操作手册"] },
      { x: 864, y: 88, w: 186, h: 102, c: "tertiary",  lines: ["4. A2A 跨体协作", "Agent Card 能力发现", "异构 Agent 委派长任务", "比喻：跨公司标准工单"] }
    ])}
    `,
    286,
    [
      { c: "primary", label: "底层原语" },
      { c: "secondary", label: "工具集成标准" },
      { c: "accent", label: "领域经验按需加载" },
      { c: "tertiary", label: "跨智能体协作" }
    ]
  );

  // ==================== 04 评测与可观测性 (2张) ====================

  // 图 21：Session -> Trace -> Span 可观测链路树图
  const diagramTraceTree = svgShell(
    "d21", "0 0 1080 326",
    "图 21｜LLM 可观测性追踪树（Session → Trace → Span / Generation）排障透视镜",
    "解决“接口返回 HTTP 200 但用户投诉答错”：一眼揪出究竟是改写、检索、工具还是生成哪一环出了暗错",
    `
    <line x1="210" y1="146" x2="254" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="480" y1="126" x2="532" y2="108" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="480" y1="148" x2="532" y2="162" stroke="var(--dg-alert-stroke)" stroke-width="2" marker-end="url(#dgArrowAlert)"/>
    <line x1="480" y1="168" x2="532" y2="220" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="808" y1="162" x2="846" y2="162" stroke="var(--dg-alert-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAlert)"/>
    ${renderNodes([
      { x: 30,  y: 102, w: 180, h: 92, c: "primary",   lines: ["Session 会话", "多轮用户对话总容器", "关联用户反馈 👍/👎"] },
      { x: 256, y: 102, w: 224, h: 92, c: "highlight", lines: ["Trace #8841 单次请求", "HTTP 200 · 总耗时 4.82s", "总费用 $0.014 · 状态:暗错"] },
      { x: 534, y: 80,  w: 274, h: 52, c: "secondary", lines: ["Span 1 · Query Rewrite ✓", "280ms · 120 tok · 改写正确"] },
      { x: 534, y: 140, w: 274, h: 54, c: "alert",     lines: ["Span 2 · Vector Search ✗ 根因!", "95ms · 命中旧版规则，新规排第7被截断"] },
      { x: 534, y: 202, w: 274, h: 56, c: "tertiary",  lines: ["Generation · LLM 生成 (忠实但被误导)", "TTFT 620ms · 1840 tok · 忠实度 1.0"] },
      { x: 848, y: 106, w: 202, h: 122, c: "connector", lines: ["OTel GenAI 闭环动作", "1. 不盲目改生成 Prompt", "2. 修检索+清理旧文档", "3. 一键回流黄金评测集"] }
    ])}
    `,
    290,
    [
      { c: "primary", label: "会话与反馈" },
      { c: "highlight", label: "单请求总链路" },
      { c: "secondary", label: "健康 Span" },
      { c: "alert", label: "精准定位故障 Span" },
      { c: "connector", label: "回流修复闭环" }
    ]
  );

  // 图 22：EDD 评测驱动开发与三层金字塔闭环
  const diagramEDD = svgShell(
    "d22", "0 0 1080 288",
    "图 22｜Agent 评测驱动开发（EDD）三层金字塔与控制论负反馈闭环",
    "把每一次线上翻车做成自动化疫苗打进 CI 流水线，确保“改好一处不会悄悄弄坏另外二十处”",
    `
    <line x1="220" y1="142" x2="260" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="464" y1="142" x2="504" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="744" y1="142" x2="784" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 918 192 L 918 228 L 125 228 L 125 194" fill="none" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dgArrow)"/>
    <text x="520" y="222" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">负反馈飞轮：新版本继续采集 Trace → 捕获长尾 Bad Case → 扩充黄金集 → 越跑越稳</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 190, h: 96, c: "primary",   lines: ["1. 线上可观测追踪", "Langfuse / OTel Trace", "捕获 HTTP 200 暗错"] },
      { x: 262, y: 94, w: 202, h: 96, c: "tertiary",  lines: ["2. 沉淀黄金评测集", "脱敏入 Golden Dataset", "主路径 + 边界 + 注入"] },
      { x: 506, y: 94, w: 238, h: 96, c: "secondary", lines: ["3. 三层评测金字塔 CI", "L1 代码断言 · L2 Judge", "L3 人工校准一致率"] },
      { x: 786, y: 94, w: 264, h: 96, c: "highlight", lines: ["4. 门禁拦截与灰度发布", "Outcome + Trajectory 过线", "退化立刻阻断合入"] }
    ])}
    `,
    254,
    [
      { c: "primary", label: "线上追踪感知" },
      { c: "tertiary", label: "资产化测试集" },
      { c: "secondary", label: "三层自动化评测" },
      { c: "highlight", label: "发布门禁与闭环" }
    ]
  );

  // ==================== 05 铁三角母学科 (2张) ====================

  // 图 23：上下文治理 4 把手术刀架构图
  const diagramContextSurgery = svgShell(
    "d23", "0 0 1080 318",
    "图 23｜上下文治理（Context Engineering）4 把标准手术刀：把 LLM 当受限 RAM 的 CPU",
    "信条：信息密度（信噪比）永远大于信息总量！静态前缀锁顶部，脏活全外置或隔离",
    `
    <line x1="256" y1="120" x2="314" y2="120" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="256" y1="212" x2="314" y2="212" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="538" y1="120" x2="578" y2="120" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="538" y1="212" x2="578" y2="212" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="802" y1="120" x2="854" y2="152" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <line x1="802" y1="212" x2="854" y2="180" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    ${renderNodes([
      { x: 30,  y: 96,  w: 226, h: 146, c: "alert",     lines: ["失控上下文痛点", "1. 历史与日志无脑堆积", "2. 中间遗忘 Lost in Middle", "3. 多轮 O(N²) 费用雪崩", "4. 早期约束被冲淡"] },
      { x: 316, y: 84,  w: 222, h: 74,  c: "primary",   lines: ["刀 1｜Write 外置落盘", "中间草稿/大查询写文件", "不常驻宝贵工作内存"] },
      { x: 580, y: 84,  w: 222, h: 74,  c: "secondary", lines: ["刀 2｜Select 按需精准拉取", "混合检索 + JIT 动态读取", "只装本步真需要的 3KB"] },
      { x: 316, y: 176, w: 222, h: 74,  c: "accent",    lines: ["刀 3｜Compress 结构化压缩", "截断冗长工具输出", "保留目标/红线/已定锚点"] },
      { x: 580, y: 176, w: 222, h: 74,  c: "tertiary",  lines: ["刀 4｜Isolate 沙箱隔离", "高噪音调研扔给子 Agent", "主线只收 200 字结论"] },
      { x: 856, y: 108, w: 194, h: 118, c: "highlight", lines: ["黄金工作内存 RAM", "顶部：静态前缀吃缓存", "中部：精炼状态锚点", "底部：当前步最小证据"] }
    ])}
    `,
    284,
    [
      { c: "alert", label: "上下文腐烂根源" },
      { c: "primary", label: "外置存储" },
      { c: "secondary", label: "按需检索" },
      { c: "accent", label: "有锚点压缩" },
      { c: "tertiary", label: "子沙箱隔离" }
    ]
  );

  // 图 24：Token 单位经济学降本 4 级漏斗图
  const diagramFinops = svgShell(
    "d24", "0 0 1080 288",
    "图 24｜Token 单位经济学（AI FinOps）四连击降本漏斗：把月账单压低 70%~90%",
    "别等月底账单爆炸才重构：按以下 4 级顺序逐层削减无效 Token 消耗与贵模型占比",
    `
    <line x1="252" y1="146" x2="290" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="514" y1="146" x2="552" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="776" y1="146" x2="814" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="540" y="226" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.8" font-weight="700" font-family="'Noto Sans SC',sans-serif">示例实算：原月费 $4,200 → 路由省 50% ($2,100) → 缓存省 45% ($1,155) → 压缩+Batch 再省 23% → 终局约 $890（立省 79%）</text>
    ${renderNodes([
      { x: 30,  y: 92, w: 222, h: 108, c: "primary",   lines: ["第 1 击｜模型路由分层", "80% 简单分类/抽取走小模型", "20% 难题才升旗舰模型", "典型降本：40% ~ 65%"] },
      { x: 292, y: 92, w: 222, h: 108, c: "secondary", lines: ["第 2 击｜吃满前缀缓存", "System+Tools 锁死 Token 0", "动态时间戳全部移末尾", "Input 命中立省 50%~90%"] },
      { x: 554, y: 92, w: 222, h: 108, c: "accent",    lines: ["第 3 击｜剪枝与防 O(N²)", "截断万字工具返回 JSON", "超 6 轮触发结构化摘要", "防止多轮账单二次方爆炸"] },
      { x: 816, y: 92, w: 234, h: 108, c: "tertiary",  lines: ["第 4 击｜Batch + 语义缓存", "离线清洗/评测走 Batch 半价", "高频重复问答直接缓存直出", "再降 30%~50% 长尾成本"] }
    ])}
    `,
    254,
    [
      { c: "primary", label: "帕累托分级路由" },
      { c: "secondary", label: "KV 显存复用" },
      { c: "accent", label: "上下文瘦身" },
      { c: "tertiary", label: "离线半价与直出" }
    ]
  );

  // ==================== 06 企业级实战工坊 (3张) ====================

  // 图 25：企业非结构化文档解析流水线图（MinerU / Docling）
  const diagramUnstructured = svgShell(
    "d25", "0 0 1100 302",
    "图 25｜企业非结构化文档清洗与元数据标引流水线（RAG 质量的真正分水岭）",
    "垃圾进垃圾出：普通 PyPDF2 读双栏财报与合并单元格必乱码，生产必须走版面分析 + 表格还原 + 权限标引",
    `
    <line x1="202" y1="146" x2="236" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="436" y1="146" x2="470" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="670" y1="146" x2="704" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="876" y1="146" x2="908" y2="146" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <text x="550" y="232" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">引擎选型直觉：MIT 商用/Office多格式/CPU友好/金融表格 → IBM Docling；学术论文/密集数学公式/复杂中文 PDF → OpenDataLab MinerU</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 172, h: 108, c: "primary",   lines: ["1. 原始杂乱文档", "扫描 PDF / PPTX", "财报 / 合同 / 图片", "含跨页合并表格"] },
      { x: 238, y: 94, w: 198, h: 108, c: "secondary", lines: ["2. 版面解析引擎", "Docling / MinerU", "识别多栏阅读顺序", "TableFormer 还原表格"] },
      { x: 472, y: 94, w: 198, h: 108, c: "tertiary",  lines: ["3. VLM 图表增强", "裁剪流程图/柱状图", "视觉模型生成文字摘要", "公式转标准 LaTeX"] },
      { x: 706, y: 94, w: 170, h: 108, c: "connector", lines: ["4. 结构化分块", "按标题树不劈断表", "每块注入路径面包屑", "HybridChunker"] },
      { x: 910, y: 94, w: 160, h: 108, c: "alert",     lines: ["5. ACL 标引入库", "dept_id / doc_ver", "effective_date", "检索前硬过滤防越权"] }
    ])}
    `,
    264,
    [
      { c: "primary", label: "多格式输入" },
      { c: "secondary", label: "版面与表格还原" },
      { c: "tertiary", label: "视觉语义补全" },
      { c: "connector", label: "不破坏结构切分" },
      { c: "alert", label: "企业权限元数据" }
    ]
  );

  // 图 26：企业级 Text-to-SQL 生产架构图
  const diagramTextToSql = svgShell(
    "d26", "0 0 1100 326",
    "图 26｜企业级 Text-to-SQL 生产架构：如何把准确率从 25% 拉升到 88%+ 且绝不删库？",
    "裸扔 300 张表 DDL 必翻车！核心靠：元数据 Schema Linking + 语义层固定口径 + EXPLAIN 自纠错 + 只读 RLS 沙箱",
    `
    <line x1="184" y1="146" x2="218" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="416" y1="146" x2="450" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="650" y1="146" x2="684" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="876" y1="146" x2="910" y2="146" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <path d="M 780 206 L 780 248 L 550 248 L 550 208" fill="none" stroke="var(--dg-alert-stroke)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dgArrowAlert)"/>
    <text x="665" y="266" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.2" font-weight="700" font-family="'Noto Sans SC',sans-serif">语法/列名报错 → 自动把报错日志喂回 LLM 纠错（最多 2 轮）</text>
    ${renderNodes([
      { x: 30,  y: 94, w: 154, h: 110, c: "primary",   lines: ["1. 业务提问", "“华东区 Q3 净营收”", "模糊口径先反问", "澄清时间与范围"] },
      { x: 220, y: 94, w: 196, h: 110, c: "tertiary",  lines: ["2. Schema Linking", "元数据 RAG 召回 3-5 表", "含枚举样本值如 'US'", "+ 历史高分 SQL 示例"] },
      { x: 452, y: 94, w: 198, h: 110, c: "secondary", lines: ["3. Semantic Layer", "dbt/Cube 固定指标口径", "预定义净营收/留存公式", "消除模型自造错误 Join"] },
      { x: 686, y: 94, w: 190, h: 110, c: "alert",     lines: ["4. 安全校验沙箱", "SQL AST 解析禁写操作", "EXPLAIN 预估成本防慢查", "只读账号 + 行级权限 RLS"] },
      { x: 912, y: 94, w: 158, h: 110, c: "highlight", lines: ["5. 执行与可视化", "强制 LIMIT + 超时熔断", "输出摘要 + 图表", "点赞沉淀 Few-Shot"] }
    ])}
    `,
    292,
    [
      { c: "primary", label: "意图澄清" },
      { c: "tertiary", label: "精准表结构召回" },
      { c: "secondary", label: "统一业务指标层" },
      { c: "alert", label: "只读与成本硬护栏" },
      { c: "highlight", label: "执行反馈飞轮" }
    ]
  );

  // 图 27：原型到生产 PoC 验收闭环图
  const diagramPocToProd = svgShell(
    "d27", "0 0 1080 296",
    "图 27｜从 Demo 到生产：Dify / LangGraph 选型与 PoC 量化验收四阶段图",
    "解决“Demo 惊艳、上线烂尾”：先定 4 维量化验收线（准/快/省/安），再用最小工具栈 7 天跑出真实数据",
    `
    <line x1="252" y1="146" x2="290" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="514" y1="146" x2="552" y2="146" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="776" y1="146" x2="814" y2="146" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <text x="540" y="228" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">选型分界线：业务探索/客服知识库/非研发快速验证 → Dify/百炼；复杂循环状态机/细粒度单测/高并发网关 → LangGraph/自研代码</text>
    ${renderNodes([
      { x: 30,  y: 92, w: 222, h: 112, c: "primary",   lines: ["阶段 1｜定义 PoC 验收表", "拉齐 50 条真实业务难例", "写死：准确率≥85% / P95≤3s", "单次成本≤¥0.05 / 0越权"] },
      { x: 292, y: 92, w: 222, h: 112, c: "connector", lines: ["阶段 2｜48h 快速搭原型", "Dify / 百炼可视化验证", "测通清洗→混合检索→生成", "不写重代码先验证可行性"] },
      { x: 554, y: 92, w: 222, h: 112, c: "secondary", lines: ["阶段 3｜量化评测与补课", "跑 RAGAS / Promptfoo 打分", "逐条归因（检错 vs 答错）", "修到 4 维指标全绿过线"] },
      { x: 816, y: 92, w: 234, h: 112, c: "highlight", lines: ["阶段 4｜生产工程化迁移", "切 LangGraph/AI 网关/OTel", "压测 P99 + 熔断降级灰度", "建立周度 Bad Case 飞轮"] }
    ])}
    `,
    258,
    [
      { c: "primary", label: "量化契约前置" },
      { c: "connector", label: "低代码快速证伪" },
      { c: "secondary", label: "数据驱动调优" },
      { c: "highlight", label: "生产级高可用上线" }
    ]
  );

  window.HUB_DATA.diagrams = {
    llmPipeline: diagramLLM,
    trainingStages: diagramTraining,
    vectorHnsw: diagramVectorHnsw,
    appEvolution: diagramEvolution,
    moeRouting: diagramMoe,
    optLadder: diagramOptLadder,
    fdeLoop: diagramFdeLoop,
    acpOverview: diagramAcpOverview,
    ragFunnel: diagramRagFunnel,
    apiAppFlow: diagramApiApp,
    finetuneCompare: diagramFinetune,
    functionCallingSeq: diagramFC,
    paiDeployTopology: diagramPaiDeploy,
    promptAnatomy: diagramPromptAnatomy,
    prefillDecode: diagramPrefillDecode,
    kvPagedPrefix: diagramKvPaged,
    gatewayInference: diagramGateway,
    agentWhileLoop: diagramAgentWhile,
    agentPatterns: diagramPatterns,
    mcpA2aStack: diagramMcpA2a,
    traceSpanTree: diagramTraceTree,
    eddLoop: diagramEDD,
    contextSurgery: diagramContextSurgery,
    finopsFunnel: diagramFinops,
    unstructuredRag: diagramUnstructured,
    textToSqlArch: diagramTextToSql,
    pocToProd: diagramPocToProd,

    gallery: [
      { id: "g01", key: "llmPipeline",        mod: "00 基础概念科普", tab: "foundations", title: "图 01｜大模型“读懂 → 吐字”6 步内部流水线", svg: diagramLLM },
      { id: "g02", key: "trainingStages",     mod: "00 基础概念科普", tab: "foundations", title: "图 02｜大模型三阶段训练进化图（预训练 / SFT / 对齐）", svg: diagramTraining },
      { id: "g03", key: "vectorHnsw",         mod: "00 基础概念科普", tab: "foundations", title: "图 03｜向量语义空间夹角（余弦）+ HNSW 多层高速索引", svg: diagramVectorHnsw },
      { id: "g04", key: "appEvolution",       mod: "00 基础概念科普", tab: "foundations", title: "图 04｜AI 应用五级架构演进与技术选型决策路径", svg: diagramEvolution },
      { id: "g05", key: "moeRouting",         mod: "ACA / FDE 经验库", tab: "aca",         title: "图 05｜MoE 混合专家稀疏路由架构（总参数 vs 激活参数）", svg: diagramMoe },
      { id: "g06", key: "optLadder",          mod: "ACA / FDE 经验库", tab: "aca",         title: "图 06｜AI 效果调优 4 级阶梯决策树（Prompt→RAG→SFT→蒸馏）", svg: diagramOptLadder },
      { id: "g07", key: "fdeLoop",            mod: "ACA / FDE 经验库", tab: "fde",         title: "图 07｜FDE 企业交付与 Agent 工程协作闭环", svg: diagramFdeLoop },
      { id: "g08", key: "acpOverview",        mod: "01 阿里云 ACP",   tab: "acp",         title: "图 08｜阿里云 ACP 全链路核心组件与 PAI 三剑客一图串联", svg: diagramAcpOverview },
      { id: "g09", key: "ragFunnel",          mod: "01 阿里云 ACP",   tab: "acp",         title: "图 09｜企业生产级 RAG 全链路（离线入库 + 在线混合检索漏斗）", svg: diagramRagFunnel },
      { id: "g10", key: "apiAppFlow",         mod: "01 阿里云 ACP",   tab: "acp",         title: "图 10｜大模型应用双通道：实时流式 SSE vs 离线 Batch API", svg: diagramApiApp },
      { id: "g11", key: "finetuneCompare",    mod: "01 阿里云 ACP",   tab: "acp",         title: "图 11｜全参微调 vs LoRA vs QLoRA vs 模型蒸馏结构对照", svg: diagramFinetune },
      { id: "g12", key: "functionCallingSeq", mod: "01 阿里云 ACP",   tab: "acp",         title: "图 12｜Function Calling & ReAct 6 步安全边界时序图", svg: diagramFC },
      { id: "g13", key: "paiDeployTopology",  mod: "01 阿里云 ACP",   tab: "acp",         title: "图 13｜阿里云生产部署选型矩阵与三道安全防线架构", svg: diagramPaiDeploy },
      { id: "g14", key: "promptAnatomy",      mod: "01 阿里云 ACP",   tab: "acp",         title: "图 14｜生产级 Prompt 黄金四段结构（缓存命中 + 防注入隔离）", svg: diagramPromptAnatomy },
      { id: "g15", key: "prefillDecode",      mod: "02 API 架构与推理", tab: "api",       title: "图 15｜Prefill（吃算力）vs Decode（吃显存带宽）物理生命周期", svg: diagramPrefillDecode },
      { id: "g16", key: "kvPagedPrefix",      mod: "02 API 架构与推理", tab: "api",       title: "图 16｜PagedAttention 显存分页 + RadixAttention 前缀复用树", svg: diagramKvPaged },
      { id: "g17", key: "gatewayInference",   mod: "02 API 架构与推理", tab: "api",       title: "图 17｜企业级 AI 网关控制面与底层推理引擎协同架构", svg: diagramGateway },
      { id: "g18", key: "agentWhileLoop",     mod: "03 Multi-Agent",  tab: "multi-agent", title: "图 18｜单 Agent 底层 While 循环与 3 大物理瓶颈墙", svg: diagramAgentWhile },
      { id: "g19", key: "agentPatterns",      mod: "03 Multi-Agent",  tab: "multi-agent", title: "图 19｜Anthropic 主流 Agentic 编排模式全景拓扑图", svg: diagramPatterns },
      { id: "g20", key: "mcpA2aStack",        mod: "03 Multi-Agent",  tab: "multi-agent", title: "图 20｜现代 Agent 四层协议栈（FC / MCP / Skills / A2A + State）", svg: diagramMcpA2a },
      { id: "g21", key: "traceSpanTree",      mod: "04 评测与可观测",  tab: "evals",       title: "图 21｜LLM 可观测性追踪树（Session → Trace → Span 排障）", svg: diagramTraceTree },
      { id: "g22", key: "eddLoop",            mod: "04 评测与可观测",  tab: "evals",       title: "图 22｜评测驱动开发（EDD）三层金字塔与控制论负反馈闭环", svg: diagramEDD },
      { id: "g23", key: "contextSurgery",     mod: "05 铁三角母学科",  tab: "pillars",     title: "图 23｜上下文治理 4 把手术刀（Write/Select/Compress/Isolate）", svg: diagramContextSurgery },
      { id: "g24", key: "finopsFunnel",       mod: "05 铁三角母学科",  tab: "pillars",     title: "图 24｜Token 单位经济学降本 4 级漏斗（立省 70%~90%）", svg: diagramFinops },
      { id: "g25", key: "unstructuredRag",    mod: "06 企业实战工坊",  tab: "enterprise",  title: "图 25｜企业非结构化文档清洗与元数据标引流水线（Docling/MinerU）", svg: diagramUnstructured },
      { id: "g26", key: "textToSqlArch",      mod: "06 企业实战工坊",  tab: "enterprise",  title: "图 26｜企业级 Text-to-SQL 生产架构（Schema Linking/语义层/RLS）", svg: diagramTextToSql },
      { id: "g27", key: "pocToProd",          mod: "06 企业实战工坊",  tab: "enterprise",  title: "图 27｜从 Dify/LangGraph 原型到生产 PoC 量化验收四阶段图", svg: diagramPocToProd }
    ]
  };
})();
