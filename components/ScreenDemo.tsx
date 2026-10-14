'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import { HiArrowsExpand, HiChevronDown } from 'react-icons/hi'
import type { Demo, DemoHotspot } from '@/lib/demos'

interface Props {
  demo: Demo
  heading: string
  hint: string
  fullscreenLabel: string
}

export default function ScreenDemo({ demo, heading, hint, fullscreenLabel }: Props) {
  const [current, setCurrent] = useState(0)
  const [revealHotspots, setRevealHotspots] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const frame = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)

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

  // Every screen opens at the top, like a fresh page load
  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
    setScrolled(false)
  }, [current])

  const pct = (value: number, total: number) => `${(value / total) * 100}%`

  const screenHeight = screen.height ?? demo.baseHeight
  const tall = screenHeight > demo.baseHeight
  const sticky = tall ? (demo.stickyTop ?? 0) : 0

  const hotspots = [...demo.shared, ...(screen.hotspots ?? [])]
    // A screen never links to itself
    .filter((h) => h.to !== screen.id)
  // Hotspots inside the fixed header travel with it while the page scrolls
  const pinned = hotspots.filter((h) => h.y + h.h <= sticky)
  const inPage = hotspots.filter((h) => h.y + h.h > sticky)

  const renderHotspot = (h: DemoHotspot, boxHeight: number) => (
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
        top: pct(h.y, boxHeight),
        width: pct(h.w, demo.baseWidth),
        height: pct(h.h, boxHeight),
      }}
    />
  )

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
            {demo.title} · {screen.label}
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
          <div
            ref={scroller}
            className={`absolute inset-0 ${tall ? 'overflow-y-auto' : 'overflow-hidden'}`}
            style={tall ? { scrollbarWidth: 'thin' } : undefined}
            onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 40)}
          >
            {sticky > 0 && (
              // Same capture, cropped to the header band and pinned. The negative
              // margin (a % of width, like the aspect ratio) lays it over the page
              // instead of pushing the page down.
              <div
                className="sticky top-0 z-10"
                style={{
                  aspectRatio: `${demo.baseWidth}/${sticky}`,
                  marginBottom: `-${(sticky / demo.baseWidth) * 100}%`,
                  backgroundImage: `url(${screen.src})`,
                  backgroundSize: '100% auto',
                  backgroundPosition: 'top',
                }}
              >
                {pinned.map((h) => renderHotspot(h, sticky))}
              </div>
            )}
            <div
              className="relative w-full"
              style={{ aspectRatio: `${demo.baseWidth}/${screenHeight}` }}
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
              {(sticky > 0 ? inPage : hotspots).map((h) => renderHotspot(h, screenHeight))}
            </div>
          </div>

          {tall && !scrolled && (
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center animate-bounce"
            >
              <HiChevronDown size={18} />
            </span>
          )}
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
