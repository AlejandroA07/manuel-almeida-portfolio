import { PROJECT_STATUS, type SiteContent } from '../../types/site'

export const siteSv: SiteContent = {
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
        'Jag bygger backend-starka webbapplikationer med fokus på clean architecture, säkerhetstänk och frontendupplevelser som förblir enkla, snabba och underhållbara.',
      supportingPoints: [
        'Mer än två års erfarenhet av systemutveckling',
        'Spring Boot, Java, PostgreSQL, React, TypeScript',
        'Clean, hexagonal och testbar arkitektur',
      ],
      title:
        'Driven utvecklare med en passion för Clean Architecture och robust systemdesign. Med en stark grund i Java-ekosystemet.',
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
        'Jag är Full-Stack Developer med mer än 2 års kod erfarenhet av att bygga robusta backendsystem och moderna webbapplikationer.',
        'Min väg innehåller en säkerhetsinriktad systemutbildning på JENSEN i Malmö, praktikperioder och professionellt arbete där jag stärkte grunderna i .NET, Java, Spring Boot, PostgreSQL, React, TypeScript, Azure och CI/CD.',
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
  }
