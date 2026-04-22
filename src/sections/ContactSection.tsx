import { ExternalLink, Link2, Mail, MapPin, Phone } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import type { ContactInfo, ContactSectionContent } from '../types/site'

interface ContactSectionProps {
  contact: ContactInfo
  content: ContactSectionContent
}

export function ContactSection({ contact, content }: ContactSectionProps) {
  return (
    <Section id="contact" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-8">
          <div className="max-w-2xl">
            <p className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {content.lead}
            </p>
            <p className="mt-3 text-pretty text-zinc-600 dark:text-zinc-300">
              {content.intro}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {content.primaryLinks.map((link) => (
              <a
                key={link.href}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-white"
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}
              >
                {link.label === 'Email' || link.label === 'E-post' ? (
                  <Mail className="h-4 w-4" aria-hidden />
                ) : null}
                {link.label === 'LinkedIn' ? <Link2 className="h-4 w-4" aria-hidden /> : null}
                {link.label === 'GitHub' ? (
                  <ExternalLink className="h-4 w-4" aria-hidden />
                ) : null}
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-8 grid gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:grid-cols-3">
            <p className="inline-flex items-start gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>{contact.address}</span>
            </p>
            <p className="inline-flex items-start gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <a
                className="transition hover:text-zinc-900 dark:hover:text-zinc-50"
                href={`tel:${contact.phone}`}
              >
                {contact.phone}
              </a>
            </p>
            <p className="inline-flex items-start gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <a
                className="transition hover:text-zinc-900 dark:hover:text-zinc-50"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
