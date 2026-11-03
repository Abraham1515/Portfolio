import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getTranslations } from 'next-intl/server'
import { AiFillGithub } from 'react-icons/ai'
import { HiExternalLink } from 'react-icons/hi'
import { projects, projectCategories } from '@/lib/projects'
import type { ProjectCategory } from '@/lib/projects'
import { locales } from '@/i18n'
import ScreenshotGallery from '@/components/ScreenshotGallery'
import AppDownloadButtons from '@/components/AppDownloadButtons'
import PrivateGithubButton from '@/components/PrivateGithubButton'
import GallerySlider from '@/components/GallerySlider'
import FigmaPrototype from '@/components/FigmaPrototype'
import ProjectSections from '@/components/ProjectSections'

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, id: project.id }))
  )
}

/**
 * Hidden projects keep a working, shareable URL but stay out of search engines.
 * That is what makes "unlisted" different from "deleted".
 */
export async function generateMetadata({
  params: { id },
}: {
  params: { locale: string; id: string }
}): Promise<Metadata> {
  const project = projects.find((p) => p.id === id)
  if (!project) return {}
  return {
    title: `${project.title} — Abraham Pérez`,
    robots: project.hidden ? { index: false, follow: false } : undefined,
  }
}

export default async function ProjectDetailPage({
  params: { locale, id },
}: {
  params: { locale: string; id: string }
}) {
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  const t = await getTranslations('project_detail')
  const tProjects = await getTranslations('projects')
  const tContent = await getTranslations('project_content')
  // Back to whichever menu section the project lives under
  const backPath = project.category === 'development' ? '/development' : '/design'
  const backHref = locale === 'en' ? backPath : `/${locale}${backPath}`
  const heroImage = project.heroImage ?? project.image
  const gallery = project.gallery ?? []
  const screenshots = project.screenshots ?? []

  const categoryLabel: Record<ProjectCategory, string> = {
    development: tProjects('category_development'),
    'ux-ui': tProjects('category_uxui'),
    branding: tProjects('category_branding'),
  }

  // Sections carry their own prototype, so the standalone one would duplicate it
  const sections = project.sections ?? []
  const tSections = await getTranslations('project_sections')
  const sectionsWithCopy = sections.map((section) => ({
    ...section,
    copy: {
      eyebrow: section.narrativeEyebrow
        ? tSections(`${project.id}.${section.key}.eyebrow`)
        : categoryLabel[section.kind],
      title: tSections(`${project.id}.${section.key}.title`),
      body: tSections(`${project.id}.${section.key}.body`),
    },
  }))

  return (
    <div className="min-h-screen pt-20">
      {/* Hero image */}
      <div className="relative w-full" style={{ height: '60vh' }}>
        <Image
          src={heroImage}
          alt={project.title}
          fill
          className="object-cover"
          unoptimized
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
      </div>

      {/* Content */}
      <div
        className={`${
          sections.length > 0 ? 'max-w-6xl' : 'max-w-4xl'
        } mx-auto px-6 -mt-16 relative z-10 pb-24`}
      >
        {/* Back */}
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-muted hover:text-accent transition-colors text-sm font-medium mb-10 group"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {t('back')}
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {projectCategories(project).map((category, i) => (
              <span key={category} className="flex items-center gap-2">
                {i > 0 && <span className="text-border" aria-hidden>·</span>}
                <span className="text-accent text-xs font-semibold uppercase tracking-widest">
                  {categoryLabel[category]}
                </span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4 mb-6">
            {project.logo && (
              <div className="flex-shrink-0">
                <Image
                  src={project.logo}
                  alt={`${project.title} logo`}
                  width={0}
                  height={0}
                  sizes="120px"
                  // White ground: transparent wordmarks would otherwise vanish
                  // into the dark header, and opaque app icons cover it anyway.
                  className="h-[60px] w-auto rounded-[15px] bg-white"
                  unoptimized
                />
              </div>
            )}
            <h1
              className="font-display font-bold text-text leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}
            >
              {project.title}
            </h1>
          </div>

          {(project.ghLink || project.privateGithub || project.demoLink) && (
            <div className="flex flex-wrap gap-3">
              {project.ghLink && (
                <a
                  href={project.ghLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors text-sm font-medium"
                >
                  <AiFillGithub size={16} />
                  {t('view_github')}
                </a>
              )}
              {project.privateGithub && (
                <PrivateGithubButton
                  label={t('github_private')}
                  modalTitle={t('github_private_title')}
                  modalBody={t('github_private_body')}
                  ctaLabel={t('github_private_cta')}
                  closeLabel={t('github_private_close')}
                  contactEmail="ap94143@gmail.com"
                />
              )}
              {project.demoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-white hover:bg-accent-light transition-colors text-sm font-medium"
                >
                  <HiExternalLink size={16} />
                  {t('live_demo')}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {project.practice && (
              <span className="px-3 py-1 rounded-full border border-border text-muted text-xs font-medium">
                {tProjects('practice_tag')}
              </span>
            )}
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-border text-muted text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Divider */}
        <div className="border-t border-border mb-10" />

        {/* Description */}
        <p className="text-muted text-lg leading-relaxed whitespace-pre-line max-w-3xl">
          {tContent(project.id)}
        </p>

        {/* Case study, in a wider column so the screens can breathe */}
        {sectionsWithCopy.length > 0 && (
          <ProjectSections
            sections={sectionsWithCopy}
            siteUrl={project.siteUrl}
            labels={{
              paletteBrand: t('palette_brand'),
              paletteSections: t('palette_sections'),
              typography: t('typography'),
              typeDisplay: t('type_display'),
              typeBody: t('type_body'),
              screens: t('screens'),
              tapToEnlarge: t('tap_to_enlarge'),
              prototype: t('prototype'),
              prototypeHint: t('prototype_hint'),
              pagesHeading: t('pages_heading'),
              pagesHint: t('pages_hint'),
              prototypeFullscreen: t('prototype_fullscreen'),
              prototypeOpen: t('prototype_open'),
            }}
          />
        )}

        {/* Interactive prototype — sections render their own */}
        {project.figma && sections.length === 0 && (
          <FigmaPrototype
            url={project.figma.url}
            aspect={project.figma.aspect}
            heading={t('prototype')}
            hint={t('prototype_hint')}
            fullscreenLabel={t('prototype_fullscreen')}
            openLabel={t('prototype_open')}
          />
        )}

        {/* Download buttons */}
        {project.downloads && project.downloads.length > 0 && (
          <AppDownloadButtons downloads={project.downloads} />
        )}

        {/* App screenshots — portrait format with lightbox */}
        {screenshots.length > 0 && (
          <ScreenshotGallery
            screenshots={screenshots}
            heading={t('screenshots_heading')}
          />
        )}

        {/* Artistic / editorial images */}
        {gallery.length > 0 && (
          <GallerySlider
            images={gallery}
            title={project.title}
            heading={t('gallery')}
            hint={t('tap_to_enlarge')}
          />
        )}
      </div>
    </div>
  )
}
