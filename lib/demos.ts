/**
 * Click-through demos built from real screenshots.
 *
 * Rectangles are expressed in the screenshots' own pixel space and converted to
 * percentages at render time, so the overlay stays aligned at any width. This
 * replaces the Figma embed: no third-party account, no login wall, no iframe.
 */

export interface DemoHotspot {
  x: number
  y: number
  w: number
  h: number
  /** id of the screen this leads to */
  to: string
  label: string
}

export interface DemoScreen {
  id: string
  label: string
  src: string
  /** Hotspots specific to this screen, on top of the shared chrome */
  hotspots?: DemoHotspot[]
  /** Full-page captures taller than the frame scroll inside it */
  height?: number
}

export interface Demo {
  /** Shown in the fake address bar */
  title: string
  baseWidth: number
  baseHeight: number
  /** Present on every screen — the app's own navigation */
  shared: DemoHotspot[]
  /**
   * Height of a fixed site header. On scrolling screens that band of the
   * capture stays pinned on top, as it does on the real site.
   */
  stickyTop?: number
  screens: DemoScreen[]
}

export const demos: Record<string, Demo> = {}

export interface ViewerPage {
  id: string
  label: string
  src: string
  width: number
  height: number
}

const BIO = '/assets/Projects/biocomercio'

/** Full-page exports of the Biocomercio storefront, scrolled inside a window */
export const biocomercioPages: ViewerPage[] = [
  { id: 'home', label: 'Home', src: `${BIO}/home.jpg`, width: 1045, height: 5000 },
  { id: 'listado', label: 'Listado', src: `${BIO}/listado.jpg`, width: 1138, height: 2600 },
  { id: 'ficha', label: 'Ficha de producto', src: `${BIO}/detalle.jpg`, width: 836, height: 2600 },
  { id: 'recetas', label: 'Recetas', src: `${BIO}/recetas.jpg`, width: 1244, height: 2600 },
]

export const pageViewers: Record<string, ViewerPage[]> = {
  biocomercio: biocomercioPages,
}
