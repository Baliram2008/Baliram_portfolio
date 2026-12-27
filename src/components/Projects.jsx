import { FolderGit2, ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { PROJECTS, PROFILE } from '../data'

function ProjectCard({ project }) {
  return (
    <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-glow">
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold">
        <FolderGit2 className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="font-display text-xl font-semibold text-ink">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

      {project.tags?.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line px-3 py-1 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 flex items-center gap-5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-gold"
          >
            <FaGithub className="h-4 w-4" aria-hidden="true" />
            Code
          </a>
        )}
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-gold"
          >
            Live demo
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  const hasProjects = PROJECTS.length > 0

  return (
    <section id="projects" className="px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Work I am proud to show."
          subtitle={
            hasProjects ? 'A selection of what I have built and learned from.' : undefined
          }
        />

        {hasProjects ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1} className="mt-14">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface/70 p-8 text-center sm:p-14">
              <div
                className="pointer-events-none absolute left-1/2 top-0 h-48 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #f5b544 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <span className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/10 text-gold">
                <FolderGit2 className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="relative font-display text-2xl font-semibold text-ink sm:text-3xl">
                Projects are on the way
              </h3>
              <p className="relative mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted">
                My data and machine learning projects will be showcased here. Until then, you
                can follow my work on GitHub.
              </p>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="relative mt-8 inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3 font-display text-sm uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-bg"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                Visit my GitHub
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
