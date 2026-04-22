import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import type { PersonalSectionContent } from '../types/site'

interface PersonalSectionProps {
  content: PersonalSectionContent
}

export function PersonalSection({ content }: PersonalSectionProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(
    content.items[0]?.id ?? null,
  )
  const prefersReducedMotion = useReducedMotion()

  return (
    <Section id="personal-space" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-300">
          {content.intro}
        </p>
      </Reveal>

      <div className="mt-8 grid gap-4">
        {content.items.map((item) => {
          const isExpanded = item.id === activeCardId
          const buttonId = `${item.id}-button`
          const regionId = `${item.id}-panel`

          return (
            <motion.article
              key={item.id}
              layout={!prefersReducedMotion}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.25, ease: 'easeOut' }
              }
              className={[
                'rounded-2xl border shadow-sm shadow-zinc-950/5',
                isExpanded
                  ? 'border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-950'
                  : 'border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40',
              ].join(' ')}
            >
              <button
                id={buttonId}
                type="button"
                aria-controls={regionId}
                aria-expanded={isExpanded}
                className="flex w-full items-start justify-between gap-6 p-6 text-left"
                onClick={() =>
                  setActiveCardId((currentCardId) =>
                    currentCardId === item.id ? null : item.id,
                  )
                }
              >
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
                    {item.intro}
                  </p>
                </div>
                <span className="mt-0.5 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {isExpanded ? content.closeLabel : content.openLabel}
                </span>
              </button>

              {isExpanded ? (
                <div
                  id={regionId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-6 pb-6"
                >
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {item.details}
                  </p>
                </div>
              ) : null}
            </motion.article>
          )
        })}
      </div>
    </Section>
  )
}
