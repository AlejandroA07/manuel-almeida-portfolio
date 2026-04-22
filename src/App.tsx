import { useEffect } from 'react'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { SkipLink } from './components/SkipLink'
import { siteByLocale } from './content/site'
import { useLocale } from './hooks/useLocale'
import { useTheme } from './hooks/useTheme'
import { ContactSection } from './sections/ContactSection'
import { ExperienceSection } from './sections/ExperienceSection'
import { HeroSection } from './sections/HeroSection'
import { PersonalSection } from './sections/PersonalSection'
import { ProjectsSection } from './sections/ProjectsSection'
import { StrengthsSection } from './sections/StrengthsSection'

function App() {
  const { locale, toggleLocale } = useLocale()
  const { theme, toggleTheme } = useTheme()

  const site = siteByLocale[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = site.seo.title

    const descriptionTag = document.querySelector('meta[name="description"]')
    const ogTitleTag = document.querySelector('meta[property="og:title"]')
    const ogDescriptionTag = document.querySelector('meta[property="og:description"]')
    const twitterTitleTag = document.querySelector('meta[name="twitter:title"]')
    const twitterDescriptionTag = document.querySelector(
      'meta[name="twitter:description"]',
    )

    descriptionTag?.setAttribute('content', site.seo.description)
    ogTitleTag?.setAttribute('content', site.seo.title)
    ogDescriptionTag?.setAttribute('content', site.seo.description)
    twitterTitleTag?.setAttribute('content', site.seo.title)
    twitterDescriptionTag?.setAttribute('content', site.seo.description)
  }, [locale, site.seo.description, site.seo.title])

  return (
    <div className="min-h-dvh bg-white text-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
      <SkipLink label={site.ui.skipToContentLabel} />
      <SiteHeader
        headerLabels={site.ui.header}
        locale={locale}
        navItems={site.navItems}
        onToggleLocale={toggleLocale}
        onToggleTheme={toggleTheme}
        siteName={site.name}
        theme={theme}
      />

      <main id="main-content">
        <HeroSection
          contact={site.contact}
          content={site.hero}
          cvDownloadUrl={site.cv.href}
          cvLabel={site.cv.label}
          cvFileName={site.cv.fileName}
          linkedInHref={site.contactSection.primaryLinks.find(
            (link) => link.label === 'LinkedIn',
          )?.href}
          linkedInLabel={site.ui.linkedInLabel}
          roleLine={site.roleLine}
        />
        <ProjectsSection
          content={site.projectsSection}
          statusLabels={site.ui.statusLabels}
        />
        <ExperienceSection content={site.experienceSection} />
        <StrengthsSection content={site.strengthsSection} />
        <PersonalSection content={site.personalSection} />
        <ContactSection content={site.contactSection} contact={site.contact} />
      </main>

      <SiteFooter
        contactLabel={site.ui.footer.contactLabel}
        email={site.contact.email}
        links={site.ui.footer.links}
        name={site.name}
        tagline={site.ui.footer.builtWithLabel}
      />
    </div>
  )
}

export default App
