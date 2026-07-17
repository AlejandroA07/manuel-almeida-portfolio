import { ArrowDownRight, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { Tag } from '../components/Tag'
import type { ContactInfo, HeroContent } from '../types/site'

interface HeroSectionProps {
  contact: ContactInfo
  content: HeroContent
  cvDownloadUrl: string
  cvFileName: string
  cvLabel: string
  roleLine: string
}

export function HeroSection({
  contact,
  content,
  cvDownloadUrl,
  cvFileName,
  cvLabel,
  roleLine,
}: HeroSectionProps) {
  return (
    <section id="home" className="hero-surface relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300">
                <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden />
                {roleLine}
              </p>

              <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-zinc-950 dark:text-zinc-50 sm:text-6xl lg:text-7xl">
                {content.title}
              </h1>

              <p className="mt-7 max-w-3xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-xl">
                {content.intro}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {content.supportingPoints.map((point) => (
                  <Tag key={point}>{point}</Tag>
                ))}
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a href={content.ctaHref} className="button-primary">
                  {content.ctaLabel}
                  <ArrowDownRight className="h-4 w-4" aria-hidden />
                </a>
                <a href={cvDownloadUrl} download={cvFileName} className="button-secondary">
                  {cvLabel}
                  <Download className="h-4 w-4" aria-hidden />
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-3 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:gap-5">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" aria-hidden />
                  {contact.location}
                </span>
                <a className="inline-flex items-center gap-2 transition hover:text-teal-700 dark:hover:text-teal-300" href={`mailto:${contact.email}`}>
                  <Mail className="h-4 w-4" aria-hidden />
                  {contact.email}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <aside className="project-signal relative overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white/85 p-6 shadow-xl shadow-zinc-950/[0.06] backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/75 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
                  {content.focus.label}
                </p>
                <span className="relative flex h-3 w-3" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-50 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-teal-500" />
                </span>
              </div>
              <h2 className="mt-10 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {content.focus.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {content.focus.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {content.focus.stack.map((item) => <Tag key={item}>{item}</Tag>)}
              </div>
              <a className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 transition hover:text-teal-700 dark:text-zinc-50 dark:hover:text-teal-300" href={content.focus.href} target="_blank" rel="noreferrer">
                {content.focus.linkLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </a>
            </aside>
          </Reveal>
        </div>

        <p className="mt-12 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500">
          {content.availability}
        </p>
      </Container>
    </section>
  )
}
