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
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="mb-10 max-w-3xl">
            {eyebrow ? (
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                {eyebrow}
              </p>
            ) : null}
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              {title}
            </h2>
          </div>
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
