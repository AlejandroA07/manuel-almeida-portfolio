import { Check } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import type { AboutSectionContent } from '../types/site'

export function AboutSection({ content }: { content: AboutSectionContent }) {
  return (
    <Section id="about" title={content.title} eyebrow={content.eyebrow}>
      <div className="grid items-start gap-8 md:grid-cols-[0.75fr_1.25fr] lg:grid-cols-[0.72fr_1.05fr_0.82fr] lg:gap-10">
        <Reveal>
          <figure className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-zinc-100 shadow-xl shadow-zinc-950/[0.08] dark:bg-zinc-900">
            <img
              src="/portfolio-image.webp"
              alt={content.portraitAlt}
              width="688"
              height="1504"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[center_46%]"
            />
            <div
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-zinc-950/10 dark:ring-white/10"
              aria-hidden
            />
          </figure>
        </Reveal>
        <Reveal>
          <div className="space-y-5 text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
            {content.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Reveal>
        <Reveal className="md:col-span-2 lg:col-span-1">
          <aside className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">{content.principlesLabel}</p>
            <ul className="mt-6 space-y-4">
              {content.principles.map((principle) => (
                <li key={principle} className="flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-700 dark:bg-teal-950 dark:text-teal-300"><Check className="h-3 w-3" aria-hidden /></span>
                  {principle}
                </li>
              ))}
            </ul>
          </aside>
        </Reveal>
      </div>
    </Section>
  )
}
