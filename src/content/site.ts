export type Project = {
  title: string
  description: string
  tech: string[]
  href?: string
  repo?: string
  status?: 'live' | 'in-progress' | 'planned'
}

export type SkillGroup = {
  title: string
  items: string[]
}

export const site = {
  name: 'Manuel Almeida',
  roleLine: 'Full-Stack Developer | Java • Spring Boot • React • TypeScript',
  intro:
    'I build clean, reliable web apps with a strong backend foundation and a focus on great UX.',
  location: 'Stockholm, Sweden',
  email: 'manuel@example.com',
  links: {
    github: 'https://github.com/AlejandroA07',
    linkedin: 'https://www.linkedin.com/',
  },
  cv: {
    label: 'Download CV',
    href: '/cv.pdf',
    enabled: false,
  },
  about: [
    'I’m a full‑stack developer focused on building thoughtful products with modern web technologies.',
    'Right now I’m shipping projects, leveling up architecture skills, and keeping my workflow simple and repeatable.',
  ],
  personalSpace: {
    title: 'Personal Space',
    blurb:
      'Optional section for recruiters: my hardware, tooling, and the workflow I use to build and ship.',
    hardware: [
      'Desktop: 32GB RAM • RTX 3060 12GB • (add CPU/storage)',
      'Laptop: MacBook Air (add year/spec)',
    ],
    workflow: [
      'VS Code • GitHub • Docker',
      'Obsidian (notes) • Linear (planning)',
      'AI: Ollama • Continue.dev • Gemini API (optional)',
    ],
  },
  projects: [
    {
      title: 'Westcoast Cars',
      description:
        'A full‑stack app for browsing cars, managing listings, and showcasing a modern UI.',
      tech: ['React', 'TypeScript', 'Vite'],
      status: 'live',
      repo: 'https://github.com/',
      href: 'https://example.com',
    },
    {
      title: 'SocialSync',
      description: 'Social content planning with a clean workflow and fast iteration.',
      tech: ['React', 'TypeScript'],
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
  skills: [
    {
      title: 'Backend',
      items: ['Java', 'Spring Boot', 'REST APIs', 'SQL'],
    },
    {
      title: 'Frontend',
      items: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    },
    {
      title: 'Tools',
      items: ['GitHub', 'Docker', 'CI/CD', 'Linux'],
    },
  ] satisfies SkillGroup[],
} as const
