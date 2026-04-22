import type { StrengthsSectionContent } from '../types/site'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'

interface StrengthsSectionProps {
  content: StrengthsSectionContent
}

export function StrengthsSection({ content }: StrengthsSectionProps) {
  return (
    <Section id="strengths" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-300">
          {content.intro}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {content.items.map((item) => (
          <Reveal key={item.title}>
            <article className="h-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {item.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
