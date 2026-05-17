const iconSvgs = {
  bot: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="2.2"></rect><path d="M9 10.5h.01M15 10.5h.01M9 14h6"></path><path d="M12 3.5v2.5"></path></svg>`,
  newTask: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20a8 8 0 1 0-7.45-5.05L3.5 20l5.05-1.05A7.95 7.95 0 0 0 12 20Z"></path><path d="M12 8v8M8 12h8"></path></svg>`,
  skill: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h10v10H4zM17 8h3v10H10v-3"></path><path d="M7 19h8M7 22h8"></path></svg>`,
  clock: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 7.5v5l3.5 2"></path></svg>`,
  panel: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="1.8"></rect><path d="M11 4v16"></path></svg>`,
  expand: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H5v4M5 5l6 6M15 20h4v-4M19 19l-6-6"></path></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h10M10 12h7M13 18h4"></path></svg>`,
  more: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h.01M12 12h.01M19 12h.01"></path></svg>`,
  folder: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h6l2 2h9v8.5a2 2 0 0 1-2 2h-15z"></path></svg>`,
  plus: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg>`,
  listTree: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h11M8 12h11M8 18h11"></path><path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"></path></svg>`,
  user: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"></circle><path d="M5 19c1.4-3.4 4-5 7-5s5.6 1.6 7 5"></path></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="3.5" width="8" height="17" rx="2"></rect><path d="M11 17.5h2"></path></svg>`,
  filePlus: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h8l4 4V20H6z"></path><path d="M14 3.5v4h4M12 11v6M9 14h6"></path></svg>`,
  folderPlus: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h6l2 2h9v8.5a2 2 0 0 1-2 2h-15z"></path><path d="M12 12v5M9.5 14.5h5"></path></svg>`,
  rows: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14"></path></svg>`,
  rename: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h5l10-10a2.8 2.8 0 0 0-4-4L5 16z"></path><path d="M13.5 6.5l4 4M4 6h6"></path></svg>`,
  trash: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M10 11v6M14 11v6M8 7l1-3h6l1 3M7 7l1 13h8l1-13"></path></svg>`,
  refresh: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 8a7 7 0 1 0 1 6"></path><path d="M19 4v4h-4"></path></svg>`,
  terminal: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5"></rect><path d="m7 10 2 2-2 2M12 14h4"></path></svg>`,
  sidebarRight: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h9M5 12h14M5 17h9"></path><path d="m17 7 3 3-3 3"></path></svg>`,
  copy: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="7" width="10" height="10" rx="1.5"></rect><rect x="5" y="10" width="10" height="10" rx="1.5"></rect></svg>`,
  record: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="12" height="15" rx="1.6"></rect><path d="M9 8h6M9 12h6M9 16h3"></path></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"></path></svg>`,
  mic: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="4" width="6" height="10" rx="3"></rect><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"></path></svg>`,
  slash: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 9 20"></path><rect x="4" y="5" width="16" height="14" rx="1.5"></rect></svg>`,
  paperclip: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8.5 12.5 5.8-5.8a3.1 3.1 0 0 1 4.4 4.4l-7.4 7.4a4.2 4.2 0 0 1-6-6l7-7"></path></svg>`,
  chat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 5.5h15v11h-8l-4 3v-3h-3z"></path><path d="M8 10h8M8 13h5"></path></svg>`,
  send: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"></path></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"></circle><path d="m15.5 15.5 4 4"></path></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"></path></svg>`,
  chevronRight: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>`,
  info: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M12 11.5v5M12 8h.01"></path></svg>`,
  cloud: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18h10.2a4 4 0 0 0 .2-8 6 6 0 0 0-11.2-1.8A4.8 4.8 0 0 0 7 18Z"></path></svg>`,
  settings: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19 12a7 7 0 0 0-.1-1l2-1.5-2-3.4-2.5 1a7 7 0 0 0-1.7-1L14.3 3h-4.6l-.4 3.1a7 7 0 0 0-1.7 1l-2.5-1-2 3.4L5.1 11a7 7 0 0 0 0 2l-2 1.5 2 3.4 2.5-1a7 7 0 0 0 1.7 1l.4 3.1h4.6l.4-3.1a7 7 0 0 0 1.7-1l2.5 1 2-3.4-2-1.5c.1-.3.1-.6.1-1Z"></path></svg>`,
  grid: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="5" height="5"></rect><rect x="15" y="4" width="5" height="5"></rect><rect x="4" y="15" width="5" height="5"></rect><path d="M15 17.5h5M17.5 15v5"></path></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4 20 10l-3 1-4 4 .5 4.5L10 16l-4 4 4-6-3.5-3.5L11 11l4-4z"></path></svg>`,
  maximize: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4H4v4M16 4h4v4M4 16v4h4M20 16v4h-4"></path></svg>`,
  doc: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4" width="12" height="16" rx="1.5"></rect><path d="M9 9h6M9 13h6M9 17h4"></path></svg>`,
  thumbsUp: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21H4V10h3zM7 10l4-7 2 1v5h5a2 2 0 0 1 2 2l-1.4 7.5A3 3 0 0 1 15.7 21H7z"></path></svg>`,
  thumbsDown: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4v11h3zM7 14l4 7 2-1v-5h5a2 2 0 0 0 2-2l-1.4-7.5A3 3 0 0 0 15.7 3H7z"></path></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"></path></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"></circle><path d="M3.5 12h17M12 3.5c2 2.3 3 5.1 3 8.5s-1 6.2-3 8.5M12 3.5c-2 2.3-3 5.1-3 8.5s1 6.2 3 8.5"></path></svg>`,
  box: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 20 8v8l-8 4.5L4 16V8z"></path><path d="M4 8l8 4.5L20 8M12 12.5v8"></path></svg>`,
  monitor: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="11" rx="1.7"></rect><path d="M9 20h6M12 16v4"></path></svg>`,
  ppt: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h8l4 4v12H7z"></path><path d="M15 4v4h4"></path><path d="M10 16V9h3.2a2.2 2.2 0 0 1 0 4.4H10"></path></svg>`,
  bars: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18V9M12 18V5M17 18v-6"></path><path d="M5 20h14"></path></svg>`,
};

function icon(name, extraClass = "") {
  return `<span class="svg-icon ${extraClass}" data-icon="${name}">${iconSvgs[name] || ""}</span>`;
}

function hydrateIcons(root = document) {
  root.querySelectorAll(".svg-icon[data-icon]").forEach((node) => {
    if (!node.innerHTML.trim()) {
      node.innerHTML = iconSvgs[node.dataset.icon] || "";
    }
  });
}

const views = {
  workspace: document.getElementById("workspaceView"),
  automation: document.getElementById("automationView"),
  skills: document.getElementById("skillsView"),
};

const conversation = document.getElementById("conversation");
const rightPanel = document.getElementById("rightPanel");
const pageTitle = document.getElementById("pageTitle");
const pageTime = document.getElementById("pageTime");
const workspaceGrid = document.querySelector(".workspace-grid");
const viewOptionsMenu = document.getElementById("viewOptionsMenu");
const viewOptionsBtn = document.getElementById("viewOptionsBtn");
const taskActionMenu = document.getElementById("taskActionMenu");
const mobilePairBtn = document.getElementById("mobilePairBtn");
const skillGrid = document.getElementById("skillGrid");
let activeTaskName = "paper";
let activeActionTask = "";
let newTaskFolder = "默认";

const skillData = [
  ["brand-alipay", "alipay-payment-integration", "支付宝支付产品接入最佳实践指南，涵盖从线下到线上的全场景支付。"],
  ["brand-triangle", "composition-patterns", "使用组合模式设计可扩展的 React 组件架构，涵盖复合组件、render props 和 context。"],
  ["brand-douyin", "douyin-interact-creation", "辅助创作符合平台标准的互动空间作品，保证产物可顺利上传及运行。"],
  ["brand-douyinpay", "douyinpay-payment-integration", "抖音支付接入集成 Skill，是面向商户与开发者的端到端接入助手。"],
  ["brand-ai", "frontend-design", "构建具有独特风格、生产级质量的前端界面，避免千篇一律的 AI 审美。"],
  ["brand-github", "gh-cli", "GitHub CLI（gh）的全面参考指南，涵盖仓库、Issue、Pull Request、Actions、项目、发布等命令行操作。"],
  ["brand-github", "git-commit", "执行 Git 提交，支持智能暂存、自动检测规范提交信息生成，以及类型、范围和描述的自定义覆盖。"],
  ["brand-ai", "mcp-builder", "构建高质量 MCP 服务器的指南，将 LLM 与外部 API 和服务连接。"],
  ["brand-triangle", "react-best-practices", "在编写、审查或重构代码时，应用 Vercel Engineering 的 React 和 Next.js 性能优化规范。"],
  ["brand-openai", "security-best-practices", "针对 Python、JavaScript/TypeScript 和 Go 进行安全最佳实践审查并提供改进建议。"],
];

const taskMeta = {
  discussion: { title: "总结语音讨论内容", time: "10:37", right: "" },
  hello: { title: "总结语音讨论内容", time: "10:36", right: docPreview("markdown") },
  market: { title: "分析全球AI市场增长数据", time: "10:45", right: marketRight() },
  paper: { title: "论文综述：通俗易懂的结构化文档", time: "10:45", right: docPreview("docx") },
  slide: { title: "整理文件并生成 Excel 清单", time: "10:45", right: emptyRight() },
};

const taskContent = {
  discussion: () => `
    <div class="toast-note">${icon("chat")}<span>语音讨论已结束 00:04</span></div>
    <div class="message-width narrow top-offset">
      ${agentRow()}
      <article class="result-card">
        <div class="result-title"><span>讨论结果</span><button class="icon-btn" aria-label="复制">${icon("copy")}</button></div>
        <div class="result-body">
          <h3>讨论主题</h3>
          <p>用户未说明具体讨论内容，仅进行了开场打招呼。</p>
          <div class="divider"></div>
          <button class="small-btn">${icon("doc")}查看会议记录</button>
        </div>
      </article>
      <p class="hint">你可以让我直接执行，也可以补充说明后再开始。</p>
      <div class="status-line done">${icon("check")}任务完成</div>
      <div class="feedback-row"><button class="icon-btn" aria-label="赞">${icon("thumbsUp")}</button><button class="icon-btn" aria-label="踩">${icon("thumbsDown")}</button></div>
    </div>
  `,
  hello: () => `
    <div class="toast-note">${icon("chat")}<span>语音讨论已结束 00:04</span></div>
    <div class="message-width narrow top-offset">
      ${agentRow()}
      <article class="result-card">
        <div class="result-title"><span>讨论结果</span><button class="icon-btn" aria-label="复制">${icon("copy")}</button></div>
        <div class="result-body">
          <h3>讨论主题</h3>
          <p>用户未说明具体讨论内容，仅进行了开场打招呼。</p>
          <div class="divider"></div>
          <button class="small-btn">${icon("doc")}查看会议记录</button>
        </div>
      </article>
      <p class="hint">你可以让我直接执行，也可以补充说明后再开始。</p>
      ${questionCard()}
    </div>
  `,
  market: () => `
    <div class="message-width market-flow">
      <div class="user-bubble">
        挖掘并分析全球 AI 行业近三年的市场增长数据。<br />
        1、包括投资规模、企业数量、技术方向以及主要应用领域等。<br />
        2、数据来源可以包括行业报告、公开统计数据和市场研究资料，需要标注数据来源<br />
        3、通过对数据进行整理和可视化，分析近几年 AI 市场的发展趋势、热点赛道以及潜在增长机会
      </div>
      ${agentRow()}
      <button class="thought-link">思考过程 ${icon("chevronRight")}</button>
      <h2>任务理解</h2>
      <p>我需要为您完成一份<strong>全球AI行业近三年市场增长数据分析报告</strong>，涵盖投资规模、企业数量、技术方向、主要应用领域，并附带数据来源标注和可视化分析。</p>
      <p>在开始之前，我需要确认一个关键信息：</p>
      <p class="hint">已对用户提问 ${icon("chevronRight")}</p>
      <p>好的，我将为您生成一份 <strong>DOCX 格式</strong>的全球AI行业市场增长分析报告。让我先规划任务，然后开始研究。</p>
      <section class="task-step active">
        <h3><span class="spin-dot"></span>研究全球AI市场近三年（2023-2025）核心数据：市场规模、投资规模、企业数量 ${icon("chevronRight")}</h3>
        <p>现在开始并行研究 AI 市场的核心数据。</p>
        <div class="agent-substeps">
          <p>${icon("bot")}<strong>Explore Agent</strong><span>正在搜索网页...</span></p>
          <p>${icon("bot")}<strong>Explore Agent</strong><span>正在搜索网页...</span></p>
          <p>${icon("bot")}<strong>Explore Agent</strong><span>已搜索 24 个网页 ${icon("chevronRight")}</span></p>
        </div>
        <table class="mini-table">
          <thead><tr><th>指标</th><th>数据</th><th>来源</th></tr></thead>
          <tbody>
            <tr><td>2025 全球 AI 市场规模</td><td>约 3910 亿美元</td><td>AI Index / 市场研究</td></tr>
            <tr><td>2024 全球私营 AI 投资</td><td>约 1508 亿美元</td><td>Stanford AI Index</td></tr>
          </tbody>
        </table>
      </section>
    </div>
  `,
  paper: () => `
    <div class="message-width paper-flow">
      ${agentRow()}
      <div class="elapsed"><span></span><em>任务耗时 16m 18s ${icon("chevronRight")}</em><span></span></div>
      <p>论文综述文档已生成完毕！</p>
      <p><a href="#" class="text-link open-preview-link" data-preview="docx">查看 ReAct 论文综述</a></p>
      <p>文档包含以下内容结构：</p>
      <ol>
        <li><strong>研究背景与动机</strong> — 介绍 LLM 推理与行动能力分离的问题</li>
        <li><strong>核心思想</strong> — ReAct 的“思考→行动→观察”循环流程，附流程图与三种范式对比表</li>
        <li><strong>方法设计</strong> — 提示格式、工具空间（Search/Lookup/Finish）、密集与稀疏两种推理模式</li>
        <li><strong>实验评估</strong> — 四大基准测试（HotpotQA、FEVER、ALFWorld、WebShop）的结果与消融实验</li>
        <li><strong>优势与特点</strong> — 克服幻觉、提升可解释性、人机协同</li>
        <li><strong>局限性与挑战</strong> — 推理链过长、动作空间预定义限制、计算成本等</li>
        <li><strong>影响与后续演进</strong> — Reflexion、Plan-and-Solve、Self-RAG、Agentic RAG 等后续工作</li>
        <li><strong>总结与参考文献</strong></li>
      </ol>
      <p>文档配有 3 张示意图和 6 个对比表格，力求通俗易懂。</p>
      <h3>产物汇总</h3>
      <div class="file-card"><span class="word-icon">W</span><div><strong>ReAct论文综述.docx</strong><br /><span class="hint">docx</span></div></div>
      <div class="status-line done">${icon("check")}任务完成</div>
      <div class="feedback-row"><button class="icon-btn" aria-label="赞">${icon("thumbsUp")}</button><button class="icon-btn" aria-label="踩">${icon("thumbsDown")}</button><button class="icon-btn" aria-label="复制">${icon("copy")}</button><button class="icon-btn" aria-label="刷新">${icon("refresh")}</button></div>
    </div>
  `,
  slide: () => `
    <div class="message-width">
      ${agentRow()}
      <h2>文件整理任务</h2>
      <p>正在读取当前文件夹，分析文件类型、创建时间与可归档分类。</p>
      <section class="task-step active">
        <h3><span class="spin-dot"></span>扫描文件夹并提取文件元数据 ${icon("chevronRight")}</h3>
        <p class="hint">等待文件读取结果...</p>
      </section>
    </div>
  `,
};

function agentRow() {
  return `<div class="agent-row"><span class="agent-mark">${icon("bot")}</span><span>SOLO MTC</span></div>`;
}

function questionCard() {
  return `
    <article class="question-card">
      <div class="question-head">
        <div>${icon("bot")}<strong>您希望最终报告以什么格式输出？</strong></div>
        <div class="question-tools"><button class="icon-btn" aria-label="上一题">${icon("chevronDown")}</button><span>1 of 2</span><button class="icon-btn" aria-label="下一题">${icon("chevronDown")}</button><button class="icon-btn close-question" aria-label="关闭">${icon("x")}</button></div>
      </div>
      <div class="question-body">
        <button class="choice active">DOCX 报告文档（推荐） <span>专业Word文档，包含图表和分析内容，适合正式报告</span>${icon("chevronRight")}</button>
        <button class="choice">PPTX 演示文稿 <span>演示文稿格式，适合汇报展示</span></button>
        <button class="choice">Markdown 文档 <span>Markdown格式，适合在线阅读或转换为其他格式</span></button>
        <button class="choice">PDF 报告 <span>PDF格式报告，适合分发和打印</span></button>
        <label class="other-choice"><strong>其他</strong><input placeholder="请输入" maxlength="500" /><span>0/500</span></label>
      </div>
      <div class="question-actions"><button class="soft-btn">取消</button><button class="dark-btn">下一步</button></div>
    </article>
  `;
}

function composer(placeholder, value = "") {
  return `
    <form class="composer">
      <textarea placeholder="${placeholder}">${value}</textarea>
      <div class="composer-tools">
        <button type="button" class="icon-btn slash-btn" aria-label="调用命令和技能">${icon("slash")}</button>
        <button type="button" class="icon-btn" aria-label="上传附件">${icon("paperclip")}</button>
        <span class="spacer"></span>
        <button type="button" class="model-btn">SOLO Auto Model ${icon("chevronDown")}</button>
        <button type="button" class="icon-btn" aria-label="语音讨论">${icon("chat")}</button>
        <button type="button" class="icon-btn mic-btn" aria-label="语音输入">${icon("mic")}</button>
        <button type="button" class="send-btn" aria-label="发送">${icon("send")}</button>
      </div>
      <div class="command-menu" aria-hidden="true">
        <h4>命令</h4>
        <button class="command-item active"><span>${icon("listTree")}</span><strong>Plan</strong><span>优先规划任务的执行方向，用户确认后再执行</span></button>
        <h4>技能</h4>
        <button class="command-item"><span>${icon("skill")}</span><strong>brainstorming</strong><span>在任何创作、功能开发或行为修改前，先探索用户意图、需求和设计方向。</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>codebase-documenter</strong><span>This skill should be used when writing documentation for codebases, including README files...</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>codebase-summarizer</strong><span>Scans repository structure and generates comprehensive architecture documentation...</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>configure-api-tests</strong><span>Check and configure API contract testing with Pact, OpenAPI validation, and schema testing</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>defuddle</strong><span>使用 Defuddle CLI 从网页提取干净的 Markdown 内容，去除冗余元素以节省 Token。</span></button>
      </div>
      <div class="model-menu" aria-hidden="true">
        <h4>内置模型</h4>
        <button class="model-item active"><span>${icon("bot")}SOLO Auto Model</span><span class="checkmark">${icon("check")}</span></button>
        <h4>自定义模型</h4>
        <button class="model-item"><span class="model-logo openai">◎</span>glm-5.1</button>
        <button class="model-item"><span class="model-logo z">Z</span>glm-4.6</button>
        <div class="divider"></div>
        <button class="model-item">${icon("settings")}添加模型</button>
      </div>
    </form>
  `;
}

function newTaskHome(folder = "默认") {
  return `
    <div class="scroll-area new-task-scroll">
      <section class="new-task-home" aria-label="新建任务">
        <div class="mtc-hero">
          <h1><span>More</span> Than <span>Coding</span><sup>BETA</sup></h1>
          <p>多场景办公任务，交给 SOLO 搞定</p>
        </div>
        <div class="scenario-grid">
          <button class="scenario-card" data-scenario="网页读取">
            <span class="scenario-illus soft-stack">${icon("globe")}</span>
            <strong>网页读取</strong>
            <span>研读在线论文，产出论文综述的文档</span>
          </button>
          <button class="scenario-card" data-scenario="调研分析">
            <span class="scenario-illus doc-red">${icon("ppt")}</span>
            <strong>调研分析</strong>
            <span>调研多个短视频平台，生成汇报 PPT</span>
          </button>
          <button class="scenario-card" data-scenario="数据挖掘">
            <span class="scenario-illus chart-blue">${icon("bars")}</span>
            <strong>数据挖掘</strong>
            <span>挖掘市场增长数据，分析数据发展趋势</span>
          </button>
          <button class="scenario-card" data-scenario="文件管理">
            <span class="scenario-illus folder-blue">${icon("folder")}</span>
            <strong>文件管理</strong>
            <span>整理本地文件夹，列出 Excel 清单</span>
          </button>
        </div>
      </section>
    </div>
    ${newTaskComposer(folder)}
  `;
}

function newTaskComposer(folder = "默认") {
  const folderLabel = folder === "default" ? "默认" : folder;
  return `
    <form class="composer new-task-composer">
      <textarea aria-label="新建任务输入">执行时间是：</textarea>
      <div class="composer-tools">
        <button type="button" class="icon-btn slash-btn" aria-label="调用命令和技能">${icon("slash")}</button>
        <button type="button" class="icon-btn" aria-label="上传附件">${icon("paperclip")}</button>
        <span class="spacer"></span>
        <button type="button" class="model-btn">SOLO Auto Model ${icon("chevronDown")}</button>
        <button type="button" class="icon-btn" aria-label="语音讨论">${icon("chat")}</button>
        <button type="button" class="icon-btn mic-btn" aria-label="语音输入">${icon("mic")}</button>
        <button type="button" class="send-btn" aria-label="发送">${icon("send")}</button>
      </div>
      <div class="composer-sourcebar">
        <button type="button" class="source-pill" data-source-toggle>
          ${icon("monitor")}本地 ${icon("chevronDown")}
        </button>
        <button type="button" class="source-pill folder-pill" data-folder-picker>
          ${icon("folder")}<span data-folder-current>${folderLabel}</span> ${icon("chevronDown")}
        </button>
      </div>
      <div class="folder-picker-menu" aria-hidden="true">
        <button type="button" data-folder-option="默认">${icon("folder")}默认<span class="folder-option-check">${folderLabel === "默认" ? icon("check") : ""}</span></button>
        <button type="button" data-folder-option="slide">${icon("folder")}slide<span class="folder-option-check">${folderLabel === "slide" ? icon("check") : ""}</span></button>
        <button type="button" data-folder-option="选择文件夹（可选）">${icon("folderPlus")}选择文件夹（可选）<span class="folder-option-check">${folderLabel === "选择文件夹（可选）" ? icon("check") : ""}</span></button>
      </div>
      <div class="command-menu" aria-hidden="true">
        <h4>命令</h4>
        <button class="command-item active"><span>${icon("listTree")}</span><strong>Plan</strong><span>优先规划任务的执行方向，用户确认后再执行</span></button>
        <h4>技能</h4>
        <button class="command-item"><span>${icon("skill")}</span><strong>brainstorming</strong><span>在任何创作、功能开发或行为修改前，先探索用户意图、需求和设计方向。</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>codebase-documenter</strong><span>This skill should be used when writing documentation for codebases, including README files...</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>codebase-summarizer</strong><span>Scans repository structure and generates comprehensive architecture documentation...</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>configure-api-tests</strong><span>Check and configure API contract testing with Pact, OpenAPI validation, and schema testing</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>defuddle</strong><span>使用 Defuddle CLI 从网页提取干净的 Markdown 内容，去除冗余元素以节省 Token。</span></button>
        <button class="command-item"><span>${icon("skill")}</span><strong>dispatching-parallel-agents</strong><span>Use when facing 2+ independent tasks that can be worked on without shared state.</span></button>
      </div>
      <div class="model-menu" aria-hidden="true">
        <h4>内置模型</h4>
        <button class="model-item active"><span>${icon("bot")}SOLO Auto Model</span><span class="checkmark">${icon("check")}</span></button>
        <h4>自定义模型</h4>
        <button class="model-item"><span class="model-logo openai">◎</span>glm-5.1</button>
        <button class="model-item"><span class="model-logo z">Z</span>glm-4.6</button>
        <div class="divider"></div>
        <button class="model-item">${icon("settings")}添加模型</button>
      </div>
    </form>
  `;
}

function marketRight() {
  return `
    <div class="right-pad">
      <h3 class="side-title">待办</h3>
      <div class="todo-list">
        <div class="todo active"><span class="circle loading"></span><span>研究全球AI市场近三年（2023-2025）核心数据</span></div>
        <div class="todo"><span class="circle"></span><span>研究AI技术方向与主要应用领域数据</span></div>
        <div class="todo"><span class="circle"></span><span>研究AI市场发展趋势、热点赛道与增长机会</span></div>
        <div class="todo"><span class="circle"></span><span>生成数据可视化图表（投资规模、市场规模）</span></div>
        <div class="todo"><span class="circle"></span><span>撰写并生成DOCX报告文档</span></div>
      </div>
      <div class="empty-product"><div>${icon("box")}<strong>暂无产物</strong><span>任务完成后，生成的文件将展示在这里</span></div></div>
      <h3 class="side-title">参考信息</h3>
      <div class="reference-list">
        <span>联网搜索</span>
        <div class="reference-item">${icon("globe")}AI Index</div>
        <div class="reference-item favicon red">Stanford University 2023 AI Index Report</div>
        <div class="reference-item favicon blue">斯坦福-2023AI指数报告出炉:中国研究论文...</div>
        <div class="reference-item">${icon("globe")}2025 年 AI 指数报告，斯坦福.pdf</div>
        <div class="reference-item">${icon("globe")}What are the development trends of 2025 AI market?</div>
        <div class="reference-item">${icon("globe")}What is the role of 2024 US AI startups?</div>
      </div>
    </div>
  `;
}

function emptyRight() {
  return `<div class="right-pad"><div class="empty-product solo-empty"><div>${icon("box")}<strong>暂无产物</strong><span>任务完成后，生成的文件将展示在这里</span></div></div></div>`;
}

function docPreview(kind = "docx") {
  if (kind === "markdown") {
    return `
      <div class="doc-preview markdown-preview">
        ${docTop("异常子宫出血_场景重构分析.md", true)}
        <article class="paper-page markdown-page">
          <h1>异常子宫出血患者助手：可被推翻后的场景重构分析</h1>
          <h2>1. 文档目的</h2>
          <p>这份文档不是继续沿着“问诊助手 + 随访助手”的原始思路做功能堆叠，而是从“什么功能真的会被医生和患者用起来”倒推，重新审视可被推翻的前提、可重构的交互，以及更容易落地的场景。</p>
          <p>核心目标不是做一个看起来完整的产品，而是做一个能够自然嵌入真实门诊流程、被医生顺手用起来、被患者低负担配合的能力。</p>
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
          <p>这个前提很容易把产品做重。真实门诊里，医生时间最贵。凡是需要医生亲自讲解、演示、教患者操作的功能，都会显著降低使用率。</p>
        </article>
      </div>
    `;
  }

  return `
    <div class="doc-preview">
      ${docTop("ReAct论文综述.docx")}
      <article class="paper-page docx-page first-page">
        <p class="doc-watermark">TRAE AI 生成</p>
        <h2>2 核心思想：推理与行动的交织融合</h2>
        <h3>2.1 ReAct 的基本流程</h3>
        <p>ReAct 的工作原理非常直观：让大语言模型以交织的方式生成推理轨迹和任务特定的动作（Action）。整个过程形成一个“思考→行动→观察”的循环，直到任务完成。</p>
        <p><strong>Thought（思考）：</strong>模型生成内部推理轨迹，分析当前状态，规划下一步行动方向。这类似于人类在解决问题时的“内心独白”。</p>
        <p><strong>Action（行动）：</strong>基于推理结果，模型选择并执行一个具体动作，例如搜索知识库、查找关键词，或在环境中执行操作。</p>
        <div class="diagram">
          <div class="cycle"><span>Thought</span><span>Action</span><span>Observation</span></div>
        </div>
        <small class="caption">图 1：ReAct 框架的思考→行动→观察循环流程示意图</small>
        <h3>2.2 与其他范式的对比</h3>
        <table>
          <thead><tr><th>特性</th><th>Chain-of-Thought</th><th>Action-Only</th><th>ReAct</th></tr></thead>
          <tbody>
            <tr><td>内部推理</td><td>✓ 完整推理链</td><td>× 无推理</td><td>✓ 完整推理链</td></tr>
            <tr><td>外部行动</td><td>×</td><td>✓ 执行动作</td><td>✓ 执行动作</td></tr>
          </tbody>
        </table>
      </article>
      <article class="paper-page docx-page">
        <p class="page-no">— 7 —</p>
        <h3>4.2.1 知识密集型任务</h3>
        <p>在 HotpotQA 和 FEVER 上，ReAct 的表现尤为突出。它通过与 Wikipedia API 的交互，有效克服了链式思维中常见的幻觉和误差传播问题。</p>
        <ul>
          <li><strong>在 HotpotQA 上，</strong>ReAct 相比纯 CoT 方法显著降低了幻觉率。</li>
          <li><strong>在 FEVER 上，</strong>ReAct 能够通过搜索和查找操作验证声明的真实性。</li>
        </ul>
        <h3>4.3 消融实验与关键发现</h3>
        <table>
          <thead><tr><th>组件</th><th>影响</th><th>说明</th></tr></thead>
          <tbody><tr><td>Thought（推理）</td><td>显著提升性能</td><td>让模型知道“为什么这么做”</td></tr><tr><td>Action（行动）</td><td>必要组件</td><td>与环境交互获取真实信息</td></tr></tbody>
        </table>
      </article>
      <div class="doc-zoom"><span>3 / 10</span><button>−</button><strong>100%</strong><button>＋</button></div>
    </div>
  `;
}

function docTop(filename, markdown = false) {
  return `
    <div class="doc-top">
      <div class="doc-title">${markdown ? icon("slash") : ""}<strong>${filename}</strong></div>
      <div class="doc-actions">
        <button class="icon-btn doc-menu-toggle" aria-label="打开方式">${icon("grid")}</button>
        <button class="icon-btn" aria-label="固定">${icon("pin")}</button>
        <button class="icon-btn" aria-label="放大">${icon("maximize")}</button>
        <button class="icon-btn doc-close" aria-label="关闭右侧预览">${icon("x")}</button>
      </div>
      <div class="doc-open-menu">
        <button>WPS Office</button>
        <button>访达</button>
      </div>
    </div>
  `;
}

function setView(name) {
  Object.entries(views).forEach(([key, node]) => node.classList.toggle("is-visible", key === name));
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("is-active", name !== "workspace" && item.dataset.view === name);
  });
  closeFloatingMenus();
}

function setWorkspaceNavActive(active) {
  document.querySelector('.nav-item[data-view="workspace"]')?.classList.toggle("is-active", active);
}

function renderTask(taskName) {
  const meta = taskMeta[taskName] || taskMeta.paper;
  activeTaskName = taskName;
  setWorkspaceNavActive(false);
  views.workspace.classList.remove("new-task-mode");
  workspaceGrid.classList.remove("preview-open");
  pageTitle.textContent = meta.title;
  pageTime.textContent = meta.time;
  const placeholder =
    taskName === "hello"
      ? "哈喽，测试一下，情况怎么样？"
      : "帮你整理论文综述、编写 PPT、分析 Excel 等日常工作，输出专业级工作成果。";
  conversation.innerHTML = `<div class="scroll-area">${taskContent[taskName]()}</div>${composer(placeholder, taskName === "hello" ? "哈喽，测试一下，情况怎么样？" : "")}`;
  rightPanel.innerHTML = meta.right;
  workspaceGrid.classList.toggle("no-right", meta.right.trim() === "");
  document.querySelectorAll(".task-row").forEach((row) => row.classList.toggle("active", row.dataset.task === taskName));
  hydrateIcons(conversation);
  hydrateIcons(rightPanel);
  closeFloatingMenus();
  bindComposer();
  bindTaskLinks(taskName);
  bindDocPreview();
}

function renderNewTask(folder = "默认") {
  newTaskFolder = folder === "default" ? "默认" : folder;
  activeTaskName = "";
  setView("workspace");
  setWorkspaceNavActive(true);
  views.workspace.classList.add("new-task-mode");
  pageTitle.textContent = "新建任务";
  pageTime.textContent = "";
  conversation.innerHTML = newTaskHome(newTaskFolder);
  rightPanel.innerHTML = "";
  workspaceGrid.classList.add("no-right");
  workspaceGrid.classList.remove("preview-open");
  document.querySelectorAll(".task-row").forEach((row) => row.classList.remove("active"));
  hydrateIcons(conversation);
  closeFloatingMenus();
  bindComposer();
  bindNewTaskControls();
}

function openRightPreview(kind = "docx") {
  rightPanel.innerHTML = docPreview(kind);
  hydrateIcons(rightPanel);
  bindDocPreview();
  workspaceGrid.classList.remove("no-right");
  workspaceGrid.classList.add("preview-open");
  rightPanel.scrollTop = 0;
}

function bindTaskLinks(taskName) {
  conversation.querySelectorAll(".open-preview-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const kind = link.dataset.preview || (taskName === "hello" ? "markdown" : "docx");
      openRightPreview(kind);
    });
  });
}

function bindComposer() {
  conversation.querySelectorAll(".slash-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const form = btn.closest(".composer");
      const command = form.querySelector(".command-menu");
      const model = form.querySelector(".model-menu");
      const opening = !command.classList.contains("open");
      closeFloatingMenus();
      command.classList.toggle("open", opening);
      command.setAttribute("aria-hidden", String(!opening));
      model.setAttribute("aria-hidden", "true");
    });
  });
  conversation.querySelectorAll(".model-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const form = btn.closest(".composer");
      const menu = form.querySelector(".model-menu");
      const opening = !menu.classList.contains("open");
      closeFloatingMenus();
      menu.classList.toggle("open", opening);
      menu.setAttribute("aria-hidden", String(!opening));
    });
  });
  conversation.querySelectorAll(".mic-btn").forEach((btn) => btn.addEventListener("click", () => openModal("voiceModal")));
  conversation.querySelectorAll(".choice").forEach((choice) => {
    choice.addEventListener("click", (event) => {
      event.preventDefault();
      choice.closest(".question-body").querySelectorAll(".choice").forEach((item) => item.classList.remove("active"));
      choice.classList.add("active");
    });
  });
  conversation.querySelector(".close-question")?.addEventListener("click", () => {
    conversation.querySelector(".question-card")?.remove();
  });
}

function bindNewTaskControls() {
  conversation.querySelectorAll(".scenario-card").forEach((card) => {
    card.addEventListener("click", () => {
      const textarea = conversation.querySelector(".new-task-composer textarea");
      const text = card.dataset.scenario || "";
      textarea.value =
        text === "文件管理"
          ? "整理这个文件夹，按照文件内容进行分类，并生成一个 Excel 清单。"
          : `执行时间是：\n${text}`;
      textarea.focus();
    });
  });

  conversation.querySelectorAll("[data-folder-picker]").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const form = button.closest(".composer");
      const menu = form.querySelector(".folder-picker-menu");
      const opening = !menu.classList.contains("open");
      closeFloatingMenus();
      menu.classList.toggle("open", opening);
      menu.setAttribute("aria-hidden", String(!opening));
    });
  });

  conversation.querySelectorAll("[data-folder-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.folderOption;
      newTaskFolder = value;
      const form = button.closest(".composer");
      form.querySelector("[data-folder-current]").textContent = value;
      form.querySelectorAll(".folder-option-check").forEach((slot) => {
        slot.innerHTML = "";
      });
      const slot = button.querySelector(".folder-option-check");
      if (slot) {
        slot.innerHTML = icon("check");
        hydrateIcons(slot);
      }
      closeFloatingMenus();
    });
  });
}

function bindDocPreview() {
  rightPanel.querySelectorAll(".doc-menu-toggle").forEach((button) => {
    button.addEventListener("click", (event) => {
      event.stopPropagation();
      const menu = button.closest(".doc-top").querySelector(".doc-open-menu");
      const opening = !menu.classList.contains("open");
      rightPanel.querySelectorAll(".doc-open-menu.open").forEach((node) => node.classList.remove("open"));
      menu.classList.toggle("open", opening);
    });
  });
  rightPanel.querySelectorAll(".doc-close").forEach((button) => {
    button.addEventListener("click", () => {
      workspaceGrid.classList.add("no-right");
      workspaceGrid.classList.remove("preview-open");
      closeFloatingMenus();
    });
  });
}

function openModal(id) {
  closeFloatingMenus();
  document.querySelectorAll(".modal-backdrop.open").forEach((modal) => closeModal(modal.id));
  const modal = document.getElementById(id);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function closeFloatingMenus() {
  viewOptionsMenu.classList.remove("open");
  viewOptionsMenu.setAttribute("aria-hidden", "true");
  taskActionMenu.classList.remove("open");
  taskActionMenu.setAttribute("aria-hidden", "true");
  document.querySelectorAll(".task-more.open").forEach((button) => button.classList.remove("open"));
  document.querySelectorAll(".command-menu.open, .model-menu.open").forEach((menu) => {
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
  });
  document.querySelectorAll(".folder-picker-menu.open").forEach((menu) => {
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
  });
  document.querySelectorAll(".doc-open-menu.open").forEach((menu) => menu.classList.remove("open"));
}

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    const viewName = item.dataset.view;
    if (viewName === "workspace") {
      renderNewTask(newTaskFolder);
      return;
    }
    setView(viewName);
  });
});

function toggleFolder(folderName) {
  const folderLine = document.querySelector(`.folder-line[data-folder="${folderName}"]`);
  if (!folderLine) return;
  const willCollapse = !folderLine.classList.contains("is-collapsed");
  folderLine.classList.toggle("is-collapsed", willCollapse);
  folderLine.querySelector(".folder-toggle")?.setAttribute("aria-expanded", String(!willCollapse));
  document.querySelectorAll(`.task-row[data-folder="${folderName}"]`).forEach((row) => {
    row.classList.toggle("is-hidden", willCollapse);
  });
}

function openTaskActionMenu(row, trigger) {
  const sidebarRect = document.querySelector(".sidebar").getBoundingClientRect();
  const triggerRect = trigger.getBoundingClientRect();
  const wasOpen = taskActionMenu.classList.contains("open") && activeActionTask === row.dataset.task;
  closeFloatingMenus();
  if (wasOpen) return;
  activeActionTask = row.dataset.task;
  trigger.classList.add("open");
  taskActionMenu.style.top = `${Math.round(triggerRect.bottom - sidebarRect.top + 4)}px`;
  taskActionMenu.classList.add("open");
  taskActionMenu.setAttribute("aria-hidden", "false");
}

function beginRenameTask(taskName) {
  const row = document.querySelector(`.task-row[data-task="${taskName}"]`);
  const name = row?.querySelector(".task-name");
  if (!row || !name || name.querySelector("input")) return;
  const original = name.textContent.trim();
  name.innerHTML = `<input class="rename-input" value="${original}" aria-label="重命名任务" />`;
  const input = name.querySelector("input");
  let committed = false;
  const commit = (save = true) => {
    if (committed) return;
    committed = true;
    const next = input.value.trim();
    name.textContent = save && next ? next : original;
    if (activeTaskName === taskName && save && next) pageTitle.textContent = next;
  };
  input.focus();
  input.select();
  input.addEventListener("click", (event) => event.stopPropagation());
  input.addEventListener("blur", () => commit(true), { once: true });
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      input.blur();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      commit(false);
    }
  });
}

document.querySelector(".task-list").addEventListener("click", (event) => {
  const plus = event.target.closest("[data-create-folder]");
  if (plus) {
    event.stopPropagation();
    renderNewTask(plus.dataset.createFolder === "default" ? "默认" : plus.dataset.createFolder);
    return;
  }

  const folderToggle = event.target.closest(".folder-toggle");
  if (folderToggle) {
    event.stopPropagation();
    toggleFolder(folderToggle.dataset.folderTarget);
    return;
  }

  const more = event.target.closest(".task-more");
  if (more) {
    event.stopPropagation();
    const row = more.closest(".task-row");
    openTaskActionMenu(row, more);
    return;
  }

  const row = event.target.closest(".task-row");
  if (!row || row.classList.contains("is-hidden")) return;
  setView("workspace");
  renderTask(row.dataset.task);
});

function toggleRightPanel() {
  const willOpen = workspaceGrid.classList.contains("no-right");
  workspaceGrid.classList.toggle("no-right", !willOpen);
  workspaceGrid.classList.toggle("preview-open", willOpen);
}

document.getElementById("toggleRight").addEventListener("click", (event) => {
  event.stopPropagation();
  toggleRightPanel();
});

window.toggleRightPanel = toggleRightPanel;

viewOptionsBtn.addEventListener("click", (event) => {
  event.stopPropagation();
  const wasOpen = viewOptionsMenu.classList.contains("open");
  closeFloatingMenus();
  viewOptionsMenu.classList.toggle("open", !wasOpen);
  viewOptionsMenu.setAttribute("aria-hidden", String(wasOpen));
});

viewOptionsMenu.addEventListener("click", (event) => {
  event.stopPropagation();
  const button = event.target.closest("button");
  if (!button) return;
  const buttons = Array.from(viewOptionsMenu.querySelectorAll("button"));
  const dividerIndex = buttons.findIndex((item) => item.previousElementSibling?.classList.contains("menu-divider"));
  const currentIndex = buttons.indexOf(button);
  if (button.dataset.viewMode) {
    buttons.filter((item) => item.dataset.viewMode).forEach((item) => item.classList.remove("checked"));
  } else if (currentIndex >= dividerIndex) {
    buttons.filter((item, index) => !item.dataset.viewMode && index >= dividerIndex).forEach((item) => item.classList.remove("checked"));
  }
  button.classList.add("checked");
});

taskActionMenu.addEventListener("click", (event) => {
  event.stopPropagation();
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;
  const taskName = activeActionTask;
  closeFloatingMenus();
  if (action === "file") {
    setView("workspace");
    renderTask("slide");
  }
  if (action === "rename") beginRenameTask(taskName);
  if (action === "delete") {
    document.querySelector(`.task-row[data-task="${taskName}"]`)?.remove();
    if (activeTaskName === taskName) renderNewTask(newTaskFolder);
  }
});

mobilePairBtn.addEventListener("click", () => openModal("mobileModal"));

document.addEventListener("click", (event) => {
  if (
    !event.target.closest(".composer") &&
    !event.target.closest("#viewOptionsMenu") &&
    !event.target.closest("#viewOptionsBtn") &&
    !event.target.closest("#taskActionMenu") &&
    !event.target.closest(".task-more") &&
    !event.target.closest(".doc-top")
  ) {
    closeFloatingMenus();
  }
});

document.querySelector(".task-list").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const row = event.target.closest(".task-row");
  if (!row) return;
  event.preventDefault();
  setView("workspace");
  renderTask(row.dataset.task);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const openModalNode = document.querySelector(".modal-backdrop.open");
  if (openModalNode) {
    closeModal(openModalNode.id);
  } else {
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
      ? `搜索今日 AI 行业的热点新闻，覆盖以下方面：\n1. 重要产品发布或功能更新（如 OpenAI、Google、Anthropic 等公司动态）\n2. 融资事件与行业并购\n3. 技术突破或重要论文发布\n4. 行业标准与规范动态（如 AI 安全框架、数据治理标准的进展）\n输出要求：\n- 按重要性排序，列出 5-8 条新闻`
      : "";
    openModal("autoModal");
  });
});

document.getElementById("automationMic").addEventListener("click", () => openModal("voiceModal"));
document.getElementById("createAuto").addEventListener("click", () => closeModal("autoModal"));
document.getElementById("fromTemplate").addEventListener("click", () => {
  closeModal("autoModal");
  setView("automation");
});

skillGrid.innerHTML = skillData
  .map(([logo, name, desc]) => `
    <article class="skill-card">
      <span class="skill-logo ${logo}"></span>
      <div><h3>${name}</h3><p>${desc}</p></div>
      <button class="install" aria-label="安装 ${name}">${icon("plus")}</button>
    </article>
  `)
  .join("");
hydrateIcons(skillGrid);

skillGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".install");
  if (!button) return;
  const card = button.closest(".skill-card");
  card.classList.toggle("installed");
  button.innerHTML = card.classList.contains("installed") ? icon("check") : icon("plus");
  hydrateIcons(button);
});

document.querySelector(".search-box input").addEventListener("input", (event) => {
  const keyword = event.target.value.trim().toLowerCase();
  let visibleCount = 0;
  document.querySelectorAll(".skill-card").forEach((card) => {
    const visible = keyword === "" || card.innerText.toLowerCase().includes(keyword);
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  let empty = document.querySelector(".skill-empty");
  if (!visibleCount) {
    if (!empty) {
      empty = document.createElement("div");
      empty.className = "skill-empty";
      empty.innerHTML = `${icon("search")}<strong>未找到相关技能</strong><span>换个关键词试试</span>`;
      skillGrid.after(empty);
      hydrateIcons(empty);
    }
    empty.hidden = false;
  } else if (empty) {
    empty.hidden = true;
  }
});

document.querySelectorAll(".chips button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chips button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

hydrateIcons();
setView("workspace");
renderTask("paper");
