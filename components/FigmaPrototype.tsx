'use client'

import { useRef, useState } from 'react'
import { HiExternalLink, HiArrowsExpand } from 'react-icons/hi'

interface Props {
  /** The prototype URL copied from Figma's Share dialog */
  url: string
  /** Aspect ratio of the frames, e.g. '390/844' for a phone */
  aspect: string
  heading: string
  hint: string
  fullscreenLabel: string
  openLabel: string
  /** Drop the heading and the frame: the caller supplies its own chrome */
  bare?: boolean
  /** Hide Figma's own frame arrows when the design navigates itself */
  hideControls?: boolean
}

/**
 * Turns a figma.com prototype link into an embeddable one. Figma keeps the
 * file key and node in the path/query, so the conversion is just a host swap
 * plus the params that hide Figma's own chrome.
 */
export function toEmbedUrl(url: string, hideControls = false): string {
  try {
    const parsed = new URL(url)
    parsed.hostname = 'embed.figma.com'
    parsed.searchParams.set('embed-host', 'abrahamperez.net')
    // Fit to the iframe width so tall pages scroll inside it rather than
    // being shrunk to fit whole. 'scale-down' would make a 6896px page unreadable.
    parsed.searchParams.set('scaling', 'scale-down-width')
    parsed.searchParams.set('content-scaling', 'fixed')
    parsed.searchParams.set('footer', 'false')
    parsed.searchParams.set('device-frame', 'false')
    if (hideControls) {
      // Also removes the prev/next frame arrows, which is the point
      parsed.searchParams.set('viewport-controls', 'false')
      parsed.searchParams.set('hide-ui', '1')
    }
    return parsed.toString()
  } catch {
    return url
  }
}

export default function FigmaPrototype({
  url,
  aspect,
  heading,
  hint,
  fullscreenLabel,
  openLabel,
  bare = false,
  hideControls = false,
}: Props) {
  const frame = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  function goFullscreen() {
    frame.current?.requestFullscreen?.()
  }

  return (
    <div className={bare ? '' : 'mt-20'}>
      {!bare && (
        <>
          <h2 className="font-display font-semibold text-text text-xl mb-2">{heading}</h2>
          <p className="text-muted text-sm mb-6">{hint}</p>
        </>
      )}

      <div
        ref={frame}
        className={`relative w-full overflow-hidden bg-surface ${
          bare ? '' : 'rounded-2xl border border-border'
        }`}
        style={{ aspectRatio: aspect }}
      >
        <iframe
          src={toEmbedUrl(url, hideControls)}
          title={heading}
          className="w-full h-full"
          allowFullScreen
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>

      <div className={`flex flex-wrap gap-3 ${bare ? 'px-4 py-4 border-t border-border' : 'mt-4'}`}>
        <button
          onClick={goFullscreen}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors text-sm font-medium"
        >
          <HiArrowsExpand size={16} />
          {fullscreenLabel}
        </button>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-muted hover:border-accent hover:text-accent transition-colors text-sm font-medium"
        >
          <HiExternalLink size={16} />
          {openLabel}
        </a>
      </div>

      {failed && (
        <p className="mt-3 text-muted text-sm">
          <a href={url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            {openLabel}
          </a>
        </p>
      )}
    </div>
  )
}
