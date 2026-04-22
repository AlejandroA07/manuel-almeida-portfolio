import { ArrowDownRight, ExternalLink, Link2, Mail } from 'lucide-react'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import type { ContactInfo, HeroContent } from '../types/site'

interface HeroSectionProps {
  contact: ContactInfo
  content: HeroContent
  cvDownloadUrl: string
  cvFileName: string
  cvLabel: string
  linkedInHref?: string
  linkedInLabel: string
  roleLine: string
}

export function HeroSection({
  contact,
  content,
  cvDownloadUrl,
  cvFileName,
  cvLabel,
  linkedInHref,
  linkedInLabel,
  roleLine,
}: HeroSectionProps) {
  return (
    <section id="home" className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
            {roleLine}
          </p>

          <h1 className="max-w-4xl text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-6xl">
            {content.title}
          </h1>

          <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            {content.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-600 dark:text-zinc-300">
            {content.supportingPoints.map((point) => (
              <span
                key={point}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900/60"
              >
                {point}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={content.ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-white"
            >
              {content.ctaLabel}
              <ArrowDownRight className="h-4 w-4" aria-hidden />
            </a>

            <a
              href={cvDownloadUrl}
              download={cvFileName}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
            >
              {cvLabel}
              <ExternalLink className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="mt-10 flex flex-col gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <a
              className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-zinc-50"
              href={`mailto:${contact.email}`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              {contact.email}
            </a>
            {linkedInHref ? (
              <a
                className="inline-flex items-center gap-2 transition hover:text-zinc-900 dark:hover:text-zinc-50"
                href={linkedInHref}
                target="_blank"
                rel="noreferrer"
              >
                <Link2 className="h-4 w-4" aria-hidden />
                {linkedInLabel}
              </a>
            ) : null}
            <span>{content.availability}</span>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
