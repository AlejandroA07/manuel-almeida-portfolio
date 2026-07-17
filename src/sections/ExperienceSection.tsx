import { MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import type { ExperienceSectionContent } from '../types/site'

export function ExperienceSection({ content }: { content: ExperienceSectionContent }) {
  return (
    <Section id="experience" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">{content.intro}</p>
      </Reveal>
      <div className="relative mt-12 space-y-6 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800 sm:before:left-[11.25rem]">
        {content.items.map((item) => (
          <Reveal key={`${item.company}-${item.period}`}>
            <article className="relative grid gap-5 pl-8 sm:grid-cols-[9.5rem_1fr] sm:gap-12 sm:pl-0">
              <span className="absolute left-0 top-6 h-[15px] w-[15px] rounded-full border-4 border-white bg-teal-500 ring-1 ring-teal-600 dark:border-zinc-950 dark:ring-teal-400 sm:left-[10.85rem]" aria-hidden />
              <div className="pt-1 text-sm text-zinc-500 dark:text-zinc-400">
                <p className="font-semibold text-zinc-700 dark:text-zinc-300">{item.period}</p>
                <p className="mt-2 inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden />{item.location}</p>
              </div>
              <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-7">
                <p className="text-sm font-semibold text-teal-700 dark:text-teal-300">{item.company}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{item.role}</h3>
                <div className="mt-5 space-y-3">
                  {item.description.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{paragraph}</p>)}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">{item.tech.map((tech) => <Tag key={tech}>{tech}</Tag>)}</div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
