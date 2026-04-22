import { Code, Link2, Mail } from 'lucide-react'
import type { FooterLink } from '../types/site'
import { Container } from './Container'

interface SiteFooterProps {
  contactLabel: string
  email: string
  links: FooterLink[]
  name: string
  tagline: string
}

export function SiteFooter({
  contactLabel,
  email,
  links,
  name,
  tagline,
}: SiteFooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 py-10 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
      <Container>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {name}. {tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {links.map((link) => (
              <a
                key={link.href}
                className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-zinc-50"
                href={link.href}
                target={link.href.startsWith('#') ? undefined : '_blank'}
                rel={link.href.startsWith('#') ? undefined : 'noreferrer'}
              >
                {link.label === 'GitHub' ? <Code className="h-4 w-4" aria-hidden /> : null}
                {link.label === 'LinkedIn' ? <Link2 className="h-4 w-4" aria-hidden /> : null}
                {link.label === 'Email' || link.label === 'E-post' ? (
                  <Mail className="h-4 w-4" aria-hidden />
                ) : null}
                {link.label}
              </a>
            ))}
            <a
              className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-zinc-50"
              href={`mailto:${email}`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              {contactLabel}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
