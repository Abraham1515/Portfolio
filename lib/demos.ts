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
}

export interface Demo {
  baseWidth: number
  baseHeight: number
  /** Present on every screen — the app's own navigation */
  shared: DemoHotspot[]
  screens: DemoScreen[]
}

const DIR = '/assets/Projects/dropson-platform'

/** Sidebar rows, measured off the captures: first row at y=90, 40px pitch */
const SIDEBAR: { label: string; to: string }[] = [
  { label: 'Dashboard', to: 'dashboard' },
  { label: 'Contactos', to: 'contactos' },
  { label: 'Leads', to: 'leads' },
  { label: 'CRM Pipeline', to: 'crm' },
  { label: 'Formularios Web', to: 'formularios' },
  { label: 'Landings', to: 'landings' },
  { label: 'Landing Creator', to: 'landing-creator' },
  { label: 'Email Templates', to: 'email-templates' },
  { label: 'Assets de Email', to: 'assets' },
  { label: 'Campañas', to: 'campanas' },
  { label: 'Analytics campañas', to: 'analytics' },
  { label: 'Comparativa', to: 'comparativa' },
  { label: 'Higiene', to: 'higiene' },
  { label: 'Usuarios y roles', to: 'usuarios' },
]

const shared: DemoHotspot[] = [
  ...SIDEBAR.map((item, i) => ({
    x: 8,
    y: 90 + i * 40,
    w: 222,
    h: 38,
    to: item.to,
    label: item.label,
  })),
  { x: 8, y: 814, w: 222, h: 36, to: 'noche', label: 'Modo noche' },
  { x: 8, y: 852, w: 222, h: 50, to: 'ajustes', label: 'Perfil y ajustes' },
]

export const landingsCenterDemo: Demo = {
  baseWidth: 1918,
  baseHeight: 908,
  shared,
  screens: [
    { id: 'dashboard', label: 'Dashboard', src: `${DIR}/landingcenter.png` },
    { id: 'contactos', label: 'Contactos', src: `${DIR}/Contacts.png` },
    { id: 'leads', label: 'Leads', src: `${DIR}/leads.png` },
    { id: 'crm', label: 'CRM Pipeline', src: `${DIR}/CRMpipeline.png` },
    {
      id: 'formularios',
      label: 'Formularios Web',
      src: `${DIR}/formularios.png`,
      hotspots: [
        { x: 294, y: 300, w: 382, h: 34, to: 'formulario-detalle', label: 'Ver formularios' },
      ],
    },
    {
      id: 'formulario-detalle',
      label: 'Formulario · entradas',
      src: `${DIR}/formularios-dropsonestudioantical.png`,
      hotspots: [{ x: 270, y: 36, w: 170, h: 28, to: 'formularios', label: 'Volver' }],
    },
    {
      id: 'landings',
      label: 'Landings',
      src: `${DIR}/landings.png`,
      hotspots: [
        { x: 270, y: 148, w: 910, h: 50, to: 'landing-detalle', label: 'Abrir landing' },
      ],
    },
    {
      id: 'landing-detalle',
      label: 'Landing · detalle',
      src: `${DIR}/landings-encuestadesatisfaccionES.png`,
    },
    { id: 'landing-creator', label: 'Landing Creator', src: `${DIR}/landingcreator.png` },
    {
      id: 'email-templates',
      label: 'Email Templates',
      src: `${DIR}/email-templates.png`,
      hotspots: [{ x: 288, y: 200, w: 332, h: 34, to: 'email-editor', label: 'Abrir plantilla' }],
    },
    {
      id: 'email-editor',
      label: 'Plantilla de email · editor',
      src: `${DIR}/emailtemplates1.png`,
    },
    { id: 'assets', label: 'Assets de Email', src: `${DIR}/assetsdeemail.png` },
    {
      id: 'campanas',
      label: 'Campañas',
      src: `${DIR}/campanas.png`,
      hotspots: [{ x: 270, y: 148, w: 1200, h: 56, to: 'campana-detalle', label: 'Abrir campaña' }],
    },
    { id: 'campana-detalle', label: 'Campaña · detalle', src: `${DIR}/campanas1.png` },
    { id: 'analytics', label: 'Analytics de campañas', src: `${DIR}/analiticascampanas.png` },
    { id: 'comparativa', label: 'Comparativa', src: `${DIR}/comparativas.png` },
    { id: 'higiene', label: 'Higiene de contactos', src: `${DIR}/higienedecontactos.png` },
    { id: 'usuarios', label: 'Usuarios y roles', src: `${DIR}/usuarios.png` },
    { id: 'ajustes', label: 'Ajustes', src: `${DIR}/ajustes.png` },
    { id: 'noche', label: 'Modo noche', src: `${DIR}/noche.png` },
  ],
}

export const demos: Record<string, Demo> = {
  'landings-center': landingsCenterDemo,
}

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
