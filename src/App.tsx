import {
  ArrowDownRight,
  Code,
  ExternalLink,
  Link2,
  Mail,
} from 'lucide-react'
import { Container } from './components/Container'
import { Reveal } from './components/Reveal'
import { Section } from './components/Section'
import { Tag } from './components/Tag'
import { site } from './content/site'

function App() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/70 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/70">
        <Container>
          <nav className="flex h-14 items-center justify-between">
            <a
              href="#home"
              className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              {site.name}
            </a>
            <div className="hidden items-center gap-6 text-sm text-zinc-600 dark:text-zinc-300 sm:flex">
              <a className="hover:text-zinc-900 dark:hover:text-zinc-50" href="#about">
                About
              </a>
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href="#personal-space"
              >
                Personal Space
              </a>
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href="#projects"
              >
                Projects
              </a>
              <a className="hover:text-zinc-900 dark:hover:text-zinc-50" href="#skills">
                Skills
              </a>
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href="#contact"
              >
                Contact
              </a>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 shadow-sm shadow-zinc-950/5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              href={`mailto:${site.email}`}
            >
              <Mail className="h-4 w-4" aria-hidden />
              Email
            </a>
          </nav>
        </Container>
      </header>

      <main>
        <section id="home" className="py-16 sm:py-24">
          <Container>
            <Reveal>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
                {site.location}
              </p>
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
                {site.name}
              </h1>
              <p className="mt-4 text-pretty text-lg text-zinc-600 dark:text-zinc-300 sm:text-xl">
                {site.roleLine}
              </p>
              <p className="mt-6 max-w-2xl text-pretty text-zinc-600 dark:text-zinc-300">
                {site.intro}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-white"
                >
                  Explore projects
                  <ArrowDownRight className="h-4 w-4" aria-hidden />
                </a>
                {site.cv.enabled ? (
                  <a
                    href={site.cv.href}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
                  >
                    {site.cv.label}
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3 text-sm font-medium text-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-500">
                    CV (add `public/cv.pdf`)
                  </span>
                )}
              </div>

              <div className="mt-10 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-300">
                <a
                  className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-50"
                  href={site.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Code className="h-4 w-4" aria-hidden />
                  GitHub
                </a>
                <a
                  className="inline-flex items-center gap-2 hover:text-zinc-900 dark:hover:text-zinc-50"
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Link2 className="h-4 w-4" aria-hidden />
                  LinkedIn
                </a>
              </div>
            </Reveal>
          </Container>
        </section>

        <Section id="about" title="About" eyebrow="Summary">
          <div className="grid gap-8 sm:grid-cols-5">
            <Reveal>
              <div className="sm:col-span-3">
                <div className="space-y-4 text-zinc-600 dark:text-zinc-300">
                  {site.about.map((paragraph) => (
                    <p key={paragraph} className="text-pretty leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal>
              <div className="sm:col-span-2">
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
                    What I care about
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                    <li>Clean architecture</li>
                    <li>Fast iteration</li>
                    <li>Maintainable code</li>
                    <li>Subtle, purposeful UI</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section
          id="personal-space"
          title={site.personalSpace.title}
          eyebrow="Optional"
        >
          <Reveal>
            <p className="mb-8 max-w-3xl text-pretty text-zinc-600 dark:text-zinc-300">
              {site.personalSpace.blurb}
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  Hardware
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
                  {site.personalSpace.hardware.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  Workflow
                </p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-600 dark:text-zinc-300">
                  {site.personalSpace.workflow.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Section>

        <Section id="projects" title="Projects" eyebrow="Selected work">
          <div className="grid gap-6 sm:grid-cols-2">
            {site.projects.map((project) => (
              <Reveal key={project.title}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {project.title}
                      </h3>
                      {project.status ? (
                        <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                          {project.status.replace('-', ' ')}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-4 text-sm">
                    {project.repo ? (
                      <a
                        className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <Code className="h-4 w-4" aria-hidden />
                        Repo
                      </a>
                    ) : null}
                    {project.href ? (
                      <a
                        className="inline-flex items-center gap-2 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden />
                        Live
                      </a>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills" eyebrow="What I use">
          <div className="grid gap-6 sm:grid-cols-3">
            {site.skills.map((group) => (
              <Reveal key={group.title}>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {group.title}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" eyebrow="Let’s talk">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-950 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  Want to work together?
                </p>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  Email me and I’ll get back to you.
                </p>
              </div>
              <a
                className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-white"
                href={`mailto:${site.email}`}
              >
                <Mail className="h-4 w-4" aria-hidden />
                {site.email}
              </a>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-zinc-200 py-10 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
        <Container>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}
            </p>
            <div className="flex items-center gap-4">
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href={site.links.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="hover:text-zinc-900 dark:hover:text-zinc-50"
                href="#home"
              >
                Back to top
              </a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  )
}

export default App
