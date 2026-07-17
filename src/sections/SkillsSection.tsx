import { Braces, CloudCog, CodeXml, Database, Layers3 } from 'lucide-react'
import type { ComponentType } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import type { SkillsSectionContent } from '../types/site'

const icons: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>[] = [
  Braces,
  Database,
  Layers3,
  CodeXml,
  CloudCog,
]

export function SkillsSection({ content }: { content: SkillsSectionContent }) {
  return (
    <Section id="skills" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">{content.intro}</p>
      </Reveal>
      <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 dark:border-zinc-800 dark:bg-zinc-800 md:grid-cols-2 lg:grid-cols-3">
        {content.items.map((group, index) => {
          const Icon = icons[index] ?? Braces
          return (
            <Reveal
              key={group.title}
              className={
                index === content.items.length - 1
                  ? 'md:col-span-2 lg:col-span-2'
                  : undefined
              }
            >
              <article className="h-full bg-white p-6 dark:bg-zinc-950 sm:p-7">
                <Icon className="h-5 w-5 text-teal-600 dark:text-teal-400" aria-hidden />
                <h3 className="mt-6 text-lg font-semibold text-zinc-950 dark:text-zinc-50">{group.title}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300">{group.items.join(' · ')}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
