export type LangString = { en: string; zh: string };

export type SlideData = {
  title: LangString;
  desc: LangString;
  bullets: LangString[];
};

export type ChapterData = {
  id: string;
  title: LangString;
  iconName: string;
  color: string;
  bgColor: string;
  slides: SlideData[];
};

export const chapters: ChapterData[] = [
  {
    id: 'intro',
    title: { en: 'What is Vibe Coding?', zh: '什么是 Vibe 编程？' },
    iconName: 'Sparkles',
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/10',
    slides: [
      {
        title: { en: 'The New Paradigm', zh: '全新范式' },
        desc: { en: 'Vibe coding is coding with natural language instead of syntax.', zh: 'Vibe 编程是使用自然语言而不是代码语法进行编程。' },
        bullets: [
          { en: 'Talk to AI to build apps', zh: '与 AI 对话来构建应用' },
          { en: 'No syntax memorization', zh: '无需死记硬背语法' },
          { en: 'Accessible to everyone', zh: '人人皆可编程' }
        ]
      },
      {
        title: { en: 'The Shift in Focus', zh: '焦点的转变' },
        desc: { en: 'Move from "how to write it" to "what to build".', zh: '从“如何编写”转变为“构建什么”。' },
        bullets: [
          { en: 'Focus on User Experience (UX)', zh: '专注于用户体验 (UX)' },
          { en: 'Focus on Business Logic', zh: '专注于业务逻辑' },
          { en: 'AI handles the boilerplate', zh: 'AI 处理繁琐的基础代码' }
        ]
      },
      {
        title: { en: 'Speed & Efficiency', zh: '速度与效率' },
        desc: { en: 'Build applications 10x faster than traditional coding.', zh: '构建应用的速度比传统编程快 10 倍。' },
        bullets: [
          { en: 'Instant component generation', zh: '即时生成组件' },
          { en: 'Rapid prototyping', zh: '快速原型设计' },
          { en: 'Fewer manual bugs', zh: '减少手动编写带来的 Bug' }
        ]
      },
      {
        title: { en: 'The Mindset', zh: '思维方式' },
        desc: { en: 'Think like a Director, not an Actor.', zh: '像导演一样思考，而不是演员。' },
        bullets: [
          { en: 'Give clear instructions', zh: '给出清晰的指令' },
          { en: 'Review the output', zh: '审查输出结果' },
          { en: 'Iterate and refine', zh: '迭代与完善' }
        ]
      },
      {
        title: { en: 'The Vibe', zh: '所谓的 "Vibe"' },
        desc: { en: 'It\'s about the feeling, the flow, and the intuition of creating.', zh: '关乎创造时的感觉、心流和直觉。' },
        bullets: [
          { en: 'Creative freedom', zh: '创作自由' },
          { en: 'Less frustration', zh: '减少挫败感' },
          { en: 'Pure problem solving', zh: '纯粹的解决问题' }
        ]
      },
      {
        title: { en: 'Who is this for?', zh: '这适合谁？' },
        desc: { en: 'Vibe coding democratizes software creation for non-traditional developers.', zh: 'Vibe 编程让非传统开发者也能参与软件创作。' },
        bullets: [
          { en: 'Designers building real UIs', zh: '设计师构建真实的 UI' },
          { en: 'Product Managers prototyping', zh: '产品经理制作原型' },
          { en: 'Founders launching MVPs', zh: '创始人发布 MVP' }
        ]
      }
    ]
  },
  {
    id: 'process',
    title: { en: 'The Process Flow', zh: '流程概览' },
    iconName: 'Code2',
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/10',
    slides: [
      {
        title: { en: 'Step 1: Ideate', zh: '第一步：构思' },
        desc: { en: 'Define clearly what you want to build before talking to the AI.', zh: '在与 AI 对话之前，明确定义你想构建什么。' },
        bullets: [
          { en: 'Sketch the UI mentally', zh: '在脑海中勾勒 UI' },
          { en: 'List core features', zh: '列出核心功能' },
          { en: 'Define the target audience', zh: '明确目标受众' }
        ]
      },
      {
        title: { en: 'Step 2: Prompt', zh: '第二步：提示词' },
        desc: { en: 'Translate your idea into a clear, detailed prompt.', zh: '将你的想法转化为清晰、详细的提示词。' },
        bullets: [
          { en: 'Be specific about layout', zh: '具体说明布局' },
          { en: 'Mention colors and "vibes"', zh: '提及颜色和“感觉”' },
          { en: 'State the expected behavior', zh: '说明预期的交互行为' }
        ]
      },
      {
        title: { en: 'Step 3: Generate', zh: '第三步：生成' },
        desc: { en: 'The AI processes your prompt and writes the code.', zh: 'AI 处理你的提示词并编写代码。' },
        bullets: [
          { en: 'Watch the code appear', zh: '看着代码自动生成' },
          { en: 'AI handles imports & setup', zh: 'AI 处理依赖导入和设置' },
          { en: 'Wait for completion', zh: '等待生成完成' }
        ]
      },
      {
        title: { en: 'Step 4: Review', zh: '第四步：审查' },
        desc: { en: 'Test the generated application and find areas to improve.', zh: '测试生成的应用并找出需要改进的地方。' },
        bullets: [
          { en: 'Click through the UI', zh: '点击测试 UI' },
          { en: 'Check for responsive design', zh: '检查响应式设计' },
          { en: 'Identify missing features', zh: '找出缺失的功能' }
        ]
      },
      {
        title: { en: 'Step 5: Iterate', zh: '第五步：迭代' },
        desc: { en: 'Tell the AI what to fix or add. Repeat until perfect.', zh: '告诉 AI 需要修复或添加什么。重复直到完美。' },
        bullets: [
          { en: '"Make the button bigger"', zh: '"把按钮变大"' },
          { en: '"Fix the alignment issue"', zh: '"修复对齐问题"' },
          { en: '"Add a dark mode toggle"', zh: '"添加深色模式切换"' }
        ]
      },
      {
        title: { en: 'Step 6: Debugging', zh: '第六步：调试' },
        desc: { en: 'When things break, feed the error back to the AI.', zh: '当出现问题时，将错误信息反馈给 AI。' },
        bullets: [
          { en: 'Copy-paste error logs', zh: '复制粘贴错误日志' },
          { en: 'Ask "Why is this failing?"', zh: '询问“为什么会失败？”' },
          { en: 'Let AI analyze the stack trace', zh: '让 AI 分析堆栈跟踪' }
        ]
      },
      {
        title: { en: 'Step 7: Ship', zh: '第七步：发布' },
        desc: { en: 'Deploy your application to the internet.', zh: '将你的应用部署到互联网上。' },
        bullets: [
          { en: 'Push to GitHub', zh: '推送到 GitHub' },
          { en: 'Connect to hosting', zh: '连接到托管服务' },
          { en: 'Share the URL', zh: '分享网址' }
        ]
      }
    ]
  },
  {
    id: 'github',
    title: { en: 'GitHub: Code Home', zh: 'GitHub：代码之家' },
    iconName: 'GitBranch',
    color: 'text-orange-400',
    bgColor: 'bg-orange-500/10',
    slides: [
      {
        title: { en: 'What is GitHub?', zh: '什么是 GitHub？' },
        desc: { en: 'The cloud storage for your code. Like Google Drive for developers.', zh: '代码的云存储。就像开发者的 Google Drive。' },
        bullets: [
          { en: 'Stores your project files', zh: '存储你的项目文件' },
          { en: 'Tracks every change', zh: '追踪每一次更改' },
          { en: 'Accessible from anywhere', zh: '随时随地访问' }
        ]
      },
      {
        title: { en: 'Repositories (Repos)', zh: '代码仓库 (Repos)' },
        desc: { en: 'A repository is a folder for a single project.', zh: '代码仓库就是单个项目的文件夹。' },
        bullets: [
          { en: 'Contains code & assets', zh: '包含代码和资源文件' },
          { en: 'Public or Private', zh: '公开或私有' },
          { en: 'Has a README file', zh: '包含 README 说明文件' }
        ]
      },
      {
        title: { en: 'Commits (Save Points)', zh: '提交 (Commits)' },
        desc: { en: 'A commit is a snapshot of your code at a specific time.', zh: '提交是代码在特定时间的快照（存档点）。' },
        bullets: [
          { en: 'Like a video game save state', zh: '就像电子游戏的存档' },
          { en: 'Includes a descriptive message', zh: '包含描述性信息' },
          { en: 'Allows rolling back mistakes', zh: '允许回滚错误' }
        ]
      },
      {
        title: { en: 'Branches', zh: '分支 (Branches)' },
        desc: { en: 'Parallel versions of your code to test new features safely.', zh: '代码的平行版本，用于安全地测试新功能。' },
        bullets: [
          { en: 'Main branch = Production', zh: 'Main 分支 = 生产环境' },
          { en: 'Feature branches = Experiments', zh: 'Feature 分支 = 实验环境' },
          { en: 'Merge when ready', zh: '准备好后合并' }
        ]
      },
      {
        title: { en: 'Pull Requests (PRs)', zh: '拉取请求 (PR)' },
        desc: { en: 'A formal request to merge your branch into the main code.', zh: '将你的分支合并到主代码的正式请求。' },
        bullets: [
          { en: 'Review code before merging', zh: '合并前审查代码' },
          { en: 'Discuss changes', zh: '讨论更改' },
          { en: 'Run automated tests', zh: '运行自动化测试' }
        ]
      },
      {
        title: { en: 'Merge Conflicts', zh: '合并冲突' },
        desc: { en: 'When two people edit the same line of code differently.', zh: '当两个人以不同方式编辑同一行代码时发生。' },
        bullets: [
          { en: 'Git pauses the merge', zh: 'Git 暂停合并' },
          { en: 'You choose which code to keep', zh: '你选择保留哪些代码' },
          { en: 'AI can help resolve them', zh: 'AI 可以帮助解决冲突' }
        ]
      },
      {
        title: { en: 'Collaboration', zh: '团队协作' },
        desc: { en: 'Multiple people (or AIs) working on the same codebase.', zh: '多人（或 AI）在同一个代码库上工作。' },
        bullets: [
          { en: 'Forks & Clones', zh: '复刻 (Forks) & 克隆 (Clones)' },
          { en: 'Issues & Discussions', zh: '问题追踪 & 讨论' },
          { en: 'Open Source community', zh: '开源社区' }
        ]
      }
    ]
  },
  {
    id: 'supabase',
    title: { en: 'Supabase: Data Storage', zh: 'Supabase：数据存储' },
    iconName: 'Database',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    slides: [
      {
        title: { en: 'What is a Backend?', zh: '什么是后端？' },
        desc: { en: 'The invisible engine that stores data and handles security.', zh: '存储数据和处理安全的隐形引擎。' },
        bullets: [
          { en: 'Frontend = What you see', zh: '前端 = 你看到的' },
          { en: 'Backend = Where data lives', zh: '后端 = 数据存放处' },
          { en: 'Supabase provides the backend', zh: 'Supabase 提供后端服务' }
        ]
      },
      {
        title: { en: 'PostgreSQL Database', zh: 'PostgreSQL 数据库' },
        desc: { en: 'A powerful relational database to store your app\'s data.', zh: '一个强大的关系型数据库，用于存储应用数据。' },
        bullets: [
          { en: 'Organized in Tables (like Excel)', zh: '以表格形式组织（类似 Excel）' },
          { en: 'Rows and Columns', zh: '行和列' },
          { en: 'Highly scalable', zh: '高可扩展性' }
        ]
      },
      {
        title: { en: 'Authentication', zh: '身份验证 (Auth)' },
        desc: { en: 'Securely manage user sign-ups and logins.', zh: '安全地管理用户注册和登录。' },
        bullets: [
          { en: 'Email & Password', zh: '邮箱和密码' },
          { en: 'Social Logins (Google, GitHub)', zh: '社交登录 (Google, GitHub)' },
          { en: 'Magic Links', zh: '魔法链接 (无密码)' }
        ]
      },
      {
        title: { en: 'Row Level Security (RLS)', zh: '行级安全策略 (RLS)' },
        desc: { en: 'Strict rules defining who can read or write specific data rows.', zh: '严格的规则，定义谁可以读取或写入特定的数据行。' },
        bullets: [
          { en: 'Users only see their own data', zh: '用户只能看到自己的数据' },
          { en: 'Protects against unauthorized access', zh: '防止未经授权的访问' },
          { en: 'Written in SQL', zh: '使用 SQL 编写' }
        ]
      },
      {
        title: { en: 'Storage', zh: '文件存储' },
        desc: { en: 'Store large files like images, videos, and documents.', zh: '存储大文件，如图片、视频和文档。' },
        bullets: [
          { en: 'Organized in Buckets', zh: '以存储桶 (Buckets) 组织' },
          { en: 'Public or Private access', zh: '公开或私有访问' },
          { en: 'CDN for fast delivery', zh: 'CDN 加速分发' }
        ]
      },
      {
        title: { en: 'Realtime', zh: '实时更新' },
        desc: { en: 'Update the UI instantly when data changes in the database.', zh: '当数据库数据改变时，瞬间更新 UI。' },
        bullets: [
          { en: 'Live chat messages', zh: '实时聊天消息' },
          { en: 'Multiplayer cursors', zh: '多人协作光标' },
          { en: 'Live notifications', zh: '实时通知' }
        ]
      },
      {
        title: { en: 'Edge Functions', zh: '边缘函数' },
        desc: { en: 'Run custom backend code globally without managing servers.', zh: '在全球范围内运行自定义后端代码，无需管理服务器。' },
        bullets: [
          { en: 'Process payments (Stripe)', zh: '处理支付 (Stripe)' },
          { en: 'Send emails', zh: '发送电子邮件' },
          { en: 'Integrate with third-party APIs', zh: '与第三方 API 集成' }
        ]
      }
    ]
  },
  {
    id: 'trae',
    title: { en: 'Trae IDE: Workspace', zh: 'Trae IDE：工作区' },
    iconName: 'Terminal',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    slides: [
      {
        title: { en: 'What is an IDE?', zh: '什么是 IDE？' },
        desc: { en: 'Integrated Development Environment. The software where code is written.', zh: '集成开发环境。编写代码的软件。' },
        bullets: [
          { en: 'File explorer', zh: '文件资源管理器' },
          { en: 'Code editor', zh: '代码编辑器' },
          { en: 'Built-in terminal', zh: '内置终端' }
        ]
      },
      {
        title: { en: 'AI-Native IDEs', zh: 'AI 原生 IDE' },
        desc: { en: 'Tools like Trae, Cursor, and Windsurf have AI built into the core.', zh: '像 Trae、Cursor 和 Windsurf 这样的工具，核心内置了 AI。' },
        bullets: [
          { en: 'Not just a plugin', zh: '不仅仅是一个插件' },
          { en: 'Understands your whole project', zh: '理解你的整个项目' },
          { en: 'Can edit multiple files at once', zh: '可以同时编辑多个文件' }
        ]
      },
      {
        title: { en: 'The Chat Interface', zh: '聊天界面' },
        desc: { en: 'Talk to the AI directly inside your editor.', zh: '直接在编辑器内与 AI 对话。' },
        bullets: [
          { en: 'Ask questions about code', zh: '询问关于代码的问题' },
          { en: 'Request new features', zh: '请求新功能' },
          { en: 'AI applies changes directly', zh: 'AI 直接应用更改' }
        ]
      },
      {
        title: { en: 'Inline Suggestions', zh: '内联建议' },
        desc: { en: 'AI predicts what you want to do next as you type.', zh: '当你在输入时，AI 预测你下一步想做什么。' },
        bullets: [
          { en: 'Ghost text appears', zh: '出现幽灵文本 (Ghost text)' },
          { en: 'Press Tab to accept', zh: '按 Tab 键接受' },
          { en: 'Speeds up manual edits', zh: '加速手动编辑' }
        ]
      },
      {
        title: { en: 'Codebase Context', zh: '代码库上下文' },
        desc: { en: 'The AI reads all your files to understand how they connect.', zh: 'AI 读取你所有的文件以理解它们是如何连接的。' },
        bullets: [
          { en: 'No need to copy-paste code', zh: '无需复制粘贴代码' },
          { en: 'Finds bugs across files', zh: '跨文件查找 Bug' },
          { en: 'Maintains consistent style', zh: '保持一致的代码风格' }
        ]
      },
      {
        title: { en: 'Builder Mode', zh: '构建者模式' },
        desc: { en: 'Give the AI a high-level goal, and it executes multiple steps autonomously.', zh: '给 AI 一个高层次的目标，它会自动执行多个步骤。' },
        bullets: [
          { en: 'Creates files automatically', zh: '自动创建文件' },
          { en: 'Installs dependencies', zh: '安装依赖项' },
          { en: 'Runs terminal commands', zh: '运行终端命令' }
        ]
      }
    ]
  },
  {
    id: 'mcp',
    title: { en: 'MCP & Claude Code Skills', zh: 'MCP 与 Claude Code 技能' },
    iconName: 'Wrench',
    color: 'text-pink-400',
    bgColor: 'bg-pink-500/10',
    slides: [
      {
        title: { en: 'What is MCP?', zh: '什么是 MCP？' },
        desc: { en: 'Model Context Protocol. An open standard that connects AI to external tools and data sources.', zh: '模型上下文协议。一个将 AI 连接到外部工具和数据源的开放标准。' },
        bullets: [
          { en: 'Gives AI "hands and eyes"', zh: '赋予 AI “手和眼”' },
          { en: 'Standardized API', zh: '标准化的 API' },
          { en: 'Highly extensible', zh: '高度可扩展' }
        ]
      },
      {
        title: { en: 'Useful MCP: Figma', zh: '实用 MCP：Figma' },
        desc: { en: 'Connects AI directly to your Figma designs to extract UI details.', zh: '将 AI 直接连接到你的 Figma 设计，以提取 UI 细节。' },
        bullets: [
          { en: 'Extract colors & typography', zh: '提取颜色和排版' },
          { en: 'Understand layout structure', zh: '理解布局结构' },
          { en: 'Generate code from designs', zh: '从设计生成代码' }
        ]
      },
      {
        title: { en: 'Useful MCP: GitHub', zh: '实用 MCP：GitHub' },
        desc: { en: 'Allows AI to interact with your GitHub repositories and workflows.', zh: '允许 AI 与你的 GitHub 仓库和工作流进行交互。' },
        bullets: [
          { en: 'Manage PRs and Issues', zh: '管理 PR 和 Issue' },
          { en: 'Search across repositories', zh: '跨仓库搜索' },
          { en: 'Review code changes', zh: '审查代码更改' }
        ]
      },
      {
        title: { en: 'Useful MCP: Postgres', zh: '实用 MCP：Postgres' },
        desc: { en: 'Enables AI to query and analyze your database directly.', zh: '使 AI 能够直接查询和分析你的数据库。' },
        bullets: [
          { en: 'Run SQL queries', zh: '运行 SQL 查询' },
          { en: 'Inspect table schemas', zh: '检查表结构' },
          { en: 'Analyze data trends', zh: '分析数据趋势' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: frontend-design', zh: 'Claude Code 技能：frontend-design' },
        desc: { en: 'A specialized skill for creating beautiful, accessible, and responsive UIs.', zh: '专门用于创建美观、无障碍和响应式 UI 的技能。' },
        bullets: [
          { en: 'Generates Tailwind CSS', zh: '生成 Tailwind CSS' },
          { en: 'Implements modern design patterns', zh: '实现现代设计模式' },
          { en: 'Ensures mobile responsiveness', zh: '确保移动端响应式' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: docx', zh: 'Claude Code 技能：docx' },
        desc: { en: 'Allows Claude to read, create, and edit Microsoft Word documents directly.', zh: '允许 Claude 直接读取、创建和编辑 Microsoft Word 文档。' },
        bullets: [
          { en: 'Extract text from .docx files', zh: '从 .docx 文件提取文本' },
          { en: 'Generate reports and documentation', zh: '生成报告和文档' },
          { en: 'Format text automatically', zh: '自动格式化文本' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: create', zh: 'Claude Code 技能：create' },
        desc: { en: 'A scaffolding skill to quickly generate boilerplate for new projects or components.', zh: '一个脚手架技能，用于快速生成新项目或组件的模板代码。' },
        bullets: [
          { en: 'Set up full-stack apps instantly', zh: '即时设置全栈应用' },
          { en: 'Generate standard file structures', zh: '生成标准文件结构' },
          { en: 'Save hours of manual setup', zh: '节省数小时的手动设置时间' }
        ]
      }
    ]
  },
  {
    id: 'llm',
    title: { en: 'LLMs: The Engine', zh: 'LLMs：核心引擎' },
    iconName: 'BrainCircuit',
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    slides: [
      {
        title: { en: 'The Brain of Vibe Coding', zh: 'Vibe 编程的大脑' },
        desc: { en: 'Large Language Models (LLMs) are the AI engines that understand your prompts and write code.', zh: '大型语言模型 (LLM) 是理解你的提示词并编写代码的 AI 引擎。' },
        bullets: [
          { en: 'Trained on massive codebases', zh: '在海量代码库上训练' },
          { en: 'Understands logic and syntax', zh: '理解逻辑和语法' },
          { en: 'Interprets human intent', zh: '解读人类意图' }
        ]
      },
      {
        title: { en: 'Claude 3.5 Sonnet', zh: 'Claude 3.5 Sonnet' },
        desc: { en: 'Created by Anthropic. Currently widely considered the best model for coding.', zh: '由 Anthropic 创建。目前被广泛认为是最好的编程模型。' },
        bullets: [
          { en: 'Exceptional at complex logic', zh: '擅长复杂逻辑' },
          { en: 'Great at UI/UX design', zh: '出色的 UI/UX 设计能力' },
          { en: 'Follows instructions precisely', zh: '精确遵循指令' }
        ]
      },
      {
        title: { en: 'GPT-4o', zh: 'GPT-4o' },
        desc: { en: 'Created by OpenAI. A extremely fast and versatile all-rounder.', zh: '由 OpenAI 创建。极其快速且多才多艺的全能选手。' },
        bullets: [
          { en: 'Very fast generation', zh: '生成速度极快' },
          { en: 'Great general knowledge', zh: '丰富的通用知识' },
          { en: 'Strong debugging skills', zh: '强大的调试能力' }
        ]
      },
      {
        title: { en: 'Gemini 1.5 Pro', zh: 'Gemini 1.5 Pro' },
        desc: { en: 'Created by Google. The king of context windows.', zh: '由 Google 创建。上下文窗口之王。' },
        bullets: [
          { en: 'Massive 2M token context', zh: '庞大的 200 万 Token 上下文' },
          { en: 'Can read entire repositories', zh: '可以阅读整个代码仓库' },
          { en: 'Great for large refactors', zh: '非常适合大型重构' }
        ]
      },
      {
        title: { en: 'Context Windows', zh: '上下文窗口' },
        desc: { en: 'How much information the AI can "remember" at one time.', zh: 'AI 一次能“记住”多少信息。' },
        bullets: [
          { en: 'Like short-term memory', zh: '就像短期记忆' },
          { en: 'Measured in Tokens', zh: '以 Token 为单位衡量' },
          { en: 'Larger window = more files analyzed', zh: '窗口越大 = 分析的文件越多' }
        ]
      },
      {
        title: { en: 'Tokens Explained', zh: 'Token 解释' },
        desc: { en: 'Tokens are pieces of words. The fundamental unit LLMs process.', zh: 'Token 是单词的片段。LLM 处理的基本单位。' },
        bullets: [
          { en: '1 token ≈ 4 characters in English', zh: '1 个 Token ≈ 英文中的 4 个字符' },
          { en: 'Code syntax uses many tokens', zh: '代码语法消耗大量 Token' },
          { en: 'Pricing is based on token usage', zh: '定价基于 Token 使用量' }
        ]
      },
      {
        title: { en: 'Choosing the Right Model', zh: '选择合适的模型' },
        desc: { en: 'You can switch models in your IDE based on the specific task at hand.', zh: '你可以根据手头的具体任务在 IDE 中切换模型。' },
        bullets: [
          { en: 'Claude for building features', zh: '用 Claude 构建功能' },
          { en: 'Gemini for understanding legacy code', zh: '用 Gemini 理解遗留代码' },
          { en: 'GPT-4o for quick scripts', zh: '用 GPT-4o 编写快速脚本' }
        ]
      }
    ]
  },
  {
    id: 'workers',
    title: { en: 'Workers: Edge Compute', zh: 'Workers：边缘计算' },
    iconName: 'Zap',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/10',
    slides: [
      {
        title: { en: 'Traditional Servers', zh: '传统服务器' },
        desc: { en: 'Code runs in one specific location (e.g., US-East). Users far away experience lag.', zh: '代码在一个特定位置运行（例如美国东部）。距离远的用户会感到延迟。' },
        bullets: [
          { en: 'Centralized location', zh: '集中式位置' },
          { en: 'High latency for global users', zh: '全球用户延迟高' },
          { en: 'Can crash under heavy load', zh: '高负载下可能崩溃' }
        ]
      },
      {
        title: { en: 'Edge Computing', zh: '边缘计算' },
        desc: { en: 'Code runs in hundreds of data centers worldwide, right at the "edge" of the network.', zh: '代码在全球数百个数据中心运行，就在网络的“边缘”。' },
        bullets: [
          { en: 'Runs close to the user', zh: '靠近用户运行' },
          { en: 'Ultra-low latency', zh: '超低延迟' },
          { en: 'Highly distributed', zh: '高度分布式' }
        ]
      },
      {
        title: { en: 'Zero Cold Starts', zh: '零冷启动' },
        desc: { en: 'Unlike traditional serverless functions, Workers execute instantly.', zh: '与传统的无服务器函数不同，Workers 瞬间执行。' },
        bullets: [
          { en: 'No waiting for servers to boot', zh: '无需等待服务器启动' },
          { en: 'Instant response times', zh: '即时响应时间' },
          { en: 'Better user experience', zh: '更好的用户体验' }
        ]
      },
      {
        title: { en: 'Auto-Scaling', zh: '自动扩展' },
        desc: { en: 'Cloudflare handles traffic spikes automatically without any configuration.', zh: 'Cloudflare 自动处理流量激增，无需任何配置。' },
        bullets: [
          { en: 'Handles 1 user or 1 million', zh: '处理 1 个用户或 100 万个用户' },
          { en: 'No load balancers to manage', zh: '无需管理负载均衡器' },
          { en: 'Pay only for what you use', zh: '按使用量付费' }
        ]
      },
      {
        title: { en: 'KV Storage', zh: 'KV 存储' },
        desc: { en: 'Key-Value storage distributed globally to the edge.', zh: '全球分布到边缘的键值存储。' },
        bullets: [
          { en: 'Extremely fast reads', zh: '极快的读取速度' },
          { en: 'Great for caching', zh: '非常适合缓存' },
          { en: 'Eventual consistency', zh: '最终一致性' }
        ]
      },
      {
        title: { en: 'Durable Objects', zh: 'Durable Objects (持久对象)' },
        desc: { en: 'Strongly consistent storage and coordination for real-time apps.', zh: '为实时应用提供强一致性的存储和协调。' },
        bullets: [
          { en: 'WebSockets support', zh: '支持 WebSockets' },
          { en: 'Multiplayer game state', zh: '多人游戏状态' },
          { en: 'Chat rooms', zh: '聊天室' }
        ]
      },
      {
        title: { en: 'Use Cases', zh: '应用场景' },
        desc: { en: 'What can you build with Cloudflare Workers?', zh: '你可以用 Cloudflare Workers 构建什么？' },
        bullets: [
          { en: 'API endpoints', zh: 'API 接口' },
          { en: 'AI model routing', zh: 'AI 模型路由' },
          { en: 'Database proxies', zh: '数据库代理' }
        ]
      }
    ]
  },
  {
    id: 'pages',
    title: { en: 'Pages: Deployment', zh: 'Pages：项目部署' },
    iconName: 'Globe',
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-500/10',
    slides: [
      {
        title: { en: 'What is Deployment?', zh: '什么是部署？' },
        desc: { en: 'Taking the code from your computer and putting it on the internet for everyone to see.', zh: '将你电脑上的代码放到互联网上，让所有人都能看到。' },
        bullets: [
          { en: 'From localhost to the World', zh: '从本地主机到全世界' },
          { en: 'Requires hosting servers', zh: '需要托管服务器' },
          { en: 'Cloudflare Pages makes it easy', zh: 'Cloudflare Pages 让这一切变得简单' }
        ]
      },
      {
        title: { en: 'Connecting to GitHub', zh: '连接到 GitHub' },
        desc: { en: 'Pages links directly to your GitHub repository.', zh: 'Pages 直接链接到你的 GitHub 代码仓库。' },
        bullets: [
          { en: 'Authorize Cloudflare', zh: '授权 Cloudflare' },
          { en: 'Select your repository', zh: '选择你的代码仓库' },
          { en: 'Set build commands', zh: '设置构建命令' }
        ]
      },
      {
        title: { en: 'Automated Builds (CI/CD)', zh: '自动构建 (CI/CD)' },
        desc: { en: 'Every time you push code to GitHub, Pages automatically builds and deploys it.', zh: '每次你将代码推送到 GitHub，Pages 都会自动构建并部署。' },
        bullets: [
          { en: 'Continuous Integration', zh: '持续集成' },
          { en: 'Continuous Deployment', zh: '持续部署' },
          { en: 'Zero manual work', zh: '零手动工作' }
        ]
      },
      {
        title: { en: 'Preview Deployments', zh: '预览部署' },
        desc: { en: 'When you create a branch, Pages generates a unique URL to test changes before going live.', zh: '当你创建分支时，Pages 会生成一个唯一的 URL，以便在上线前测试更改。' },
        bullets: [
          { en: 'Test safely', zh: '安全测试' },
          { en: 'Share with stakeholders', zh: '与利益相关者分享' },
          { en: 'Merge to deploy to production', zh: '合并以部署到生产环境' }
        ]
      },
      {
        title: { en: 'Rollbacks', zh: '版本回滚' },
        desc: { en: 'If a bad deployment goes live, you can instantly revert to a previous version.', zh: '如果发布了错误的部署，你可以立即恢复到以前的版本。' },
        bullets: [
          { en: 'One-click restore', zh: '一键恢复' },
          { en: 'Zero downtime', zh: '零停机时间' },
          { en: 'Peace of mind', zh: '高枕无忧' }
        ]
      },
      {
        title: { en: 'Custom Domains & SSL', zh: '自定义域名与 SSL' },
        desc: { en: 'Add your own domain name (e.g., myapp.com) with automatic security.', zh: '添加你自己的域名（例如 myapp.com）并自动配置安全证书。' },
        bullets: [
          { en: 'Free SSL certificates', zh: '免费 SSL 证书' },
          { en: 'Global CDN caching', zh: '全球 CDN 缓存' },
          { en: 'Professional branding', zh: '专业的品牌形象' }
        ]
      }
    ]
  },
  {
    id: 'example',
    title: { en: 'Real Example', zh: '实战案例' },
    iconName: 'PlayCircle',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    slides: [
      {
        title: { en: 'Building a To-Do App', zh: '构建待办事项应用' },
        desc: { en: 'Let\'s walk through building a full-stack app using Vibe Coding.', zh: '让我们通过 Vibe 编程来演练构建一个全栈应用。' },
        bullets: [
          { en: 'Goal: A working task manager', zh: '目标：一个可用的任务管理器' },
          { en: 'Stack: React, Tailwind, Supabase', zh: '技术栈：React, Tailwind, Supabase' },
          { en: 'Tool: Trae IDE', zh: '工具：Trae IDE' }
        ]
      },
      {
        title: { en: '1. Prompting the UI', zh: '1. 提示生成 UI' },
        desc: { en: 'We start by asking the AI to build the visual interface.', zh: '我们首先要求 AI 构建视觉界面。' },
        bullets: [
          { en: '"Create a modern To-Do list UI"', zh: '"创建一个现代的待办事项 UI"' },
          { en: '"Use Tailwind for styling"', zh: '"使用 Tailwind 进行样式设计"' },
          { en: 'AI generates App.tsx', zh: 'AI 生成 App.tsx' }
        ]
      },
      {
        title: { en: '2. Setting up the Database', zh: '2. 设置数据库' },
        desc: { en: 'Next, we use MCP to let the AI create the database table.', zh: '接下来，我们使用 MCP 让 AI 创建数据库表。' },
        bullets: [
          { en: '"Connect to Supabase"', zh: '"连接到 Supabase"' },
          { en: '"Create a \'todos\' table"', zh: '"创建一个 \'todos\' 表"' },
          { en: 'AI executes SQL commands', zh: 'AI 执行 SQL 命令' }
        ]
      },
      {
        title: { en: '3. Wiring it Together', zh: '3. 连接逻辑' },
        desc: { en: 'We ask the AI to connect the UI buttons to the database.', zh: '我们要求 AI 将 UI 按钮连接到数据库。' },
        bullets: [
          { en: '"Make the Add button save to DB"', zh: '"让添加按钮保存到数据库"' },
          { en: '"Fetch tasks on load"', zh: '"加载时获取任务"' },
          { en: 'AI writes the fetch logic', zh: 'AI 编写数据获取逻辑' }
        ]
      },
      {
        title: { en: '4. Adding Authentication', zh: '4. 添加身份验证' },
        desc: { en: 'Securing the app so users only see their own tasks.', zh: '保护应用安全，让用户只能看到自己的任务。' },
        bullets: [
          { en: '"Add Google Login"', zh: '"添加 Google 登录"' },
          { en: '"Enable Row Level Security"', zh: '"启用行级安全策略"' },
          { en: 'AI configures Supabase Auth', zh: 'AI 配置 Supabase Auth' }
        ]
      },
      {
        title: { en: '5. Deploying to the World', zh: '5. 部署到全世界' },
        desc: { en: 'Finally, we push the code to GitHub and let Pages handle the rest.', zh: '最后，我们将代码推送到 GitHub，让 Pages 处理剩下的事情。' },
        bullets: [
          { en: 'git push origin main', zh: 'git push origin main' },
          { en: 'Cloudflare Pages builds it', zh: 'Cloudflare Pages 进行构建' },
          { en: 'App is live at mytodo.pages.dev!', zh: '应用在 mytodo.pages.dev 上线！' }
        ]
      }
    ]
  }
];
