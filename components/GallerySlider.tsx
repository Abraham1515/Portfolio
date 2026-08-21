'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'

interface Props {
  images: string[]
  /** Used for alt text: "<title> — 3" */
  title: string
  heading: string
  hint: string
}

export default function GallerySlider({ images, title, heading, hint }: Props) {
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  // The lightbox is portalled to <body>: the project layout wraps this section
  // in a `relative z-10` container, which would otherwise trap it under the navbar.
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const touchStart = useRef<number | null>(null)

  const prev = () => setIndex((i) => (i > 0 ? i - 1 : images.length - 1))
  const next = () => setIndex((i) => (i < images.length - 1 ? i + 1 : 0))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false)
      // Arrows drive the slider only while the lightbox has the screen; otherwise
      // they would hijack the page scroll.
      if (!zoomed) return
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed, images.length])

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStart.current === null) return
    const delta = e.changedTouches[0].clientX - touchStart.current
    touchStart.current = null
    if (Math.abs(delta) < 40) return
    if (delta < 0) next()
    else prev()
  }

  const alt = (i: number) => `${title} — ${i + 1}`

  const arrow = (dir: 'left' | 'right') => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d={dir === 'left' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
      />
    </svg>
  )

  return (
    <div className="mt-20">
      <h2 className="font-display font-semibold text-text text-xl mb-2">{heading}</h2>
      <p className="text-muted text-sm mb-6">{hint}</p>

      {/* Stage */}
      <div
        className="relative aspect-video rounded-2xl overflow-hidden border border-border bg-surface"
        onTouchStart={(e) => { touchStart.current = e.changedTouches[0].clientX }}
        onTouchEnd={onTouchEnd}
      >
        <button
          onClick={() => setZoomed(true)}
          className="absolute inset-0 cursor-zoom-in"
          aria-label={hint}
        >
          <Image
            src={images[index]}
            alt={alt(index)}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-contain"
            unoptimized
            priority={index === 0}
          />
        </button>

        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/70 backdrop-blur-sm border border-border text-text hover:border-accent hover:text-accent transition-colors flex items-center justify-center"
              aria-label="Previous"
            >
              {arrow('left')}
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-bg/70 backdrop-blur-sm border border-border text-text hover:border-accent hover:text-accent transition-colors flex items-center justify-center"
              aria-label="Next"
            >
              {arrow('right')}
            </button>
            <div className="absolute bottom-3 right-4 px-2.5 py-1 rounded-full bg-bg/70 backdrop-blur-sm text-muted text-xs">
              {index + 1} / {images.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 mt-4 scrollbar-hide">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setIndex(i)}
              className={`relative flex-shrink-0 w-32 aspect-video rounded-lg overflow-hidden border transition-colors ${
                i === index ? 'border-accent' : 'border-border hover:border-accent/50'
              }`}
              aria-label={alt(i)}
              aria-current={i === index}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="128px"
                className={`object-cover transition-opacity ${i === index ? '' : 'opacity-60'}`}
                unoptimized
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {zoomed && mounted && createPortal(
        <div
          // Above the navbar (z-50), or its close button ends up underneath
          className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-md flex items-center justify-center"
          onClick={() => setZoomed(false)}
        >
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); prev() }}
              className="absolute left-2 md:left-8 z-10 text-muted hover:text-accent transition-colors p-3"
              aria-label="Previous"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          <div
            className="relative mx-12 md:mx-20 w-full max-w-6xl"
            style={{ height: '85vh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[index]}
              alt={alt(index)}
              fill
              sizes="100vw"
              className="object-contain rounded-xl"
              unoptimized
            />
          </div>

          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); next() }}
              className="absolute right-2 md:right-8 z-10 text-muted hover:text-accent transition-colors p-3"
              aria-label="Next"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          <button
            onClick={() => setZoomed(false)}
            className="absolute top-4 right-4 text-muted hover:text-accent transition-colors p-2"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted text-sm">
            {index + 1} / {images.length}
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}
