'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { HiArrowsExpand } from 'react-icons/hi'
import type { Demo } from '@/lib/demos'

interface Props {
  demo: Demo
  heading: string
  hint: string
  fullscreenLabel: string
}

export default function ScreenDemo({ demo, heading, hint, fullscreenLabel }: Props) {
  const [current, setCurrent] = useState(0)
  const [revealHotspots, setRevealHotspots] = useState(false)
  const frame = useRef<HTMLDivElement>(null)

  const screen = demo.screens[current]
  const indexById = useMemo(() => {
    const map: Record<string, number> = {}
    demo.screens.forEach((s, i) => (map[s.id] = i))
    return map
  }, [demo.screens])

  const goTo = useCallback(
    (id: string) => {
      const next = indexById[id]
      if (next !== undefined) setCurrent(next)
    },
    [indexById]
  )

  const step = useCallback(
    (delta: number) => {
      setCurrent((i) => (i + delta + demo.screens.length) % demo.screens.length)
    },
    [demo.screens.length]
  )

  // Arrow keys drive the tour, but only once the demo has been focused, so they
  // don't hijack the page scroll for someone just passing by.
  useEffect(() => {
    const el = frame.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    el.addEventListener('keydown', onKey as EventListener)
    return () => el.removeEventListener('keydown', onKey as EventListener)
  }, [step])

  const pct = (value: number, total: number) => `${(value / total) * 100}%`

  const hotspots = [...demo.shared, ...(screen.hotspots ?? [])]
    // A screen never links to itself
    .filter((h) => h.to !== screen.id)

  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
        <span className="inline-flex items-center gap-2 text-accent text-xs font-semibold uppercase tracking-[0.2em]">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" aria-hidden />
          {heading}
        </span>
        <span className="text-muted text-sm">{hint}</span>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {/* Browser chrome */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-surface">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex-1 max-w-sm mx-auto px-3 py-1 rounded-full bg-bg border border-border text-muted text-[11px] text-center truncate">
            Landings Center · {screen.label}
          </div>
          <div className="w-14 hidden sm:block" />
        </div>

        {/* Screen */}
        <div
          ref={frame}
          tabIndex={0}
          className="relative w-full outline-none"
          style={{ aspectRatio: `${demo.baseWidth}/${demo.baseHeight}` }}
          onMouseEnter={() => setRevealHotspots(true)}
          onMouseLeave={() => setRevealHotspots(false)}
        >
          <Image
            src={screen.src}
            alt={screen.label}
            fill
            className="object-cover"
            sizes="(min-width: 1280px) 1100px, 100vw"
            priority={current === 0}
            unoptimized
          />

          {hotspots.map((h) => (
            <button
              key={`${h.to}-${h.label}-${h.y}`}
              onClick={() => goTo(h.to)}
              aria-label={h.label}
              title={h.label}
              // A ring hints that the region is clickable without tinting the
              // whole sidebar, which read as an error state
              className={`absolute rounded-[3px] transition-all duration-150 hover:bg-accent/20 ${
                revealHotspots ? 'ring-1 ring-inset ring-accent/25' : ''
              }`}
              style={{
                left: pct(h.x, demo.baseWidth),
                top: pct(h.y, demo.baseHeight),
                width: pct(h.w, demo.baseWidth),
                height: pct(h.h, demo.baseHeight),
              }}
            />
          ))}
        </div>

        {/* Tour controls */}
        <div className="flex items-center gap-3 px-4 py-3 border-t border-border">
          <button
            onClick={() => step(-1)}
            aria-label="Anterior"
            className="w-9 h-9 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors flex items-center justify-center"
          >
            ‹
          </button>
          <button
            onClick={() => step(1)}
            aria-label="Siguiente"
            className="w-9 h-9 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors flex items-center justify-center"
          >
            ›
          </button>

          <span className="text-muted text-xs font-mono tabular-nums">
            {String(current + 1).padStart(2, '0')} / {demo.screens.length}
          </span>
          <span className="text-text text-sm font-medium truncate">{screen.label}</span>

          <button
            onClick={() => frame.current?.requestFullscreen?.()}
            className="ml-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors text-xs font-medium"
          >
            <HiArrowsExpand size={14} />
            <span className="hidden sm:inline">{fullscreenLabel}</span>
          </button>
        </div>
      </div>

      {/* Jump straight to any screen */}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {demo.screens.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
              i === current
                ? 'bg-accent text-white'
                : 'border border-border text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  )
}
