'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import FigmaPrototype from '@/components/FigmaPrototype'
import ScreenDemo from '@/components/ScreenDemo'
import PageViewer from '@/components/PageViewer'
import { demos, pageViewers } from '@/lib/demos'
import type { ProjectSection } from '@/lib/projects'

/** Copy resolved on the server, so this component never touches the message tree */
export interface SectionCopy {
  eyebrow: string
  title: string
  body: string
}

export interface SectionLabels {
  paletteBrand: string
  paletteSections: string
  typography: string
  typeDisplay: string
  typeBody: string
  screens: string
  tapToEnlarge: string
  prototype: string
  prototypeHint: string
  pagesHeading: string
  pagesHint: string
  prototypeFullscreen: string
  prototypeOpen: string
}

interface Props {
  sections: (ProjectSection & { copy: SectionCopy })[]
  labels: SectionLabels
  /** Shown in the fake address bar above the prototype */
  siteUrl?: string
}

export default function ProjectSections({ sections, labels, siteUrl }: Props) {
  const [lightbox, setLightbox] = useState<string[] | null>(null)
  const [index, setIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowRight') setIndex((i) => (i < lightbox.length - 1 ? i + 1 : i))
      if (e.key === 'ArrowLeft') setIndex((i) => (i > 0 ? i - 1 : i))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  function open(images: string[], i: number) {
    setLightbox(images)
    setIndex(i)
  }

  return (
    <div className="mt-24">
      {sections.map((section, s) => (
        <section key={section.key} className="scroll-mt-24" id={section.key}>
          {/* Hairline that fades out from the accent, so each chapter starts on a beat */}
          <div
            className="h-px w-full mb-12"
            style={{ background: 'linear-gradient(90deg, #FF5C35 0%, #2D2B29 45%, transparent 100%)' }}
          />

          <header className="mb-14">
            <div className="flex items-center gap-5 mb-6">
              <span
                className="font-display font-bold leading-none select-none"
                style={{
                  fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
                  color: 'transparent',
                  WebkitTextStroke: '1.5px #2D2B29',
                }}
                aria-hidden
              >
                {String(s + 1).padStart(2, '0')}
              </span>
              <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">
                {section.copy.eyebrow}
              </span>
            </div>

            <h2
              className="font-display font-bold text-text leading-[1.05] tracking-tight mb-6 max-w-3xl"
              style={{ fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)' }}
            >
              {section.copy.title}
            </h2>
            <p className="text-muted text-lg leading-relaxed max-w-2xl whitespace-pre-line">
              {section.copy.body}
            </p>
          </header>

          {/* Logo lockup, on the brand's own cream so it sits as intended */}
          {section.logo && (
            <div
              className="rounded-3xl border border-border overflow-hidden mb-6 flex items-center justify-center py-20 px-6"
              style={{ backgroundColor: '#FFF7E2' }}
            >
              <Image
                src={section.logo}
                alt=""
                width={0}
                height={0}
                sizes="(min-width: 768px) 320px, 60vw"
                className="w-[220px] md:w-[320px] h-auto"
                unoptimized
              />
            </div>
          )}

          {/* Palettes: the mark's own colours first, then what the sections draw on */}
          {section.palettes?.map((palette) => (
            <div key={palette.key} className="mb-6">
              <h3 className="text-muted text-xs font-semibold uppercase tracking-[0.2em] mb-4">
                {palette.key === 'brand' ? labels.paletteBrand : labels.paletteSections}
              </h3>
              <div
                className={`grid gap-3 ${
                  palette.key === 'brand'
                    ? 'grid-cols-3 sm:grid-cols-5'
                    : 'grid-cols-4 md:grid-cols-8'
                }`}
              >
                {palette.colors.map((hex) => (
                  <div key={hex} className="group">
                    <div
                      className="aspect-square rounded-2xl border border-border transition-transform duration-300 group-hover:-translate-y-1.5"
                      style={{ backgroundColor: hex }}
                    />
                    <span className="block mt-2 text-[10px] md:text-xs text-muted font-mono uppercase tracking-wide">
                      {hex}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Type specimen, set in the actual typefaces */}
          {section.typography && section.typography.length > 0 && (
            <div className="mb-6">
              <h3 className="text-muted text-xs font-semibold uppercase tracking-[0.2em] mb-4">
                {labels.typography}
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {section.typography.map((type) => (
                  <div
                    key={type.family}
                    className="rounded-2xl border border-border bg-card p-7 hover:border-accent/40 transition-colors duration-300"
                  >
                    <div className="flex items-baseline justify-between mb-5">
                      <span className="font-display font-semibold text-text text-lg">{type.family}</span>
                      <span className="text-muted text-[10px] font-semibold uppercase tracking-[0.2em]">
                        {type.role === 'display' ? labels.typeDisplay : labels.typeBody}
                      </span>
                    </div>
                    <p
                      className={`text-text leading-snug ${
                        type.role === 'display'
                          ? 'font-brand-display text-2xl md:text-[2rem]'
                          : 'font-brand-sans text-base md:text-lg text-muted'
                      }`}
                    >
                      {type.sample}
                    </p>
                    <p
                      className={`mt-4 text-muted/60 text-sm tracking-wide ${
                        type.role === 'display' ? 'font-brand-display' : 'font-brand-sans'
                      }`}
                    >
                      ABCDEFGHIJKLMNÑOPQRSTUVWXYZ 0123456789
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full-page designs, scrolled inside a browser window */}
          {section.pageViewer && pageViewers[section.pageViewer] && (
            <div className="mb-6">
              <PageViewer
                pages={pageViewers[section.pageViewer]}
                heading={labels.pagesHeading}
                hint={labels.pagesHint}
                fullscreenLabel={labels.prototypeFullscreen}
                siteUrl={siteUrl}
              />
            </div>
          )}

          {/* Click-through demo, served from our own screenshots */}
          {section.demo && demos[section.demo] && (
            <div className="mb-6">
              <ScreenDemo
                demo={demos[section.demo]}
                heading={labels.prototype}
                hint={labels.prototypeHint}
                fullscreenLabel={labels.prototypeFullscreen}
              />
            </div>
          )}

          {/* Live prototype, dressed as a browser window */}
          {section.figma && (
            <div className="mb-6">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <span className="inline-flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-[0.2em]">
                  <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden />
                  {labels.prototype}
                </span>
                <span className="text-muted text-sm">{labels.prototypeHint}</span>
              </div>

              <div className="rounded-2xl border border-border bg-card overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                  <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
                  <span className="w-3 h-3 rounded-full bg-[#28C840]" />
                </div>
                {siteUrl && (
                  <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-full bg-bg border border-border text-muted text-[11px] text-center truncate">
                    {siteUrl}
                  </div>
                )}
                <div className="w-14 hidden sm:block" />
              </div>
              <FigmaPrototype
                url={section.figma.url}
                aspect={section.figma.aspect}
                heading={labels.prototype}
                hint={labels.prototypeHint}
                fullscreenLabel={labels.prototypeFullscreen}
                openLabel={labels.prototypeOpen}
                  bare
                  hideControls={section.figma.hideControls}
                />
              </div>
            </div>
          )}

          {/* Screens — masonry, because these exports run from wide to very tall */}
          {section.images && section.images.length > 0 && (
            <div className="mb-6">
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="text-muted text-xs font-semibold uppercase tracking-[0.2em]">
                  {labels.screens}
                </h3>
                <span className="text-muted text-xs">{labels.tapToEnlarge}</span>
              </div>
              <div className="columns-1 sm:columns-2 gap-4 [column-fill:_balance]">
                {section.images.map((src, i) => (
                  <button
                    key={src}
                    onClick={() => open(section.images!, i)}
                    className="mb-4 block w-full rounded-2xl overflow-hidden border border-border hover:border-accent/60 transition-all duration-300 cursor-zoom-in group break-inside-avoid"
                  >
                    <Image
                      src={src}
                      alt=""
                      width={0}
                      height={0}
                      sizes="(min-width: 640px) 45vw, 90vw"
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                      unoptimized
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ))}

      {/* Lightbox — portalled out of the page's stacking context */}
      {lightbox && mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-md flex items-center justify-center p-6 overflow-auto"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="fixed top-6 right-6 w-10 h-10 rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-colors flex items-center justify-center text-xl"
              aria-label="Close"
            >
              ×
            </button>

            {index > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIndex(index - 1)
                }}
                className="fixed left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-colors flex items-center justify-center"
                aria-label="Previous"
              >
                ‹
              </button>
            )}
            {index < lightbox.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIndex(index + 1)
                }}
                className="fixed right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-border text-muted hover:text-accent hover:border-accent transition-colors flex items-center justify-center"
                aria-label="Next"
              >
                ›
              </button>
            )}

            <Image
              src={lightbox[index]}
              alt=""
              width={0}
              height={0}
              sizes="90vw"
              className="w-auto max-w-full h-auto rounded-xl"
              onClick={(e) => e.stopPropagation()}
              unoptimized
            />
          </div>,
          document.body
        )}
    </div>
  )
}
