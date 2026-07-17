import { PROJECT_STATUS, type SiteContent } from '../../types/site'

export const siteEn: SiteContent = {
  name: 'Manuel Almeida',
  roleLine: '.NET Backend Developer · Malmö, Sweden',
  navItems: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  cv: {
    enabled: true,
    fileName: 'manuel-almeida-cv-english.pdf',
    href: '/cv-en.pdf',
    label: 'Download CV',
  },
  contact: {
    email: 'ale121791@gmail.com',
    location: 'Malmö, Sweden',
  },
  seo: {
    description:
      'Portfolio of Manuel Almeida, a .NET backend developer building secure and maintainable applications with C#, ASP.NET Core, Entity Framework Core, and PostgreSQL.',
    imageAlt:
      'Manuel Almeida, .NET Backend Developer — C#, ASP.NET Core, Entity Framework Core, and PostgreSQL.',
    imagePath: '/og-image.svg',
    siteUrl: 'https://manuel-almeida-portfolio.vercel.app',
    title: 'Manuel Almeida · .NET Backend Developer',
  },
  hero: {
    availability: 'Open to backend and .NET development opportunities.',
    ctaHref: '#projects',
    ctaLabel: 'Explore my work',
    intro:
      'I mainly work with C#, ASP.NET Core, Entity Framework Core, databases and backend architectures focused on security, maintainability, and clear separation of responsibilities.',
    supportingPoints: [
      'C# & ASP.NET Core',
      'Entity Framework Core',
      'REST APIs & PostgreSQL',
    ],
    title: '.NET backend developer focused on APIs, data, and maintainable systems.',
    focus: {
      description:
        'A personal digital-butler application designed to manage the digital side of everyday life and grow into new assistant-style capabilities.',
      href: 'https://github.com/AlejandroA07/Alfred',
      label: 'Now building',
      linkLabel: 'View Alfred on GitHub',
      stack: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'React'],
      title: 'Alfred',
    },
  },
  projectsSection: {
    architectureLabel: 'Technical direction',
    activeLabel: 'Active builds',
    eyebrow: 'Selected projects',
    fallbackLinkLabel: 'Project details will be added as development progresses.',
    featuredLabel: 'Flagship project',
    intro:
      'A transparent look at what I am building now. Each project is still evolving, and the repositories show the decisions, structure, and progress behind the work.',
    items: [
      {
        architecture:
          'A .NET 10 modular monolith with ASP.NET Core, Entity Framework Core, PostgreSQL, and a React + TypeScript PWA.',
        description:
          'Alfred is a personal digital-butler application named after Batman’s famously capable butler. It is designed as an extensible system for managing the digital side of everyday life, including finances, reminders, purchases, planning, and future assistant-style automations.',
        featured: true,
        outcome:
          'Establishing dependable modules and preparing the application for its first VPS deployment.',
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/Alfred',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [
          '.NET 10',
          'ASP.NET Core',
          'Entity Framework Core',
          'PostgreSQL',
          'React 19',
          'TypeScript',
          'Docker Compose',
        ],
        title: 'Alfred',
      },
      {
        architecture:
          'Clean Architecture with a REST API and MVC client, backed by Entity Framework Core and PostgreSQL.',
        description:
          'Westcoast Cars is a car dealership platform covering catalogue management, authentication, administrative workflows, and customer-facing vehicle discovery.',
        featured: false,
        outcome:
          'The project is under active development. The present focus is strengthening its architecture, authentication, automated testing, and deployment readiness.',
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/car-dealer',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [
          '.NET 10',
          'ASP.NET Core',
          'EF Core',
          'PostgreSQL',
          'CQRS',
          'JWT',
          'Docker',
        ],
        title: 'Westcoast Cars',
      },
      {
        architecture:
          'An early .NET 10 application foundation with deterministic verification, CI, and security checks.',
        description:
          'Solo Master is a personalised learning platform designed to help users build a serious and structured approach to learning. Users will be able to shape their own learning path and follow a method that goes beyond short-term memorisation, focusing instead on deeper understanding, long-term retention, and the ability to explain and apply what they have learned.',
        featured: false,
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/solo-master',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: ['.NET 10', 'ASP.NET Core', 'Razor Pages', 'EF Core', 'SQLite', 'GitHub Actions'],
        title: 'Solo Master',
      },
      {
        description:
          'Reserved for future development. Scope, stack, and repository details will be added when implementation begins.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'Focus Training Mapper',
      },
      {
        description:
          'Reserved for future development. Scope, stack, and repository details will be added when implementation begins.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'Chess Hustle',
      },
      {
        description:
          'Reserved for future development. Scope, stack, and repository details will be added when implementation begins.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'RabattGiganten',
      },
    ],
    livePreviewLabel: 'Open live preview',
    outcomeLabel: 'Current focus',
    repositoryLabel: 'View repository',
    title: 'Work in progress, built in public',
    upcomingIntro:
      'These projects are intentionally left without technical claims until development begins.',
    upcomingLabel: 'Next in the workshop',
  },
  experienceSection: {
    eyebrow: 'Professional experience',
    intro:
      'Hands-on experience across backend development, API integration, debugging, testing, frontend integration, and delivery workflows.',
    items: [
      {
        company: 'WorkReady Sverige AB',
        description: [
          'Contributed to a platform designed to help developers find employment, working with a Java 21 and Spring Boot backend and a React, TypeScript, and Vite frontend.',
          'Developed a core data workflow for fetching, processing, and structuring information about jobs and employers from external sources. Restructured and refactored an AI-generated frontend codebase using SOLID principles.',
        ],
        location: 'Malmö, Sweden',
        period: 'Oct 2025 — Jan 2026',
        role: 'Software Developer Intern · Part-time',
        tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript'],
      },
      {
        company: 'Aveer Consulting AB',
        description: [
          'Worked as a full-stack developer on an internal product, focusing on backend development with C# and .NET and frontend development with React and Next.js.',
          'Designed and extended REST APIs, worked with MongoDB-backed functionality, and supported integration, debugging, testing, and feature delivery in an Agile team.',
        ],
        location: 'Gothenburg, Sweden',
        period: 'Jun 2024 — Nov 2024',
        role: 'Software Developer',
        tech: ['C#', '.NET', 'REST APIs', 'MongoDB', 'React', 'Next.js', 'Microsoft Azure'],
      },
      {
        company: 'Aveer Consulting AB',
        description: [
          'Developed backend functionality and RESTful APIs using C# and .NET as part of an internal software initiative.',
          'Worked with API design, system integration, debugging, testing, and collaborative Git workflows in a professional team environment.',
        ],
        location: 'Gothenburg, Sweden',
        period: 'Oct 2023 — May 2024',
        role: 'Software Developer Intern · LIA 1 & LIA 2',
        tech: ['C#', '.NET', 'REST APIs', 'Testing', 'Git'],
      },
    ],
    title: 'Experience grounded in delivery',
  },
  skillsSection: {
    eyebrow: 'Technical skills',
    intro:
      'Backend is my main focus, supported by the frontend, cloud, and delivery skills needed to move a feature from idea to working software.',
    items: [
      {
        title: 'Backend',
        items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST APIs', 'MVC', 'CQRS', 'JWT', 'ASP.NET Core Identity'],
      },
      {
        title: 'Data',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
      },
      {
        title: 'Architecture & quality',
        items: ['Clean Architecture', 'Modular monoliths', 'Layered architecture', 'SOLID', 'Automated testing', 'xUnit'],
      },
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'Vite', 'JavaScript', 'HTML', 'CSS'],
      },
      {
        title: 'Cloud & delivery',
        items: ['Microsoft Azure', 'Docker', 'Docker Compose', 'CI/CD', 'GitHub Actions', 'Git', 'Bitbucket', 'Agile', 'Scrum'],
      },
    ],
    title: 'A backend-first toolkit',
  },
  aboutSection: {
    eyebrow: 'About',
    paragraphs: [
      'I am a backend-focused .NET developer based in Malmö. I completed a two-year systems development programme specialising in secure software development and have since applied that knowledge through professional roles and ongoing .NET projects.',
      'While backend development is my main focus, I also work with React, TypeScript, Next.js, and both relational and NoSQL databases.',
    ],
    portraitAlt: 'Portrait of Manuel Almeida wearing a Coders at Work shirt.',
    principles: ['Understand the problem before choosing the abstraction', 'Make security and testing part of the design', 'Prefer clear, maintainable systems over unnecessary complexity'],
    principlesLabel: 'How I approach the work',
    title: 'Backend focus, product perspective',
  },
  contactSection: {
    eyebrow: 'Contact',
    intro:
      'I am based in Malmö and open to backend and .NET development roles. If my experience fits what your team is building, I would be glad to hear from you.',
    lead: 'Let’s build something dependable.',
    primaryLinks: [
      { label: 'Email', href: 'mailto:ale121791@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
      { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
    ],
    title: 'Start a conversation',
  },
  ui: {
    footer: {
      builtWithLabel: 'Built with React and TypeScript.',
      contactLabel: 'Contact',
      links: [
        { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
        { label: 'Back to top', href: '#home' },
      ],
    },
    header: {
      closeMenuLabel: 'Close navigation menu',
      darkLabel: 'Dark',
      languageToggleLabel: 'Switch language to Swedish',
      lightLabel: 'Light',
      openMenuLabel: 'Open navigation menu',
      switchToDarkLabel: 'Switch to dark mode',
      switchToLightLabel: 'Switch to light mode',
    },
    linkedInLabel: 'LinkedIn',
    skipToContentLabel: 'Skip to content',
    statusLabels: {
      [PROJECT_STATUS.IN_PROGRESS]: 'Work in progress',
    },
  },
}
