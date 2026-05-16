const views = {
  workspace: document.getElementById("workspaceView"),
  automation: document.getElementById("automationView"),
  skills: document.getElementById("skillsView"),
};

const conversation = document.getElementById("conversation");
const rightPanel = document.getElementById("rightPanel");
const pageTitle = document.getElementById("pageTitle");
const workspaceGrid = document.querySelector(".workspace-grid");
const fileMenu = document.getElementById("fileMenu");
const fileManageBtn = document.getElementById("fileManageBtn");
const mobilePairBtn = document.getElementById("mobilePairBtn");

const skillData = [
  ["支", "alipay-payment-integration", "支付宝支付产品接入最佳实践指南，涵盖从线下到线上的全场景支付。"],
  ["▲", "composition-patterns", "使用组合模式设计可扩展的 React 组件架构，涵盖复合组件、render props 和 context。"],
  ["♪", "douyin-interact-creation", "辅助创作符合平台标准的互动空间作品，保证产物可顺利上传及运行。"],
  ["◉", "douyinpay-payment-integration", "抖音支付接入集成 Skill，面向商户与开发者的端到端接入助手。"],
  ["AI", "frontend-design", "构建具有独特风格、生产级质量的前端界面，避免千篇一律的 AI 审美。"],
  ["◈", "gh-cli", "GitHub CLI 的全面参考指南，涵盖仓库、Issue、Pull Request、Actions 和发布。"],
  ["▲", "react-best-practices", "在编写、审查或重构代码时，应用 React 和 Next.js 性能优化规范。"],
  ["▲", "react-native-skills", "应用 React Native 和 Expo 最佳实践构建高性能移动应用。"],
  ["Redis", "redis-development", "应用 Redis 最佳实践与性能优化，涵盖数据结构、向量搜索和缓存。"],
  ["◎", "security-best-practices", "针对 Python、JavaScript/TypeScript 和 Go 的安全最佳实践审查。"],
];

const taskContent = {
  discussion: {
    title: "总结语音讨论内容",
    html: `
      <div class="scroll-area"><div class="message-width">
        <div class="agent-row"><span class="agent-mark">▣</span><span>SOLO MTC</span></div>
        <article class="card-block">
          <div class="card-title"><span>讨论结果</span><button class="icon-btn">▢</button></div>
          <div class="card-body">
            <h3>讨论主题</h3>
            <p>用户未说明具体讨论内容，仅进行了开场打招呼。</p>
            <div class="divider"></div>
            <button class="small-btn">▤ 查看会议记录</button>
          </div>
        </article>
        <p class="hint">你可以让我直接执行，也可以补充说明后再开始。</p>
        <div class="done-row">任务完成</div>
        <div class="feedback-row"><button class="icon-btn">♡</button><button class="icon-btn">♧</button></div>
      </div></div>
      ${composer("帮你整理论文综述、编写 PPT、分析 Excel 等日常工作，输出专业级工作成果。")}
    `,
    right: "",
  },
  market: {
    title: "分析全球AI市场增长数据",
    html: `
      <div class="scroll-area"><div class="message-width">
        <div class="user-bubble">
          挖掘并分析全球 AI 行业近三年的市场增长数据。<br />
          1、包括投资规模、企业数量、技术方向以及主要应用领域等。<br />
          2、数据来源可以包括行业报告、公开统计数据和市场研究资料，需要标注数据来源<br />
          3、通过对数据进行整理和可视化，分析近几年 AI 市场的发展趋势、热点赛道以及潜在增长机会
        </div>
        <div class="agent-row"><span class="agent-mark">▣</span><span>SOLO MTC</span></div>
        <div class="thought">思考过程 〉</div>
        <h2>任务理解</h2>
        <p>我需要为您完成一份<strong>全球AI行业近三年市场增长数据分析报告</strong>，涵盖投资规模、企业数量、技术方向、主要应用领域，并附带数据来源标注和可视化分析。</p>
        <p>在开始之前，我需要确认一个关键信息：</p>
        <p class="hint">已对用户提问 〉</p>
        <p>好的，我将为您生成一份 <strong>DOCX 格式</strong>的全球AI行业市场增长分析报告。让我先规划任务，然后开始研究。</p>
        <section class="task-step">
          <h3><span class="spin-dot"></span>研究全球AI市场近三年（2023-2025）核心数据：市场规模、投资规模、企业数量 〉</h3>
          <p>现在开始并行研究 AI 市场的核心数据。</p>
          <div class="agent-substeps">
            <p><strong>Explore Agent</strong><span>正在搜索网页...</span></p>
            <p><strong>Explore Agent</strong><span>正在搜索网页...</span></p>
            <p><strong>Explore Agent</strong><span>已搜索 24 个网页 〉</span></p>
          </div>
          <table class="mini-table">
            <thead><tr><th>指标</th><th>数据</th><th>来源</th></tr></thead>
            <tbody>
              <tr><td>2025 全球 AI 市场规模</td><td>约 3910 亿美元</td><td>行业研究报告</td></tr>
              <tr><td>2024 全球私营 AI 投资</td><td>约 1508 亿美元</td><td>AI Index</td></tr>
            </tbody>
          </table>
        </section>
      </div></div>
      ${composer("帮你整理论文综述、编写 PPT、分析 Excel 等日常工作，输出专业级工作成果。")}
    `,
    right: marketRight(),
  },
  paper: {
    title: "论文综述：通俗易懂的结构化文档",
    html: `
      <div class="scroll-area"><div class="message-width doc-summary">
        <div class="agent-row"><span class="agent-mark">▣</span><span>SOLO MTC</span></div>
        <p>论文综述文档已生成完毕！</p>
        <p><u>查看 ReAct 论文综述</u></p>
        <p>文档包含以下内容结构：</p>
        <ol>
          <li>研究背景与动机 — 介绍 LLM 推理与行动能力分离的问题</li>
          <li>核心思想 — ReAct 的“思考→行动→观察”循环流程，附流程图与三种范式对比表</li>
          <li>方法设计 — 提示格式、工具空间（Search/Lookup/Finish）、密集与稀疏两种推理模式</li>
          <li>实验评估 — 四大基准测试（HotpotQA、FEVER、ALFWorld、WebShop）的结果与消融实验</li>
          <li>优势与特点 — 克服幻觉、提升可解释性、人机协同</li>
          <li>局限性与挑战 — 推理链过长、动作空间预定义限制、计算成本等</li>
          <li>影响与后续演进 — Reflexion、Plan-and-Solve、Self-RAG、Agentic RAG 等后续工作</li>
          <li>总结与参考文献</li>
        </ol>
        <p>文档配有 3 张示意图和 6 个对比表格，力求通俗易懂。</p>
        <h3>产物汇总</h3>
        <div class="file-card"><span class="word-icon">W</span><div><strong>ReAct论文综述.docx</strong><br /><span class="hint">docx</span></div></div>
        <div class="done-row">任务完成</div>
        <div class="feedback-row"><button class="icon-btn">♡</button><button class="icon-btn">♧</button><button class="icon-btn">▢</button><button class="icon-btn">⟳</button></div>
      </div></div>
      ${composer("帮你整理论文综述、编写 PPT、分析 Excel 等日常工作，输出专业级工作成果。")}
    `,
    right: docPreview(),
  },
  hello: {
    title: "总结语音讨论内容",
    html: `
      <div class="scroll-area"><div class="message-width">
        <div class="agent-row"><span class="agent-mark">▣</span><span>SOLO MTC</span></div>
        <article class="card-block">
          <div class="card-title"><span>讨论结果</span><button class="icon-btn">▢</button></div>
          <div class="card-body">
            <h3>讨论主题</h3>
            <p>用户未说明具体讨论内容，仅进行了开场打招呼。</p>
            <div class="divider"></div>
            <button class="small-btn">▤ 查看会议记录</button>
          </div>
        </article>
        <p class="hint">你可以让我直接执行，也可以补充说明后再开始。</p>
        <div class="question-card card-block">
          <div class="card-title">您希望最终报告以什么格式输出？<span>1 of 2⌄ ×</span></div>
          <div class="card-body">
            <button class="choice active">DOCX 报告文档（推荐） <span>专业 Word 文档，包含图表和分析内容，适合正式报告</span></button>
            <button class="choice">PPTX 演示文稿 <span>演示文稿格式，适合汇报展示</span></button>
            <button class="choice">Markdown 文档 <span>Markdown格式，适合在线阅读或转换为其他格式</span></button>
            <button class="choice">PDF 报告 <span>PDF格式报告，适合分发和打印</span></button>
          </div>
        </div>
      </div></div>
      ${composer("哈喽，测试一下，情况怎么样？")}
    `,
    right: docPreview("markdown"),
  },
  slide: {
    title: "整理文件并生成 Excel 清单",
    html: `
      <div class="scroll-area"><div class="message-width">
        <div class="agent-row"><span class="agent-mark">▣</span><span>SOLO MTC</span></div>
        <h2>文件整理任务</h2>
        <p>正在读取当前文件夹，分析文件类型、创建时间与可归档分类。</p>
        <section class="task-step"><h3><span class="spin-dot"></span>扫描文件夹并提取文件元数据 〉</h3><p class="hint">等待文件读取结果...</p></section>
      </div></div>
      ${composer("帮你整理论文综述、编写 PPT、分析 Excel 等日常工作，输出专业级工作成果。")}
    `,
    right: emptyRight(),
  },
};

function composer(placeholder) {
  return `
    <form class="composer">
      <textarea placeholder="${placeholder}"></textarea>
      <div class="composer-tools">
        <button type="button" class="icon-btn slash-btn">/</button>
        <button type="button" class="icon-btn">∪</button>
        <span class="spacer"></span>
        <button type="button" class="model-btn">SOLO Auto Model⌄</button>
        <button type="button" class="icon-btn">◍</button>
        <button type="button" class="icon-btn mic-btn">♩</button>
        <button type="button" class="send-btn">↑</button>
      </div>
      <div class="command-menu">
        <h4>命令</h4>
        <div class="command-item active"><span>⌘</span><strong>Plan</strong><span>优先规划任务的执行方向，用户确认后再执行</span></div>
        <h4>技能</h4>
        <div class="command-item"><span>□</span><strong>brainstorming</strong><span>在任何创作、功能开发或行为修改前，先探索用户意图、需求和设计方向。</span></div>
        <div class="command-item"><span>□</span><strong>codebase-documenter</strong><span>This skill should be used when writing documentation for codebases...</span></div>
        <div class="command-item"><span>□</span><strong>codebase-summarizer</strong><span>Scans repository structure and generates comprehensive architecture documentation...</span></div>
        <div class="command-item"><span>□</span><strong>defuddle</strong><span>使用 Defuddle CLI 从网页提取干净的 Markdown 内容，去除冗余元素以节省 Token。</span></div>
      </div>
      <div class="model-menu">
        <h4>内置模型</h4>
        <div class="model-item active"><span>▣ SOLO Auto Model</span><span>✓</span></div>
        <h4>自定义模型</h4>
        <div class="model-item"><span>◎ glm-5.1</span></div>
        <div class="model-item"><span>Z glm-4.6</span></div>
        <div class="divider"></div>
        <div class="model-item"><span>⚙ 添加模型</span></div>
      </div>
    </form>
  `;
}

function marketRight() {
  return `
    <div class="right-pad">
      <h3 class="side-title">待办</h3>
      <div class="todo-list">
        <div class="todo active"><span class="circle"></span><span>研究全球AI市场近三年（2023-2025）核心数据</span></div>
        <div class="todo"><span class="circle"></span><span>研究AI技术方向与主要应用领域数据</span></div>
        <div class="todo"><span class="circle"></span><span>研究AI市场发展趋势、热点赛道与增长机会</span></div>
        <div class="todo"><span class="circle"></span><span>生成数据可视化图表</span></div>
        <div class="todo"><span class="circle"></span><span>撰写并生成DOCX报告文档</span></div>
      </div>
      <div class="empty-product"><div>▧<strong>暂无产物</strong><span>任务完成后，生成的文件将展示在这里</span></div></div>
      <h3 class="side-title">参考信息</h3>
      <div class="reference-list">
        <span>联网搜索</span>
        <div class="reference-item">◎ AI Index</div>
        <div class="reference-item">▣ Stanford University 2023 AI Index Report</div>
        <div class="reference-item">◎ 2025 年 AI 指数报告，斯坦福.pdf</div>
        <div class="reference-item">◎ What are the development trends of 2025 AI market?</div>
        <div class="reference-item">◎ What is the role of 2024 US AI startups?</div>
      </div>
    </div>
  `;
}

function emptyRight() {
  return `<div class="right-pad"><div class="empty-product"><div>▧<strong>暂无产物</strong><span>任务完成后，生成的文件将展示在这里</span></div></div></div>`;
}

function docPreview(kind = "docx") {
  if (kind === "markdown") {
    return `
      <div class="doc-preview">
        <div class="doc-top"><span>异常子宫出血_场景重构分析.md</span><span>▦⌄ ⚑ ⤢ ×</span></div>
        <article class="paper-page">
          <h1>异常子宫出血患者助手：可被推翻后的场景重构分析</h1>
          <h2>1. 文档目的</h2>
          <p>这份文档不是继续沿着“问诊助手 + 随访助手”的原始思路做功能堆叠，而是从“什么功能真的会被医生和患者用起来”倒推，重新审视可被推翻的前提、可重构的交互，以及更容易落地的场景。</p>
          <hr />
          <h2>2. 判断标准：什么叫“会被用”</h2>
          <p>一个功能如果想真正被使用，至少要满足以下 5 个条件：</p>
          <ol>
            <li><strong>触发时机自然：</strong>不依赖医生花很多时间解释。</li>
            <li><strong>操作足够短：</strong>首次最好控制在 30 秒到 3 分钟内。</li>
            <li><strong>结果立即可见：</strong>患者填写后马上能看到整理结果或明确收益。</li>
            <li><strong>医生直接受益：</strong>医生看到的是摘要、时间线、草稿，而不是原始废话。</li>
            <li><strong>不依赖长期自觉：</strong>不能建立在“患者会长期高频坚持”的理想假设上。</li>
          </ol>
          <hr />
          <h2>3. 需要被推翻的原始前提</h2>
          <h3>3.1 前提一：必须由医生亲自介绍给患者</h3>
          <p>这个前提很容易把产品做重。真实门诊里，医生时间最贵。</p>
        </article>
      </div>
    `;
  }

  return `
    <div class="doc-preview">
      <div class="doc-top"><span>ReAct论文综述.docx</span><span>▦⌄ ⚑ ⤢ ×</span></div>
      <article class="paper-page">
        <h2>2 核心思想：推理与行动的交织融合</h2>
        <h3>2.1 ReAct 的基本流程</h3>
        <p>ReAct 的工作原理非常直观：让大语言模型以交织的方式生成推理轨迹和任务特定的动作。整个过程形成一个“思考-行动-观察”的循环，直到任务完成。</p>
        <p><strong>Thought（思考）：</strong>模型生成内部推理轨迹，分析当前状态，规划下一步行动方向。</p>
        <p><strong>Action（行动）：</strong>基于推理结果，模型选择并执行一个具体动作，例如搜索知识库或执行环境操作。</p>
        <div class="diagram">
          <span>Thought</span><span>Action</span><span>Observation</span>
        </div>
        <h3>2.2 与其他范式的对比</h3>
        <table>
          <thead><tr><th>特性</th><th>Chain-of-Thought</th><th>Action-Only</th><th>ReAct</th></tr></thead>
          <tbody><tr><td>内部推理</td><td>✓ 完整推理链</td><td>× 无推理</td><td>✓ 完整推理链</td></tr><tr><td>外部行动</td><td>×</td><td>✓</td><td>✓</td></tr></tbody>
        </table>
        <h3>4.3 消融实验与关键发现</h3>
        <p>论文进行了多项消融实验，揭示了 ReAct 各组件的贡献。</p>
      </article>
      <div class="doc-zoom"><span>7 / 10</span><span>−</span><strong>100%</strong><span>＋</span></div>
    </div>
  `;
}

function setView(name) {
  Object.entries(views).forEach(([key, node]) => node.classList.toggle("is-visible", key === name));
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === name);
  });
}

function renderTask(taskName) {
  const task = taskContent[taskName] || taskContent.paper;
  pageTitle.textContent = task.title;
  conversation.innerHTML = task.html;
  rightPanel.innerHTML = task.right;
  workspaceGrid.classList.toggle("no-right", task.right.trim() === "");
  document.querySelectorAll(".task-row").forEach((row) => row.classList.toggle("active", row.dataset.task === taskName));
  closeFloatingMenus();
  bindComposer();
}

function bindComposer() {
  document.querySelectorAll(".slash-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest(".composer");
      form.querySelector(".command-menu").classList.toggle("open");
      form.querySelector(".model-menu").classList.remove("open");
      fileMenu.classList.remove("open");
    });
  });
  document.querySelectorAll(".model-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest(".composer");
      form.querySelector(".model-menu").classList.toggle("open");
      form.querySelector(".command-menu").classList.remove("open");
      fileMenu.classList.remove("open");
    });
  });
  document.querySelectorAll(".mic-btn").forEach((btn) => btn.addEventListener("click", () => openModal("voiceModal")));
  document.querySelectorAll(".choice").forEach((choice) => {
    choice.addEventListener("click", () => {
      choice.closest(".card-body").querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
      choice.classList.add("active");
    });
  });
}

function openModal(id) {
  document.getElementById(id).classList.add("open");
  document.getElementById(id).setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.getElementById(id).setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    const viewName = item.dataset.view;
    setView(viewName);
    if (viewName === "workspace") renderTask("paper");
  });
});

document.querySelectorAll(".task-row").forEach((row) => {
  row.addEventListener("click", () => {
    setView("workspace");
    renderTask(row.dataset.task);
  });
});

document.getElementById("toggleRight").addEventListener("click", () => {
  workspaceGrid.classList.toggle("no-right");
});

function closeFloatingMenus() {
  fileMenu.classList.remove("open");
  fileMenu.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".command-menu.open, .model-menu.open").forEach((menu) => menu.classList.remove("open"));
}

fileManageBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const wasOpen = fileMenu.classList.contains("open");
  closeFloatingMenus();
  fileMenu.classList.toggle("open", !wasOpen);
  fileMenu.setAttribute("aria-hidden", String(!fileMenu.classList.contains("open")));
});

fileMenu.addEventListener("click", (event) => {
  if (event.target.closest("button")) {
    fileMenu.classList.remove("open");
    fileMenu.setAttribute("aria-hidden", "true");
  }
});

mobilePairBtn.addEventListener("click", () => openModal("mobileModal"));

document.addEventListener("click", (event) => {
  if (!event.target.closest(".composer") && !event.target.closest("#fileMenu") && !event.target.closest("#fileManageBtn")) {
    closeFloatingMenus();
  }
});

document.querySelectorAll("[data-close]").forEach((button) => {
  button.addEventListener("click", () => closeModal(button.dataset.close));
});

document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal(backdrop.id);
  });
});

document.querySelectorAll("#manualAuto, #chatAuto, .template-card").forEach((node) => {
  node.addEventListener("click", () => {
    const name = node.dataset.template || "";
    document.getElementById("autoName").value = name;
    document.getElementById("autoPrompt").value = name
      ? `搜索今日 AI 行业的热点新闻，覆盖重要产品发布、融资事件、技术突破、行业标准与规范动态。\n\n输出要求：\n- 按重要性排序，列出 5-8 条新闻\n- 标注来源和一句话影响分析`
      : "";
    openModal("autoModal");
  });
});

document.getElementById("automationMic").addEventListener("click", () => openModal("voiceModal"));
document.getElementById("createAuto").addEventListener("click", () => closeModal("autoModal"));
document.getElementById("fromTemplate").addEventListener("click", () => closeModal("autoModal"));

const skillGrid = document.getElementById("skillGrid");
skillGrid.innerHTML = skillData
  .map(([logo, name, desc]) => `
    <article class="skill-card">
      <span class="skill-logo">${logo}</span>
      <div><h3>${name}</h3><p>${desc}</p></div>
      <button class="install" aria-label="安装 ${name}">＋</button>
    </article>
  `)
  .join("");

skillGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".install");
  if (!button) return;
  const card = button.closest(".skill-card");
  card.classList.toggle("installed");
  button.textContent = card.classList.contains("installed") ? "✓" : "＋";
});

document.querySelector(".search-box input").addEventListener("input", (event) => {
  const keyword = event.target.value.trim().toLowerCase();
  document.querySelectorAll(".skill-card").forEach((card) => {
    card.hidden = keyword !== "" && !card.innerText.toLowerCase().includes(keyword);
  });
});

setView("workspace");
renderTask("paper");
