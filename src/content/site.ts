export type Project = {
  title: string
  description: string
  tech: string[]
  href?: string
  repo?: string
  status?: 'live' | 'in-progress' | 'planned'
}

export const site = {
  name: 'Manuel Almeida',
  roleLine: 'Full-Stack Developer',
  intro:
    'I like clean, scalable code with robust and secure architectural design. Fast iteration and intuitive user interfaces.',
  location: 'Malmö, Sweden',
  email: 'ale121791@gmail.com',
  phone: '0720392470',
  address: 'Annebergsgatan 25, Malmö, Skåne',
  links: {
    github: 'https://github.com/AlejandroA07',
    linkedin: 'https://www.linkedin.com/in/leivaalmeida',
  },
  cv: {
    label: 'Download CV',
    href: '/cv.pdf',
    enabled: true,
  },
  about: [
    "I'm a Full-Stack Developer with 2 years of professional experience building robust backend systems and modern web applications.",
    "My journey began in 2021 with a Udemy JavaScript course. I then completed a 2-year System Development program with a focus on security at JENSEN in Malmö, where I gained strong foundations in .NET Core, C#, MySQL, Microsoft Azure, and MVC.",
    "Through internships and a full-time role at Aveer Consulting, I expanded my skills with Spring Boot, Java, PostgreSQL, Vite + React + TypeScript, AWS, and modern CI/CD practices. I also contributed to core feature development during a part-time internship at WorkReady Sverige.",
    "Driven by continuous improvement, I’m always working on personal projects to sharpen my skills, explore new technologies, design patterns, and algorithms.",
  ],
  personalSpace: {
    title: 'Personal Space',
    blurb:
      'Optional section for recruiters: my hardware, tooling, and the workflow I use to build and ship.',
    cards: [
      {
        id: 'main-stack',
        title: 'Tech stack',
        intro:
          'The technologies I use to build scalable backends and modern, responsive web applications.',
        bullets: [
          'Databases: PostgreSQL, MySQL, MongoDB, SQLite',
          'Backend: .NET 9, C#, Entity Framework, Spring Boot, Java, Gradle',
          'Frontend: React, TypeScript, JavaScript, MVC, Vite',
          'Architecture: Clean, Onion, Hexagonal, DDD, SOLID, CQRS',
          'Cloud: Vercel, Railway, AWS',
        ],
        details:
          'I specialize in building scalable and maintainable applications using modern .NET and Java/Spring Boot on the backend, alongside React and MVC on the frontend. I am deeply committed to writing clean, testable code following advanced patterns like Onion and Hexagonal Architecture to ensure long-term maintainability.',
      },
      {
        id: 'coding-workflow',
        title: 'Coding workflow',
        intro:
          'My development workflow is optimized for focus, precision, and AI-assisted for speed.',
        bullets: [
          'Editor: VS Code, Antigravity (Previously Cursor)',
          'Terminal: Warp',
          'CLI Tools: Gemini CLI, Aider, OpenCode',
          'Task & Knowledge: Linear + Obsidian (Synced)',
          'Containerization: Docker Compose & Kubernetes',
        ],
        details:
          'My workflow relies on a high-performance terminal like Warp and a heavily optimized VS Code setup. I use Codex primarily on my laptop for strategic planning and high-level architecture, while using Aider and specialized CLIs to execute well-defined, isolated tasks across the codebase.',
      },
      {
        id: 'ai-setup',
        title: 'Local & Cloud AI',
        intro:
          'A hybrid AI setup running powerful local models and state-of-the-art cloud LLMs.',
        bullets: [
          'Local: llama.cpp (Qwen 3.5 35B Q4_K_M), Qwen 3 Coder',
          'Planning: OpenAI Codex (Laptop primary)',
          'Image & Video: ComfyUI, Qwen Image, ltx 2',
          'Others: Skills, Prompt Engineering, Agentic Workflows',
        ],
        details:
          'My strategy involves high-level planning using Codex on my laptop, while the actual implementation and code writing is assisted by a combination of local LLMs with OpenCode and Gemini CLI for faster code delivery.',
      },
      {
        id: 'mcp-servers',
        title: 'MCP Servers',
        intro:
          'Extending AI capabilities with the Model Context Protocol for deep codebase integration.',
        bullets: [
          'Context-7',
          'GitHub & Google Search MCP',
          'Local File System MCP',
          'Custom specialized servers',
        ],
        details:
          'I use MCP servers like Context-7 to eliminate AI hallucinations by providing direct access to the latest official documentation for libraries and frameworks. This ensures the AI has up-to-the-minute context on new syntax and APIs, enabling highly precise code generation and intelligent technical search without the limitations of outdated training data.',
      },
      {
        id: 'hardware',
        title: 'Hardware',
        intro:
          'A dual setup for maximum flexibility: performance when needed, portability when I’m on the move.',
        bullets: [
          'Desktop: 32GB RAM, RTX 3060 12GB VRAM',
          'Laptop: MacBook Air (M4-series, 16GB RAM)',
          'Dual setup for maximum flexibility and performance',
        ],
        details:
          'I work with a Windows desktop optimized for local AI development and heavy workloads, complemented by a lightweight MacBook Air with the latest M4 chip. This combination gives me the best of both worlds — raw performance when needed and portability when I’m on the move.',
      },
      {
        id: 'hobbies',
        title: 'Hobbies',
        intro:
          'The things I enjoy outside of coding — they keep me creative, grounded, and curious.',
        bullets: [
          'Playing guitar and singing',
          'Ping pong with friends',
          'Spending time with family',
        ],
        details:
          "When I'm not coding, I enjoy playing the guitar and singing with my family. Playing ping pong with friends is also one of my favorite ways to disconnect and have fun.",
      },
      {
        id: 'training',
        title: 'Training',
        intro:
          'Staying active helps me keep energy and consistency in both work and life.',
        bullets: [
          'Gym training & running',
          'Boxing at Kubansk Boxningklubb',
          'Massage & Stretching',
        ],
        details:
          "I stay active by going to the gym, running regularly, and training at Kubansk Boxningklubb. I also prioritize massage and stretching for recovery and long-term health — it carries over into how I work and improve.",
      },
    ],
  },
  projects: [
    {
      title: 'Westcoast Cars',
      description:
        'Personal project that I started during my studies at JENSEN and have continued developing for learning purposes. It is built upon .NET 9, C#, Entity Framework, MySQL, and MVC.',
      tech: ['.NET 9', 'C#', 'Entity Framework', 'MySQL', 'MVC'],
      status: 'live',
      repo: 'https://github.com/',
      href: 'https://webb-production-3213.up.railway.app/',
    },
    {
      title: 'SocialSync',
      description: 'Personal project intended to help people find events around them.',
      tech: [
        'Spring Boot',
        'Java',
        'Gradle',
        'MongoDB',
        'Vite',
        'React',
        'TypeScript',
      ],
      status: 'in-progress',
      repo: 'https://github.com/',
    },
    {
      title: 'Chess Trainer',
      description: 'Planned: a tool to practice tactics and track progress.',
      tech: ['React', 'TypeScript'],
      status: 'planned',
    },
  ] satisfies Project[],
} as const
