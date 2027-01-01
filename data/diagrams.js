// 遵循 baoyu-diagram 8 层绘制顺序与双主题 CSS 变量规范（离线零外链）
(function () {
  function svgShell(viewBox, title, subtitle, inner, legendY, legendItems) {
    const [,, vw, vh] = viewBox.split(" ").map(Number);
    const legendHtml = (legendItems || []).map((it, idx) => {
      const lx = 30 + idx * 175;
      return `
        <rect x="${lx}" y="${legendY}" width="14" height="14" rx="3" fill="var(--dg-${it.c}-fill)" stroke="var(--dg-${it.c}-stroke)" stroke-width="1.5"/>
        <text x="${lx + 22}" y="${legendY + 11}" fill="var(--dg-muted)" font-size="11.5" font-family="'JetBrains Mono','Noto Sans SC','PingFang SC',sans-serif">${it.label}</text>
      `;
    }).join("");

    return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" class="baoyu-svg">
      <defs>
        <pattern id="dgGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--dg-grid)" stroke-width="0.8"/>
        </pattern>
        <marker id="dgArrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1.2 L9.5,5 L0,8.8 Z" fill="var(--dg-arrow)"/>
        </marker>
        <marker id="dgArrowAccent" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M0,1.2 L9.5,5 L0,8.8 Z" fill="var(--dg-highlight-stroke)"/>
        </marker>
      </defs>
      <!-- Layer 1: 背景 + 40x40 细网格 -->
      <rect x="0" y="0" width="${vw}" height="${vh}" rx="10" fill="var(--dg-bg)"/>
      <rect x="0" y="0" width="${vw}" height="${vh}" rx="10" fill="url(#dgGrid)"/>
      <!-- Layer 8: 左上角标题块 -->
      <text x="30" y="34" fill="var(--dg-text)" font-size="15.5" font-weight="800" font-family="'Noto Sans SC','PingFang SC',sans-serif">${title}</text>
      <text x="30" y="54" fill="var(--dg-muted)" font-size="12" font-family="'Noto Sans SC','PingFang SC',sans-serif">${subtitle}</text>
      ${inner}
      <!-- Layer 7: 底部图例 -->
      ${legendHtml}
    </svg>`;
  }

  // 辅助函数：自动按 8 层顺序生成「遮罩(Layer4) + 组件盒(Layer5) + 文本(Layer6)」
  function renderNodes(nodes) {
    const masks = nodes.map(n =>
      `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx || 10}" fill="var(--dg-mask)"/>`
    ).join("\n");
    const boxes = nodes.map(n =>
      `<rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx || 10}" fill="var(--dg-${n.c}-fill)" stroke="var(--dg-${n.c}-stroke)" stroke-width="${n.sw || 1.6}"/>`
    ).join("\n");
    const texts = nodes.map(n => {
      const cx = n.x + n.w / 2;
      const lines = n.lines || [n.title, n.sub, n.foot].filter(Boolean);
      const startY = n.y + (lines.length === 2 ? 26 : lines.length === 3 ? 25 : n.h / 2 + 5);
      return lines.map((line, i) => {
        const isHead = i === 0;
        const isFoot = i === 2;
        const dy = isHead ? startY : startY + i * 20;
        const fill = isHead ? "var(--dg-text)" : isFoot ? `var(--dg-${n.c}-stroke)` : "var(--dg-muted)";
        const fw = isHead ? "700" : isFoot ? "600" : "400";
        const fs = isHead ? "13" : "11.2";
        return `<text x="${cx}" y="${dy}" text-anchor="middle" fill="${fill}" font-size="${fs}" font-weight="${fw}" font-family="'JetBrains Mono','Noto Sans SC','PingFang SC',sans-serif">${line}</text>`;
      }).join("");
    }).join("\n");
    return `<!-- Layer 4: Opaque Masks -->\n${masks}\n<!-- Layer 5: Boxes -->\n${boxes}\n<!-- Layer 6: Labels -->\n${texts}`;
  }

  // 图 1：大模型从输入到吐字的 6 步全流程
  const d1Nodes = [
    { x: 30,  y: 96, w: 128, h: 86, c: "primary",   lines: ["1. 原始文本", "“今天天气真”", "人类可读字符"] },
    { x: 190, y: 96, w: 138, h: 86, c: "connector", lines: ["2. Tokenizer 切词", "[4201, 8821, 93]", "切分 Token 编号"] },
    { x: 360, y: 96, w: 146, h: 86, c: "tertiary",  lines: ["3. Embedding 映射", "[0.81, -0.24, ...]", "转成语义空间坐标"] },
    { x: 538, y: 96, w: 162, h: 86, c: "secondary", lines: ["4. Transformer 层", "Self-Attention 划重点", "逐层理解上下文关系"] },
    { x: 732, y: 96, w: 142, h: 86, c: "accent",    lines: ["5. Softmax 采样", "好(72%) 棒(15%)...", "按 Temp/Top-P 选词"] },
    { x: 906, y: 96, w: 124, h: 86, c: "highlight", lines: ["6. 吐出 1 个词", "输出 “好”", "再拼回输入循环"] }
  ];
  const diagramLLM = svgShell(
    "0 0 1060 278",
    "图 1｜大模型“读懂问题 → 吐出回答”的 6 步内部流水线",
    "本质：不是查数据库背答案，而是每一轮循环基于概率预测下一个最合理的 Token（自回归接龙）",
    `
    <!-- Layer 2: Region -->
    <rect x="342" y="74" width="548" height="126" rx="12" fill="none" stroke="var(--dg-arrow)" stroke-dasharray="6 5" stroke-width="1.2"/>
    <text x="356" y="90" fill="var(--dg-muted)" font-size="11" font-family="'Noto Sans SC',sans-serif">GPU 显存内部矩阵计算区（每生成 1 个字走一遍）</text>
    <!-- Layer 3: Arrows -->
    <line x1="158" y1="139" x2="188" y2="139" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="328" y1="139" x2="358" y2="139" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="506" y1="139" x2="536" y2="139" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="700" y1="139" x2="730" y2="139" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="874" y1="139" x2="904" y2="139" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 968 182 L 968 218 L 259 218 L 259 184" fill="none" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dgArrowAccent)"/>
    <text x="615" y="212" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">自回归循环：把新吐出的词接在末尾，继续猜下一个词，直到吐出 [EOS] 结束符</text>
    ${renderNodes(d1Nodes)}
    `,
    244,
    [
      { c: "primary", label: "输入/预处理" },
      { c: "tertiary", label: "向量语义空间" },
      { c: "secondary", label: "核心神经网络" },
      { c: "accent", label: "概率采样控制" },
      { c: "highlight", label: "自回归闭环输出" }
    ]
  );

  // 图 2：大模型三阶段训练进化图
  const d2Nodes = [
    { x: 30,  y: 96, w: 286, h: 108, c: "primary",   lines: ["阶段 1｜Pre-training（预训练）", "喂数万亿网页/书籍/代码，只学“文字接龙”", "产出 Base 基座模型 · 耗资千万级"] },
    { x: 366, y: 96, w: 286, h: 108, c: "secondary", lines: ["阶段 2｜SFT（有监督微调）", "喂几万条人工精标“提问→标准答案”范例", "学会听懂指令、按格式聊天 · LoRA 常用层"] },
    { x: 702, y: 96, w: 298, h: 108, c: "tertiary",  lines: ["阶段 3｜对齐与推理强化（RLHF / RLVR）", "好回答加分、胡编/违规扣分；验证器奖励推理", "产出安全且会深度思考的正式对话模型"] }
  ];
  const diagramTraining = svgShell(
    "0 0 1030 274",
    "图 2｜一个现代大模型是怎么炼成的？三阶段训练全景图",
    "理解为什么「预训练定智商上限，SFT 定对话规范，RL 对齐定安全与深度推理能力」",
    `
    <!-- Layer 3: Arrows -->
    <line x1="316" y1="150" x2="364" y2="150" stroke="var(--dg-arrow)" stroke-width="2" marker-end="url(#dgArrow)"/>
    <line x1="652" y1="150" x2="700" y2="150" stroke="var(--dg-arrow)" stroke-width="2" marker-end="url(#dgArrow)"/>
    <text x="173" y="222" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：通读图书馆万卷书（懂得多但不会好好说话）</text>
    <text x="509" y="222" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：入职岗前培训（学会礼貌作答与标准模板）</text>
    <text x="851" y="222" text-anchor="middle" fill="var(--dg-muted)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">比喻：导师打分纠偏 + 刷真题验算（懂分寸、强推理）</text>
    ${renderNodes(d2Nodes)}
    `,
    244,
    [
      { c: "primary", label: "海量无标注语料（知识底座）" },
      { c: "secondary", label: "精标指令数据（行为与风格）" },
      { c: "tertiary", label: "偏好/客观验证奖励（安全与推理）" }
    ]
  );

  // 图 3：AI 应用四代架构演进与选型决策树
  const d3Nodes = [
    { x: 30,  y: 94, w: 170, h: 92, c: "primary",   lines: ["L1 纯 Prompt", "单轮提示词 + 示例", "翻译/总结/改写首选"] },
    { x: 236, y: 94, w: 176, h: 92, c: "secondary", lines: ["L2 Workflow 流水线", "代码定死 A→B→C 步骤", "固定流程/审批/校验"] },
    { x: 448, y: 94, w: 176, h: 92, c: "tertiary",  lines: ["L3 RAG 知识库", "混合检索 + Rerank 外挂", "私有/高频更新文档"] },
    { x: 660, y: 94, w: 170, h: 92, c: "accent",    lines: ["L4 单 Agent 循环", "LLM + 工具 + 护栏循环", "查实时库/调 API/排障"] },
    { x: 866, y: 94, w: 164, h: 92, c: "alert",     lines: ["L5 Multi-Agent", "多专员隔离上下文协同", "仅在撞单体会崩瓶颈用"] }
  ];
  const diagramEvolution = svgShell(
    "0 0 1060 276",
    "图 3｜AI 应用架构五级演进与技术选型决策路径（越往左越便宜可控，按需向右升级）",
    "工程铁律：不要为了显得高级直接跳 L5！每往右跨一级，都必须先确认上一级真的撞上了明确瓶颈",
    `
    <line x1="200" y1="140" x2="234" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="412" y1="140" x2="446" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="624" y1="140" x2="658" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="830" y1="140" x2="864" y2="140" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <rect x="30" y="202" width="1000" height="24" rx="6" fill="var(--dg-mask)" stroke="var(--dg-grid)"/>
    <text x="115" y="218" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">◀ 延迟更低 · 成本最低 · 确定性最高</text>
    <text x="920" y="218" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">自主度更高 · 需严配评测与护栏 ▶</text>
    ${renderNodes(d3Nodes)}
    `,
    244,
    [
      { c: "primary", label: "零架构成本" },
      { c: "secondary", label: "确定性编排" },
      { c: "tertiary", label: "外部知识解耦" },
      { c: "accent", label: "动态工具闭环" },
      { c: "alert", label: "高复杂协同" }
    ]
  );

  // 图 4：微调与蒸馏结构对照流程图（ACP 第 3 章）
  const d4Nodes = [
    { x: 30,  y: 96, w: 220, h: 108, c: "alert",     lines: ["全参微调 Full SFT", "解冻 100% 原模型参数重训", "显存极贵 · 易灾难性遗忘"] },
    { x: 282, y: 96, w: 224, h: 108, c: "secondary", lines: ["LoRA 低秩旁路", "原权重冻结 + 旁挂 <1% 补丁", "多业务可热切换 · 首选方案"] },
    { x: 538, y: 96, w: 224, h: 108, c: "tertiary",  lines: ["QLoRA 4-bit 量化微调", "底座压成 NF4 + 分页优化器", "单卡可训 · 省 60%+ 显存"] },
    { x: 794, y: 96, w: 236, h: 108, c: "accent",    lines: ["模型蒸馏 Distillation", "强教师生成 CoT → 校验过滤", "喂给 7B/14B 学生降本提速"] }
  ];
  const diagramFinetune = svgShell(
    "0 0 1060 272",
    "图 4｜大模型定制化四路线对照：全参微调 vs LoRA vs QLoRA vs 模型蒸馏",
    "选型前提：知识高频变动走 RAG；仅在改输出风格、固定格式、专有推理习惯或极致降本提速时进入本图",
    `
    <line x1="250" y1="150" x2="280" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="506" y1="150" x2="536" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="762" y1="150" x2="792" y2="150" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes(d4Nodes)}
    `,
    236,
    [
      { c: "alert", label: "高资源消耗路线" },
      { c: "secondary", label: "95% 企业标准轻量化" },
      { c: "tertiary", label: "显存紧缺单卡利器" },
      { c: "accent", label: "高频垂直场景降本提速" }
    ]
  );

  // 图 5：Function Calling 5 步真实时序图（清晰划出安全边界红线）
  const d5Nodes = [
    { x: 30,  y: 84, w: 170, h: 52, c: "primary",   lines: ["用户侧（Client）", "发起自然语言请求"] },
    { x: 280, y: 84, w: 210, h: 52, c: "secondary", lines: ["宿主机应用（Orchestrator）", "唯一持有权限与执行代码"] },
    { x: 570, y: 84, w: 200, h: 52, c: "tertiary",  lines: ["云端大模型 API（LLM）", "只推理决策 · 绝不执行代码"] },
    { x: 850, y: 84, w: 180, h: 52, c: "accent",    lines: ["内部业务系统 / DB", "订单 / 监控 / SQL 真实库"] }
  ];
  const diagramFC = svgShell(
    "0 0 1060 398",
    "图 5｜Function Calling & ReAct 5 步真实时序图（考场高频必考边界）",
    "核心红线：大模型本身连不上你的数据库，它只吐出结构化调用 JSON，真正动手校验和执行的全是你的宿主机代码",
    `
    <!-- Layer 2: 安全隔离边界线 -->
    <line x1="530" y1="74" x2="530" y2="352" stroke="var(--dg-alert-stroke)" stroke-width="1.8" stroke-dasharray="6 5"/>
    <text x="530" y="346" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">▲ 安全边界：LLM 不触碰真实内网与密码 ▲</text>
    <!-- 生命线 -->
    <line x1="115" y1="136" x2="115" y2="332" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="385" y1="136" x2="385" y2="332" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="670" y1="136" x2="670" y2="332" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <line x1="940" y1="136" x2="940" y2="332" stroke="var(--dg-arrow)" stroke-dasharray="4 4"/>
    <!-- Layer 3: 5 步消息箭头 -->
    <line x1="115" y1="168" x2="381" y2="168" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <text x="248" y="160" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-weight="600" font-family="'Noto Sans SC',sans-serif">① 问：订单 9527 发货了吗？</text>

    <line x1="385" y1="196" x2="666" y2="196" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="525" y="188" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">② 发送问题 + 可用工具清单 Schema</text>

    <line x1="670" y1="228" x2="389" y2="228" stroke="var(--dg-tertiary-stroke)" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#dgArrow)"/>
    <text x="528" y="220" text-anchor="middle" fill="var(--dg-tertiary-stroke)" font-size="11.5" font-weight="700" font-family="'JetBrains Mono','Noto Sans SC',sans-serif">③ 返回 JSON: call get_order(id="9527")</text>

    <line x1="385" y1="260" x2="936" y2="260" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="665" y="252" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">④ 宿主机验权并真实查询内部 API → 拿到物流单号与状态</text>

    <line x1="385" y1="292" x2="666" y2="292" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <text x="528" y="284" text-anchor="middle" fill="var(--dg-text)" font-size="11.5" font-family="'Noto Sans SC',sans-serif">⑤ 回填 role="tool" 结果，请模型总结人话</text>

    <line x1="385" y1="322" x2="119" y2="322" stroke="var(--dg-highlight-stroke)" stroke-width="1.8" marker-end="url(#dgArrowAccent)"/>
    <text x="252" y="314" text-anchor="middle" fill="var(--dg-highlight-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">⑥ 最终回复：已由顺丰发出，预计明日送达</text>
    ${renderNodes(d5Nodes)}
    `,
    366,
    [
      { c: "primary", label: "终端用户" },
      { c: "secondary", label: "宿主机受控执行层" },
      { c: "tertiary", label: "无状态推理大脑" },
      { c: "accent", label: "企业私有系统" }
    ]
  );

  // 图 6：企业 AI 网关 + 推理引擎全链路架构图
  const d6Nodes = [
    { x: 30,  y: 108, w: 148, h: 92, c: "primary",   lines: ["业务应用层", "Web / App / Agent", "使用内部虚拟 Key"] },
    { x: 224, y: 108, w: 186, h: 92, c: "alert",     lines: ["安全与合规网关", "PII 脱敏 · 防注入", "审计日志 · ZDR 校验"] },
    { x: 452, y: 108, w: 196, h: 92, c: "connector", lines: ["AI 路由与治理中心", "RPM/TPM 限流 · 退避", "多模型降级熔断 · FinOps"] },
    { x: 706, y: 86,  w: 320, h: 58, c: "secondary", lines: ["推理引擎：Prefill + Prefix Caching", "并行吃 Prompt · 命中缓存立省 50%-90%"] },
    { x: 706, y: 164, w: 320, h: 58, c: "tertiary",  lines: ["推理引擎：KV Cache + Continuous Decode", "PagedAttention 分页 · SSE 流式吐字"] }
  ];
  const diagramGateway = svgShell(
    "0 0 1060 296",
    "图 6｜生产级企业 AI 网关与底层推理引擎协同架构图",
    "从业务请求脱敏、限流熔断到 GPU Prefill/Decode 显存复用，全链路保证稳、省、安全",
    `
    <!-- Layer 2: Regions -->
    <rect x="208" y="84" width="456" height="140" rx="12" fill="none" stroke="var(--dg-connector-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="220" y="100" fill="var(--dg-connector-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">企业级 AI Gateway 控制面（屏蔽上游差异）</text>
    <rect x="690" y="68" width="352" height="170" rx="12" fill="none" stroke="var(--dg-secondary-stroke)" stroke-dasharray="6 5" stroke-width="1.3"/>
    <text x="702" y="82" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">云端 / 私有推理集群（vLLM / SGLang / 百炼）</text>
    <!-- Layer 3: Arrows -->
    <line x1="178" y1="154" x2="222" y2="154" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="410" y1="154" x2="450" y2="154" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="648" y1="138" x2="704" y2="118" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="648" y1="170" x2="704" y2="190" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    ${renderNodes(d6Nodes)}
    `,
    262,
    [
      { c: "primary", label: "上层业务" },
      { c: "alert", label: "隐私与安全护栏" },
      { c: "connector", label: "路由限流熔断" },
      { c: "secondary", label: "算力密集 Prefill" },
      { c: "tertiary", label: "带宽密集 Decode" }
    ]
  );

  // 图 7：Anthropic 5 大编排模式拓扑对比图
  const d7Nodes = [
    // Row 1: Chaining & Routing
    { x: 30,  y: 94,  w: 96, h: 48, c: "primary",   lines: ["步骤 A", "抽取字段"] },
    { x: 158, y: 94,  w: 96, h: 48, c: "secondary", lines: ["校验 Gate", "规则过检"] },
    { x: 286, y: 94,  w: 96, h: 48, c: "highlight", lines: ["步骤 B", "生成报告"] },

    { x: 438, y: 94,  w: 112, h: 48, c: "connector", lines: ["意图 Router", "小模型分类"] },
    { x: 590, y: 74,  w: 118, h: 38, c: "secondary", lines: ["售后专用线"] },
    { x: 590, y: 122, w: 118, h: 38, c: "tertiary",  lines: ["技术故障线"] },

    { x: 752, y: 94,  w: 116, h: 48, c: "accent",    lines: ["生成者 Gen", "写初稿代码"] },
    { x: 908, y: 94,  w: 122, h: 48, c: "alert",     lines: ["评审者 Eval", "按量表打分"] },

    // Row 2: Orchestrator-Workers
    { x: 30,  y: 204, w: 168, h: 66, c: "highlight", lines: ["总控 Orchestrator", "拆解结构化 Brief", "不传全量聊天历史"] },
    { x: 266, y: 184, w: 196, h: 44, c: "secondary", lines: ["专员 1：代码检索沙箱"] },
    { x: 266, y: 238, w: 196, h: 44, c: "tertiary",  lines: ["专员 2：文档调研沙箱"] },
    { x: 530, y: 204, w: 178, h: 66, c: "primary",   lines: ["聚合汇总节点", "合并结构化结论", "输出最终交付物"] },
    { x: 752, y: 204, w: 278, h: 66, c: "connector", lines: ["铁律：先简后繁", "能用 Chaining/Routing 绝不拆多体", "每条闭环必须配最大重试上限"] }
  ];
  const diagramPatterns = svgShell(
    "0 0 1060 340",
    "图 7｜Anthropic 主流 Agentic 编排拓扑一图秒懂",
    "左上顺序流水线 · 中上意图分流 · 右上生成评审闭环 · 下排总控-专员隔离沙箱",
    `
    <!-- Chaining arrows -->
    <line x1="126" y1="118" x2="156" y2="118" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="254" y1="118" x2="284" y2="118" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <!-- Routing arrows -->
    <line x1="550" y1="110" x2="588" y2="94" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="550" y1="126" x2="588" y2="140" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <!-- Evaluator-Optimizer loop -->
    <line x1="868" y1="110" x2="906" y2="110" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <path d="M 969 142 L 969 162 L 810 162 L 810 144" fill="none" stroke="var(--dg-alert-stroke)" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dgArrow)"/>
    <text x="890" y="158" text-anchor="middle" fill="var(--dg-alert-stroke)" font-size="10.5" font-family="'Noto Sans SC',sans-serif">不达标打回重写（≤3轮）</text>
    <!-- Orchestrator-Workers -->
    <line x1="198" y1="226" x2="264" y2="206" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="198" y1="248" x2="264" y2="260" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="462" y1="206" x2="528" y2="226" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    <line x1="462" y1="260" x2="528" y2="248" stroke="var(--dg-arrow)" stroke-width="1.6" marker-end="url(#dgArrow)"/>
    ${renderNodes(d7Nodes)}
    `,
    306,
    [
      { c: "primary", label: "输入/输出节点" },
      { c: "secondary", label: "执行/校验节点" },
      { c: "connector", label: "路由/治理" },
      { c: "alert", label: "评审/纠偏反馈" },
      { c: "highlight", label: "主控调度" }
    ]
  );

  // 图 8：EDD 评测驱动开发与负反馈控制闭环
  const d8Nodes = [
    { x: 30,  y: 96, w: 184, h: 92, c: "primary",   lines: ["1. 线上可观测追踪", "Langfuse / OTel Trace", "捕获 HTTP 200 暗错"] },
    { x: 256, y: 96, w: 192, h: 92, c: "tertiary",  lines: ["2. 沉淀黄金评测集", "脱敏入 Golden Dataset", "覆盖主路径+边界+注入"] },
    { x: 490, y: 96, w: 226, h: 92, c: "secondary", lines: ["3. 三层评测金字塔 CI", "L1 代码断言 · L2 Judge", "L3 人工抽检校准一致率"] },
    { x: 758, y: 96, w: 270, h: 92, c: "highlight", lines: ["4. 门禁拦截与灰度上线", "Outcome + Trajectory 双过关", "退化立刻阻断合入 · 持续复利"] }
  ];
  const diagramEDD = svgShell(
    "0 0 1060 282",
    "图 8｜Agent 评测驱动开发（EDD）与控制论负反馈生产闭环",
    "把每一次线上翻车做成自动化疫苗打进 CI 流水线，确保“改好一处不会悄悄弄坏另外二十处”",
    `
    <line x1="214" y1="142" x2="254" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="448" y1="142" x2="488" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <line x1="716" y1="142" x2="756" y2="142" stroke="var(--dg-arrow)" stroke-width="1.8" marker-end="url(#dgArrow)"/>
    <path d="M 893 188 L 893 222 L 122 222 L 122 190" fill="none" stroke="var(--dg-secondary-stroke)" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#dgArrow)"/>
    <text x="510" y="216" text-anchor="middle" fill="var(--dg-secondary-stroke)" font-size="11.5" font-weight="700" font-family="'Noto Sans SC',sans-serif">负反馈飞轮：新版本上线继续采集 Trace → 发现新长尾 Bad Case → 持续扩充测试集越跑越稳</text>
    ${renderNodes(d8Nodes)}
    `,
    248,
    [
      { c: "primary", label: "线上追踪感知" },
      { c: "tertiary", label: "资产化测试集" },
      { c: "secondary", label: "自动化评测引擎" },
      { c: "highlight", label: "发布门禁与闭环" }
    ]
  );

  window.HUB_DATA.diagrams = {
    llmPipeline: diagramLLM,
    trainingStages: diagramTraining,
    appEvolution: diagramEvolution,
    finetuneCompare: diagramFinetune,
    functionCallingSeq: diagramFC,
    gatewayInference: diagramGateway,
    agentPatterns: diagramPatterns,
    eddLoop: diagramEDD,
    gallery: [
      { id: "g1", mod: "00 基础概念科普", tab: "foundations", title: "图 1｜大模型“读懂 → 吐字”6 步内部流水线", svg: diagramLLM },
      { id: "g2", mod: "00 基础概念科普", tab: "foundations", title: "图 2｜大模型三阶段训练进化图（预训练 / SFT / 对齐）", svg: diagramTraining },
      { id: "g3", mod: "00 基础概念科普", tab: "foundations", title: "图 3｜AI 应用五级演进与技术选型决策路径", svg: diagramEvolution },
      { id: "g4", mod: "01 阿里云 ACP", tab: "acp", title: "图 4｜全参微调 vs LoRA vs QLoRA vs 模型蒸馏结构对照", svg: diagramFinetune },
      { id: "g5", mod: "01 ACP / 03 Agent", tab: "acp", title: "图 5｜Function Calling & ReAct 5 步真实时序图（含安全红线）", svg: diagramFC },
      { id: "g6", mod: "02 API 架构与合规", tab: "api", title: "图 6｜企业级 AI 网关与底层推理引擎全链路架构图", svg: diagramGateway },
      { id: "g7", mod: "03 Multi-Agent", tab: "multi-agent", title: "图 7｜Anthropic 主流 Agentic 编排模式拓扑对比图", svg: diagramPatterns },
      { id: "g8", mod: "04 评测 / 05 控制论", tab: "evals", title: "图 8｜评测驱动开发（EDD）与控制论负反馈生产闭环", svg: diagramEDD }
    ]
  };
})();
