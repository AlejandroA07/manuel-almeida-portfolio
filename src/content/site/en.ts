import { PROJECT_STATUS, type SiteContent } from '../../types/site'

export const siteEn: SiteContent = {
    name: 'Manuel Almeida',
    roleLine:
      'Backend-focused Full-Stack Developer · Java · Spring Boot · React · TypeScript',
    navItems: [
      { label: 'Projects', href: '#projects' },
      { label: 'Experience', href: '#experience' },
      { label: 'Strengths', href: '#strengths' },
      { label: 'Personal', href: '#personal-space' },
      { label: 'Contact', href: '#contact' },
    ],
    cv: {
      enabled: true,
      fileName: 'manuel-almeida-cv-en.pdf',
      href: '/cv-en.pdf',
      label: 'Download CV',
    },
    contact: {
      address: 'Annebergsgatan 25, Malmö, Skåne',
      email: 'ale121791@gmail.com',
      location: 'Malmö, Sweden',
      phone: '0720392470',
    },
    seo: {
      description:
        'Portfolio of Manuel Almeida, a backend-focused full-stack developer building secure and maintainable products with Java, Spring Boot, React, and TypeScript.',
      imageAlt:
        'Branded social preview for Manuel Almeida portfolio highlighting Java, Spring Boot, React, and TypeScript expertise.',
      imagePath: '/og-image.svg',
      siteUrl: 'https://manuel-almeida-portfolio.vercel.app',
      title: 'Manuel Almeida · Backend-focused Full-Stack Developer',
    },
    hero: {
      availability:
        'Based in Malmö and open to product-focused engineering opportunities.',
      ctaHref: '#projects',
      ctaLabel: 'See selected projects',
      intro:
        'I build backend-strong web applications with focus on clean architecture, security-minded decisions, and frontend experiences that stay simple, fast, and maintainable.',
      supportingPoints: [
        '2+ years of coding experience',
        'Spring Boot, Java, PostgreSQL, React, TypeScript',
        'Clean and testable architecture',
      ],
      title:
        'I help teams ship robust products with strong backend foundations and pragmatic frontend delivery.',
    },
    projectsSection: {
      architectureLabel: 'Architecture',
      eyebrow: 'Selected work',
      fallbackLinkLabel: 'Links will be added when the project is ready to share.',
      featuredLabel: 'Featured project',
      intro:
        'These projects show how I think about delivery: clear domain boundaries, maintainable backend code, and product decisions that can grow without turning the codebase into chaos.',
      items: [
        {
          architecture:
            'Monolithic MVC app with layered backend structure, Entity Framework data access, and Railway deployment.',
          description:
            'A car dealership platform I started during my studies and kept evolving to improve domain modelling, CRUD workflows, and production deployment discipline.',
          featured: true,
          href: 'https://webb-production-3213.up.railway.app/',
          outcome:
            'Strengthened my experience with Entity Framework relationships, admin workflows, deployment pipelines, and the tradeoffs of growing an MVC codebase over time.',
          role:
            'Solo builder responsible for backend, data model, UI flows, and deployment.',
          status: PROJECT_STATUS.LIVE,
          tech: ['.NET 9', 'C#', 'Entity Framework', 'MySQL', 'MVC', 'Railway', 'Razor', 'Docker Compose', 'Auth Microservice', 'JWT', 'CQRS'],
          title: 'Westcoast Cars',
        },
        {
          architecture:
            'Spring Boot API connected to a React + TypeScript frontend for event discovery workflows.',
          description:
            'An event discovery concept focused on helping people find relevant activities nearby through a cleaner search and browsing experience.',
          featured: false,
          linkNote:
            'Repository link will be published when the project reaches a cleaner public state.',
          outcome:
            'Deepened my understanding of Spring Boot service design, MongoDB-backed domain modelling, and API-to-frontend integration patterns.',
          role:
            'Solo builder shaping the domain, backend services, and frontend integration.',
          status: PROJECT_STATUS.IN_PROGRESS,
          tech: [
            'Spring Boot',
            'Java',
            'Gradle',
            'MongoDB',
            'React',
            'TypeScript',
            'Vite',
          ],
          title: 'SocialSync',
        },
        {
          architecture:
            'Planned React + TypeScript application for focused practice loops and progress tracking.',
          description:
            'A future project for training chess tactics through repetition, feedback loops, and measurable progression.',
          featured: false,
          linkNote:
            'Concept phase — implementation starts after the current portfolio and event product iterations.',
          outcome:
            'Reserved as a product-thinking exercise around habit formation, state management, and learning-oriented UX.',
          role: 'Planned solo build from product framing to implementation.',
          status: PROJECT_STATUS.PLANNED,
          tech: ['React', 'TypeScript'],
          title: 'Chess Trainer',
        },
      ],
      livePreviewLabel: 'Live preview',
      outcomeLabel: 'Outcome / learning',
      repositoryLabel: 'Repository',
      roleLabel: 'Role',
      title: 'Projects that show how I build',
    },
    experienceSection: {
      body: [
        "I'm a Full-Stack Developer with 2 years of professional experience building robust backend systems and modern web applications.",
        'My path includes a security-focused system development program at JENSEN in Malmö, internships, and professional work where I strengthened my foundations in .NET, Java, Spring Boot, PostgreSQL, React, TypeScript, Azure, and CI/CD practices.',
        'What I care about most is turning complexity into a structure the team can live with: clear boundaries, maintainable code, and enough product empathy to deliver something useful without overengineering it.',
      ],
      eyebrow: 'Experience & impact',
      highlights: [
        {
          description:
            'Professional work across internships and full-time delivery, with real responsibility for feature development and iteration.',
          label: 'Professional experience',
          value: '2 years',
        },
        {
          description:
            'Security-focused education plus hands-on backend delivery in .NET and Spring Boot ecosystems.',
          label: 'Core foundation',
          value: 'Security + backend',
        },
        {
          description:
            'Comfortable moving between database design, APIs, frontend integration, and deployment workflows.',
          label: 'Delivery span',
          value: 'Database → UI',
        },
      ],
      title: 'Experience that translates into product delivery',
    },
    strengthsSection: {
      eyebrow: 'How I work',
      intro:
        'I’m most valuable when a team needs someone who cares about fundamentals: backend structure, readable code, and decisions that still make sense six months later.',
      items: [
        {
          description:
            'I use Clean, Onion, and Hexagonal thinking to keep responsibilities separated and the codebase easier to evolve.',
          title: 'Architecture first',
        },
        {
          description:
            'I prefer designs that make testing, refactoring, and ownership clearer instead of chasing short-term speed at the cost of maintainability.',
          title: 'Maintainable delivery',
        },
        {
          description:
            'My background pushes me to think about secure defaults, data handling, and production tradeoffs early rather than bolting them on later.',
          title: 'Security mindset',
        },
        {
          description:
            'I’m comfortable working across React, TypeScript, Java, Spring Boot, SQL, and deployment tooling to move ideas from concept to shipped product.',
          title: 'Full-stack execution',
        },
      ],
      title: 'Strengths I bring to an engineering team',
    },
    personalSection: {
      closeLabel: 'Close',
      eyebrow: 'Beyond the code',
      intro:
        'A short look at the habits and interests that shape how I work — without turning the portfolio into a tooling catalog.',
      items: [
        {
          bullets: [
            'I care about strong foundations before fancy abstractions',
            'I prefer clarity, documentation, and code teams can extend safely',
            'I enjoy pairing architecture thinking with practical delivery',
          ],
          details:
            'My default mode is to understand the problem first, then choose the simplest structure that can survive real product growth. That usually means better boundaries, fewer surprises, and calmer maintenance later.',
          id: 'working-style',
          intro: 'The principles that shape how I make technical decisions.',
          title: 'Working style',
        },
        {
          bullets: [
            'VS Code, terminal workflows, and Docker-based setups',
            'AI tools used to accelerate execution, not replace understanding',
            'Continuous learning through personal projects and iteration',
          ],
          details:
            'I use modern tools to move faster, but I care much more about whether the architecture is sound and the code is understandable than about collecting trendy setups.',
          id: 'tooling',
          intro: 'Tools matter, but only when they improve quality and focus.',
          title: 'Tools with purpose',
        },
        {
          bullets: [
            'Gym training, running, and boxing',
            'Playing guitar and singing with family',
            'Time with friends and family to stay grounded',
          ],
          details:
            'Outside work, I value habits that keep me consistent and curious. Training, music, and family time help me bring better energy and perspective into engineering work.',
          id: 'outside-work',
          intro: 'The routines that keep me balanced and consistent.',
          title: 'Life outside work',
        },
      ],
      openLabel: 'Open',
      title: 'A bit more about me',
    },
    contactSection: {
      eyebrow: 'Contact',
      intro:
        'If you’re hiring for a role where strong backend fundamentals, product-minded full-stack delivery, and maintainable architecture matter, I’d love to talk.',
      lead: 'Let’s talk about backend systems, product delivery, or your next team need.',
      primaryLinks: [
        { label: 'Email', href: 'mailto:ale121791@gmail.com' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
        { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
      ],
      title: 'Let’s talk',
    },
    ui: {
      footer: {
        builtWithLabel:
          'Built with React and TypeScript.',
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
        [PROJECT_STATUS.LIVE]: 'live',
        [PROJECT_STATUS.IN_PROGRESS]: 'in progress',
        [PROJECT_STATUS.PLANNED]: 'planned',
      },
    },
  }
