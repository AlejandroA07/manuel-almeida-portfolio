import { Code, ExternalLink } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import { Tag } from '../components/Tag'
import type {
  ProjectCard,
  ProjectsSectionContent,
  ProjectStatus,
} from '../types/site'

interface ProjectsSectionProps {
  content: ProjectsSectionContent
  statusLabels: Record<ProjectStatus, string>
}

export function ProjectsSection({ content, statusLabels }: ProjectsSectionProps) {
  const featuredProject = content.items.find((project) => project.featured)
  const supportingProjects = content.items.filter((project) => !project.featured)

  return (
    <Section id="projects" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <p className="max-w-3xl text-pretty text-zinc-600 dark:text-zinc-300">
          {content.intro}
        </p>
      </Reveal>

      {featuredProject ? (
        <Reveal>
          <article className="mt-8 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/40 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  {content.featuredLabel}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {featuredProject.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {featuredProject.description}
                </p>
              </div>

              <ProjectStatusBadge
                status={featuredProject.status}
                statusLabels={statusLabels}
              />
            </div>

            <dl className="mt-8 grid gap-5 sm:grid-cols-3">
              <ProjectDetail label={content.roleLabel} value={featuredProject.role} />
              <ProjectDetail
                label={content.architectureLabel}
                value={featuredProject.architecture}
              />
              <ProjectDetail
                label={content.outcomeLabel}
                value={featuredProject.outcome}
              />
            </dl>

            <div className="mt-6 flex flex-wrap gap-2">
              {featuredProject.tech.map((item) => (
                <Tag key={item}>{item}</Tag>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <ProjectLinks project={featuredProject} content={content} />
            </div>
          </article>
        </Reveal>
      ) : null}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {supportingProjects.map((project) => (
          <Reveal key={project.title}>
            <article className="flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm shadow-zinc-950/5 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {project.title}
                </h3>
                <ProjectStatusBadge status={project.status} statusLabels={statusLabels} />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.description}
              </p>

              <div className="mt-5 space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                <ProjectLine label={content.roleLabel} value={project.role} />
                <ProjectLine
                  label={content.architectureLabel}
                  value={project.architecture}
                />
                <ProjectLine label={content.outcomeLabel} value={project.outcome} />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
                <ProjectLinks project={project} content={content} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

interface ProjectDetailProps {
  label: string
  value: string
}

function ProjectDetail({ label, value }: ProjectDetailProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/80">
      <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        {label}
      </dt>
      <dd className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
        {value}
      </dd>
    </div>
  )
}

interface ProjectLineProps {
  label: string
  value: string
}

function ProjectLine({ label, value }: ProjectLineProps) {
  return (
    <p>
      <span className="font-semibold text-zinc-900 dark:text-zinc-50">{label}:</span>{' '}
      {value}
    </p>
  )
}

interface ProjectStatusBadgeProps {
  status: ProjectCard['status']
  statusLabels: Record<ProjectStatus, string>
}

function ProjectStatusBadge({ status, statusLabels }: ProjectStatusBadgeProps) {
  return (
    <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
      {statusLabels[status]}
    </span>
  )
}

interface ProjectLinksProps {
  content: ProjectsSectionContent
  project: ProjectCard
}

function ProjectLinks({ content, project }: ProjectLinksProps) {
  if (!project.repo && !project.href) {
    return (
      <span className="text-zinc-500 dark:text-zinc-400">
        {project.linkNote ?? content.fallbackLinkLabel}
      </span>
    )
  }

  return (
    <>
      {project.repo ? (
        <a
          className="inline-flex items-center gap-2 text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          href={project.repo}
          target="_blank"
          rel="noreferrer"
        >
          <Code className="h-4 w-4" aria-hidden />
          {content.repositoryLabel}
        </a>
      ) : null}
      {project.href ? (
        <a
          className="inline-flex items-center gap-2 text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
          href={project.href}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          {content.livePreviewLabel}
        </a>
      ) : null}
    </>
  )
}
