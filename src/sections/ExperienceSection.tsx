import type { ExperienceSectionContent } from '../types/site'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

interface ExperienceSectionProps {
  content: ExperienceSectionContent
}

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <Section id="experience" title={content.title} eyebrow={content.eyebrow}>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <div className="space-y-4 text-zinc-600 dark:text-zinc-300">
            {content.body.map((paragraph) => (
              <p key={paragraph} className="text-pretty leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>

        <div className="grid gap-4">
          {content.highlights.map((item) => (
            <Reveal key={item.label}>
              <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/40">
                <p className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {item.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
