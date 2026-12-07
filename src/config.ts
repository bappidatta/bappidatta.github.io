/**
 * Central site configuration — single source of truth for site content.
 *
 * Professional history (EXPERIENCE, EDUCATION, AWARDS) is drawn from
 * public/Bappi_Datta_Resume.pdf and must not be edited without checking it.
 *
 * AI engineering content is deliberately conservative: anything not yet
 * confirmed is flagged with `needsReview` / `illustrative` so the site never
 * publishes an unverified technical claim.
 */

export const SITE = {
  url: "https://bappidatta.github.io",
  name: "Bappi Datta",
  title: "AI Engineer",
  description:
    "AI Engineer specializing in applied AI, retrieval-augmented generation, and agentic engineering — built on 14+ years of enterprise software engineering.",
  location: "Dhaka, Bangladesh",
  timezone: "UTC+6",
  resumeUrl: "/Bappi_Datta_Resume.pdf",
  ogImage: "/og-image.svg",
  analytics: {
    provider: null as "plausible" | "umami" | null,
    plausibleDomain: "example.com",
    umamiWebsiteId: "",
    umamiScriptUrl: "https://analytics.example.com/script.js",
  },
};

export const BRAND = {
  identity: "AI Engineer",
  headline: "Engineering Intelligence. Building What's Next.",
  supporting:
    "I build intelligent applications and agentic engineering workflows, combining AI capabilities with 14+ years of software engineering experience.",
  specializations: ["Applied AI", "Agentic Engineering", "RAG"],
  years: "14+",
  supportingIdentity: "Senior Full-Stack Software Engineer",
  positioning:
    "Fourteen-plus years of enterprise engineering depth, applied to building AI systems that hold up in production.",
  /** The four things that must never be conflated in copy. */
  distinctions: [
    {
      title: "Building AI-powered applications",
      body: "Retrieval-augmented generation systems and LLM-integrated applications I design and implement myself.",
    },
    {
      title: "Using agentic coding tools",
      body: "Kiro, Command Code, GitHub Copilot, and Codex as instruments in my development process — tools I use, not models I built.",
    },
    {
      title: "Designing agent capabilities",
      body: "Custom Skills, Workflows, and Powers that package reusable instructions and context for coding agents.",
    },
    {
      title: "Enterprise software engineering",
      body: "Fourteen-plus years of architecture, backend, data, and delivery work that the AI work is built on.",
    },
  ],
};

export type PillarId = "applied-ai" | "agentic-engineering" | "enterprise-engineering";

export const PILLARS: {
  id: PillarId;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  focus: string[];
  href: string;
}[] = [
  {
    id: "applied-ai",
    number: "01",
    title: "Applied AI",
    tagline: "Intelligent applications and RAG systems",
    summary:
      "Designing and building applications where retrieval, context, and language models do real work — from document ingestion through grounded response generation.",
    focus: [
      "Retrieval-augmented generation",
      "LLM integration",
      "Embeddings and semantic retrieval",
      "Document ingestion and chunking",
      "Context-aware applications",
    ],
    href: "/projects#applied-ai",
  },
  {
    id: "agentic-engineering",
    number: "02",
    title: "Agentic Engineering",
    tagline: "Better development experiences through agents",
    summary:
      "Structuring AI-assisted development so it is repeatable and verifiable: custom Skills, reusable Workflows, packaged Powers, and disciplined context management applied to legacy modernization.",
    focus: [
      "Custom agent Skills",
      "Reusable Workflows",
      "Packaged Powers",
      "Coding agent orchestration",
      "Legacy system modernization",
      "Developer productivity",
    ],
    href: "/projects#agentic-engineering",
  },
  {
    id: "enterprise-engineering",
    number: "03",
    title: "Enterprise Engineering",
    tagline: "The foundation behind reliable AI applications",
    summary:
      "Fourteen-plus years of software architecture, backend and data engineering, ERP and FinTech delivery, and technical leadership — the discipline that keeps AI applications maintainable.",
    focus: [
      "Software architecture",
      "Backend and API engineering",
      "Database engineering",
      "ERP and FinTech systems",
      "Cloud infrastructure",
      "Application modernization",
    ],
    href: "/projects#enterprise-engineering",
  },
];

/**
 * The agentic development loop. Stages describe how work is structured.
 * Which Skill, Workflow, or Power supports which stage is added here only
 * once specific artifacts are confirmed.
 */
export const AGENTIC_WORKFLOW: {
  id: string;
  step: string;
  title: string;
  /** One-line version used by the compact homepage loop */
  short: string;
  detail: string;
  discipline: string;
}[] = [
  {
    id: "understand",
    step: "01",
    title: "Understand the codebase",
    short: "Read before you change",
    detail:
      "Read the system before changing it: architecture, dependencies, data flow, and the constraints that are not written down anywhere.",
    discipline: "Context first",
  },
  {
    id: "decompose",
    step: "02",
    title: "Break down requirements",
    short: "Bounded units, explicit criteria",
    detail:
      "Turn a modernization goal into bounded units of work with explicit acceptance criteria, so each change is reviewable on its own.",
    discipline: "Bounded scope",
  },
  {
    id: "specify",
    step: "03",
    title: "Write the specification",
    short: "The contract an agent executes",
    detail:
      "Write the specification an agent — or an engineer — will execute against: interfaces, edge cases, and what must not change.",
    discipline: "Specification as contract",
  },
  {
    id: "delegate",
    step: "04",
    title: "Delegate to coding agents",
    short: "Scoped tasks with context attached",
    detail:
      "Hand agents well-scoped tasks with the right context attached, rather than open-ended prompts. Reusable instructions keep results consistent across tasks.",
    discipline: "Context management",
  },
  {
    id: "implement",
    step: "05",
    title: "Implement changes",
    short: "Incremental, inside the running system",
    detail:
      "Apply changes incrementally inside the existing system, preserving behaviour that the business depends on.",
    discipline: "Incremental change",
  },
  {
    id: "validate",
    step: "06",
    title: "Run tests and validations",
    short: "Tests and builds are the gate",
    detail:
      "Unit tests, integration tests, and builds are the gate. Generated code is a proposal until it passes verification.",
    discipline: "Verification is the gate",
  },
  {
    id: "review",
    step: "07",
    title: "Review and refine",
    short: "Read the diff as an engineer",
    detail:
      "Read the diff as an engineer: correctness, maintainability, and fit with the surrounding system. Refine, or send it back with better context.",
    discipline: "Engineering judgement",
  },
];

/**
 * Conceptual roles of the three reusable agent components.
 * `illustrative: true` keeps the UI honest until real artifacts are supplied.
 */
export const TOOLKIT_LAYERS: {
  id: "skill" | "workflow" | "power";
  title: string;
  role: string;
  body: string;
  question: string;
}[] = [
  {
    id: "skill",
    title: "Skill",
    role: "Specialized task capability",
    body: "Focused instructions that help an agent perform one narrow, repeatable task the way a competent engineer would.",
    question: "How does an agent perform this specific task well?",
  },
  {
    id: "workflow",
    title: "Workflow",
    role: "Multi-stage process",
    body: "A structured sequence that carries a development task from analysis through implementation, verification, and review.",
    question: "In what order, with what checkpoints, does this work happen?",
  },
  {
    id: "power",
    title: "Power",
    role: "Packaged capability and context",
    body: "Reusable capability bundled with the context an agent needs, so a team can apply it consistently without re-explaining the system.",
    question: "What capability and context should always travel together?",
  },
];

export const TOOLKIT_ILLUSTRATIVE = true;

export const PROFILE = {
  years: "14+",
  philosophy:
    "I understand systems before changing them, make changes verifiable, and leave code the next engineer can reason about. AI raises the cost of not having that judgement.",
  expertise: [
    {
      area: "Applied AI engineering",
      note: "RAG pipelines, LLM integration, embeddings, semantic retrieval, prompt engineering",
    },
    {
      area: "Agentic development",
      note: "Kiro Skills, Workflows, and Powers; structured agent delegation; legacy modernization",
    },
    {
      area: "Backend engineering",
      note: "C#, ASP.NET Core, ASP.NET MVC, Entity Framework, REST APIs",
    },
    {
      area: "Frontend engineering",
      note: "React, Next.js, JavaScript",
    },
    {
      area: "Data engineering",
      note: "SQL Server, stored procedures, complex queries, reporting",
    },
    {
      area: "Java and Spring",
      note: "Spring MVC, Spring Boot, core banking systems",
    },
    {
      area: "Cloud and delivery",
      note: "Azure, AWS, Docker, Git, GitHub Actions, CI/CD",
    },
  ],
};

/**
 * Technology presentation. Grouped by how the technology is used.
 * No proficiency scores, no percentages, no invented metrics.
 */
export const TECH_GROUPS: {
  id: string;
  category: string;
  intent: string;
  items: { name: string; note: string }[];
}[] = [
  {
    id: "ai-application",
    category: "AI Application Engineering",
    intent: "What I build intelligent applications with.",
    items: [
      { name: "RAG", note: "Ingestion, chunking, retrieval, grounded generation" },
      { name: "LLM integration", note: "Calling language models from application code" },
      { name: "Embeddings", note: "Vector representations for semantic search" },
      { name: "Semantic retrieval", note: "Relevance-based context selection" },
      { name: "Prompt engineering", note: "Structured instructions and output shaping" },
    ],
  },
  {
    id: "agentic-development",
    category: "Agentic Development",
    intent: "How I work with coding agents.",
    items: [
      { name: "Kiro", note: "Agentic coding, legacy modernization, custom capabilities" },
      { name: "Command Code", note: "Agentic coding and workflow tooling" },
      { name: "GitHub Copilot", note: "AI-assisted development" },
      { name: "Codex", note: "AI-assisted development" },
      { name: "Custom Skills", note: "Reusable instructions for specialized agent tasks" },
      { name: "Workflows", note: "Structured multi-stage development processes" },
      { name: "Powers", note: "Packaged capability and context for agents" },
    ],
  },
  {
    id: "software-engineering",
    category: "Software Engineering",
    intent: "The foundation the AI work runs on.",
    items: [
      { name: "C#", note: "Primary backend language" },
      { name: "ASP.NET Core", note: "APIs and application backends" },
      { name: "ASP.NET MVC", note: "Existing systems and modernization source" },
      { name: "Entity Framework", note: "Data access" },
      { name: "React", note: "Frontend applications" },
      { name: "Next.js", note: "Web platforms" },
      { name: "JavaScript", note: "Frontend and scripting" },
      { name: "SQL Server", note: "Stored procedures, complex queries, reporting" },
      { name: "Java", note: "Core banking systems" },
      { name: "Spring", note: "Spring MVC and Spring Boot" },
      { name: "Azure", note: "Cloud migration and services" },
      { name: "AWS", note: "Cloud infrastructure" },
      { name: "Docker", note: "Containerized delivery" },
      { name: "Git", note: "Version control" },
      { name: "GitHub Actions", note: "CI/CD pipelines" },
    ],
  },
];

export const LAB_CATEGORIES: { id: string; label: string; description: string }[] = [
  {
    id: "rag-experiments",
    label: "RAG Experiments",
    description: "Retrieval quality, chunking, and context construction.",
  },
  {
    id: "agentic-workflows",
    label: "Agentic Workflows",
    description: "Structured development processes with coding agents.",
  },
  {
    id: "ai-developer-tools",
    label: "AI Developer Tools",
    description: "Tooling that improves how software gets written.",
  },
  {
    id: "llm-applications",
    label: "LLM Applications",
    description: "Applications built around language model capabilities.",
  },
  {
    id: "intelligent-automation",
    label: "Intelligent Automation",
    description: "Automating multi-step work with AI in the loop.",
  },
  {
    id: "coding-agent-experiments",
    label: "Coding Agent Experiments",
    description: "Explorations in agent behaviour, context, and delegation.",
  },
];

export const LAB_KINDS = [
  "Professional Project",
  "Personal Project",
  "Prototype",
  "Experiment",
  "Research / Learning",
] as const;

export const EXPERIENCE = [
  {
    role: "Senior Software Engineer",
    company: "Ethos Risk Services",
    period: "Apr 2024 — Present",
    location: "Florida, United States",
    summary:
      "Designing and modernizing features with ASP.NET Core, React, and SQL Server.",
    points: [
      "Design and implement innovative features using ASP.NET Core, React, and SQL Server that enhance the application.",
      "Transition existing features from ASP.NET MVC and WebForms to modern frameworks like ASP.NET Core and React, ensuring seamless integration and improved functionality.",
      "Ensure code quality and reliability with comprehensive unit tests in NUnit and integration tests with Selenium.",
      "Work closely with product owners, designers, and developers to deliver high-quality software solutions.",
    ],
    stack: ["ASP.NET Core", "React", "SQL Server", "NUnit", "Selenium"],
  },
  {
    role: "Lead Software Engineer",
    company: "Arunima Group",
    period: "Jan 2019 — Mar 2024",
    location: "Dhaka, Bangladesh",
    summary:
      "Led a software development team; owned APIs, frontend, and reporting end to end.",
    points: [
      "Developed APIs using ASP.NET Core, Entity Framework, and SQL Server.",
      "Built a user-friendly frontend with React and Bootstrap for enhanced usability.",
      "Wrote complex SQL queries, stored procedures, and functions for generating detailed reports.",
      "Migrated a module from an on-premises server to Azure, leveraging cloud technology for enhanced scalability and accessibility.",
      "Managed the software development team to ensure efficient collaboration and project completion.",
      "Developed the company website using Next.js.",
    ],
    stack: [
      "ASP.NET Core",
      "Entity Framework",
      "React",
      "SQL Server",
      "Azure",
      "Next.js",
    ],
  },
  {
    role: "Co-founder",
    company: "Ntitas IT Limited",
    period: "Apr 2016 — Dec 2018",
    location: "Dhaka, Bangladesh",
    summary:
      "Co-founded a software company delivering finance and technology solutions.",
    points: [
      "Developed customized financial solutions for a leading microfinance company in Bangladesh, improving the client's efficiency and profitability.",
      "The project was featured on nextbillion.net, a leading resource for news on global development and social impact.",
      "Created a mobile app and analytical tools for the Bangladesh Police, enhancing their ability to gather and analyze data for more effective law enforcement and crime prevention.",
      "Co-founded and played a key role in the development and growth of Ntitas, a software development company focused on innovative solutions in the finance and technology sectors.",
    ],
    stack: ["C#", "ASP.NET", "SQL Server", "Mobile"],
  },
  {
    role: "Sr. Analyst Programmer",
    company: "Southtech Group",
    period: "Apr 2013 — Mar 2016",
    location: "Dhaka, Bangladesh",
    summary:
      "Core banking development; Scrum Master; CMMI Level 5 process compliance.",
    points: [
      "Led the development of new features for existing core banking systems, improving functionality and usability for clients.",
      "Planned and implemented a web-based centralized core banking system using Java Spring, increasing efficiency and scalability.",
      "Acted as Scrum Master, guiding the team through agile development methodologies and ensuring successful project delivery.",
      "Maintained a focus on quality and process excellence, resulting in CMMI Level 5 compliance.",
    ],
    stack: ["Java", "Spring MVC", "SQL", "Agile/Scrum", "CMMI"],
  },
  {
    role: "Software Engineer",
    company: "Arunima Group",
    period: "Apr 2011 — Mar 2013",
    location: "Dhaka, Bangladesh",
    summary: "Full-stack developer building an ERP product.",
    points: [
      "Worked as a full-stack developer and developed an ERP using ASP.NET MVC and SQL Server.",
    ],
    stack: ["ASP.NET MVC", "SQL Server", "C#"],
  },
];

export const EDUCATION = [
  {
    degree: "B.Sc. Computer Science & Engineering",
    school: "Shahjalal University of Science and Technology",
    period: "2006 — 2010",
    location: "Sylhet, Bangladesh",
  },
];

/** Completed coursework — not a certification. */
export const COURSES = [
  {
    title: "Project Management Professionals (PMP)® Exam Preparation Course",
    provider: "PMaspire",
    period: "Aug 2021",
    location: "Dhaka, Bangladesh",
    note: "Exam preparation course — not a certification",
  },
];

export const AWARDS = [
  {
    title: "Runner-up, Code Warriors Challenge 2014",
    org: "BASIS, BITM",
    period: "2014",
  },
];

export const SOCIALS = [
  { name: "GitHub", url: "https://github.com/bappidatta", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/bappidatta",
    icon: "linkedin",
  },
  { name: "Email", url: "mailto:bappi.sust@gmail.com", icon: "mail" },
];

export const EMAIL = "bappi.sust@gmail.com";
