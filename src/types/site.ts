export const PROJECT_STATUS = {
  IN_PROGRESS: 'in-progress',
} as const

export const SITE_LOCALE = {
  EN: 'en',
  SV: 'sv',
} as const

export type ProjectStatus = (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS]
export type SiteLocale = (typeof SITE_LOCALE)[keyof typeof SITE_LOCALE]
export type ProjectPhase = 'active' | 'upcoming'

export interface NavItem {
  href: string
  label: string
}

export interface SocialLink {
  href: string
  label: string
}

export interface CvLink {
  enabled: boolean
  fileName: string
  href: string
  label: string
}

export interface ContactInfo {
  email: string
  location: string
}

export interface HeroFocus {
  description: string
  href: string
  label: string
  linkLabel: string
  stack: string[]
  title: string
}

export interface HeroContent {
  availability: string
  ctaHref: string
  ctaLabel: string
  focus: HeroFocus
  intro: string
  supportingPoints: string[]
  title: string
}

export interface ProjectCard {
  architecture?: string
  description: string
  featured: boolean
  href?: string
  linkNote?: string
  outcome?: string
  phase: ProjectPhase
  repo?: string
  status: ProjectStatus
  tech: string[]
  title: string
}

export interface ProjectsSectionContent {
  architectureLabel: string
  activeLabel: string
  eyebrow: string
  fallbackLinkLabel: string
  featuredLabel: string
  intro: string
  items: ProjectCard[]
  livePreviewLabel: string
  outcomeLabel: string
  repositoryLabel: string
  title: string
  upcomingIntro: string
  upcomingLabel: string
}

export interface ExperienceItem {
  company: string
  description: string[]
  location: string
  period: string
  role: string
  tech: string[]
}

export interface ExperienceSectionContent {
  eyebrow: string
  intro: string
  items: ExperienceItem[]
  title: string
}

export interface SkillGroup {
  items: string[]
  title: string
}

export interface SkillsSectionContent {
  eyebrow: string
  intro: string
  items: SkillGroup[]
  title: string
}

export interface AboutSectionContent {
  eyebrow: string
  paragraphs: string[]
  portraitAlt: string
  principles: string[]
  principlesLabel: string
  title: string
}

export interface ContactSectionContent {
  eyebrow: string
  intro: string
  lead: string
  primaryLinks: SocialLink[]
  title: string
}

export interface FooterLink {
  href: string
  label: string
}

export interface FooterContent {
  builtWithLabel: string
  contactLabel: string
  links: FooterLink[]
}

export interface SeoContent {
  description: string
  imageAlt: string
  imagePath: string
  siteUrl: string
  title: string
}

export interface SiteHeaderLabels {
  closeMenuLabel: string
  darkLabel: string
  languageToggleLabel: string
  lightLabel: string
  openMenuLabel: string
  switchToDarkLabel: string
  switchToLightLabel: string
}

export interface SiteUiLabels {
  footer: FooterContent
  header: SiteHeaderLabels
  linkedInLabel: string
  skipToContentLabel: string
  statusLabels: Record<ProjectStatus, string>
}

export interface SiteContent {
  aboutSection: AboutSectionContent
  contact: ContactInfo
  contactSection: ContactSectionContent
  cv: CvLink
  experienceSection: ExperienceSectionContent
  hero: HeroContent
  name: string
  navItems: NavItem[]
  projectsSection: ProjectsSectionContent
  roleLine: string
  seo: SeoContent
  skillsSection: SkillsSectionContent
  ui: SiteUiLabels
}
