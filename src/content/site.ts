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
        title: 'Most used stack',
        intro:
          'The stack I use the most for building scalable backends and modern, responsive UIs.',
        bullets: [
          'Backend: Java 17, Spring Boot 3, .NET',
          'Frontend: React, TypeScript, Vite',
          'Architecture: Clean Architecture, DDD, SOLID, CQRS',
          'Databases: PostgreSQL, MySQL, MongoDB',
          'Tools: Docker, Git, Linux',
        ],
        details:
          'I specialize in building scalable and maintainable applications using modern Java/Spring Boot on the backend and React + TypeScript on the frontend. I strongly believe in writing clean, testable code following industry best practices like Clean Architecture and Domain-Driven Design.',
      },
      {
        id: 'coding-workflow',
        title: 'Coding workflow',
        intro:
          'My development workflow is optimized for focus and speed.',
        bullets: [
          'Editor: VS Code + Continue.dev',
          'AI: Ollama (deepseek-coder-v2) on desktop + Gemini on MacBook',
          'Task Management: Linear',
          'Knowledge Base: Obsidian + private GitHub sync',
          'Environment: Docker Compose',
        ],
        details:
          'I use a hybrid AI setup — running powerful local models on my desktop with the RTX 3060 and Gemini on my MacBook. Everything is carefully organized with Linear for tasks and Obsidian for notes, allowing me to switch seamlessly between machines while maintaining full control and privacy.',
      },
      {
        id: 'technologies-used',
        title: 'Technologies used',
        intro:
          'A snapshot of the technologies I’ve used in real projects and professional work.',
        bullets: [
          'Java • Spring Boot • React • TypeScript • Vite',
          '.NET • Entity Framework • Docker • PostgreSQL',
          'Clean Architecture • DDD • CQRS + MediatR',
          'Git • Jira • Tailwind • Framer Motion',
        ],
        details:
          "I have hands-on experience with a wide range of modern technologies. Whether it's building microservices in Spring Boot, creating responsive interfaces in React, or setting up complete Docker environments, I enjoy learning and applying the right tool for each challenge.",
      },
      {
        id: 'hardware',
        title: 'Hardware',
        intro:
          'A dual setup for maximum flexibility: performance when needed, portability when I’m on the move.',
        bullets: [
          'Desktop: 32GB RAM, RTX 3060 12GB VRAM, powerful workstation',
          'Laptop: MacBook Air (M-series, 16GB RAM)',
          'Dual setup for maximum flexibility and performance',
        ],
        details:
          'I work with a powerful Windows desktop optimized for local AI development and heavy workloads, complemented by a lightweight MacBook Air for mobility. This combination gives me the best of both worlds — raw performance when needed and portability when I’m on the move.',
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
          "When I'm not coding I enjoy playing the guitar and singing with my wife and daughter. Playing ping pong with friends is also one of my favorite ways to disconnect and have fun.",
      },
      {
        id: 'training',
        title: 'Training',
        intro:
          'Staying active helps me keep energy and consistency in both work and life.',
        bullets: [
          'Gym training & running',
          'Boxing at Kubansk Boxningklubb',
        ],
        details:
          "I stay active by going to the gym, running regularly, and training at Kubansk Boxningklubb. Training is where I reset and build discipline — it carries over into how I work and improve.",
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
