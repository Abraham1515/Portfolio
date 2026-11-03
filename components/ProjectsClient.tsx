'use client'

import { useState } from 'react'
import { useLocale } from 'next-intl'
import ProjectCard from '@/components/ProjectCard'
import { projects, hasCategory, hasDetailPage } from '@/lib/projects'
import type { Project, ProjectCategory } from '@/lib/projects'

type Filter = 'all' | ProjectCategory | 'practice' | `tag:${string}`

/** Which slice of the work a page shows: everything, or one side of the menu */
export type ProjectScope = 'all' | 'development' | 'design'

function inScope(project: Project, scope: ProjectScope): boolean {
  if (scope === 'development') return hasCategory(project, 'development')
  if (scope === 'design') return hasCategory(project, 'ux-ui') || hasCategory(project, 'branding')
  return true
}

interface Props {
  scope?: ProjectScope
  heading: string
  headingAccent: string
  subheading: string
  filterAll: string
  filterUxui: string
  filterDev: string
  filterDesign: string
  filterReact: string
  filterRN: string
  filterFlutter: string
  filterAndroid: string
  filterPractice: string
}

/** Tags that already have their own button in the main filter row */
const primaryTags = ['React', 'React Native', 'Flutter', 'Android']

export default function ProjectsClient({
  scope = 'all',
  heading,
  headingAccent,
  subheading,
  filterAll,
  filterUxui,
  filterDev,
  filterDesign,
  filterReact,
  filterRN,
  filterFlutter,
  filterAndroid,
  filterPractice,
}: Props) {
  const [active, setActive] = useState<Filter>('all')
  const locale = useLocale()

  const visible = projects.filter((p) => !p.hidden && inScope(p, scope))
  /** Archived work is still reachable by tag; unlisted work never is */
  const searchable = projects.filter((p) => !p.unlisted && inScope(p, scope))
  const hasPractice = searchable.some((p) => p.practice)

  /** Every other tag in use, so no technology is left without a filter */
  const secondaryTags = Array.from(new Set(searchable.flatMap((p) => p.tags ?? [])))
    .filter((tag) => scope === 'design' || !primaryTags.includes(tag))
    .sort((a, b) => a.localeCompare(b))

  function projectHref(id: string) {
    return locale === 'en' ? `/projects/${id}` : `/${locale}/projects/${id}`
  }

  const techFilters: { value: Filter; label: string }[] = [
    { value: 'tag:React', label: filterReact },
    { value: 'tag:React Native', label: filterRN },
    { value: 'tag:Flutter', label: filterFlutter },
    { value: 'tag:Android', label: filterAndroid },
  ]
  const designFilters: { value: Filter; label: string }[] = [
    { value: 'ux-ui', label: filterUxui },
    { value: 'branding', label: filterDesign },
  ]
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: filterAll },
    ...(scope === 'development'
      ? techFilters
      : scope === 'design'
        ? designFilters
        : [
            designFilters[0],
            { value: 'development' as Filter, label: filterDev },
            designFilters[1],
            ...techFilters,
          ]),
  ]

  // A tag filter searches every project, so picking a technology also surfaces
  // the archived ones that only appear under that tag.
  const filtered =
    active === 'all'
      ? visible
      : active === 'practice'
        ? searchable.filter((p) => p.practice)
        : active.startsWith('tag:')
          ? searchable.filter((p) => p.tags?.includes(active.slice(4)))
          : visible.filter((p) => hasCategory(p, active as ProjectCategory))

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <h1
          className="font-display font-bold text-text mb-4 leading-[0.9] tracking-tight"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
        >
          {heading}
          <br />
          <span className="text-accent">{headingAccent}</span>
        </h1>
        <p className="text-muted text-lg mb-12 max-w-xl">{subheading}</p>

        <div className="flex flex-wrap gap-2 mb-3">
          {filters.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setActive(value)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                active === value
                  ? 'bg-accent text-white'
                  : 'border border-border text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Secondary row: the remaining technologies, in a smaller size */}
        <div className="flex flex-wrap gap-1.5 mb-12">
          {hasPractice && (
            <button
              onClick={() => setActive('practice')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                active === 'practice'
                  ? 'bg-accent text-white'
                  : 'border border-border text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {filterPractice}
            </button>
          )}
          {secondaryTags.map((tag) => {
            const value: Filter = `tag:${tag}`
            return (
              <button
                key={tag}
                onClick={() => setActive(value)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  active === value
                    ? 'bg-accent text-white'
                    : 'border border-border text-muted hover:border-accent hover:text-accent'
                }`}
              >
                {tag}
              </button>
            )
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              href={hasDetailPage(project) ? projectHref(project.id) : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
