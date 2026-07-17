import { Languages, Menu, MoonStar, Sun, X } from 'lucide-react'
import { useState } from 'react'
import type { Theme } from '../hooks/useTheme'
import type { NavItem, SiteHeaderLabels, SiteLocale } from '../types/site'
import { SITE_LOCALE } from '../types/site'
import { Container } from './Container'

interface SiteHeaderProps {
  headerLabels: SiteHeaderLabels
  locale: SiteLocale
  navItems: NavItem[]
  onToggleLocale: () => void
  onToggleTheme: () => void
  siteName: string
  theme: Theme
}

export function SiteHeader({
  headerLabels,
  locale,
  navItems,
  onToggleLocale,
  onToggleTheme,
  siteName,
  theme,
}: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  function closeMobileMenu() {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <Container>
        <nav
          className="flex min-h-16 items-center justify-between gap-4"
          aria-label="Primary"
        >
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            onClick={closeMobileMenu}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-[10px] font-bold text-white transition group-hover:bg-teal-700 dark:bg-zinc-50 dark:text-zinc-950 dark:group-hover:bg-teal-300">MA</span>
            <span className="max-[360px]:hidden">{siteName}</span>
          </a>

          <div className="hidden items-center gap-4 sm:flex">
            <div className="flex items-center gap-5 text-sm text-zinc-600 dark:text-zinc-300">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  className="transition hover:text-teal-700 dark:hover:text-teal-300"
                  href={item.href}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <LanguageToggleButton
              locale={locale}
              onClick={onToggleLocale}
              toggleLabel={headerLabels.languageToggleLabel}
            />
            <ThemeToggleButton labels={headerLabels} theme={theme} onClick={onToggleTheme} />
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <LanguageToggleButton
              locale={locale}
              onClick={onToggleLocale}
              toggleLabel={headerLabels.languageToggleLabel}
            />
            <ThemeToggleButton labels={headerLabels} theme={theme} onClick={onToggleTheme} />
            <button
              type="button"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label={
                isMobileMenuOpen
                  ? headerLabels.closeMenuLabel
                  : headerLabels.openMenuLabel
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 shadow-sm shadow-zinc-950/5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              onClick={() => setIsMobileMenuOpen((currentState) => !currentState)}
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden />
              ) : (
                <Menu className="h-4 w-4" aria-hidden />
              )}
            </button>
          </div>
        </nav>

        {isMobileMenuOpen ? (
          <div
            id="mobile-menu"
            className="border-t border-zinc-200 py-4 sm:hidden dark:border-zinc-800"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
                  href={item.href}
                  onClick={closeMobileMenu}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  )
}

interface ThemeToggleButtonProps {
  labels: SiteHeaderLabels
  onClick: () => void
  theme: Theme
}

function ThemeToggleButton({ labels, onClick, theme }: ThemeToggleButtonProps) {
  const isDarkTheme = theme === 'dark'

  return (
    <button
      type="button"
      aria-label={isDarkTheme ? labels.switchToLightLabel : labels.switchToDarkLabel}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold tracking-tight text-zinc-900 shadow-sm shadow-zinc-950/5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
      onClick={onClick}
    >
      {isDarkTheme ? (
        <>
          <Sun className="h-4 w-4" aria-hidden />
          {labels.lightLabel}
        </>
      ) : (
        <>
          <MoonStar className="h-4 w-4" aria-hidden />
          {labels.darkLabel}
        </>
      )}
    </button>
  )
}

interface LanguageToggleButtonProps {
  locale: SiteLocale
  onClick: () => void
  toggleLabel: string
}

function LanguageToggleButton({
  locale,
  onClick,
  toggleLabel,
}: LanguageToggleButtonProps) {
  const nextLocaleLabel = locale === SITE_LOCALE.EN ? 'SV' : 'EN'

  return (
    <button
      type="button"
      aria-label={toggleLabel}
      className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-3 text-xs font-semibold tracking-tight text-zinc-900 shadow-sm shadow-zinc-950/5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
      onClick={onClick}
    >
      <Languages className="h-4 w-4" aria-hidden />
      {nextLocaleLabel}
    </button>
  )
}
