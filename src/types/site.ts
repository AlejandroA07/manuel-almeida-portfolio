export const PROJECT_STATUS = {
  LIVE: 'live',
  IN_PROGRESS: 'in-progress',
  PLANNED: 'planned',
} as const

export const SITE_LOCALE = {
  EN: 'en',
  SV: 'sv',
} as const

export type ProjectStatus = (typeof PROJECT_STATUS)[keyof typeof PROJECT_STATUS]
export type SiteLocale = (typeof SITE_LOCALE)[keyof typeof SITE_LOCALE]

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
  address: string
  email: string
  location: string
  phone: string
}

export interface HeroContent {
  availability: string
  ctaHref: string
  ctaLabel: string
  intro: string
  supportingPoints: string[]
  title: string
}

export interface ProjectCard {
  architecture: string
  description: string
  featured: boolean
  href?: string
  linkNote?: string
  outcome: string
  repo?: string
  role: string
  status: ProjectStatus
  tech: string[]
  title: string
}

export interface ProjectsSectionContent {
  architectureLabel: string
  eyebrow: string
  fallbackLinkLabel: string
  featuredLabel: string
  intro: string
  items: ProjectCard[]
  livePreviewLabel: string
  outcomeLabel: string
  repositoryLabel: string
  roleLabel: string
  title: string
}

export interface ExperienceItem {
  description: string
  label: string
  value: string
}

export interface ExperienceSectionContent {
  body: string[]
  eyebrow: string
  highlights: ExperienceItem[]
  title: string
}

export interface StrengthItem {
  description: string
  title: string
}

export interface StrengthsSectionContent {
  eyebrow: string
  intro: string
  items: StrengthItem[]
  title: string
}

export interface PersonalCard {
  bullets: string[]
  details: string
  id: string
  intro: string
  title: string
}

export interface PersonalSectionContent {
  closeLabel: string
  eyebrow: string
  intro: string
  items: PersonalCard[]
  openLabel: string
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
  contact: ContactInfo
  contactSection: ContactSectionContent
  cv: CvLink
  hero: HeroContent
  name: string
  navItems: NavItem[]
  personalSection: PersonalSectionContent
  projectsSection: ProjectsSectionContent
  roleLine: string
  seo: SeoContent
  strengthsSection: StrengthsSectionContent
  experienceSection: ExperienceSectionContent
  ui: SiteUiLabels
}
