import { Code2, ExternalLink } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import type { ProjectCard, ProjectsSectionContent, ProjectStatus } from '../types/site'

interface ProjectsSectionProps {
  content: ProjectsSectionContent
  statusLabels: Record<ProjectStatus, string>
}

export function ProjectsSection({ content, statusLabels }: ProjectsSectionProps) {
  const featured = content.items.find((project) => project.featured)
  const active = content.items.filter((project) => project.phase === 'active' && !project.featured)
  const upcoming = content.items.filter((project) => project.phase === 'upcoming')

  return (
    <Section id="projects" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
          {content.intro}
        </p>
      </Reveal>

      {featured ? (
        <Reveal>
          <article className="mt-10 overflow-hidden rounded-[2rem] border border-zinc-200 bg-zinc-950 text-white shadow-xl shadow-zinc-950/10 dark:border-zinc-800">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-7 sm:p-9 lg:p-11">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-teal-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300">
                    {content.featuredLabel}
                  </span>
                  <StatusBadge label={statusLabels[featured.status]} dark />
                </div>
                <h3 className="mt-6 text-4xl font-semibold tracking-tight">{featured.title}</h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300">{featured.description}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {featured.tech.map((item) => <Tag key={item} inverse>{item}</Tag>)}
                </div>
                <ProjectLinks project={featured} content={content} inverse />
              </div>
              <div className="project-grid flex flex-col justify-end border-t border-white/10 bg-zinc-900/70 p-7 sm:p-9 lg:border-l lg:border-t-0 lg:p-11">
                <ProjectDetail label={content.architectureLabel} value={featured.architecture} />
                <ProjectDetail label={content.outcomeLabel} value={featured.outcome} />
              </div>
            </div>
          </article>
        </Reveal>
      ) : null}

      <div className="mt-12 flex items-end justify-between gap-6">
        <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950 dark:text-zinc-50">{content.activeLabel}</h3>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" aria-hidden />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {active.map((project) => (
          <Reveal key={project.title}>
            <article className="card-lift flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50 sm:p-7">
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:justify-between sm:gap-4">
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">{project.title}</h3>
                <StatusBadge label={statusLabels[project.status]} />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{project.description}</p>
              {project.architecture ? <ProjectDetail label={content.architectureLabel} value={project.architecture} light /> : null}
              {project.outcome ? <ProjectDetail label={content.outcomeLabel} value={project.outcome} light /> : null}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((item) => <Tag key={item}>{item}</Tag>)}
              </div>
              <div className="mt-auto pt-7"><ProjectLinks project={project} content={content} /></div>
            </article>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <Reveal>
          <div className="max-w-2xl">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-950 dark:text-zinc-50">{content.upcomingLabel}</h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{content.upcomingIntro}</p>
          </div>
        </Reveal>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {upcoming.map((project, index) => (
            <Reveal key={project.title}>
              <article className="h-full rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/60 p-5 dark:border-zinc-700 dark:bg-zinc-900/30">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">0{index + 1}</p>
                <h4 className="mt-6 text-lg font-semibold text-zinc-950 dark:text-zinc-50">{project.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{project.description}</p>
                <div className="mt-5"><StatusBadge label={statusLabels[project.status]} /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

function StatusBadge({ label, dark = false }: { label: string; dark?: boolean }) {
  return <span className={dark ? 'shrink-0 rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300' : 'shrink-0 rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-800 dark:border-teal-900 dark:bg-teal-950/50 dark:text-teal-300'}>{label}</span>
}

function ProjectDetail({ label, value, light = false }: { label: string; value?: string; light?: boolean }) {
  if (!value) return null
  return (
    <div className={light ? 'mt-6 border-l-2 border-teal-500 pl-4' : 'border-l-2 border-teal-400 pl-5 [&+&]:mt-8'}>
      <p className={light ? 'text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400' : 'text-[11px] font-semibold uppercase tracking-[0.16em] text-teal-300'}>{label}</p>
      <p className={light ? 'mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300' : 'mt-2 text-sm leading-relaxed text-zinc-300'}>{value}</p>
    </div>
  )
}

function ProjectLinks({ content, project, inverse = false }: { content: ProjectsSectionContent; project: ProjectCard; inverse?: boolean }) {
  if (!project.repo && !project.href) return <p className="mt-6 text-sm text-zinc-500">{project.linkNote ?? content.fallbackLinkLabel}</p>
  const classes = inverse ? 'inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-teal-300' : 'inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 transition hover:text-teal-700 dark:text-zinc-50 dark:hover:text-teal-300'
  return (
    <div className="mt-7 flex flex-wrap gap-5">
      {project.repo ? <a className={classes} href={project.repo} target="_blank" rel="noreferrer"><Code2 className="h-4 w-4" aria-hidden />{content.repositoryLabel}</a> : null}
      {project.href ? <a className={classes} href={project.href} target="_blank" rel="noreferrer"><ExternalLink className="h-4 w-4" aria-hidden />{content.livePreviewLabel}</a> : null}
    </div>
  )
}
