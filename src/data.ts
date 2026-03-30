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
        desc: { en: 'Vibe coding is a revolutionary approach where you describe what you want in plain English (or any language), and AI writes the code for you. No more memorizing syntax, debugging semicolons, or spending hours on Stack Overflow.', zh: 'Vibe 编程是一种革命性的方法，你用自然语言描述你想要什么，AI 就会为你编写代码。不再需要死记硬背语法、调试分号，或在 Stack Overflow 上花费数小时。' },
        bullets: [
          { en: 'Talk to AI to build apps - just describe your vision', zh: '与 AI 对话来构建应用 - 只需描述你的愿景' },
          { en: 'No syntax memorization - focus on ideas, not implementation', zh: '无需死记硬背语法 - 专注于想法而非实现' },
          { en: 'Accessible to everyone - designers, PMs, founders can all build', zh: '人人皆可编程 - 设计师、产品经理、创始人都能构建' }
        ]
      },
      {
        title: { en: 'The Shift in Focus', zh: '焦点的转变' },
        desc: { en: 'Traditional coding requires you to think about "how to write it" - the syntax, the algorithms, the patterns. Vibe coding shifts your focus to "what to build" - the user experience, the business logic, the creative vision.', zh: '传统编程要求你思考"如何编写"——语法、算法、模式。Vibe 编程将你的焦点转移到"构建什么"——用户体验、业务逻辑、创意愿景。' },
        bullets: [
          { en: 'Focus on User Experience (UX) - design intuitive interfaces', zh: '专注于用户体验 (UX) - 设计直观的界面' },
          { en: 'Focus on Business Logic - solve real problems', zh: '专注于业务逻辑 - 解决实际问题' },
          { en: 'AI handles the boilerplate - repetitive code is auto-generated', zh: 'AI 处理繁琐的基础代码 - 重复代码自动生成' }
        ]
      },
      {
        title: { en: 'Speed & Efficiency', zh: '速度与效率' },
        desc: { en: 'What used to take days or weeks can now be accomplished in hours. AI can generate entire components, set up databases, and even deploy your application - all from natural language instructions.', zh: '过去需要几天或几周才能完成的工作，现在可以在几小时内完成。AI 可以生成完整的组件、设置数据库，甚至部署你的应用程序——全部通过自然语言指令。' },
        bullets: [
          { en: 'Instant component generation - UI appears in seconds', zh: '即时生成组件 - UI 在几秒钟内出现' },
          { en: 'Rapid prototyping - test ideas before investing heavily', zh: '快速原型设计 - 在大量投入之前测试想法' },
          { en: 'Fewer manual bugs - AI writes consistent, tested code', zh: '减少手动编写带来的 Bug - AI 编写一致、经过测试的代码' }
        ]
      },
      {
        title: { en: 'The Mindset', zh: '思维方式' },
        desc: { en: 'Think of yourself as a Director rather than an Actor. You provide the vision, give clear instructions, review the output, and iterate. The AI is your skilled crew that executes your creative direction.', zh: '把自己想象成导演而不是演员。你提供愿景，给出清晰的指令，审查输出，并进行迭代。AI 是你执行创意方向的熟练团队。' },
        bullets: [
          { en: 'Give clear instructions - be specific about what you want', zh: '给出清晰的指令 - 具体说明你想要什么' },
          { en: 'Review the output - always verify AI-generated code works', zh: '审查输出结果 - 始终验证 AI 生成的代码是否有效' },
          { en: 'Iterate and refine - improve through feedback loops', zh: '迭代与完善 - 通过反馈循环不断改进' }
        ]
      },
      {
        title: { en: 'The Vibe', zh: '所谓的 "Vibe"' },
        desc: { en: 'The "vibe" is about the feeling of flow when creating. It\'s the joy of building without friction, the intuition of expressing ideas naturally, and the creative freedom to explore without technical barriers.', zh: '"Vibe" 是关于创造时的心流感。它是无摩擦构建的乐趣，自然表达想法的直觉，以及在没有技术障碍的情况下探索的创作自由。' },
        bullets: [
          { en: 'Creative freedom - express ideas without technical limits', zh: '创作自由 - 在没有技术限制的情况下表达想法' },
          { en: 'Less frustration - no more fighting with syntax errors', zh: '减少挫败感 - 不再与语法错误作斗争' },
          { en: 'Pure problem solving - focus on what matters most', zh: '纯粹的解决问题 - 专注于最重要的事情' }
        ]
      },
      {
        title: { en: 'Who is this for?', zh: '这适合谁？' },
        desc: { en: 'Vibe coding democratizes software creation. Designers can build real UIs, Product Managers can create functional prototypes, and Founders can launch MVPs - all without traditional coding skills.', zh: 'Vibe 编程让软件创作民主化。设计师可以构建真实的 UI，产品经理可以创建功能性原型，创始人可以发布 MVP——所有这些都无需传统编程技能。' },
        bullets: [
          { en: 'Designers building real UIs - bring designs to life', zh: '设计师构建真实的 UI - 让设计栩栩如生' },
          { en: 'Product Managers prototyping - validate ideas quickly', zh: '产品经理制作原型 - 快速验证想法' },
          { en: 'Founders launching MVPs - test markets faster', zh: '创始人发布 MVP - 更快地测试市场' }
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
        desc: { en: 'Before talking to AI, spend time clarifying your vision. Sketch the UI mentally, list core features, and define your target audience. The clearer your idea, the better the AI can help you.', zh: '在与 AI 对话之前，花时间明确你的愿景。在脑海中勾勒 UI，列出核心功能，并定义目标受众。你的想法越清晰，AI 就越能帮助你。' },
        bullets: [
          { en: 'Sketch the UI mentally - visualize the user journey', zh: '在脑海中勾勒 UI - 可视化用户旅程' },
          { en: 'List core features - prioritize what matters most', zh: '列出核心功能 - 优先考虑最重要的' },
          { en: 'Define the target audience - know who you\'re building for', zh: '明确目标受众 - 知道你在为谁构建' }
        ]
      },
      {
        title: { en: 'Step 2: Prompt', zh: '第二步：提示词' },
        desc: { en: 'Transform your idea into a clear, detailed prompt. Be specific about layout, mention colors and "vibes", and describe expected behaviors. Think of it as writing a detailed spec for a developer.', zh: '将你的想法转化为清晰、详细的提示词。具体说明布局，提及颜色和"感觉"，并描述预期的行为。把它想象成给开发者写详细的规格说明。' },
        bullets: [
          { en: 'Be specific about layout - describe component placement', zh: '具体说明布局 - 描述组件位置' },
          { en: 'Mention colors and "vibes" - set the aesthetic direction', zh: '提及颜色和"感觉" - 设定美学方向' },
          { en: 'State the expected behavior - define interactions clearly', zh: '说明预期的交互行为 - 清晰定义交互方式' }
        ]
      },
      {
        title: { en: 'Step 3: Generate', zh: '第三步：生成' },
        desc: { en: 'Watch as the AI processes your prompt and writes code in real-time. It handles imports, setup, and boilerplate automatically. You\'ll see the code appear line by line, creating your application.', zh: '看着 AI 实时处理你的提示词并编写代码。它自动处理导入、设置和样板代码。你会看到代码逐行出现，创建你的应用程序。' },
        bullets: [
          { en: 'Watch the code appear - see your idea come to life', zh: '看着代码自动生成 - 看到你的想法变为现实' },
          { en: 'AI handles imports & setup - no manual configuration', zh: 'AI 处理依赖导入和设置 - 无需手动配置' },
          { en: 'Wait for completion - let AI finish before testing', zh: '等待生成完成 - 让 AI 完成后再测试' }
        ]
      },
      {
        title: { en: 'Step 4: Review', zh: '第四步：审查' },
        desc: { en: 'Test the generated application thoroughly. Click through the UI, check responsive design on different screen sizes, and identify missing features or unexpected behaviors. This is your quality control step.', zh: '彻底测试生成的应用程序。点击测试 UI，检查不同屏幕尺寸的响应式设计，并找出缺失的功能或意外行为。这是你的质量控制步骤。' },
        bullets: [
          { en: 'Click through the UI - test all interactions', zh: '点击测试 UI - 测试所有交互' },
          { en: 'Check for responsive design - test on mobile and desktop', zh: '检查响应式设计 - 在移动端和桌面端测试' },
          { en: 'Identify missing features - note what needs improvement', zh: '找出缺失的功能 - 记录需要改进的地方' }
        ]
      },
      {
        title: { en: 'Step 5: Iterate', zh: '第五步：迭代' },
        desc: { en: 'Tell the AI what to fix or add. Use natural language: "Make the button bigger", "Fix the alignment issue", "Add a dark mode toggle". Each iteration refines your application toward perfection.', zh: '告诉 AI 需要修复或添加什么。使用自然语言："把按钮变大"、"修复对齐问题"、"添加深色模式切换"。每次迭代都会让你的应用程序更接近完美。' },
        bullets: [
          { en: '"Make the button bigger" - simple adjustments work', zh: '"把按钮变大" - 简单的调整即可' },
          { en: '"Fix the alignment issue" - describe what you see', zh: '"修复对齐问题" - 描述你看到的问题' },
          { en: '"Add a dark mode toggle" - request new features', zh: '"添加深色模式切换" - 请求新功能' }
        ]
      },
      {
        title: { en: 'Step 6: Debugging', zh: '第六步：调试' },
        desc: { en: 'When errors occur, copy the error message and paste it back to the AI. Ask "Why is this failing?" and let AI analyze the stack trace. AI can often identify and fix bugs faster than manual debugging.', zh: '当出现错误时，复制错误信息并粘贴回 AI。询问"为什么会失败？"让 AI 分析堆栈跟踪。AI 通常可以比手动调试更快地识别和修复 Bug。' },
        bullets: [
          { en: 'Copy-paste error logs - give AI the full context', zh: '复制粘贴错误日志 - 给 AI 完整的上下文' },
          { en: 'Ask "Why is this failing?" - let AI explain the issue', zh: '询问"为什么会失败？" - 让 AI 解释问题' },
          { en: 'Let AI analyze the stack trace - faster than manual debugging', zh: '让 AI 分析堆栈跟踪 - 比手动调试更快' }
        ]
      },
      {
        title: { en: 'Step 7: Ship', zh: '第七步：发布' },
        desc: { en: 'Deploy your application to the internet. Push your code to GitHub, connect to a hosting service like Cloudflare Pages, and share the URL with the world. Your idea is now live!', zh: '将你的应用部署到互联网上。将代码推送到 GitHub，连接到 Cloudflare Pages 等托管服务，并与世界分享 URL。你的想法现在上线了！' },
        bullets: [
          { en: 'Push to GitHub - version control your code', zh: '推送到 GitHub - 对代码进行版本控制' },
          { en: 'Connect to hosting - use Cloudflare Pages or similar', zh: '连接到托管服务 - 使用 Cloudflare Pages 或类似服务' },
          { en: 'Share the URL - your app is now accessible worldwide', zh: '分享网址 - 你的应用现在全球可访问' }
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
        desc: { en: 'GitHub is cloud storage for your code - like Google Drive for developers. It stores your project files, tracks every change you make, and makes your code accessible from anywhere in the world.', zh: 'GitHub 是代码的云存储——就像开发者的 Google Drive。它存储你的项目文件，追踪你做的每一次更改，并让你的代码可以从世界任何地方访问。' },
        bullets: [
          { en: 'Stores your project files - code, assets, documentation', zh: '存储你的项目文件 - 代码、资源、文档' },
          { en: 'Tracks every change - complete history of your project', zh: '追踪每一次更改 - 完整的项目历史' },
          { en: 'Accessible from anywhere - work from any device', zh: '随时随地访问 - 在任何设备上工作' }
        ]
      },
      {
        title: { en: 'Repositories (Repos)', zh: '代码仓库 (Repos)' },
        desc: { en: 'A repository is a folder for a single project. It contains all your code, assets, and documentation. Repos can be public (visible to everyone) or private (only you and collaborators can see).', zh: '代码仓库就是单个项目的文件夹。它包含你所有的代码、资源和文档。仓库可以是公开的（所有人可见）或私有的（只有你和合作者可以看到）。' },
        bullets: [
          { en: 'Contains code & assets - everything your project needs', zh: '包含代码和资源文件 - 你的项目所需的一切' },
          { en: 'Public or Private - control who can see your code', zh: '公开或私有 - 控制谁可以看到你的代码' },
          { en: 'Has a README file - explain what your project does', zh: '包含 README 说明文件 - 解释你的项目做什么' }
        ]
      },
      {
        title: { en: 'Commits (Save Points)', zh: '提交 (Commits)' },
        desc: { en: 'A commit is a snapshot of your code at a specific moment - like a save point in a video game. Each commit has a descriptive message explaining what changed, allowing you to roll back mistakes.', zh: '提交是代码在特定时刻的快照——就像电子游戏中的存档点。每个提交都有一个描述性信息，解释发生了什么变化，允许你回滚错误。' },
        bullets: [
          { en: 'Like a video game save state - return to any point', zh: '就像电子游戏的存档 - 可以返回任何时间点' },
          { en: 'Includes a descriptive message - explain what changed', zh: '包含描述性信息 - 解释发生了什么变化' },
          { en: 'Allows rolling back mistakes - undo problematic changes', zh: '允许回滚错误 - 撤销有问题的更改' }
        ]
      },
      {
        title: { en: 'Branches', zh: '分支 (Branches)' },
        desc: { en: 'Branches let you create parallel versions of your code. The "main" branch is your production code. Feature branches let you experiment safely without affecting the main code until you\'re ready to merge.', zh: '分支让你创建代码的平行版本。"main" 分支是你的生产代码。功能分支让你安全地实验，直到准备好合并才影响主代码。' },
        bullets: [
          { en: 'Main branch = Production - your live, stable code', zh: 'Main 分支 = 生产环境 - 你的实时、稳定代码' },
          { en: 'Feature branches = Experiments - try new ideas safely', zh: 'Feature 分支 = 实验环境 - 安全地尝试新想法' },
          { en: 'Merge when ready - combine changes into main', zh: '准备好后合并 - 将更改合并到主分支' }
        ]
      },
      {
        title: { en: 'Pull Requests (PRs)', zh: '拉取请求 (PR)' },
        desc: { en: 'A Pull Request is a formal proposal to merge your branch into the main code. It allows for code review, discussion, and automated testing before changes become permanent.', zh: '拉取请求是将你的分支合并到主代码的正式提案。它允许在更改成为永久之前进行代码审查、讨论和自动化测试。' },
        bullets: [
          { en: 'Review code before merging - catch issues early', zh: '合并前审查代码 - 尽早发现问题' },
          { en: 'Discuss changes - collaborate with your team', zh: '讨论更改 - 与团队协作' },
          { en: 'Run automated tests - ensure code quality', zh: '运行自动化测试 - 确保代码质量' }
        ]
      },
      {
        title: { en: 'Merge Conflicts', zh: '合并冲突' },
        desc: { en: 'Merge conflicts happen when two people edit the same lines differently. Git pauses the merge and asks you to choose which code to keep. AI can help resolve these conflicts automatically.', zh: '当两个人以不同方式编辑同一行代码时，就会发生合并冲突。Git 会暂停合并，让你选择保留哪些代码。AI 可以帮助自动解决这些冲突。' },
        bullets: [
          { en: 'Git pauses the merge - requires human decision', zh: 'Git 暂停合并 - 需要人工决策' },
          { en: 'You choose which code to keep - resolve manually or with AI', zh: '你选择保留哪些代码 - 手动或用 AI 解决' },
          { en: 'AI can help resolve them - describe what you want', zh: 'AI 可以帮助解决冲突 - 描述你想要什么' }
        ]
      },
      {
        title: { en: 'Collaboration', zh: '团队协作' },
        desc: { en: 'GitHub enables multiple people (or AIs) to work on the same codebase. Forks let you copy others\' projects, Issues track bugs and features, and the Open Source community shares code freely.', zh: 'GitHub 让多人（或 AI）在同一个代码库上工作。Forks 让你复制他人的项目，Issues 追踪 Bug 和功能，开源社区自由分享代码。' },
        bullets: [
          { en: 'Forks & Clones - copy and modify others\' projects', zh: '复刻 (Forks) & 克隆 (Clones) - 复制和修改他人的项目' },
          { en: 'Issues & Discussions - track bugs and plan features', zh: '问题追踪 & 讨论 - 追踪 Bug 和规划功能' },
          { en: 'Open Source community - contribute to global projects', zh: '开源社区 - 为全球项目做贡献' }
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
        desc: { en: 'The backend is the invisible engine that powers your app. While the frontend is what users see and interact with, the backend stores data, handles security, and processes business logic behind the scenes.', zh: '后端是驱动你的应用的隐形引擎。前端是用户看到和交互的内容，而后端在幕后存储数据、处理安全和执行业务逻辑。' },
        bullets: [
          { en: 'Frontend = What you see - the UI and interactions', zh: '前端 = 你看到的 - UI 和交互' },
          { en: 'Backend = Where data lives - databases and servers', zh: '后端 = 数据存放处 - 数据库和服务器' },
          { en: 'Supabase provides the backend - no server management needed', zh: 'Supabase 提供后端服务 - 无需管理服务器' }
        ]
      },
      {
        title: { en: 'PostgreSQL Database', zh: 'PostgreSQL 数据库' },
        desc: { en: 'Supabase uses PostgreSQL, a powerful relational database. Data is organized in tables (like Excel spreadsheets) with rows and columns. It\'s highly scalable and used by major companies worldwide.', zh: 'Supabase 使用 PostgreSQL，一个强大的关系型数据库。数据以表格形式组织（类似 Excel 电子表格），有行和列。它高度可扩展，被全球主要公司使用。' },
        bullets: [
          { en: 'Organized in Tables (like Excel) - structured data storage', zh: '以表格形式组织（类似 Excel）- 结构化数据存储' },
          { en: 'Rows and Columns - each row is a record, columns are fields', zh: '行和列 - 每行是一条记录，列是字段' },
          { en: 'Highly scalable - grows with your application', zh: '高可扩展性 - 随你的应用一起增长' }
        ]
      },
      {
        title: { en: 'Authentication', zh: '身份验证 (Auth)' },
        desc: { en: 'Supabase Auth handles user sign-ups and logins securely. Support for email/password, social logins (Google, GitHub, Apple), and magic links (passwordless login via email).', zh: 'Supabase Auth 安全地处理用户注册和登录。支持邮箱/密码、社交登录（Google、GitHub、Apple）和魔法链接（通过邮箱无密码登录）。' },
        bullets: [
          { en: 'Email & Password - traditional login method', zh: '邮箱和密码 - 传统登录方式' },
          { en: 'Social Logins (Google, GitHub) - one-click sign in', zh: '社交登录 (Google, GitHub) - 一键登录' },
          { en: 'Magic Links - passwordless login via email', zh: '魔法链接 (无密码) - 通过邮箱无密码登录' }
        ]
      },
      {
        title: { en: 'Row Level Security (RLS)', zh: '行级安全策略 (RLS)' },
        desc: { en: 'RLS creates strict rules about who can read or write specific data rows. Users can only see their own data, protecting against unauthorized access. Written in SQL, enforced at the database level.', zh: 'RLS 创建严格的规则，定义谁可以读取或写入特定的数据行。用户只能看到自己的数据，防止未经授权的访问。使用 SQL 编写，在数据库级别强制执行。' },
        bullets: [
          { en: 'Users only see their own data - privacy by default', zh: '用户只能看到自己的数据 - 默认隐私保护' },
          { en: 'Protects against unauthorized access - security at database level', zh: '防止未经授权的访问 - 数据库级别的安全' },
          { en: 'Written in SQL - flexible and powerful rules', zh: '使用 SQL 编写 - 灵活而强大的规则' }
        ]
      },
      {
        title: { en: 'Storage', zh: '文件存储' },
        desc: { en: 'Supabase Storage handles large files like images, videos, and documents. Files are organized in "buckets" and can be public or private. CDN ensures fast delivery worldwide.', zh: 'Supabase Storage 处理大文件，如图片、视频和文档。文件以"存储桶"组织，可以是公开或私有的。CDN 确保全球快速交付。' },
        bullets: [
          { en: 'Organized in Buckets - group related files together', zh: '以存储桶 (Buckets) 组织 - 将相关文件分组' },
          { en: 'Public or Private access - control file visibility', zh: '公开或私有访问 - 控制文件可见性' },
          { en: 'CDN for fast delivery - files load quickly worldwide', zh: 'CDN 加速分发 - 全球快速加载文件' }
        ]
      },
      {
        title: { en: 'Realtime', zh: '实时更新' },
        desc: { en: 'Supabase Realtime updates the UI instantly when data changes in the database. Perfect for live chat, multiplayer cursors, real-time notifications, and collaborative applications.', zh: '当数据库中的数据发生变化时，Supabase Realtime 会立即更新 UI。非常适合实时聊天、多人协作光标、实时通知和协作应用程序。' },
        bullets: [
          { en: 'Live chat messages - see messages instantly', zh: '实时聊天消息 - 即时看到消息' },
          { en: 'Multiplayer cursors - see where others are working', zh: '多人协作光标 - 看到其他人在哪里工作' },
          { en: 'Live notifications - alert users in real-time', zh: '实时通知 - 实时提醒用户' }
        ]
      },
      {
        title: { en: 'Edge Functions', zh: '边缘函数' },
        desc: { en: 'Edge Functions let you run custom backend code globally without managing servers. Process payments with Stripe, send emails, integrate with third-party APIs - all at the edge, close to your users.', zh: '边缘函数让你在全球范围内运行自定义后端代码，无需管理服务器。使用 Stripe 处理支付、发送电子邮件、与第三方 API 集成——全部在边缘，靠近你的用户。' },
        bullets: [
          { en: 'Process payments (Stripe) - handle transactions securely', zh: '处理支付 (Stripe) - 安全处理交易' },
          { en: 'Send emails - notifications and confirmations', zh: '发送电子邮件 - 通知和确认' },
          { en: 'Integrate with third-party APIs - connect any service', zh: '与第三方 API 集成 - 连接任何服务' }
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
        desc: { en: 'An IDE (Integrated Development Environment) is the software where code is written. It includes a file explorer to navigate your project, a code editor to write code, and a terminal to run commands.', zh: 'IDE（集成开发环境）是编写代码的软件。它包括用于导航项目的文件资源管理器、用于编写代码的代码编辑器，以及用于运行命令的终端。' },
        bullets: [
          { en: 'File explorer - navigate your project structure', zh: '文件资源管理器 - 导航项目结构' },
          { en: 'Code editor - write and edit code with syntax highlighting', zh: '代码编辑器 - 编写和编辑代码，带语法高亮' },
          { en: 'Built-in terminal - run commands without leaving the IDE', zh: '内置终端 - 无需离开 IDE 即可运行命令' }
        ]
      },
      {
        title: { en: 'AI-Native IDEs', zh: 'AI 原生 IDE' },
        desc: { en: 'Tools like Trae, Cursor, and Windsurf have AI built into their core. Unlike plugins, these IDEs understand your entire project, can edit multiple files simultaneously, and maintain context across conversations.', zh: '像 Trae、Cursor 和 Windsurf 这样的工具，核心内置了 AI。与插件不同，这些 IDE 理解你的整个项目，可以同时编辑多个文件，并在对话中保持上下文。' },
        bullets: [
          { en: 'Not just a plugin - AI is deeply integrated', zh: '不仅仅是一个插件 - AI 深度集成' },
          { en: 'Understands your whole project - context-aware assistance', zh: '理解你的整个项目 - 上下文感知的协助' },
          { en: 'Can edit multiple files at once - coordinated changes', zh: '可以同时编辑多个文件 - 协调的更改' }
        ]
      },
      {
        title: { en: 'The Chat Interface', zh: '聊天界面' },
        desc: { en: 'Talk to the AI directly inside your editor. Ask questions about your code, request new features, or debug issues. The AI can read your files and apply changes directly to your codebase.', zh: '直接在编辑器内与 AI 对话。询问关于代码的问题，请求新功能，或调试问题。AI 可以读取你的文件并直接将更改应用到你的代码库。' },
        bullets: [
          { en: 'Ask questions about code - get explanations instantly', zh: '询问关于代码的问题 - 即时获得解释' },
          { en: 'Request new features - describe what you want built', zh: '请求新功能 - 描述你想要构建什么' },
          { en: 'AI applies changes directly - no copy-paste needed', zh: 'AI 直接应用更改 - 无需复制粘贴' }
        ]
      },
      {
        title: { en: 'Inline Suggestions', zh: '内联建议' },
        desc: { en: 'As you type, AI predicts what you want to do next and shows "ghost text" suggestions. Press Tab to accept, or keep typing to ignore. This speeds up manual edits significantly.', zh: '当你输入时，AI 预测你下一步想做什么，并显示"幽灵文本"建议。按 Tab 键接受，或继续输入忽略。这显著加快了手动编辑速度。' },
        bullets: [
          { en: 'Ghost text appears - gray suggestions ahead of cursor', zh: '出现幽灵文本 (Ghost text) - 光标前的灰色建议' },
          { en: 'Press Tab to accept - insert the suggestion instantly', zh: '按 Tab 键接受 - 即时插入建议' },
          { en: 'Speeds up manual edits - write code faster', zh: '加速手动编辑 - 更快地编写代码' }
        ]
      },
      {
        title: { en: 'Codebase Context', zh: '代码库上下文' },
        desc: { en: 'The AI reads all your files to understand how they connect. No need to copy-paste code for context. It can find bugs across files, maintain consistent style, and understand your architecture.', zh: 'AI 读取你所有的文件以理解它们是如何连接的。无需复制粘贴代码来提供上下文。它可以跨文件查找 Bug，保持一致的代码风格，并理解你的架构。' },
        bullets: [
          { en: 'No need to copy-paste code - AI reads files automatically', zh: '无需复制粘贴代码 - AI 自动读取文件' },
          { en: 'Finds bugs across files - understands dependencies', zh: '跨文件查找 Bug - 理解依赖关系' },
          { en: 'Maintains consistent style - follows your conventions', zh: '保持一致的代码风格 - 遵循你的约定' }
        ]
      },
      {
        title: { en: 'Builder Mode', zh: '构建者模式' },
        desc: { en: 'Give the AI a high-level goal, and it executes multiple steps autonomously. It creates files, installs dependencies, runs terminal commands, and iterates until the task is complete.', zh: '给 AI 一个高层次的目标，它会自动执行多个步骤。它创建文件、安装依赖项、运行终端命令，并迭代直到任务完成。' },
        bullets: [
          { en: 'Creates files automatically - no manual file creation', zh: '自动创建文件 - 无需手动创建文件' },
          { en: 'Installs dependencies - handles npm install for you', zh: '安装依赖项 - 为你处理 npm install' },
          { en: 'Runs terminal commands - executes build and test scripts', zh: '运行终端命令 - 执行构建和测试脚本' }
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
        desc: { en: 'MCP (Model Context Protocol) is an open standard that connects AI to external tools and data sources. It gives AI "hands and eyes" - the ability to read files, query databases, and interact with APIs.', zh: 'MCP（模型上下文协议）是一个开放标准，将 AI 连接到外部工具和数据源。它赋予 AI "手和眼"——读取文件、查询数据库和与 API 交互的能力。' },
        bullets: [
          { en: 'Gives AI "hands and eyes" - interact with the real world', zh: '赋予 AI "手和眼" - 与现实世界交互' },
          { en: 'Standardized API - consistent interface across tools', zh: '标准化的 API - 跨工具的一致接口' },
          { en: 'Highly extensible - add new capabilities easily', zh: '高度可扩展 - 轻松添加新功能' }
        ]
      },
      {
        title: { en: 'Useful MCP: Figma', zh: '实用 MCP：Figma' },
        desc: { en: 'The Figma MCP connects AI directly to your design files. Extract colors, typography, spacing, and layout structure. Generate code that matches your designs pixel-perfectly.', zh: 'Figma MCP 将 AI 直接连接到你的设计文件。提取颜色、排版、间距和布局结构。生成与你的设计完美匹配的代码。' },
        bullets: [
          { en: 'Extract colors & typography - get design tokens', zh: '提取颜色和排版 - 获取设计令牌' },
          { en: 'Understand layout structure - know component hierarchy', zh: '理解布局结构 - 了解组件层次' },
          { en: 'Generate code from designs - design-to-code workflow', zh: '从设计生成代码 - 设计到代码的工作流' }
        ]
      },
      {
        title: { en: 'Useful MCP: GitHub', zh: '实用 MCP：GitHub' },
        desc: { en: 'The GitHub MCP allows AI to interact with your repositories and workflows. Create issues, manage pull requests, search across codebases, and review code changes - all through natural language.', zh: 'GitHub MCP 允许 AI 与你的仓库和工作流进行交互。创建 Issue、管理 Pull Request、跨代码库搜索和审查代码更改——全部通过自然语言。' },
        bullets: [
          { en: 'Manage PRs and Issues - create, update, close', zh: '管理 PR 和 Issue - 创建、更新、关闭' },
          { en: 'Search across repositories - find code anywhere', zh: '跨仓库搜索 - 在任何地方找到代码' },
          { en: 'Review code changes - understand diffs and suggest fixes', zh: '审查代码更改 - 理解差异并建议修复' }
        ]
      },
      {
        title: { en: 'Useful MCP: Postgres', zh: '实用 MCP：Postgres' },
        desc: { en: 'The Postgres MCP enables AI to query and analyze your database directly. Run SQL queries, inspect table schemas, analyze data trends, and even suggest optimizations.', zh: 'Postgres MCP 使 AI 能够直接查询和分析你的数据库。运行 SQL 查询、检查表结构、分析数据趋势，甚至建议优化。' },
        bullets: [
          { en: 'Run SQL queries - ask questions in natural language', zh: '运行 SQL 查询 - 用自然语言提问' },
          { en: 'Inspect table schemas - understand your data structure', zh: '检查表结构 - 理解你的数据结构' },
          { en: 'Analyze data trends - get insights from your data', zh: '分析数据趋势 - 从数据中获取洞察' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: frontend-design', zh: 'Claude Code 技能：frontend-design' },
        desc: { en: 'A specialized skill for creating beautiful, accessible, and responsive UIs. Generates Tailwind CSS, implements modern design patterns, and ensures mobile responsiveness automatically.', zh: '专门用于创建美观、无障碍和响应式 UI 的技能。生成 Tailwind CSS，实现现代设计模式，并自动确保移动端响应式。' },
        bullets: [
          { en: 'Generates Tailwind CSS - utility-first styling', zh: '生成 Tailwind CSS - 实用优先的样式' },
          { en: 'Implements modern design patterns - current best practices', zh: '实现现代设计模式 - 当前的最佳实践' },
          { en: 'Ensures mobile responsiveness - works on all devices', zh: '确保移动端响应式 - 在所有设备上工作' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: docx', zh: 'Claude Code 技能：docx' },
        desc: { en: 'Allows Claude to read, create, and edit Microsoft Word documents directly. Extract text from .docx files, generate reports and documentation, and format text automatically.', zh: '允许 Claude 直接读取、创建和编辑 Microsoft Word 文档。从 .docx 文件提取文本，生成报告和文档，并自动格式化文本。' },
        bullets: [
          { en: 'Extract text from .docx files - read Word documents', zh: '从 .docx 文件提取文本 - 读取 Word 文档' },
          { en: 'Generate reports and documentation - create professional docs', zh: '生成报告和文档 - 创建专业文档' },
          { en: 'Format text automatically - consistent styling', zh: '自动格式化文本 - 一致的样式' }
        ]
      },
      {
        title: { en: 'Claude Code Skill: create', zh: 'Claude Code 技能：create' },
        desc: { en: 'A meta-skill that helps create new skills. Define capabilities, write instructions, and extend Claude\'s abilities with custom workflows and tool integrations.', zh: '一个帮助创建新技能的元技能。定义功能、编写指令，并通过自定义工作流和工具集成扩展 Claude 的能力。' },
        bullets: [
          { en: 'Define new capabilities - specify what the skill does', zh: '定义新功能 - 指定技能做什么' },
          { en: 'Write instructions - teach Claude new workflows', zh: '编写指令 - 教 Claude 新的工作流' },
          { en: 'Extend Claude\'s abilities - customize for your needs', zh: '扩展 Claude 的能力 - 为你的需求定制' }
        ]
      }
    ]
  },
  {
    id: 'llm',
    title: { en: 'LLMs: The Brain', zh: 'LLM：大脑' },
    iconName: 'BrainCircuit',
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-500/10',
    slides: [
      {
        title: { en: 'What is an LLM?', zh: '什么是 LLM？' },
        desc: { en: 'LLM (Large Language Model) is AI trained on vast amounts of text to understand and generate human-like language. Models like Claude, GPT-4, and Gemini power the vibe coding experience.', zh: 'LLM（大型语言模型）是在大量文本上训练的 AI，用于理解和生成类似人类的语言。像 Claude、GPT-4 和 Gemini 这样的模型驱动着 Vibe 编程体验。' },
        bullets: [
          { en: 'Trained on billions of words - vast knowledge base', zh: '在数十亿词上训练 - 广泛的知识库' },
          { en: 'Understands context - maintains conversation flow', zh: '理解上下文 - 保持对话流畅' },
          { en: 'Generates human-like text - natural communication', zh: '生成类似人类的文本 - 自然交流' }
        ]
      },
      {
        title: { en: 'Context Window', zh: '上下文窗口' },
        desc: { en: 'The context window is how much text the LLM can "remember" at once. Larger windows mean more code, more files, and longer conversations. Claude has a 200K token context window.', zh: '上下文窗口是 LLM 一次能"记住"的文本量。更大的窗口意味着更多的代码、更多的文件和更长的对话。Claude 有 200K token 的上下文窗口。' },
        bullets: [
          { en: 'How much the LLM can "see" - memory for conversation', zh: 'LLM 能"看到"多少 - 对话的记忆' },
          { en: 'Measured in tokens - roughly 4 characters per token', zh: '以 token 衡量 - 每个 token 约 4 个字符' },
          { en: 'Claude has 200K tokens - huge context for large projects', zh: 'Claude 有 200K token - 大型项目的巨大上下文' }
        ]
      },
      {
        title: { en: 'Temperature', zh: '温度 (Temperature)' },
        desc: { en: 'Temperature controls creativity vs consistency. Low temperature (0-0.3) is more deterministic and consistent. High temperature (0.7-1.0) is more creative and varied. Code generation usually uses low temperature.', zh: '温度控制创造力与一致性。低温度（0-0.3）更确定和一致。高温度（0.7-1.0）更有创造力和变化。代码生成通常使用低温度。' },
        bullets: [
          { en: 'Low = consistent outputs - same input, same output', zh: '低 = 一致的输出 - 相同输入，相同输出' },
          { en: 'High = creative outputs - more variation and surprises', zh: '高 = 创造性输出 - 更多变化和惊喜' },
          { en: 'Code uses low temperature - need reliable, correct code', zh: '代码使用低温度 - 需要可靠、正确的代码' }
        ]
      },
      {
        title: { en: 'System Prompts', zh: '系统提示词' },
        desc: { en: 'System prompts are instructions that set the AI\'s behavior and personality. They define the role, constraints, and style. In vibe coding, system prompts can make AI an expert in specific frameworks.', zh: '系统提示词是设置 AI 行为和个性的指令。它们定义角色、约束和风格。在 Vibe 编程中，系统提示词可以让 AI 成为特定框架的专家。' },
        bullets: [
          { en: 'Sets the AI\'s role - "You are a senior React developer"', zh: '设置 AI 的角色 - "你是一名高级 React 开发者"' },
          { en: 'Defines constraints - "Always use TypeScript"', zh: '定义约束 - "始终使用 TypeScript"' },
          { en: 'Establishes style - "Write clean, commented code"', zh: '确立风格 - "编写干净、有注释的代码"' }
        ]
      },
      {
        title: { en: 'Prompt Engineering', zh: '提示词工程' },
        desc: { en: 'The art of crafting effective prompts. Good prompts are specific, provide context, show examples, and break complex tasks into steps. This skill improves with practice.', zh: '编写有效提示词的艺术。好的提示词具体、提供上下文、展示示例，并将复杂任务分解为步骤。这项技能随着练习而提高。' },
        bullets: [
          { en: 'Be specific - vague prompts get vague results', zh: '具体明确 - 模糊的提示词得到模糊的结果' },
          { en: 'Provide context - explain the bigger picture', zh: '提供上下文 - 解释更大的图景' },
          { en: 'Show examples - demonstrate what you want', zh: '展示示例 - 演示你想要什么' }
        ]
      },
      {
        title: { en: 'Tokenization', zh: '分词 (Tokenization)' },
        desc: { en: 'Text is broken into "tokens" - chunks of characters. A token can be a word, part of a word, or punctuation. Understanding tokenization helps you estimate costs and context usage.', zh: '文本被分解成"token"——字符块。一个 token 可以是一个词、词的一部分或标点符号。理解分词有助于你估算成本和上下文使用量。' },
        bullets: [
          { en: 'Text broken into chunks - words become tokens', zh: '文本分解成块 - 词变成 token' },
          { en: '~4 characters per token - rough estimate', zh: '每个 token 约 4 个字符 - 粗略估计' },
          { en: 'Affects cost and context - more tokens = more cost', zh: '影响成本和上下文 - 更多 token = 更多成本' }
        ]
      },
      {
        title: { en: 'Choosing the Right Model', zh: '选择合适的模型' },
        desc: { en: 'Each model has unique strengths. Claude Sonnet 4.6 excels at coding with 1M context. Gemini 2.5 Pro dominates math/science benchmarks. GLM-5 and Kimi K2.5 are powerful open-source options with strong Chinese support.', zh: '每个模型都有独特的优势。Claude Sonnet 4.6 在编码方面表现出色，支持 100 万 token 上下文。Gemini 2.5 Pro 在数学/科学基准测试中领先。GLM-5 和 Kimi K2.5 是强大的开源选择，中文支持优秀。' },
        bullets: [
          { en: 'Claude Sonnet 4.6 - Best for coding, 1M context, computer use agent', zh: 'Claude Sonnet 4.6 - 编码最强，100 万上下文，计算机使用智能体' },
          { en: 'Gemini 2.5 Pro - Math/science leader, free tier, Google integration', zh: 'Gemini 2.5 Pro - 数学/科学领先，免费使用，Google 集成' },
          { en: 'GLM-5 (智谱) - Open source, 744B params, excellent Chinese support', zh: 'GLM-5 (智谱) - 开源，7440 亿参数，中文支持优秀' },
          { en: 'Kimi K2.5 (月之暗面) - Open source, 1T params, multimodal, strong agent', zh: 'Kimi K2.5 (月之暗面) - 开源，万亿参数，多模态，智能体能力强' }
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
        desc: { en: 'Traditional servers run in one location (e.g., US-East). Users far from that location experience lag. Servers can crash under heavy load and require manual scaling.', zh: '传统服务器在一个位置运行（例如美国东部）。距离该位置远的用户会感到延迟。服务器在高负载下可能崩溃，需要手动扩展。' },
        bullets: [
          { en: 'Centralized location - all traffic goes to one place', zh: '集中式位置 - 所有流量都到一个地方' },
          { en: 'High latency for global users - far users wait longer', zh: '全球用户延迟高 - 远的用户等待更久' },
          { en: 'Can crash under heavy load - limited capacity', zh: '高负载下可能崩溃 - 容量有限' }
        ]
      },
      {
        title: { en: 'Edge Computing', zh: '边缘计算' },
        desc: { en: 'Edge computing runs code in hundreds of data centers worldwide, right at the "edge" of the network. Code executes close to users, providing ultra-low latency globally.', zh: '边缘计算在全球数百个数据中心运行代码，就在网络的"边缘"。代码在靠近用户的地方执行，在全球范围内提供超低延迟。' },
        bullets: [
          { en: 'Runs close to the user - minimal network distance', zh: '靠近用户运行 - 最小的网络距离' },
          { en: 'Ultra-low latency - instant response times', zh: '超低延迟 - 即时响应时间' },
          { en: 'Highly distributed - no single point of failure', zh: '高度分布式 - 没有单点故障' }
        ]
      },
      {
        title: { en: 'Zero Cold Starts', zh: '零冷启动' },
        desc: { en: 'Unlike traditional serverless functions that need time to "warm up", Workers execute instantly. No waiting for servers to boot means better user experience.', zh: '与需要时间"预热"的传统无服务器函数不同，Workers 瞬间执行。无需等待服务器启动意味着更好的用户体验。' },
        bullets: [
          { en: 'No waiting for servers to boot - instant execution', zh: '无需等待服务器启动 - 即时执行' },
          { en: 'Instant response times - users never wait', zh: '即时响应时间 - 用户无需等待' },
          { en: 'Better user experience - snappy, responsive apps', zh: '更好的用户体验 - 敏捷、响应迅速的应用' }
        ]
      },
      {
        title: { en: 'Auto-Scaling', zh: '自动扩展' },
        desc: { en: 'Cloudflare Workers automatically handle traffic spikes without any configuration. From 1 user to 1 million, the infrastructure scales seamlessly. Pay only for what you use.', zh: 'Cloudflare Workers 自动处理流量激增，无需任何配置。从 1 个用户到 100 万用户，基础设施无缝扩展。按使用量付费。' },
        bullets: [
          { en: 'Handles 1 user or 1 million - scales automatically', zh: '处理 1 个用户或 100 万个用户 - 自动扩展' },
          { en: 'No load balancers to manage - infrastructure handled for you', zh: '无需管理负载均衡器 - 基础设施为你处理' },
          { en: 'Pay only for what you use - cost-effective scaling', zh: '按使用量付费 - 经济高效的扩展' }
        ]
      },
      {
        title: { en: 'KV Storage', zh: 'KV 存储' },
        desc: { en: 'KV (Key-Value) storage is distributed globally to the edge. Extremely fast reads make it perfect for caching, session data, and frequently accessed information.', zh: 'KV（键值）存储全球分布到边缘。极快的读取速度使其非常适合缓存、会话数据和频繁访问的信息。' },
        bullets: [
          { en: 'Extremely fast reads - milliseconds access time', zh: '极快的读取速度 - 毫秒级访问时间' },
          { en: 'Great for caching - store computed results', zh: '非常适合缓存 - 存储计算结果' },
          { en: 'Eventual consistency - data syncs globally', zh: '最终一致性 - 数据全球同步' }
        ]
      },
      {
        title: { en: 'Durable Objects', zh: 'Durable Objects (持久对象)' },
        desc: { en: 'Durable Objects provide strongly consistent storage and coordination for real-time applications. Perfect for WebSockets, multiplayer game state, chat rooms, and collaborative features.', zh: 'Durable Objects 为实时应用提供强一致性的存储和协调。非常适合 WebSockets、多人游戏状态、聊天室和协作功能。' },
        bullets: [
          { en: 'WebSockets support - real-time bidirectional communication', zh: '支持 WebSockets - 实时双向通信' },
          { en: 'Multiplayer game state - sync game data across players', zh: '多人游戏状态 - 在玩家间同步游戏数据' },
          { en: 'Chat rooms - real-time messaging infrastructure', zh: '聊天室 - 实时消息基础设施' }
        ]
      },
      {
        title: { en: 'Use Cases', zh: '应用场景' },
        desc: { en: 'Workers are ideal for API endpoints, AI model routing, database proxies, A/B testing, authentication, and any logic that needs to run fast and close to users.', zh: 'Workers 非常适合 API 接口、AI 模型路由、数据库代理、A/B 测试、身份验证，以及任何需要快速运行并靠近用户的逻辑。' },
        bullets: [
          { en: 'API endpoints - handle requests at the edge', zh: 'API 接口 - 在边缘处理请求' },
          { en: 'AI model routing - direct requests to the right model', zh: 'AI 模型路由 - 将请求定向到正确的模型' },
          { en: 'Database proxies - secure database access layer', zh: '数据库代理 - 安全的数据库访问层' }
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
        desc: { en: 'Deployment is taking the code from your computer and putting it on the internet for everyone to see. It transforms "localhost" into a publicly accessible URL.', zh: '部署是将你电脑上的代码放到互联网上，让所有人都能看到。它将"localhost"转换为公开可访问的 URL。' },
        bullets: [
          { en: 'From localhost to the World - share your creation', zh: '从本地主机到全世界 - 分享你的创作' },
          { en: 'Requires hosting servers - infrastructure to serve your app', zh: '需要托管服务器 - 提供应用服务的基础设施' },
          { en: 'Cloudflare Pages makes it easy - automated deployment', zh: 'Cloudflare Pages 让这一切变得简单 - 自动化部署' }
        ]
      },
      {
        title: { en: 'Connecting to GitHub', zh: '连接到 GitHub' },
        desc: { en: 'Pages links directly to your GitHub repository. Authorize Cloudflare, select your repository, and set build commands. Every push triggers automatic deployment.', zh: 'Pages 直接链接到你的 GitHub 代码仓库。授权 Cloudflare，选择你的仓库，并设置构建命令。每次推送都会触发自动部署。' },
        bullets: [
          { en: 'Authorize Cloudflare - grant access to your repos', zh: '授权 Cloudflare - 授予访问你的仓库的权限' },
          { en: 'Select your repository - choose which project to deploy', zh: '选择你的代码仓库 - 选择要部署的项目' },
          { en: 'Set build commands - tell Cloudflare how to build', zh: '设置构建命令 - 告诉 Cloudflare 如何构建' }
        ]
      },
      {
        title: { en: 'Automated Builds (CI/CD)', zh: '自动构建 (CI/CD)' },
        desc: { en: 'Every time you push code to GitHub, Pages automatically builds and deploys it. This is called CI/CD (Continuous Integration/Continuous Deployment) - zero manual work required.', zh: '每次你将代码推送到 GitHub，Pages 都会自动构建并部署。这叫做 CI/CD（持续集成/持续部署）——零手动工作。' },
        bullets: [
          { en: 'Continuous Integration - test and build on every push', zh: '持续集成 - 每次推送时测试和构建' },
          { en: 'Continuous Deployment - automatically deploy successful builds', zh: '持续部署 - 自动部署成功的构建' },
          { en: 'Zero manual work - push code, get live updates', zh: '零手动工作 - 推送代码，获得实时更新' }
        ]
      },
      {
        title: { en: 'Preview Deployments', zh: '预览部署' },
        desc: { en: 'When you create a branch, Pages generates a unique URL to test changes before going live. Share with stakeholders, gather feedback, and merge to deploy to production.', zh: '当你创建分支时，Pages 会生成一个唯一的 URL，以便在上线前测试更改。与利益相关者分享，收集反馈，然后合并以部署到生产环境。' },
        bullets: [
          { en: 'Test safely - isolated environment for each branch', zh: '安全测试 - 每个分支的隔离环境' },
          { en: 'Share with stakeholders - get feedback before going live', zh: '与利益相关者分享 - 上线前获得反馈' },
          { en: 'Merge to deploy to production - controlled releases', zh: '合并以部署到生产环境 - 受控的发布' }
        ]
      },
      {
        title: { en: 'Rollbacks', zh: '版本回滚' },
        desc: { en: 'If a bad deployment goes live, you can instantly revert to a previous version with one click. Zero downtime, instant restore, complete peace of mind.', zh: '如果发布了错误的部署，你可以一键立即恢复到以前的版本。零停机时间，即时恢复，完全放心。' },
        bullets: [
          { en: 'One-click restore - instant rollback to any version', zh: '一键恢复 - 即时回滚到任何版本' },
          { en: 'Zero downtime - users never experience outages', zh: '零停机时间 - 用户永远不会遇到停机' },
          { en: 'Peace of mind - deploy confidently knowing you can undo', zh: '高枕无忧 - 放心部署，知道可以撤销' }
        ]
      },
      {
        title: { en: 'Custom Domains & SSL', zh: '自定义域名与 SSL' },
        desc: { en: 'Add your own domain name (e.g., myapp.com) with automatic SSL certificates. Your app gets professional branding and secure HTTPS connections for free.', zh: '添加你自己的域名（例如 myapp.com）并自动配置 SSL 证书。你的应用获得专业品牌形象和免费的 HTTPS 安全连接。' },
        bullets: [
          { en: 'Free SSL certificates - automatic HTTPS', zh: '免费 SSL 证书 - 自动 HTTPS' },
          { en: 'Global CDN caching - fast loading worldwide', zh: '全球 CDN 缓存 - 全球快速加载' },
          { en: 'Professional branding - your own domain name', zh: '专业的品牌形象 - 你自己的域名' }
        ]
      }
    ]
  },
  {
    id: 'example',
    title: { en: 'Learning Vibe Coding', zh: '学习 Vibe 编程' },
    iconName: 'PlayCircle',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-500/10',
    slides: [
      {
        title: { en: 'Building a To-Do App', zh: '构建待办事项应用' },
        desc: { en: 'Let\'s walk through building a full-stack To-Do application using Vibe Coding. We\'ll use React with Tailwind for the frontend, Supabase for the backend, and Trae IDE as our tool.', zh: '让我们通过 Vibe 编程来演练构建一个全栈待办事项应用。我们将使用 React 和 Tailwind 作为前端，Supabase 作为后端，Trae IDE 作为我们的工具。' },
        bullets: [
          { en: 'Goal: A working task manager - create, edit, delete tasks', zh: '目标：一个可用的任务管理器 - 创建、编辑、删除任务' },
          { en: 'Stack: React, Tailwind, Supabase - modern, popular tools', zh: '技术栈：React, Tailwind, Supabase - 现代、流行的工具' },
          { en: 'Tool: Trae IDE - AI-powered development environment', zh: '工具：Trae IDE - AI 驱动的开发环境' }
        ]
      },
      {
        title: { en: '1. Prompting the UI', zh: '1. 提示生成 UI' },
        desc: { en: 'We start by asking the AI to build the visual interface. "Create a modern To-Do list UI using Tailwind CSS with a clean, minimal design." The AI generates the complete App.tsx file.', zh: '我们首先要求 AI 构建视觉界面。"使用 Tailwind CSS 创建一个现代的待办事项 UI，设计简洁、极简。"AI 生成完整的 App.tsx 文件。' },
        bullets: [
          { en: '"Create a modern To-Do list UI" - describe what you want', zh: '"创建一个现代的待办事项 UI" - 描述你想要什么' },
          { en: '"Use Tailwind for styling" - specify the technology', zh: '"使用 Tailwind 进行样式设计" - 指定技术' },
          { en: 'AI generates App.tsx - complete component code', zh: 'AI 生成 App.tsx - 完整的组件代码' }
        ]
      },
      {
        title: { en: '2. Setting up the Database', zh: '2. 设置数据库' },
        desc: { en: 'Next, we use MCP to let the AI create the database table. "Connect to Supabase and create a \'todos\' table with columns for id, task, completed, and user_id."', zh: '接下来，我们使用 MCP 让 AI 创建数据库表。"连接到 Supabase 并创建一个 todos 表，包含 id、task、completed 和 user_id 列。"' },
        bullets: [
          { en: '"Connect to Supabase" - establish the connection', zh: '"连接到 Supabase" - 建立连接' },
          { en: '"Create a \'todos\' table" - define the data structure', zh: '"创建一个 todos 表" - 定义数据结构' },
          { en: 'AI executes SQL commands - database created automatically', zh: 'AI 执行 SQL 命令 - 数据库自动创建' }
        ]
      },
      {
        title: { en: '3. Wiring it Together', zh: '3. 连接逻辑' },
        desc: { en: 'We ask the AI to connect the UI to the database. "Make the Add button save tasks to Supabase, fetch tasks on page load, and update the UI when tasks change."', zh: '我们要求 AI 将 UI 连接到数据库。"让添加按钮将任务保存到 Supabase，页面加载时获取任务，任务更改时更新 UI。"' },
        bullets: [
          { en: '"Make the Add button save to DB" - connect UI to backend', zh: '"让添加按钮保存到数据库" - 连接 UI 和后端' },
          { en: '"Fetch tasks on load" - load existing data', zh: '"加载时获取任务" - 加载现有数据' },
          { en: 'AI writes the fetch logic - complete integration', zh: 'AI 编写数据获取逻辑 - 完整集成' }
        ]
      },
      {
        title: { en: '4. Adding Authentication', zh: '4. 添加身份验证' },
        desc: { en: 'We secure the app so users only see their own tasks. "Add Google Login and enable Row Level Security so users can only access their own todos."', zh: '我们保护应用安全，让用户只能看到自己的任务。"添加 Google 登录并启用行级安全策略，让用户只能访问自己的待办事项。"' },
        bullets: [
          { en: '"Add Google Login" - social authentication', zh: '"添加 Google 登录" - 社交认证' },
          { en: '"Enable Row Level Security" - data isolation', zh: '"启用行级安全策略" - 数据隔离' },
          { en: 'AI configures Supabase Auth - complete auth flow', zh: 'AI 配置 Supabase Auth - 完整的认证流程' }
        ]
      },
      {
        title: { en: '5. Deploying to the World', zh: '5. 部署到全世界' },
        desc: { en: 'Finally, we push the code to GitHub and connect to Cloudflare Pages. The app is automatically built and deployed. Our To-Do app is now live at mytodo.pages.dev!', zh: '最后，我们将代码推送到 GitHub 并连接到 Cloudflare Pages。应用自动构建和部署。我们的待办事项应用现在在 mytodo.pages.dev 上线了！' },
        bullets: [
          { en: 'git push origin main - push to GitHub', zh: 'git push origin main - 推送到 GitHub' },
          { en: 'Cloudflare Pages builds it - automatic deployment', zh: 'Cloudflare Pages 进行构建 - 自动部署' },
          { en: 'App is live at mytodo.pages.dev! - publicly accessible', zh: '应用在 mytodo.pages.dev 上线！- 公开可访问' }
        ]
      }
    ]
  },
  {
    id: 'agent',
    title: { en: 'Agentic Coding: Claude Code', zh: '智能体编程：Claude Code' },
    iconName: 'Bot',
    color: 'text-rose-400',
    bgColor: 'bg-rose-500/10',
    slides: [
      {
        title: { en: 'What is Agentic Coding?', zh: '什么是智能体编程？' },
        desc: { en: 'Agentic Coding is the next evolution beyond Vibe Coding. Instead of you prompting and AI responding, an AI Agent autonomously plans, executes, and iterates on complex tasks. It can run commands, edit files, and even debug itself.', zh: '智能体编程是 Vibe 编程的下一阶段进化。不再是"你提示、AI 响应"的模式，而是 AI 智能体自主规划、执行和迭代复杂任务。它可以运行命令、编辑文件，甚至自我调试。' },
        bullets: [
          { en: 'AI plans and executes autonomously - no step-by-step prompting', zh: 'AI 自主规划和执行 - 无需逐步提示' },
          { en: 'Runs terminal commands - full system access', zh: '运行终端命令 - 完整系统访问' },
          { en: 'Self-corrects and iterates - learns from errors', zh: '自我纠正和迭代 - 从错误中学习' }
        ]
      },
      {
        title: { en: 'Claude Code: The Agent', zh: 'Claude Code：智能体' },
        desc: { en: 'Claude Code is Anthropic\'s official CLI agent that lives in your terminal. It understands your entire codebase, can run any command, edit any file, and work for hours on complex tasks without human intervention.', zh: 'Claude Code 是 Anthropic 官方的 CLI 智能体，运行在你的终端中。它理解你的整个代码库，可以运行任何命令、编辑任何文件，并在复杂任务上连续工作数小时无需人工干预。' },
        bullets: [
          { en: 'Terminal-native agent - works in your shell', zh: '终端原生智能体 - 在你的 shell 中工作' },
          { en: 'Understands entire codebase - reads all files', zh: '理解整个代码库 - 读取所有文件' },
          { en: '30+ hours continuous work - marathon coding sessions', zh: '30+ 小时连续工作 - 马拉松式编程' }
        ]
      },
      {
        title: { en: 'Installation', zh: '安装' },
        desc: { en: 'Install Claude Code globally via npm. Run `claude` in your project directory to start. It will analyze your codebase and be ready to help. Supports macOS, Linux, and Windows.', zh: '通过 npm 全局安装 Claude Code。在项目目录中运行 `claude` 即可启动。它会分析你的代码库并准备好提供帮助。支持 macOS、Linux 和 Windows。' },
        bullets: [
          { en: 'npm install -g @anthropic-ai/claude-code - one command install', zh: 'npm install -g @anthropic-ai/claude-code - 一键安装' },
          { en: 'Run `claude` in your project - starts the agent', zh: '在项目中运行 `claude` - 启动智能体' },
          { en: 'VS Code extension available - integrated experience', zh: 'VS Code 扩展可用 - 集成体验' }
        ]
      },
      {
        title: { en: 'How It Works', zh: '工作原理' },
        desc: { en: 'Claude Code uses a loop: Understand → Plan → Execute → Observe → Adjust. It reads your request, creates a plan, executes commands, observes results, and adjusts its approach based on feedback.', zh: 'Claude Code 使用循环：理解 → 规划 → 执行 → 观察 → 调整。它读取你的请求，创建计划，执行命令，观察结果，并根据反馈调整方法。' },
        bullets: [
          { en: 'Understand your request - natural language input', zh: '理解你的请求 - 自然语言输入' },
          { en: 'Plan the approach - break down into steps', zh: '规划方法 - 分解为步骤' },
          { en: 'Execute and observe - run commands, see results', zh: '执行并观察 - 运行命令，查看结果' },
          { en: 'Adjust and iterate - learn from feedback', zh: '调整和迭代 - 从反馈中学习' }
        ]
      },
      {
        title: { en: 'What It Can Do', zh: '它能做什么？' },
        desc: { en: 'Claude Code can: scaffold entire projects, refactor codebases, write and run tests, fix bugs across multiple files, implement features end-to-end, and even deploy applications. All from natural language instructions.', zh: 'Claude Code 可以：搭建整个项目、重构代码库、编写和运行测试、跨多个文件修复 Bug、端到端实现功能，甚至部署应用程序。全部通过自然语言指令完成。' },
        bullets: [
          { en: 'Scaffold entire projects - from idea to running app', zh: '搭建整个项目 - 从想法到运行的应用' },
          { en: 'Refactor codebases - improve code quality', zh: '重构代码库 - 提高代码质量' },
          { en: 'Write and run tests - ensure code correctness', zh: '编写和运行测试 - 确保代码正确性' },
          { en: 'Fix bugs across files - multi-file debugging', zh: '跨文件修复 Bug - 多文件调试' }
        ]
      },
      {
        title: { en: 'Checkpoints: Your Safety Net', zh: '检查点：你的安全网' },
        desc: { en: 'Claude Code creates checkpoints as it works. If something goes wrong, you can instantly rollback to any previous state. This gives you the confidence to let the agent work autonomously.', zh: 'Claude Code 在工作时创建检查点。如果出现问题，你可以立即回滚到任何之前的状态。这让你有信心让智能体自主工作。' },
        bullets: [
          { en: 'Automatic checkpoints - saves progress regularly', zh: '自动检查点 - 定期保存进度' },
          { en: 'One-click rollback - undo any mistake', zh: '一键回滚 - 撤销任何错误' },
          { en: 'Branch and experiment - try different approaches', zh: '分支和实验 - 尝试不同方法' }
        ]
      },
      {
        title: { en: 'Memory & Context', zh: '记忆与上下文' },
        desc: { en: 'Claude Code remembers your preferences, project conventions, and past decisions. It creates CLAUDE.md files to store project-specific instructions, making it smarter about your codebase over time.', zh: 'Claude Code 记住你的偏好、项目约定和过去的决策。它创建 CLAUDE.md 文件来存储项目特定的指令，随着时间推移对代码库越来越智能。' },
        bullets: [
          { en: 'CLAUDE.md files - project-specific instructions', zh: 'CLAUDE.md 文件 - 项目特定指令' },
          { en: 'Remembers conventions - coding style, patterns', zh: '记住约定 - 编码风格、模式' },
          { en: 'Learns from feedback - improves over time', zh: '从反馈中学习 - 随时间改进' }
        ]
      },
      {
        title: { en: 'Multi-File Edits', zh: '多文件编辑' },
        desc: { en: 'Unlike chat-based AI, Claude Code can edit multiple files in one session. Need to rename a function used across 20 files? Just ask. It handles imports, exports, and references automatically.', zh: '与聊天式 AI 不同，Claude Code 可以在一个会话中编辑多个文件。需要重命名一个在 20 个文件中使用的函数？只需开口。它自动处理导入、导出和引用。' },
        bullets: [
          { en: 'Edit multiple files at once - coordinated changes', zh: '同时编辑多个文件 - 协调更改' },
          { en: 'Handle imports automatically - no manual updates', zh: '自动处理导入 - 无需手动更新' },
          { en: 'Rename across codebase - safe refactoring', zh: '跨代码库重命名 - 安全重构' }
        ]
      },
      {
        title: { en: 'Running Commands', zh: '运行命令' },
        desc: { en: 'Claude Code can run any terminal command: npm install, git operations, build scripts, tests, linters, and more. It reads the output and decides what to do next based on results.', zh: 'Claude Code 可以运行任何终端命令：npm install、git 操作、构建脚本、测试、linter 等。它读取输出并根据结果决定下一步做什么。' },
        bullets: [
          { en: 'npm install, build, test - full dev workflow', zh: 'npm install、build、test - 完整开发流程' },
          { en: 'git commit, push, merge - version control', zh: 'git commit、push、merge - 版本控制' },
          { en: 'Reads command output - informed decisions', zh: '读取命令输出 - 做出明智决策' }
        ]
      },
      {
        title: { en: 'VS Code Integration', zh: 'VS Code 集成' },
        desc: { en: 'The Claude Code VS Code extension brings the agent into your editor. See diffs in real-time, review changes before applying, and chat with Claude about your code without leaving VS Code.', zh: 'Claude Code VS Code 扩展将智能体带入你的编辑器。实时查看差异，应用前审查更改，无需离开 VS Code 即可与 Claude 讨论代码。' },
        bullets: [
          { en: 'Real-time diffs - see changes as they happen', zh: '实时差异 - 查看更改发生' },
          { en: 'Review before apply - stay in control', zh: '应用前审查 - 保持控制' },
          { en: 'Inline chat - context-aware conversations', zh: '内联聊天 - 上下文感知对话' }
        ]
      },
      {
        title: { en: 'Real-World Example', zh: '真实案例' },
        desc: { en: '"Build me a full-stack app with user auth, a dashboard, and API endpoints." Claude Code will: create the project structure, set up the database, implement auth, build the UI, write tests, and deploy. All autonomously.', zh: '"给我构建一个全栈应用，包含用户认证、仪表板和 API 接口。"Claude Code 将：创建项目结构、设置数据库、实现认证、构建 UI、编写测试并部署。全部自主完成。' },
        bullets: [
          { en: 'One prompt, complete app - end-to-end delivery', zh: '一个提示词，完整应用 - 端到端交付' },
          { en: 'Auth + Dashboard + API - full stack implementation', zh: '认证 + 仪表板 + API - 全栈实现' },
          { en: 'Tests and deployment included - production ready', zh: '包含测试和部署 - 生产就绪' }
        ]
      },
      {
        title: { en: 'Agentic vs Vibe Coding', zh: '智能体编程 vs Vibe 编程' },
        desc: { en: 'Vibe Coding: You guide AI step-by-step. Agentic Coding: You give a goal, AI figures out the steps. Vibe is like pair programming. Agentic is like hiring a developer who works independently.', zh: 'Vibe 编程：你逐步引导 AI。智能体编程：你给出目标，AI 自己找出步骤。Vibe 就像结对编程。智能体就像雇佣一个独立工作的开发者。' },
        bullets: [
          { en: 'Vibe = step-by-step guidance - you lead', zh: 'Vibe = 逐步指导 - 你主导' },
          { en: 'Agentic = goal-oriented autonomy - AI leads', zh: '智能体 = 目标导向自主 - AI 主导' },
          { en: 'Both have their place - choose based on task', zh: '两者各有用处 - 根据任务选择' }
        ]
      },
      {
        title: { en: 'The Future of Coding', zh: '编程的未来' },
        desc: { en: '2025 is the year of Agentic Coding. As agents become more capable, developers shift from writing code to reviewing and directing AI work. The role evolves from coder to architect and product owner.', zh: '2025 年是智能体编程之年。随着智能体变得更强大，开发者从编写代码转向审查和指导 AI 工作。角色从程序员演变为架构师和产品负责人。' },
        bullets: [
          { en: 'From coder to architect - higher-level thinking', zh: '从程序员到架构师 - 更高层次的思考' },
          { en: 'AI handles implementation - you handle vision', zh: 'AI 处理实现 - 你处理愿景' },
          { en: 'Productivity multiplied - do more with less', zh: '生产力倍增 - 用更少做更多' }
        ]
      }
    ]
  },
  {
    id: 'summary',
    title: { en: 'Summary & Next Steps', zh: '总结与下一步' },
    iconName: 'Lightbulb',
    color: 'text-amber-400',
    bgColor: 'bg-amber-500/10',
    slides: [
      {
        title: { en: 'What You Learned', zh: '你学到了什么' },
        desc: { en: 'You now understand the complete Vibe Coding workflow: from ideation to deployment. You know about GitHub for version control, Supabase for backend, Claude Code for autonomous coding, and Cloudflare for deployment.', zh: '你现在理解了完整的 Vibe 编程流程：从构思到部署。你了解了 GitHub 用于版本控制，Supabase 用于后端，Claude Code 用于自主编程，以及 Cloudflare 用于部署。' },
        bullets: [
          { en: 'Vibe Coding workflow - ideate, prompt, generate, iterate', zh: 'Vibe 编程流程 - 构思、提示、生成、迭代' },
          { en: 'GitHub - version control and collaboration', zh: 'GitHub - 版本控制和协作' },
          { en: 'Supabase - backend and database', zh: 'Supabase - 后端和数据库' },
          { en: 'Claude Code - autonomous AI agent', zh: 'Claude Code - 自主 AI 智能体' },
          { en: 'Cloudflare Pages - deployment', zh: 'Cloudflare Pages - 部署' }
        ]
      },
      {
        title: { en: 'Your First Project', zh: '你的第一个项目' },
        desc: { en: 'Start with something simple: a personal website, a portfolio, or a tool you\'ve always wanted. Don\'t aim for perfection - aim for completion. Each project teaches you something new.', zh: '从简单开始：个人网站、作品集，或者你一直想要的一个工具。不要追求完美 - 追求完成。每个项目都会教你新东西。' },
        bullets: [
          { en: 'Start small - personal website or portfolio', zh: '从小开始 - 个人网站或作品集' },
          { en: 'Aim for completion - not perfection', zh: '追求完成 - 不追求完美' },
          { en: 'Learn by doing - each project teaches you', zh: '在做中学 - 每个项目都教你' }
        ]
      },
      {
        title: { en: 'Best Practices', zh: '最佳实践' },
        desc: { en: 'Be specific in your prompts. Review AI-generated code. Test your applications. Use version control. Deploy early and often. These habits will make you a successful vibe coder.', zh: '在提示词中要具体。审查 AI 生成的代码。测试你的应用。使用版本控制。尽早并经常部署。这些习惯会让你成为一个成功的 Vibe 编程者。' },
        bullets: [
          { en: 'Be specific - clear, detailed prompts', zh: '要具体 - 清晰、详细的提示词' },
          { en: 'Review code - always check AI output', zh: '审查代码 - 始终检查 AI 输出' },
          { en: 'Test everything - verify it works', zh: '测试一切 - 验证它工作' },
          { en: 'Deploy often - get feedback early', zh: '经常部署 - 尽早获得反馈' }
        ]
      },
      {
        title: { en: 'Resources', zh: '资源' },
        desc: { en: 'Continue learning: read documentation, watch tutorials, join communities, and experiment with new tools. The Vibe Coding ecosystem is growing - stay curious and keep exploring.', zh: '继续学习：阅读文档、观看教程、加入社区、尝试新工具。Vibe 编程生态系统正在增长 - 保持好奇心并继续探索。' },
        bullets: [
          { en: 'Official docs - Claude, GitHub, Supabase', zh: '官方文档 - Claude、GitHub、Supabase' },
          { en: 'YouTube tutorials - visual learning', zh: 'YouTube 教程 - 可视化学习' },
          { en: 'Communities - Discord, Reddit, Twitter', zh: '社区 - Discord、Reddit、Twitter' },
          { en: 'Experiment - try new tools and techniques', zh: '实验 - 尝试新工具和技术' }
        ]
      },
      {
        title: { en: 'The Journey Ahead', zh: '前方的旅程' },
        desc: { en: 'Vibe Coding is not just about building apps - it\'s about building your confidence. Start today, make mistakes, learn from them, and watch yourself grow. The future of software development is collaborative with AI.', zh: 'Vibe 编程不仅仅是构建应用 - 它是建立你的信心。今天就开始，犯错，从错误中学习，看着自己成长。软件开发的未来是与 AI 协作。' },
        bullets: [
          { en: 'Build confidence - overcome imposter syndrome', zh: '建立信心 - 克服冒名顶替综合症' },
          { en: 'Embrace mistakes - they\'re learning opportunities', zh: '拥抱错误 - 它们是学习机会' },
          { en: 'Collaborate with AI - the new way to code', zh: '与 AI 协作 - 编码的新方式' }
        ]
      },
      {
        title: { en: 'You\'re Ready!', zh: '你准备好了！' },
        desc: { en: 'You have all the knowledge you need to start Vibe Coding. The tools are free, the documentation is excellent, and the community is supportive. Your only limit is your imagination. Go build something amazing!', zh: '你已经拥有开始 Vibe 编程所需的所有知识。工具是免费的，文档是优秀的，社区是支持的。你唯一的限制是你的想象力。去构建令人惊叹的东西吧！' },
        bullets: [
          { en: 'Tools are ready - Claude Code, Trae, GitHub', zh: '工具就绪 - Claude Code、Trae、GitHub' },
          { en: 'Knowledge is yours - you understand the workflow', zh: '知识属于你 - 你理解了流程' },
          { en: 'Community supports you - you\'re not alone', zh: '社区支持你 - 你并不孤单' },
          { en: 'Start building - your journey begins now', zh: '开始构建 - 你的旅程从现在开始' }
        ]
      }
    ]
  }
];
