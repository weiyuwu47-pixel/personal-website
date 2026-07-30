import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const experiences = [
  {
    period: '2026.04 — 至今',
    kind: 'AI PRODUCT + MEDIA',
    title: 'AI 产品相关经历 + 自媒体',
    details: [
      { label: '0G Labs（区块链AI 基础设施平台）开发者关系：', text: '从开发者视角体验 Storage、Compute、Chain 等核心模块。进行 Demo 开发与演示，并整理开发流程、记录摩擦点、输出文档。后来把 demo 不断迭代成完整项目。' },
      { label: '多次独立参加AI黑客松：', text: '发现用户需求，完成需求分析、产品定位和 MVP 拆解。通过结构化 vibe coding 快速搭建 Demo，以实际用户反馈验证产品假设。' },
      '通过 X（推特）、小红书等平台公开分享自己在 AI 领域的学习和实践过程，通过收集数据和评论反馈来优化内容表达，截止 26 年 6 月底已累计吸引近 1000 技术兴趣用户关注。',
    ],
    highlights: ['文档能力', '产品设计', '快速搭建原型', '反馈驱动迭代'],
  },
  {
    period: '2024.04 — 2026.06',
    kind: 'OVERSEAS BUSINESS',
    title: '海外业务总负责人',
    role: '合肥敏晶电子有限公司',
    details: [
      '业务负责人：完全负责工厂外贸业务的建设。经过研究电子元件的产品特点，选择独立站 SEO 为主、社媒运营为辅的增长方式。',
      '跨部门协调：协调市场、生产、研发、行政等部门。推动公司官网建设、社媒内容发布、询盘对接、海外客户来访接待、需求沟通和打样、订单交付、售后服务等外贸全流程高效衔接。',
      '流程沉淀：亲身实践 SEO 运营、社媒内容运营、海外客户对接等流程，沉淀出可复用的工作流。',
    ],
    result: '任职期间内从零开发了多名海外 B 端客户。搭建的渠道在离职之后依然有询盘，由团队成员接手运营。',
    highlights: ['0到1业务搭建', '跨部门协同', '可复用工作流沉淀'],
  },
  {
    period: '2023.07 — 2024.04',
    kind: 'FINTECH PRODUCT',
    title: '产品经理（金融科技产品）',
    role: '中科美络',
    details: [
      '负责安徽农业融资担保系统的产品迭代，深入调研融资担保业务流程与用户需求，将复杂业务规则转化为产品需求、功能设计及交互逻辑，推动产品持续优化。',
      '参与融资担保、科创金融等业务方向的产品规划，开展行业研究与竞品分析，输出需求分析文档、产品方案及市场洞察。',
      '协调业务、研发、测试等团队推进需求落地，负责需求澄清、开发跟进、测试验收与上线反馈闭环，确保产品功能按计划交付。',
      '负责周期内需求响应及时率 100%，项目交付符合预期。',
    ],
    highlights: ['需求分析与产品方案', '业务规则产品化', '研发测试协同', '需求响应及时率 100%'],
  },
  {
    period: '2022 年底 / 2023 年底',
    kind: 'ENGINEERING INTERN',
    title: '软件开发实习生',
    role: '合肥湛达智能科技 · 上海龙旗科技有限公司',
    description: '大学期间两段软件开发实习，建立工程协作基础经验。',
    highlights: ['软件开发实践', '工程协作', '技术基础'],
  },
  {
    period: '2019.09 — 2023.06',
    kind: 'EDUCATION',
    title: '东北林业大学',
    role: '计算机科学与技术 · 本科',
    description: '大四赴新西兰奥克兰大学交流学习。',
    highlights: ['计算机科学与技术', '留学经历'],
  },
]

const projects = [
  {
    title: '芙副官',
    type: 'AI Agent 基础设施类',
    description: '引用 Injective 区块链技术来锚定和验证 AI Agent 的决策过程，探索「金融 Agent 决策验证层」。',
    period: '2026.04 — 2026.06',
    status: 'Demo 可演示 · 持续迭代中',
    contributions: [
      {
        icon: '◎',
        title: '需求的发现与验证：',
        text: '从个人经历中识别出“认可 AI 交易 Agent 的分析能力，但因 AI 决策过程不透明，不敢真正用 AI 辅助交易”的需求痛点；通过在 X 发布观点并收集讨论反馈，验证该痛点在目标用户中具有共性。',
      },
      {
        icon: '⌘',
        title: '设计产品：',
        text: '完成 MVP 范围规划并设计端到端流程：用户输入自然语言交易策略，Agent 读取行情数据并生成买／卖／不动建议，同时记录关键决策过程并通过 Injective 链上技术进行锚定，支持后续验证。',
      },
      {
        icon: '</>',
        title: '原型落地：',
        text: '采用结构化 Vibe Coding 工作流，通过 plan.md、spec.md、任务拆解与规格自测推进原型开发、功能调试和 Demo 闭环，实现从产品概念到可运行原型的独立落地。',
      },
      {
        icon: '◌',
        text: '通过 Build in public，在小红书和 X 收集反馈，确定迭代方向。该项目在小红书和 X 有自然传播。',
      },
    ],
    tags: ['AI Agent', '区块链存证', '产品 0–1', 'MVP 拆解', '快速原型', '用户反馈'],
    githubHref: 'https://github.com/weiyuwu47-pixel/AgentProof-Trading-Guardian-injective',
    demoHref: 'https://agent-proof-trading-guardian-inject.vercel.app/',
  },
]

const coreCapabilities = [
  {
    symbol: '◇',
    title: '产品',
    english: 'Product',
    description: '把握业务需求与用户价值，设计可验证、可落地的产品方案。',
    skills: ['用户调研与需求分析', '产品设计与原型规划', '跨部门协作推进', '数据驱动迭代'],
  },
  {
    symbol: '✎',
    title: '内容',
    english: 'Content',
    description: '通过 Build in Public，随时获得反馈，快速迭代产品，也迭代自己。',
    skills: ['科普内容撰写', '口播视频录制和简单剪辑', '平台流量逻辑', '英文演讲'],
  },
  {
    symbol: '</>',
    title: '技术',
    english: 'Tech',
    description: '具备足够的技术理解能力，能够理解 AI 技术边界、参与技术方案讨论。',
    skills: ['传统软件开发背景', '基础的 AI Agent 开发', '结构化 Vibe Coding'],
  },
]

const socialPlatforms = [
  {
    key: 'x',
    platform: 'X / Twitter',
    handle: '@YvonneXiaoyu',
    description: '分享 AI / Web3 / 求职记录与 Build in Public 内容',
    tags: ['技术内容', '项目记录', '职业成长'],
    href: 'https://x.com/YvonneXiaoyu',
    visualLabel: '𝕏',
  },
  {
    key: 'xiaohongshu',
    platform: '小红书',
    handle: '肖雨（沉迷 vibe coding 版）',
    description: '发布技术内容、项目记录与职业成长分享',
    tags: ['技术内容', '项目记录', '职业成长', '生活日常'],
    href: 'https://xhslink.cn/m/4kQXDoukkpi',
    visualLabel: '小红书',
  },
]

const englishExperiences = [
  {
    period: 'Apr 2026 — Present',
    kind: 'AI PRODUCT + MEDIA',
    title: 'AI Product Experience + Creator',
    details: [
      { label: '0G Labs — Developer Ecosystem Contributor: ', text: 'Explored core Storage, Compute, and Chain modules from a developer perspective; built and presented demos, documented development flows and friction points, then iterated a demo into a complete project.' },
      { label: 'Independent AI Hackathon Participant: ', text: 'Identified user needs, completed requirement analysis, product positioning, and MVP breakdowns, then rapidly built demos through structured vibe coding to validate product hypotheses with real user feedback.' },
      'Shared AI learning and hands-on work publicly on X and Xiaohongshu. Used data and comment feedback to refine the content; by the end of June 2026, this had attracted nearly 1,000 technically curious followers.',
    ],
    highlights: ['Documentation', 'Product Design', 'Rapid Prototyping', 'Feedback-led Iteration'],
  },
  {
    period: 'Apr 2024 — Jun 2026',
    kind: 'OVERSEAS BUSINESS',
    title: 'Head of Overseas Business',
    role: 'Hefei Minsing Automotive Electronic Co., Ltd.',
    details: [
      { label: 'Business Ownership: ', text: 'Led the end-to-end buildout of the factory’s export business. After studying the characteristics of electronic components, chose an independent-site SEO-led growth approach supported by social media operations.' },
      { label: 'Cross-functional Coordination: ', text: 'Worked across marketing, production, R&D, and administration to connect the company website, social content, inquiry handling, overseas client visits, sampling, order delivery, and after-sales service.' },
      { label: 'Process Design: ', text: 'Practiced SEO, social content operations, and overseas client communication firsthand, then distilled the work into reusable workflows.' },
    ],
    result: 'Developed multiple overseas B2B clients from scratch. The channels built during the role continued to generate inquiries after departure and were handed over to the team.',
    highlights: ['0-to-1 Business Buildout', 'Cross-functional Delivery', 'Reusable Workflows'],
  },
  {
    period: 'Jul 2023 — Apr 2024',
    kind: 'FINTECH PRODUCT',
    title: 'Product Manager (Fintech)',
    role: 'Zhongke Meiluo',
    details: [
      'Iterated the Anhui Agricultural Financing Guarantee System by researching guarantee workflows and user needs, translating complex business rules into requirements, feature design, and interaction logic.',
      'Contributed to planning for financing guarantees and technology finance, conducting industry and competitor research and producing requirement analyses, product proposals, and market insights.',
      'Coordinated business, engineering, and QA teams through clarification, development follow-up, testing, acceptance, and post-launch feedback to deliver features on schedule.',
      'Maintained a 100% on-time requirement response rate throughout the role, with project delivery meeting expectations.',
    ],
    highlights: ['Requirements & Product Proposals', 'Business Rules to Product', 'Engineering & QA Collaboration', '100% Timely Response'],
  },
  {
    period: 'Late 2022 / Late 2023',
    kind: 'ENGINEERING INTERN',
    title: 'Software Engineering Intern',
    role: 'Hefei Zhandai Intelligent Technology · Shanghai Longcheer Technology',
    description: 'Completed two software engineering internships during university, building a foundation in engineering collaboration and technical delivery.',
    highlights: ['Software Practice', 'Engineering Collaboration', 'Technical Foundation'],
  },
  {
    period: 'Sep 2019 — Jun 2023',
    kind: 'EDUCATION',
    title: 'Northeast Forestry University',
    role: 'Computer Science and Technology · BSc',
    description: 'Studied abroad at the University of Auckland in New Zealand during senior year.',
    highlights: ['Computer Science', 'Study Abroad'],
  },
]

const englishProjects = [
  {
    title: 'AgentProof',
    type: 'AI Agent Infrastructure',
    description: 'Uses Injective blockchain technology to anchor and verify AI Agent decision-making, exploring a verification layer for financial-agent decisions.',
    period: 'Apr 2026 — Jun 2026',
    status: 'Demo available · Iterating',
    contributions: [
      {
        icon: '◎',
        title: 'Need Discovery & Validation: ',
        text: 'Identified a recurring pain point: users trust an AI trading agent’s analysis but hesitate to use it when its decision process is opaque. Published the idea on X and gathered discussion feedback to validate its relevance among target users.',
      },
      {
        icon: '⌘',
        title: 'Product Design: ',
        text: 'Defined the MVP and end-to-end flow: users enter a natural-language trading strategy, the agent reads market data and produces buy, sell, or hold guidance, while key decisions are recorded and anchored on Injective for later verification.',
      },
      {
        icon: '</>',
        title: 'Prototype Delivery: ',
        text: 'Used a structured Vibe Coding workflow with plan.md, spec.md, task breakdowns, and specification checks to build, debug, and close the demo loop—from product concept to a runnable prototype.',
      },
      {
        icon: '◌',
        text: 'Shared the work in public and collected feedback on Xiaohongshu and X to guide iteration. The project has gained organic reach on both platforms.',
      },
    ],
    tags: ['AI Agent', 'On-chain Proof', '0-to-1 Product', 'MVP Breakdown', 'Rapid Prototype', 'User Feedback'],
    githubHref: 'https://github.com/weiyuwu47-pixel/AgentProof-Trading-Guardian-injective',
    demoHref: 'https://agent-proof-trading-guardian-inject.vercel.app/',
  },
]

const englishCoreCapabilities = [
  {
    symbol: '◇',
    title: 'Product',
    english: 'Product',
    description: 'Turn business needs and user value into testable, viable product solutions.',
    skills: ['User Research & Requirements', 'Product Design & Prototyping', 'Cross-functional Delivery', 'Data-led Iteration'],
  },
  {
    symbol: '✎',
    title: 'Content',
    english: 'Content',
    description: 'Build in public to get feedback early and iterate on both products and myself.',
    skills: ['Explainer Writing', 'Talking-head Video & Basic Editing', 'Platform Growth Logic', 'English Presentations'],
  },
  {
    symbol: '</>',
    title: 'Technology',
    english: 'Tech',
    description: 'Understand AI’s technical boundaries and contribute meaningfully to technical solution discussions.',
    skills: ['Software Development Foundation', 'Basic AI Agent Development', 'Structured Vibe Coding'],
  },
]

const englishSocialPlatforms = [
  {
    key: 'x',
    platform: 'X / Twitter',
    handle: '@YvonneXiaoyu',
    description: 'Sharing AI, Web3, job-search notes, and Build in Public work',
    tags: ['Technical Content', 'Project Notes', 'Career Growth'],
    href: 'https://x.com/YvonneXiaoyu',
    visualLabel: '𝕏',
  },
  {
    key: 'xiaohongshu',
    platform: 'RED / Xiaohongshu',
    handle: 'Yvonne Xiao (vibe coding edition)',
    description: 'Sharing technical content, project notes, and career growth',
    tags: ['Technical Content', 'Project Notes', 'Career Growth', 'Daily Life'],
    href: 'https://xhslink.cn/m/4kQXDoukkpi',
    visualLabel: 'RED',
  },
]

const localizedCopy = {
  zh: {
    languageToggle: 'English',
    navigationLabel: '主导航',
    backToTop: '回到顶部',
    openMenu: '打开导航',
    closeMenu: '关闭导航',
    nav: [['简介', '#about'], ['经历', '#experience'], ['作品', '#work']],
    resume: '简历',
    resumeHref: '/肖雨-中文-CN.pdf',
    hero: {
      greeting: '你好，我是',
      name: '肖雨',
      lead: '一个会做内容的产品经理',
      description: '我相信产品不是做出来就结束，而是在用户反馈中不断打磨出来的。因此我习惯 Build in Public，通过公开分享和真实反馈持续优化方向。',
      workAction: '查看作品',
      resumeAction: '下载 PDF 简历',
      portraitLabel: '肖雨个人头像',
      portraitAlt: '肖雨的古风人物头像',
      scrollLabel: '滚动到简介',
    },
    about: {
      eyebrow: 'CORE CAPABILITIES / 能力矩阵',
      title: '以产品思维为核心',
      body: '连接用户需求、技术能力与内容表达，推动产品从想法走向落地。',
      socialTitle: '社交媒体展示',
      socialLink: '查看主页',
    },
    experience: {
      eyebrow: 'PATH / 经历',
      title: '工作和教育经历',
      leaveAction: '为什么离开？',
      resultLabel: '成果：',
    },
    work: {
      eyebrow: 'SELECTED / 作品',
      title: '我的项目',
      time: '时间',
      status: '项目状态',
      process: '项目过程与贡献',
      tags: '关键标签',
      links: '项目链接',
      github: '查看 GitHub 仓库',
      demo: '项目 Demo 演示',
      resources: '项目资源',
      more: '更多项目仍然在持续构建中',
    },
    contact: {
      first: '如果你也在做',
      second: '值得被讲述的产品。',
      wechat: '微信：wuyvwei',
      xiaohongshu: '小红书',
      backToTop: '回到顶部 ↑',
    },
    departure: {
      title: '为什么离开？',
      close: '关闭弹窗',
      paragraphs: [
        '最开始是亲戚邀请：“你留过学的能不能帮我把工厂外贸业务做起来”。我很渴望有机会能完全主导一件事，欣然答应。',
        '我来这工厂之前就知道这是我职业生涯的插曲，不是长期发展方向，从没想过在这久留。',
        '在从 0 到 1 把业务跑起来之后就功成身退，全职学习 AI。亲戚和家人也很支持我的发展。',
      ],
      confirm: '知道了',
    },
  },
  en: {
    languageToggle: '中文简体',
    navigationLabel: 'Main navigation',
    backToTop: 'Back to top',
    openMenu: 'Open navigation',
    closeMenu: 'Close navigation',
    nav: [['About', '#about'], ['Experience', '#experience'], ['Work', '#work']],
    resume: 'Résumé',
    resumeHref: '/YvonneXiao-CV-en.pdf',
    hero: {
      greeting: 'Hello, I’m',
      name: 'Yvonne',
      lead: 'A product manager who creates content',
      description: 'I believe a product is not finished when it ships—it is shaped continuously through user feedback. That is why I build in public: sharing openly and using real feedback to refine direction.',
      workAction: 'Explore work',
      resumeAction: 'Download résumé',
      portraitLabel: 'Yvonne Xiao portrait',
      portraitAlt: 'Yvonne Xiao portrait illustration',
      scrollLabel: 'Scroll to about',
    },
    about: {
      eyebrow: 'CORE CAPABILITIES',
      title: 'Product thinking at the core',
      body: 'Turning user needs into clear product decisions—and ideas into working products.',
      socialTitle: 'Social presence',
      socialLink: 'Visit profile',
    },
    experience: {
      eyebrow: 'PATH / EXPERIENCE',
      title: 'Work & education',
      leaveAction: 'Why I left',
      resultLabel: 'Outcome: ',
    },
    work: {
      eyebrow: 'SELECTED / WORK',
      title: 'My projects',
      time: 'Timeline',
      status: 'Status',
      process: 'Process & contribution',
      tags: 'Key tags',
      links: 'Project links',
      github: 'View GitHub repository',
      demo: 'View project demo',
      resources: 'Project resources',
      more: 'More projects are in progress',
    },
    contact: {
      first: 'If you are also building',
      second: 'products worth telling stories about.',
      wechat: 'WeChat: wuyvwei',
      xiaohongshu: 'RED / Xiaohongshu',
      backToTop: 'Back to top ↑',
    },
    departure: {
      title: 'Why I left',
      close: 'Close dialog',
      paragraphs: [
        'A relative first asked whether I could help build the factory’s export business because I had studied abroad. I was eager for the chance to own something end to end, so I gladly accepted.',
        'Before joining, I knew this would be an interlude in my career rather than a long-term direction. I never planned to stay indefinitely.',
        'Once the business was running from 0 to 1, I stepped away to study AI full-time. My relative and family have been very supportive of that decision.',
      ],
      confirm: 'Got it',
    },
  },
}

function ArrowUpRight({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MenuIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
  )
}

function SectionHeading({ eyebrow, title, body, index }) {
  return (
    <div className="section-heading">
      <div className="section-index">{index}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {body && <p className="section-intro">{body}</p>}
      </div>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [departureModalOpen, setDepartureModalOpen] = useState(false)
  const [language, setLanguage] = useState(() => window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'zh')
  const copy = localizedCopy[language]
  const displayedExperiences = language === 'en' ? englishExperiences : experiences
  const displayedProjects = language === 'en' ? englishProjects : projects
  const displayedCapabilities = language === 'en' ? englishCoreCapabilities : coreCapabilities
  const displayedSocialPlatforms = language === 'en' ? englishSocialPlatforms : socialPlatforms
  const navItems = copy.nav

  useEffect(() => {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  useEffect(() => {
    const syncLanguageWithPath = () => setLanguage(window.location.pathname === '/en' || window.location.pathname.startsWith('/en/') ? 'en' : 'zh')
    window.addEventListener('popstate', syncLanguageWithPath)
    return () => window.removeEventListener('popstate', syncLanguageWithPath)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const closeDepartureModal = () => setDepartureModalOpen(false)
  const switchLanguage = () => {
    const nextLanguage = language === 'zh' ? 'en' : 'zh'
    const nextPath = nextLanguage === 'en' ? '/en' : '/'
    if (window.location.pathname !== nextPath) window.history.pushState({}, '', nextPath)
    setLanguage(nextLanguage)
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <nav className="nav-wrap" aria-label={copy.navigationLabel}>
          <a className="wordmark" href="#top" onClick={closeMenu} aria-label={copy.backToTop}>
            <span className="wordmark-mark">YX</span>
            <span>Yvonne Xiao</span>
          </a>

          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="sr-only">{menuOpen ? copy.closeMenu : copy.openMenu}</span>
            <MenuIcon open={menuOpen} />
          </button>

          <div id="nav-links" className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
            {navItems.map(([label, href]) => <a href={href} onClick={closeMenu} key={href}>{label}</a>)}
            <button className="language-toggle" type="button" onClick={switchLanguage} aria-label={copy.languageToggle}>{copy.languageToggle}</button>
            <a className="nav-resume" href={copy.resumeHref} download onClick={closeMenu}>
              {copy.resume} <ArrowUpRight />
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />
          <div className="grid-pattern" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="availability"><span /> OPEN TO CONNECTIONS · 2026</div>
              <p className="hero-kicker">{copy.hero.greeting}</p>
              <h1 id="hero-title"><span>{copy.hero.name}</span><em>Yvonne Xiao</em></h1>
              <p className="hero-lede">{copy.hero.lead}</p>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">{copy.hero.workAction} <ArrowUpRight /></a>
                <a className="button button-quiet" href={copy.resumeHref} download>{copy.hero.resumeAction} <span className="download-arrow">↓</span></a>
              </div>
            </div>
            <div className="portrait-panel" aria-label={copy.hero.portraitLabel}>
              <div className="portrait-orbit orbit-one" />
              <div className="portrait-orbit orbit-two" />
              <div className="portrait-card">
                <div className="portrait-topline"><span>PERSONAL / 01</span><span>SHANGHAI</span></div>
                <img className="portrait-image" src="/yvonne-xiao-avatar.jpg" alt={copy.hero.portraitAlt} />
                <div className="portrait-caption"><span>Content-led</span><span>Product-minded</span></div>
              </div>
              <p className="portrait-note">BUILDING AT<br /><strong>THE HUMAN EDGE</strong></p>
            </div>
          </div>
          <a className="scroll-cue" href="#about" aria-label={copy.hero.scrollLabel}><span>SCROLL TO DISCOVER</span><i /></a>
        </section>

        <section id="about" className="section about-section">
          <div className="container">
            <SectionHeading index="01" eyebrow={copy.about.eyebrow} title={copy.about.title} body={copy.about.body} />
            <div className="about-capability-grid">
              {displayedCapabilities.map((capability) => (
                <article className="capability-card" key={capability.title}>
                  <div className={`capability-icon capability-icon-${capability.symbol === '</>' ? 'code' : 'default'}`}>{capability.symbol}</div>
                  <div className="capability-copy">
                    <h3>{capability.title}{language === 'zh' && <span>{capability.english}</span>}</h3>
                    <p>{capability.description}</p>
                  </div>
                  <ul className="capability-skills">
                    {capability.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <section className="social-showcase" aria-labelledby="social-title">
              <div className="social-showcase-heading">
                <div><span aria-hidden="true" /> <h3 id="social-title">{copy.about.socialTitle}</h3></div>
                <p>Build in Public</p>
              </div>
              <div className="social-grid">
                {displayedSocialPlatforms.map((platform) => (
                  <article className={`social-card social-card-${platform.key}`} key={platform.key}>
                    <div className="social-visual" aria-hidden="true">
                      <span className="social-visual-mark">{platform.visualLabel}</span>
                      <i className="social-visual-line social-visual-line-one" />
                      <i className="social-visual-line social-visual-line-two" />
                      <div className="social-visual-post"><b /><span /><span /></div>
                    </div>
                    <div className="social-copy">
                      <p className="social-platform">{platform.platform}</p>
                      <h4>{platform.handle}</h4>
                      <p className="social-description">{platform.description}</p>
                      <div className="social-tags">{platform.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                      <a href={platform.href} target="_blank" rel="noreferrer" className="social-link">{copy.about.socialLink} <ArrowUpRight /></a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="container">
            <SectionHeading index="02" eyebrow={copy.experience.eyebrow} title={copy.experience.title} />
            <div className="timeline" aria-label={copy.experience.title}>
              {displayedExperiences.map((item, index) => (
                <article className="timeline-item" key={item.kind}>
                  <div className="timeline-meta"><span className="timeline-dot" /><span className="timeline-period">{item.period}</span></div>
                  <div className="timeline-card">
                    <div className="timeline-card-top">
                      <span className="pill">{item.kind}</span>
                      <div className="timeline-card-actions">
                        {item.kind === 'OVERSEAS BUSINESS' && <button className="timeline-note-trigger" type="button" onClick={() => setDepartureModalOpen(true)}>{copy.experience.leaveAction}</button>}
                        <span className="timeline-number">0{index + 1}</span>
                      </div>
                    </div>
                    <h3>{item.title}</h3>
                    {item.role && <p className="timeline-role">{item.role}</p>}
                    {item.details ? (
                      <>
                        <ul className="timeline-details">{item.details.map((detail) => (
                          <li key={typeof detail === 'string' ? detail : detail.label}>
                            {typeof detail === 'string' ? detail : <><strong>{detail.label}</strong>{detail.text}</>}
                          </li>
                        ))}</ul>
                        {item.result && <p className="timeline-result"><strong>{copy.experience.resultLabel}</strong>{item.result}</p>}
                      </>
                    ) : <p className="timeline-description">{item.description}</p>}
                    <ul className="timeline-highlights">{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section work-section">
          <div className="container">
            <SectionHeading index="03" eyebrow={copy.work.eyebrow} title={copy.work.title} />
            <div className="project-showcase">
              {displayedProjects.map((project) => (
                <article className="project-showcase-card" key={project.title}>
                  <section className="project-overview" aria-labelledby={`project-title-${project.title}`}>
                    <div className="project-identity">
                      <div className="project-mark" aria-hidden="true">✦</div>
                      <div>
                        <div className="project-title-line">
                          <h3 id={`project-title-${project.title}`}>{project.title}</h3>
                          <span className="project-type">{project.type}</span>
                        </div>
                        <p className="project-summary">{project.description}</p>
                      </div>
                    </div>
                    <dl className="project-meta-list">
                      <div>
                        <dt><span className="project-meta-icon" aria-hidden="true">□</span>{copy.work.time}</dt>
                        <dd>{project.period}</dd>
                      </div>
                      <div>
                        <dt><span className="project-meta-icon" aria-hidden="true">↗</span>{copy.work.status}</dt>
                        <dd>{project.status}</dd>
                      </div>
                    </dl>
                  </section>

                  <section className="project-contributions" aria-labelledby={`project-process-${project.title}`}>
                    <h4 id={`project-process-${project.title}`}>{copy.work.process}</h4>
                    <ol>
                      {project.contributions.map((contribution, contributionIndex) => (
                        <li className={contribution.title ? '' : 'project-contribution-plain'} key={`${project.title}-${contributionIndex}`}>
                          <span className="contribution-icon" aria-hidden="true">{contribution.icon}</span>
                          <p>{contribution.title && <strong>{contribution.title}</strong>}{contribution.text}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <aside className="project-resources" aria-label={`${project.title} ${copy.work.resources}`}>
                    <section className="project-tags" aria-labelledby={`project-tags-${project.title}`}>
                      <h4 id={`project-tags-${project.title}`}>{copy.work.tags}</h4>
                      <div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    </section>
                    <section className="project-links" aria-labelledby={`project-links-${project.title}`}>
                      <h4 id={`project-links-${project.title}`}>{copy.work.links}</h4>
                      <a href={project.githubHref} target="_blank" rel="noreferrer"><span className="project-link-icon" aria-hidden="true">GH</span>{copy.work.github} <ArrowUpRight /></a>
                      <a href={project.demoHref} target="_blank" rel="noreferrer"><span className="project-link-icon" aria-hidden="true">↗</span>{copy.work.demo} <ArrowUpRight /></a>
                    </section>
                  </aside>

                  <p className="project-more-note">{copy.work.more}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="container contact-card">
            <div className="contact-orbit" />
            <p className="eyebrow">START A CONVERSATION</p>
            <h2>{copy.contact.first}<br /><span>{copy.contact.second}</span></h2>
            <a className="button button-primary" href="mailto:weiyuwu47@gmail.com">Say hello <ArrowUpRight /></a>
            <p className="contact-detail"><a href="mailto:weiyuwu47@gmail.com">weiyuwu47@gmail.com</a><span>·</span><a href="https://x.com/YvonneXiaoyu" target="_blank" rel="noreferrer">X @YvonneXiaoyu</a><span>·</span><a href="https://xhslink.cn/m/4kQXDoukkpi" target="_blank" rel="noreferrer">{copy.contact.xiaohongshu}</a><span>·</span><span>{copy.contact.wechat}</span><span>·</span><a href="tel:+8613856030314">+86 13856030314</a></p>
          </div>
        </section>
      </main>

      {departureModalOpen && (
        <div className="modal-backdrop" role="presentation" onClick={closeDepartureModal}>
          <section className="departure-modal" role="dialog" aria-modal="true" aria-labelledby="departure-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={closeDepartureModal} aria-label={copy.departure.close}>×</button>
            <p className="eyebrow">A NOTE ON MY PATH</p>
            <h2 id="departure-title">{copy.departure.title}</h2>
            <div className="departure-modal-copy">
              {copy.departure.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <button className="button button-primary modal-confirm" type="button" onClick={closeDepartureModal}>{copy.departure.confirm}</button>
          </section>
        </div>
      )}

      <footer className="footer">
        <div className="container footer-inner"><span>© {new Date().getFullYear()} Yvonne Xiao</span><span>Built with intent &amp; curiosity.</span><a href="#top">{copy.contact.backToTop}</a></div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
