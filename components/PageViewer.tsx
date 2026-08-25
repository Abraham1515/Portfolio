'use client'

import { useRef, useState } from 'react'
import { HiArrowsExpand } from 'react-icons/hi'
import type { ViewerPage } from '@/lib/demos'

interface Props {
  pages: ViewerPage[]
  heading: string
  hint: string
  fullscreenLabel: string
  /** Shown in the fake address bar */
  siteUrl?: string
}

/**
 * A long web page inside a browser window, scrolled in place.
 *
 * Full-page designs don't fit a fixed viewport, so instead of shrinking them to
 * illegibility the window keeps a realistic aspect and the page scrolls inside
 * it — the way the real site would behave.
 */
export default function PageViewer({ pages, heading, hint, fullscreenLabel, siteUrl }: Props) {
  const [current, setCurrent] = useState(0)
  const frame = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

  const page = pages[current]

  function select(i: number) {
    setCurrent(i)
    // A new page always starts at the top, like a real navigation would
    scroller.current?.scrollTo({ top: 0 })
  }

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
        <span className="inline-flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-[0.2em]">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden />
          {heading}
        </span>
        <span className="text-muted text-sm">{hint}</span>
      </div>

      <div ref={frame} className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-full bg-bg border border-border text-muted text-[11px] text-center truncate">
            {siteUrl ? `${siteUrl} · ${page.label}` : page.label}
          </div>
          <button
            onClick={() => frame.current?.requestFullscreen?.()}
            aria-label={fullscreenLabel}
            title={fullscreenLabel}
            className="text-muted hover:text-accent transition-colors"
          >
            <HiArrowsExpand size={15} />
          </button>
        </div>

        {/* The page itself, scrolled inside the window */}
        <div
          ref={scroller}
          className="relative overflow-y-auto overflow-x-hidden bg-white"
          style={{ height: 'min(70vh, 620px)' }}
        >
          {/* Plain img: the export is one tall asset and next/image adds nothing here */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={page.src}
            alt={page.label}
            width={page.width}
            height={page.height}
            className="w-full h-auto block"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 px-4 py-3 border-t border-border">
          {pages.map((p, i) => (
            <button
              key={p.id}
              onClick={() => select(i)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                i === current
                  ? 'bg-accent text-white'
                  : 'border border-border text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
