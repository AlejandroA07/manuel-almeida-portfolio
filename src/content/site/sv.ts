import { PROJECT_STATUS, type SiteContent } from '../../types/site'

export const siteSv: SiteContent = {
  name: 'Manuel Almeida',
  roleLine: '.NET Backendutvecklare · Malmö, Sverige',
  navItems: [
    { label: 'Projekt', href: '#projects' },
    { label: 'Erfarenhet', href: '#experience' },
    { label: 'Kompetenser', href: '#skills' },
    { label: 'Om mig', href: '#about' },
    { label: 'Kontakt', href: '#contact' },
  ],
  cv: {
    enabled: true,
    fileName: 'manuel-almeida-cv-swedish.pdf',
    href: '/cv-sv.pdf',
    label: 'Ladda ner CV',
  },
  contact: {
    email: 'ale121791@gmail.com',
    location: 'Malmö, Sverige',
  },
  seo: {
    description:
      'Portfolio för Manuel Almeida, .NET-backendutvecklare som bygger säkra och underhållbara applikationer med C#, ASP.NET Core, Entity Framework Core och PostgreSQL.',
    imageAlt:
      'Manuel Almeida, .NET Backendutvecklare — C#, ASP.NET Core, Entity Framework Core och PostgreSQL.',
    imagePath: '/og-image.svg',
    siteUrl: 'https://manuel-almeida-portfolio.vercel.app',
    title: 'Manuel Almeida · .NET Backendutvecklare',
  },
  hero: {
    availability: 'Öppen för roller inom backend- och .NET-utveckling.',
    ctaHref: '#projects',
    ctaLabel: 'Utforska mina projekt',
    intro:
      'Jag arbetar främst med C#, ASP.NET Core, Entity Framework Core, databaser och backendarkitektur med fokus på säkerhet, underhållbarhet och tydlig ansvarsfördelning.',
    supportingPoints: [
      'C# & ASP.NET Core',
      'Entity Framework Core',
      'REST API:er & PostgreSQL',
    ],
    title: '.NET-backendutvecklare med fokus på API:er, data och underhållbara system.',
    focus: {
      description:
        'En personlig digital butler-applikation som hanterar den digitala sidan av vardagen och kan växa med nya assistentliknande funktioner.',
      href: 'https://github.com/AlejandroA07/Alfred',
      label: 'Bygger just nu',
      linkLabel: 'Se Alfred på GitHub',
      stack: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'React'],
      title: 'Alfred',
    },
  },
  projectsSection: {
    architectureLabel: 'Teknisk inriktning',
    activeLabel: 'Aktiva projekt',
    eyebrow: 'Utvalda projekt',
    fallbackLinkLabel: 'Projektdetaljer läggs till i takt med att utvecklingen går framåt.',
    featuredLabel: 'Huvudprojekt',
    intro:
      'En transparent bild av det jag bygger just nu. Varje projekt utvecklas fortfarande, och reporna visar besluten, strukturen och framstegen bakom arbetet.',
    items: [
      {
        architecture:
          'En modulär monolit i .NET 10 med ASP.NET Core, Entity Framework Core, PostgreSQL och en PWA byggd med React och TypeScript.',
        description:
          'Alfred är en personlig digital butler-applikation, döpt efter Batmans mångsidiga butler. Den är utformad som ett utbyggbart system för att hantera den digitala sidan av vardagen, inklusive ekonomi, påminnelser, inköp, planering och framtida assistentliknande automatiseringar.',
        featured: true,
        outcome:
          'Etablerar tillförlitliga moduler och förbereder applikationen för sin första VPS-driftsättning.',
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/Alfred',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: ['.NET 10', 'ASP.NET Core', 'Entity Framework Core', 'PostgreSQL', 'React 19', 'TypeScript', 'Docker Compose'],
        title: 'Alfred',
      },
      {
        architecture:
          'Clean Architecture med ett REST API och en MVC-klient, byggt med Entity Framework Core och PostgreSQL.',
        description:
          'Westcoast Cars är en bilhandelsplattform med kataloghantering, autentisering, administrativa flöden och kundinriktad fordonssökning.',
        featured: false,
        outcome:
          'Projektet är under aktiv utveckling. Nuvarande fokus är att stärka arkitekturen, autentiseringen, de automatiserade testerna och beredskapen för driftsättning.',
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/car-dealer',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: ['.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'CQRS', 'JWT', 'Docker'],
        title: 'Westcoast Cars',
      },
      {
        architecture:
          'En tidig applikationsgrund i .NET 10 med deterministisk verifiering, CI och säkerhetskontroller.',
        description:
          'Solo Master är en personlig lärplattform som hjälper användare att skapa ett seriöst och strukturerat sätt att lära sig. Användarna ska kunna forma sin egen lärväg och följa en metod som går längre än kortsiktig memorering, med fokus på djupare förståelse, långsiktig retention och förmågan att förklara och tillämpa det de har lärt sig.',
        featured: false,
        phase: 'active',
        repo: 'https://github.com/AlejandroA07/solo-master',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: ['.NET 10', 'ASP.NET Core', 'Razor Pages', 'EF Core', 'SQLite', 'GitHub Actions'],
        title: 'Solo Master',
      },
      {
        description:
          'Reserverat för framtida utveckling. Omfattning, teknik och repo läggs till när implementationen börjar.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'Focus Training Mapper',
      },
      {
        description:
          'Reserverat för framtida utveckling. Omfattning, teknik och repo läggs till när implementationen börjar.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'Chess Hustle',
      },
      {
        description:
          'Reserverat för framtida utveckling. Omfattning, teknik och repo läggs till när implementationen börjar.',
        featured: false,
        phase: 'upcoming',
        status: PROJECT_STATUS.IN_PROGRESS,
        tech: [],
        title: 'RabattGiganten',
      },
    ],
    livePreviewLabel: 'Öppna liveversion',
    outcomeLabel: 'Nuvarande fokus',
    repositoryLabel: 'Se repository',
    title: 'Pågående arbete, byggt öppet',
    upcomingIntro:
      'De här projekten lämnas medvetet utan tekniska påståenden tills utvecklingen börjar.',
    upcomingLabel: 'Nästa projekt',
  },
  experienceSection: {
    eyebrow: 'Professionell erfarenhet',
    intro:
      'Praktisk erfarenhet av backendutveckling, API-integration, felsökning, testning, frontendintegration och leveransflöden.',
    items: [
      {
        company: 'WorkReady Sverige AB',
        description: [
          'Bidrog till en plattform som hjälper utvecklare att hitta arbete, med en backend byggd i Java 21 och Spring Boot samt en frontend i React, TypeScript och Vite.',
          'Utvecklade ett centralt dataflöde för att hämta, bearbeta och strukturera information om jobb och arbetsgivare från externa källor. Omstrukturerade och refaktorerade även en AI-genererad frontendkodbas med SOLID-principer.',
        ],
        location: 'Malmö, Sverige',
        period: 'Okt 2025 — Jan 2026',
        role: 'Praktikant inom systemutveckling · Deltid',
        tech: ['Java 21', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript'],
      },
      {
        company: 'Aveer Consulting AB',
        description: [
          'Arbetade som fullstackutvecklare med en intern produkt, med fokus på backendutveckling i C# och .NET samt frontendutveckling i React och Next.js.',
          'Designade och vidareutvecklade REST API:er, arbetade med MongoDB-baserad funktionalitet och bidrog till integration, felsökning, testning och funktionsleverans i ett agilt team.',
        ],
        location: 'Göteborg, Sverige',
        period: 'Jun 2024 — Nov 2024',
        role: 'Systemutvecklare',
        tech: ['C#', '.NET', 'REST API:er', 'MongoDB', 'React', 'Next.js', 'Microsoft Azure'],
      },
      {
        company: 'Aveer Consulting AB',
        description: [
          'Utvecklade backendfunktionalitet och RESTful API:er i C# och .NET som del av ett internt programvaruinitiativ.',
          'Arbetet omfattade API-design, systemintegration, felsökning, testning och gemensamma Git-flöden i en professionell teammiljö.',
        ],
        location: 'Göteborg, Sverige',
        period: 'Okt 2023 — Maj 2024',
        role: 'Praktikant inom systemutveckling · LIA 1 & LIA 2',
        tech: ['C#', '.NET', 'REST API:er', 'Testning', 'Git'],
      },
    ],
    title: 'Erfarenhet förankrad i leverans',
  },
  skillsSection: {
    eyebrow: 'Tekniska kompetenser',
    intro:
      'Backend är mitt huvudfokus, kompletterat med de frontend-, moln- och leveranskunskaper som krävs för att ta en funktion från idé till fungerande programvara.',
    items: [
      { title: 'Backend', items: ['C#', '.NET', 'ASP.NET Core', 'Entity Framework Core', 'REST API:er', 'MVC', 'CQRS', 'JWT', 'ASP.NET Core Identity'] },
      { title: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'] },
      { title: 'Arkitektur & kvalitet', items: ['Clean Architecture', 'Modulära monoliter', 'Lagerindelad arkitektur', 'SOLID', 'Automatiserade tester', 'xUnit'] },
      { title: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Vite', 'JavaScript', 'HTML', 'CSS'] },
      { title: 'Moln & leverans', items: ['Microsoft Azure', 'Docker', 'Docker Compose', 'CI/CD', 'GitHub Actions', 'Git', 'Bitbucket', 'Agile', 'Scrum'] },
    ],
    title: 'En backend-fokuserad verktygslåda',
  },
  aboutSection: {
    eyebrow: 'Om mig',
    paragraphs: [
      'Jag är en backend-fokuserad .NET-utvecklare baserad i Malmö. Jag har slutfört en tvåårig systemutvecklarutbildning med inriktning på säker programvaruutveckling och har sedan dess tillämpat kunskaperna i professionella roller och pågående .NET-projekt.',
      'Även om backendutveckling är mitt huvudfokus arbetar jag också med React, TypeScript, Next.js samt både relationsdatabaser och NoSQL-databaser.',
    ],
    portraitAlt: 'Porträtt av Manuel Almeida i en Coders at Work-tröja.',
    principles: ['Förstå problemet innan abstraktionen väljs', 'Gör säkerhet och testning till en del av designen', 'Föredra tydliga, underhållbara system framför onödig komplexitet'],
    principlesLabel: 'Så tar jag mig an arbetet',
    title: 'Backendfokus med produktperspektiv',
  },
  contactSection: {
    eyebrow: 'Kontakt',
    intro:
      'Jag är baserad i Malmö och öppen för roller inom backend- och .NET-utveckling. Om min erfarenhet passar det ert team bygger hör jag gärna från er.',
    lead: 'Låt oss bygga något pålitligt.',
    primaryLinks: [
      { label: 'E-post', href: 'mailto:ale121791@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/leivaalmeida' },
      { label: 'GitHub', href: 'https://github.com/AlejandroA07' },
    ],
    title: 'Inled ett samtal',
  },
  ui: {
    footer: {
      builtWithLabel: 'Byggd med React och TypeScript.',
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
      [PROJECT_STATUS.IN_PROGRESS]: 'Pågående arbete',
    },
  },
}
