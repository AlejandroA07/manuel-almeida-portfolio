import { PROJECT_STATUS, SITE_LOCALE, type SiteContent, type SiteLocale } from '../types/site'

export const siteByLocale: Record<SiteLocale, SiteContent> = {
  [SITE_LOCALE.EN]: {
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
        'My path includes a security-focused system development program at JENSEN in Malmö, internships, and professional work where I strengthened my foundations in .NET, Java, Spring Boot, PostgreSQL, React, TypeScript, AWS, and CI/CD practices.',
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
          'Built with React, TypeScript, and a backend-first mindset.',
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
  },
  [SITE_LOCALE.SV]: {
    name: 'Manuel Almeida',
    roleLine:
      'Backend-fokuserad Full-Stack Developer · Java · Spring Boot · React · TypeScript',
    navItems: [
      { label: 'Projekt', href: '#projects' },
      { label: 'Erfarenhet', href: '#experience' },
      { label: 'Styrkor', href: '#strengths' },
      { label: 'Personligt', href: '#personal-space' },
      { label: 'Kontakt', href: '#contact' },
    ],
    cv: {
      enabled: true,
      fileName: 'manuel-almeida-cv-sv.pdf',
      href: '/cv-sv.pdf',
      label: 'Ladda ner CV',
    },
    contact: {
      address: 'Annebergsgatan 25, Malmö, Skåne',
      email: 'ale121791@gmail.com',
      location: 'Malmö, Sverige',
      phone: '0720392470',
    },
    seo: {
      description:
        'Portfolio för Manuel Almeida, en backend-fokuserad full-stack-utvecklare som bygger säkra och hållbara produkter med Java, Spring Boot, React och TypeScript.',
      imageAlt:
        'Social förhandsvisning för Manuel Almeidas portfolio med fokus på Java, Spring Boot, React och TypeScript.',
      imagePath: '/og-image.svg',
      siteUrl: 'https://manuel-almeida-portfolio.vercel.app',
      title: 'Manuel Almeida · Backend-fokuserad Full-Stack Developer',
    },
    hero: {
      availability:
        'Baseras i Malmö och är öppen för produktfokuserade utvecklarroller.',
      ctaHref: '#projects',
      ctaLabel: 'Se utvalda projekt',
      intro:
        'Jag bygger backend-tunga webbapplikationer med starkt fokus på clean architecture, säkerhetstänk och frontendupplevelser som förblir enkla, snabba och underhållbara.',
      supportingPoints: [
        '2 års professionell erfarenhet',
        'Spring Boot, Java, PostgreSQL, React, TypeScript',
        'Clean, hexagonal och testbar arkitektur',
      ],
      title:
        'Jag hjälper team att leverera robusta produkter med starka backend-grunder och pragmatisk frontendutveckling.',
    },
    projectsSection: {
      architectureLabel: 'Arkitektur',
      eyebrow: 'Utvalda projekt',
      fallbackLinkLabel: 'Länkar läggs till när projektet är redo att delas.',
      featuredLabel: 'Utvalt projekt',
      intro:
        'De här projekten visar hur jag tänker kring leverans: tydliga domängränser, hållbar backendkod och produktbeslut som kan växa utan att kodbasen blir kaotisk.',
      items: [
        {
          architecture:
            'Monolitisk MVC-applikation med lagerindelad backendstruktur, Entity Framework för dataåtkomst och deployment på Railway.',
          description:
            'En bilhandelsplattform som jag påbörjade under studietiden och fortsatt utveckla för att förbättra domänmodellering, CRUD-flöden och produktionsdisciplin.',
          featured: true,
          href: 'https://webb-production-3213.up.railway.app/',
          outcome:
            'Fördjupade min erfarenhet av relationer i Entity Framework, adminflöden, deploy pipelines och avvägningarna i att låta en MVC-kodbas växa över tid.',
          role:
            'Ensamutvecklare med ansvar för backend, datamodell, UI-flöden och deployment.',
          status: PROJECT_STATUS.LIVE,
          tech: ['.NET 9', 'C#', 'Entity Framework', 'MySQL', 'MVC', 'Railway'],
          title: 'Westcoast Cars',
        },
        {
          architecture:
            'Spring Boot-API kopplat till en React + TypeScript-frontend för flöden kring eventupptäckt.',
          description:
            'Ett koncept för att hjälpa människor hitta relevanta aktiviteter i närheten genom en renare sök- och bläddringsupplevelse.',
          featured: false,
          linkNote:
            'Repository-länken publiceras när projektet har ett renare publikt skick.',
          outcome:
            'Fördjupade min förståelse för service-design i Spring Boot, domänmodellering med MongoDB och integrationsmönster mellan API och frontend.',
          role:
            'Ensamutvecklare som formade domänen, backendtjänsterna och frontendintegrationen.',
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
            'Planerad React + TypeScript-applikation för fokuserade träningsloopar och uppföljning av framsteg.',
          description:
            'Ett framtida projekt för att träna schacktaktik genom repetition, feedbackloopar och mätbar progression.',
          featured: false,
          linkNote:
            'Konceptfas — implementationen börjar efter nuvarande iterationer av portfolio och eventprodukt.',
          outcome:
            'Reserverat som en produktövning kring vanebildning, state management och lärandeorienterad UX.',
          role: 'Planerat solo-projekt från produktidé till implementation.',
          status: PROJECT_STATUS.PLANNED,
          tech: ['React', 'TypeScript'],
          title: 'Chess Trainer',
        },
      ],
      livePreviewLabel: 'Live-demo',
      outcomeLabel: 'Resultat / lärdom',
      repositoryLabel: 'Repository',
      roleLabel: 'Roll',
      title: 'Projekt som visar hur jag bygger',
    },
    experienceSection: {
      body: [
        'Jag är Full-Stack Developer med 2 års professionell erfarenhet av att bygga robusta backendsystem och moderna webbapplikationer.',
        'Min väg innehåller en säkerhetsinriktad systemutbildning på JENSEN i Malmö, praktikperioder och professionellt arbete där jag stärkte grunderna i .NET, Java, Spring Boot, PostgreSQL, React, TypeScript, AWS och CI/CD.',
        'Det jag bryr mig mest om är att omvandla komplexitet till en struktur som teamet faktiskt kan leva med: tydliga gränser, underhållbar kod och tillräcklig produktförståelse för att leverera något värdefullt utan att överdesigna.',
      ],
      eyebrow: 'Erfarenhet & påverkan',
      highlights: [
        {
          description:
            'Professionellt arbete genom praktik och heltidsleverans med verkligt ansvar för featureutveckling och iteration.',
          label: 'Professionell erfarenhet',
          value: '2 år',
        },
        {
          description:
            'Säkerhetsinriktad utbildning kombinerad med praktisk backendleverans i .NET- och Spring Boot-ekosystem.',
          label: 'Kärnkompetens',
          value: 'Säkerhet + backend',
        },
        {
          description:
            'Bekväm med att röra mig mellan databaser, API:er, frontendintegration och deploy-flöden.',
          label: 'Leveransbredd',
          value: 'Databas → UI',
        },
      ],
      title: 'Erfarenhet som omsätts i produktleverans',
    },
    strengthsSection: {
      eyebrow: 'Så arbetar jag',
      intro:
        'Jag är som mest värdefull när ett team behöver någon som bryr sig om grunderna: backendstruktur, läsbar kod och beslut som fortfarande känns riktiga sex månader senare.',
      items: [
        {
          description:
            'Jag använder clean, onion och hexagonal thinking för att hålla ansvar separerade och kodbasen lättare att vidareutveckla.',
          title: 'Arkitektur först',
        },
        {
          description:
            'Jag föredrar lösningar som gör testning, refaktorering och ägarskap tydligare istället för att jaga kortsiktig fart på bekostnad av underhållbarhet.',
          title: 'Hållbar leverans',
        },
        {
          description:
            'Min bakgrund gör att jag tänker på säkra standarder, datahantering och produktionsavvägningar tidigt i processen istället för att lägga till det i efterhand.',
          title: 'Säkerhetstänk',
        },
        {
          description:
            'Jag kan arbeta över React, TypeScript, Java, Spring Boot, SQL och deploy-verktyg för att ta idéer från koncept till levererad produkt.',
          title: 'Fullstack-genomförande',
        },
      ],
      title: 'Styrkor jag tar med till ett ingenjörsteam',
    },
    personalSection: {
      closeLabel: 'Stäng',
      eyebrow: 'Utanför koden',
      intro:
        'En kort bild av vanor och intressen som formar hur jag arbetar — utan att portfolion blir en katalog över verktyg.',
      items: [
        {
          bullets: [
            'Jag bryr mig om starka grunder före flashiga abstraktioner',
            'Jag föredrar tydlighet, dokumentation och kod som team kan bygga vidare på säkert',
            'Jag gillar att kombinera arkitekturtänk med praktisk leverans',
          ],
          details:
            'Mitt standardläge är att förstå problemet först och sedan välja den enklaste struktur som klarar verklig produktutveckling över tid. Det leder oftast till bättre gränser, färre överraskningar och lugnare underhåll senare.',
          id: 'working-style',
          intro: 'Principerna som formar hur jag fattar tekniska beslut.',
          title: 'Arbetssätt',
        },
        {
          bullets: [
            'VS Code, terminalflöden och Docker-baserade miljöer',
            'AI-verktyg används för att accelerera utförande, inte ersätta förståelse',
            'Kontinuerligt lärande genom personliga projekt och iteration',
          ],
          details:
            'Jag använder moderna verktyg för att röra mig snabbare, men jag bryr mig betydligt mer om att arkitekturen är sund och att koden är begriplig än om att samla på trendiga setups.',
          id: 'tooling',
          intro: 'Verktyg spelar roll, men bara när de förbättrar kvalitet och fokus.',
          title: 'Verktyg med syfte',
        },
        {
          bullets: [
            'Gymträning, löpning och boxning',
            'Gitarr och sång med familjen',
            'Tid med vänner och familj för att hålla mig jordad',
          ],
          details:
            'Utanför jobbet värderar jag vanor som håller mig konsekvent och nyfiken. Träning, musik och familjetid hjälper mig att ta med bättre energi och perspektiv in i ingenjörsarbetet.',
          id: 'outside-work',
          intro: 'Rutinerna som håller mig balanserad och konsekvent.',
          title: 'Livet utanför jobbet',
        },
      ],
      openLabel: 'Öppna',
      title: 'Lite mer om mig',
    },
    contactSection: {
      eyebrow: 'Kontakt',
      intro:
        'Om du rekryterar till en roll där starka backend-grunder, produktorienterad fullstackleverans och underhållbar arkitektur spelar roll, pratar jag gärna vidare.',
      lead: 'Låt oss prata om backendsystem, produktleverans eller ert nästa teambehov.',
      primaryLinks: [
        { label: 'E-post', href: 'mailto:ale121791@gmail.com' },
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
        { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
      ],
      title: 'Hör av dig',
    },
    ui: {
      footer: {
        builtWithLabel:
          'Byggd med React, TypeScript och ett backend-först-tänk.',
        contactLabel: 'Kontakt',
        links: [
          { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
          { label: 'Till toppen', href: '#home' },
        ],
      },
      header: {
        closeMenuLabel: 'Stäng navigationsmenyn',
        darkLabel: 'Mörk',
        languageToggleLabel: 'Byt språk till engelska',
        lightLabel: 'Ljus',
        openMenuLabel: 'Öppna navigationsmenyn',
        switchToDarkLabel: 'Byt till mörkt läge',
        switchToLightLabel: 'Byt till ljust läge',
      },
      linkedInLabel: 'LinkedIn',
      skipToContentLabel: 'Hoppa till innehållet',
      statusLabels: {
        [PROJECT_STATUS.LIVE]: 'live',
        [PROJECT_STATUS.IN_PROGRESS]: 'pågående',
        [PROJECT_STATUS.PLANNED]: 'planerad',
      },
    },
  },
}
