import type { ReactNode } from 'react'
import { Container } from './Container'
import { Reveal } from './Reveal'

interface SectionProps {
  children: ReactNode
  eyebrow?: string
  id: string
  title: string
}

export function Section({ children, eyebrow, id, title }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <Reveal>
          <div className="mb-10 max-w-3xl sm:mb-12">
            {eyebrow ? (
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              {title}
            </h2>
          </div>
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
