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

const DIR = '/assets/Projects/dropson-platform/screens'

/** Sidebar rows, measured off the 1920×855 captures: first row at y=93, 40px pitch */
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
  { label: 'GDPR / LIA', to: 'gdpr' },
  { label: 'Usuarios y roles', to: 'usuarios' },
]

const shared: DemoHotspot[] = [
  ...SIDEBAR.map((item, i) => ({
    x: 12,
    y: 93 + i * 40,
    w: 215,
    h: 36,
    to: item.to,
    label: item.label,
  })),
  { x: 12, y: 762, w: 215, h: 32, to: 'noche', label: 'Modo noche' },
  { x: 12, y: 798, w: 215, h: 44, to: 'ajustes', label: 'Perfil y ajustes' },
]

/** Back links sit in the same spot on every sub-page */
const back = (to: string, label: string): DemoHotspot => ({ x: 268, y: 34, w: 150, h: 28, to, label })

const creatorTabs: DemoHotspot[] = [
  { x: 266, y: 34, w: 28, h: 28, to: 'landing-creator', label: 'Volver' },
  { x: 880, y: 93, w: 122, h: 32, to: 'creator-chat', label: 'Chat & Brief' },
  { x: 1008, y: 93, w: 156, h: 32, to: 'creator-mockup', label: 'Mockup por bandas' },
  { x: 1180, y: 93, w: 94, h: 32, to: 'creator-extraccion', label: 'Extracción' },
]

const campaignTabs: DemoHotspot[] = [
  { x: 272, y: 52, w: 72, h: 28, to: 'campanas', label: 'Volver' },
  { x: 496, y: 82, w: 74, h: 20, to: 'gdpr-lia', label: 'Gestionar LIA' },
  { x: 268, y: 124, w: 114, h: 30, to: 'campana-config', label: 'Configuración' },
  { x: 384, y: 124, w: 140, h: 30, to: 'campana-destinatarios', label: 'Destinatarios' },
  { x: 526, y: 124, w: 78, h: 30, to: 'campana-embudo', label: 'Embudo' },
]

const analyticsTabs: DemoHotspot[] = [
  { x: 268, y: 28, w: 88, h: 30, to: 'analytics', label: 'Campañas' },
  { x: 358, y: 28, w: 94, h: 30, to: 'analytics-secuencias', label: 'Secuencias' },
]

export const landingsCenterDemo: Demo = {
  title: 'Landings Center',
  baseWidth: 1920,
  baseHeight: 855,
  shared,
  screens: [
    { id: 'dashboard', label: 'Dashboard', src: `${DIR}/dashboard.webp` },
    { id: 'contactos', label: 'Contactos', src: `${DIR}/contactos.webp` },
    { id: 'leads', label: 'Leads', src: `${DIR}/leads.webp` },
    {
      id: 'crm',
      label: 'CRM Pipeline',
      src: `${DIR}/crm.webp`,
      hotspots: [{ x: 1255, y: 250, w: 283, h: 106, to: 'crm-detalle', label: 'Abrir oportunidad' }],
    },
    {
      id: 'crm-detalle',
      label: 'CRM · ficha de oportunidad',
      src: `${DIR}/crm-detalle.webp`,
      hotspots: [
        { x: 1880, y: 8, w: 30, h: 30, to: 'crm', label: 'Cerrar' },
        { x: 240, y: 0, w: 1100, h: 855, to: 'crm', label: 'Cerrar' },
      ],
    },
    {
      id: 'formularios',
      label: 'Formularios Web',
      src: `${DIR}/formularios.webp`,
      hotspots: [
        { x: 297, y: 300, w: 382, h: 32, to: 'formulario-detalle', label: 'Ver formularios' },
        { x: 1444, y: 32, w: 134, h: 36, to: 'secuencias', label: 'Secuencias' },
        { x: 1587, y: 32, w: 158, h: 36, to: 'cola-envios', label: 'Cola de envíos' },
      ],
    },
    {
      id: 'formulario-detalle',
      label: 'Formulario · entradas',
      src: `${DIR}/formulario-detalle.webp`,
      hotspots: [
        back('formularios', 'Formularios Web'),
        { x: 1789, y: 318, w: 28, h: 28, to: 'formulario-ficha', label: 'Ver ficha' },
      ],
    },
    {
      id: 'formulario-ficha',
      label: 'Formulario · ficha',
      src: `${DIR}/formulario-ficha.webp`,
      hotspots: [{ x: 1288, y: 75, w: 30, h: 30, to: 'formulario-detalle', label: 'Cerrar' }],
    },
    {
      id: 'secuencias',
      label: 'Secuencias de emails',
      src: `${DIR}/secuencias.webp`,
      hotspots: [back('formularios', 'Formularios Web')],
    },
    {
      id: 'cola-envios',
      label: 'Cola de envíos',
      src: `${DIR}/cola-envios.webp`,
      hotspots: [back('formularios', 'Formularios Web')],
    },
    {
      id: 'landings',
      label: 'Landings',
      src: `${DIR}/landings.webp`,
      hotspots: [{ x: 1675, y: 305, w: 101, h: 33, to: 'landing-analitica', label: 'Analítica' }],
    },
    {
      id: 'landing-analitica',
      label: 'Landing · analítica',
      src: `${DIR}/landing-analitica.webp`,
      hotspots: [
        back('landings', 'Volver a landings'),
        { x: 272, y: 790, w: 1608, h: 65, to: 'landing-analitica-2', label: 'Seguir bajando' },
      ],
    },
    {
      id: 'landing-analitica-2',
      label: 'Landing · evolución y fuentes',
      src: `${DIR}/landing-analitica-2.webp`,
      hotspots: [{ x: 272, y: 0, w: 1608, h: 22, to: 'landing-analitica', label: 'Subir' }],
    },
    {
      id: 'landing-creator',
      label: 'Landing Creator',
      src: `${DIR}/landing-creator.webp`,
      hotspots: [
        { x: 272, y: 150, w: 1616, h: 38, to: 'creator-chat', label: 'Abrir proyecto' },
        { x: 1398, y: 40, w: 118, h: 36, to: 'creator-agentes', label: 'Agentes' },
        { x: 1524, y: 40, w: 190, h: 36, to: 'creator-assets', label: 'Biblioteca de assets' },
      ],
    },
    {
      id: 'creator-chat',
      label: 'Creator · chat con el agente',
      src: `${DIR}/creator-chat.webp`,
      hotspots: creatorTabs,
    },
    {
      id: 'creator-mockup',
      label: 'Creator · mockup por bandas',
      src: `${DIR}/creator-mockup.webp`,
      hotspots: creatorTabs,
    },
    {
      id: 'creator-extraccion',
      label: 'Creator · extracción',
      src: `${DIR}/creator-extraccion.webp`,
      hotspots: creatorTabs,
    },
    {
      id: 'creator-agentes',
      label: 'Creator · agentes',
      src: `${DIR}/creator-agentes.webp`,
      hotspots: [{ x: 1288, y: 53, w: 30, h: 30, to: 'landing-creator', label: 'Cerrar' }],
    },
    {
      id: 'creator-assets',
      label: 'Creator · biblioteca de assets',
      src: `${DIR}/creator-assets.webp`,
      hotspots: [back('landing-creator', 'Landing Creator')],
    },
    {
      id: 'email-templates',
      label: 'Email Templates',
      src: `${DIR}/email-templates.webp`,
      hotspots: [{ x: 306, y: 282, w: 266, h: 32, to: 'email-editor', label: 'Abrir plantilla' }],
    },
    {
      id: 'email-editor',
      label: 'Plantilla de email · editor',
      src: `${DIR}/email-editor.webp`,
      hotspots: [{ x: 256, y: 20, w: 92, h: 32, to: 'email-templates', label: 'Volver' }],
    },
    { id: 'assets', label: 'Assets de Email', src: `${DIR}/email-assets.webp` },
    {
      id: 'campanas',
      label: 'Campañas',
      src: `${DIR}/campanas.webp`,
      hotspots: [{ x: 282, y: 411, w: 1596, h: 51, to: 'campana-config', label: 'Abrir campaña' }],
    },
    {
      id: 'campana-config',
      label: 'Campaña · configuración',
      src: `${DIR}/campana-config.webp`,
      hotspots: campaignTabs,
    },
    {
      id: 'campana-destinatarios',
      label: 'Campaña · destinatarios',
      src: `${DIR}/campana-destinatarios.webp`,
      hotspots: campaignTabs,
    },
    {
      id: 'campana-embudo',
      label: 'Campaña · embudo',
      src: `${DIR}/campana-embudo.webp`,
      hotspots: campaignTabs,
    },
    {
      id: 'analytics',
      label: 'Analytics de campañas',
      src: `${DIR}/analytics.webp`,
      hotspots: analyticsTabs,
    },
    {
      id: 'analytics-secuencias',
      label: 'Analytics de secuencias',
      src: `${DIR}/analytics-secuencias.webp`,
      hotspots: analyticsTabs,
    },
    { id: 'comparativa', label: 'Comparativa', src: `${DIR}/comparativa.webp` },
    { id: 'higiene', label: 'Higiene de contactos', src: `${DIR}/higiene.webp` },
    {
      id: 'gdpr',
      label: 'GDPR / LIA',
      src: `${DIR}/gdpr.webp`,
      hotspots: [{ x: 1798, y: 245, w: 56, h: 26, to: 'campana-config', label: 'Gestionar' }],
    },
    {
      id: 'gdpr-lia',
      label: 'LIA · interés legítimo',
      src: `${DIR}/gdpr-lia.webp`,
      hotspots: [{ x: 1255, y: 279, w: 30, h: 30, to: 'campana-config', label: 'Cerrar' }],
    },
    { id: 'usuarios', label: 'Usuarios y roles', src: `${DIR}/usuarios.webp` },
    {
      id: 'ajustes',
      label: 'Ajustes de cuenta',
      src: `${DIR}/ajustes.webp`,
      hotspots: [{ x: 1143, y: 255, w: 30, h: 30, to: 'usuarios', label: 'Cerrar' }],
    },
    {
      id: 'noche',
      label: 'Modo noche',
      src: `${DIR}/noche.webp`,
      hotspots: [{ x: 12, y: 762, w: 215, h: 32, to: 'crm', label: 'Modo día' }],
    },
  ],
}

const MK = '/assets/Projects/dropson-marketing/screens'

const hs = (x: number, y: number, w: number, h: number, to: string, label: string): DemoHotspot => ({
  x,
  y,
  w,
  h,
  to,
  label,
})

/** Top bar shared by the "classic" tools: logo and Home go back to the hub, the avatar opens the account menu */
const mkHeader: DemoHotspot[] = [
  hs(268, 10, 190, 36, 'home', 'Dropson Marketing'),
  hs(466, 10, 100, 36, 'home', 'Home'),
  hs(1597, 8, 40, 40, 'menu', 'Cuenta'),
]

/** Hub cards, 325×214 on a 349px pitch */
const card = (col: number, y: number, to: string, label: string) => hs(441 + col * 349, y, 325, 214, to, label)

const writerTools = (y: number): DemoHotspot[] => [
  hs(769, y, 141, 40, 'writer-articulos', 'Mis artículos'),
  hs(922, y + 2, 209, 36, 'writer-exportacion', 'Opciones de exportación'),
  hs(1143, y, 181, 40, 'writer-webp', 'Calidad WebP'),
]
const writerFab = hs(1817, 775, 64, 56, 'writer-asistente', 'Asistente de edición')

const videoTabs: DemoHotspot[] = [
  ...mkHeader,
  hs(20, 136, 144, 36, 'video-imagen', 'Image to Video'),
  hs(164, 136, 117, 36, 'video-storyboard', 'Storyboard'),
]

const studioBar: DemoHotspot[] = [
  hs(16, 10, 96, 36, 'home', 'Volver'),
  hs(86, 66, 74, 36, 'studio-media', 'Media'),
  hs(233, 66, 74, 36, 'studio-rodar', 'Rodar'),
  hs(1738, 10, 166, 36, 'studio-arte', 'Dirección de arte'),
]

const geniusLogo = hs(16, 8, 165, 36, 'home', 'Dropson Marketing')
const geniusBack = hs(183, 10, 70, 32, 'genius', 'Volver')

export const dropsonMarketingDemo: Demo = {
  title: 'Dropson Marketing',
  baseWidth: 1920,
  baseHeight: 855,
  shared: [],
  screens: [
    {
      id: 'home',
      label: 'Hub de herramientas',
      src: `${MK}/home.webp`,
      hotspots: [
        hs(268, 10, 190, 36, 'home', 'Dropson Marketing'),
        hs(1597, 8, 40, 40, 'menu', 'Cuenta'),
        card(0, 309, 'writer-articulos', 'WordPress AI Writer'),
        card(1, 309, 'genius', 'Wordpress Genius'),
        card(2, 309, 'esquemas', 'Esquemas Técnicos'),
        card(0, 547, 'image-editor', 'Image Generator'),
        card(1, 547, 'video-imagen', 'Video Generator'),
        card(2, 547, 'studio-media', 'Video Studio'),
        hs(441, 785, 325, 70, 'voz', 'Voz en off'),
        hs(790, 785, 325, 70, 'brochure', 'Brochure Studio'),
        hs(1139, 785, 325, 70, 'lead-mapeo', 'Lead Cleaner'),
      ],
    },
    {
      id: 'home-2',
      label: 'Hub · resto de herramientas',
      src: `${MK}/home-2.webp`,
      hotspots: [
        hs(268, 10, 190, 36, 'home', 'Dropson Marketing'),
        hs(1597, 8, 40, 40, 'menu', 'Cuenta'),
        hs(441, 57, 325, 202, 'image-editor', 'Image Generator'),
        hs(790, 57, 325, 202, 'video-imagen', 'Video Generator'),
        hs(1139, 57, 325, 202, 'studio-media', 'Video Studio'),
        card(0, 283, 'voz', 'Voz en off'),
        card(1, 283, 'brochure', 'Brochure Studio'),
        card(2, 283, 'lead-mapeo', 'Lead Cleaner'),
        card(0, 521, 'traductor', 'Document Translator'),
      ],
    },
    {
      id: 'menu',
      label: 'Menú de cuenta',
      src: `${MK}/menu.webp`,
      hotspots: [
        hs(1418, 98, 214, 32, 'ajustes', 'Configuración'),
        hs(1418, 130, 214, 32, 'admin', 'Administración'),
        hs(1597, 8, 40, 40, 'home', 'Cerrar menú'),
      ],
    },
    {
      id: 'writer-articulos',
      label: 'AI Writer · mis artículos',
      src: `${MK}/writer-articulos.webp`,
      hotspots: [
        ...mkHeader,
        hs(274, 82, 36, 36, 'home', 'Volver'),
        hs(1484, 79, 152, 40, 'writer-nuevo', 'Nuevo artículo'),
        hs(294, 457, 1318, 73, 'writer-editor', 'Abrir artículo'),
      ],
    },
    {
      id: 'writer-editor',
      label: 'AI Writer · editor',
      src: `${MK}/writer-editor.webp`,
      hotspots: [
        ...mkHeader,
        ...writerTools(79),
        hs(1073, 215, 130, 40, 'writer-nuevo', 'Nuevo artículo'),
        hs(537, 600, 800, 255, 'writer-editor-2', 'Seguir leyendo'),
        writerFab,
      ],
    },
    {
      id: 'writer-editor-2',
      label: 'AI Writer · cuerpo del artículo',
      src: `${MK}/writer-editor-2.webp`,
      hotspots: [...writerTools(22), hs(334, 86, 1010, 60, 'writer-editor', 'Subir'), writerFab],
    },
    {
      id: 'writer-exportacion',
      label: 'AI Writer · exportación a WordPress',
      src: `${MK}/writer-exportacion.webp`,
      hotspots: [hs(922, 81, 209, 36, 'writer-editor', 'Cerrar'), hs(0, 142, 812, 713, 'writer-editor', 'Cerrar')],
    },
    {
      id: 'writer-webp',
      label: 'AI Writer · calidad WebP',
      src: `${MK}/writer-webp.webp`,
      hotspots: [hs(1143, 79, 181, 40, 'writer-editor', 'Cerrar'), hs(0, 142, 828, 713, 'writer-editor', 'Cerrar')],
    },
    {
      id: 'writer-asistente',
      label: 'AI Writer · asistente de edición',
      src: `${MK}/writer-asistente.webp`,
      hotspots: [hs(1817, 775, 64, 56, 'writer-editor', 'Cerrar asistente')],
    },
    {
      id: 'writer-nuevo',
      label: 'AI Writer · nuevo artículo',
      src: `${MK}/writer-nuevo.webp`,
      hotspots: [hs(1303, 64, 32, 32, 'writer-editor', 'Cerrar')],
    },
    {
      id: 'genius',
      label: 'Wordpress Genius',
      src: `${MK}/genius.webp`,
      hotspots: [
        geniusLogo,
        hs(1636, 10, 70, 32, 'genius-ayuda', 'Ayuda'),
        hs(1712, 4, 184, 44, 'genius-nuevo', 'Nuevo artículo'),
      ],
    },
    {
      id: 'genius-nuevo',
      label: 'Genius · nuevo artículo',
      src: `${MK}/genius-nuevo.webp`,
      hotspots: [hs(1143, 266, 32, 32, 'genius', 'Cerrar')],
    },
    {
      id: 'genius-kbs',
      label: 'Genius · bases de conocimiento',
      src: `${MK}/genius-kbs.webp`,
      hotspots: [geniusLogo, geniusBack, hs(1769, 8, 120, 36, 'genius-kb-nueva', 'Añadir KB')],
    },
    {
      id: 'genius-kb-nueva',
      label: 'Genius · nueva base de conocimiento',
      src: `${MK}/genius-kb-nueva.webp`,
      hotspots: [
        hs(1073, 714, 86, 40, 'genius-kbs', 'Cancelar'),
        hs(1255, 86, 32, 32, 'genius-kbs', 'Cerrar'),
      ],
    },
    {
      id: 'genius-ayuda',
      label: 'Genius · guía rápida',
      src: `${MK}/genius-ayuda.webp`,
      hotspots: [geniusLogo, geniusBack],
    },
    {
      id: 'esquemas',
      label: 'Esquemas Técnicos',
      src: `${MK}/esquemas.webp`,
      hotspots: [hs(16, 8, 40, 40, 'home', 'Volver')],
    },
    {
      id: 'image-editor',
      label: 'Image Generator · editor',
      src: `${MK}/image-editor.webp`,
      hotspots: [
        hs(8, 8, 40, 40, 'home', 'Volver'),
        hs(212, 8, 92, 32, 'image-nuevo', 'Archivo · nuevo proyecto'),
        hs(313, 8, 92, 32, 'image-galeria', 'Galería'),
        hs(12, 662, 199, 32, 'image-camara', 'Elegir cámara'),
      ],
    },
    {
      id: 'image-nuevo',
      label: 'Image Generator · nuevo lienzo',
      src: `${MK}/image-nuevo.webp`,
      hotspots: [
        hs(1302, 76, 32, 32, 'image-editor', 'Cerrar'),
        hs(1236, 200, 66, 36, 'image-editor', 'Crear'),
      ],
    },
    {
      id: 'image-galeria',
      label: 'Image Generator · galería',
      src: `${MK}/image-galeria.webp`,
      hotspots: [
        hs(1494, 84, 32, 32, 'image-editor', 'Cerrar'),
        hs(960, 148, 547, 32, 'image-editor', 'Proyectos guardados'),
      ],
    },
    {
      id: 'image-camara',
      label: 'Image Generator · simulador de cámara',
      src: `${MK}/image-camara.webp`,
      hotspots: [
        hs(529, 734, 428, 40, 'image-editor', 'Cancelar'),
        hs(965, 734, 426, 40, 'image-editor', 'Aplicar cámara'),
        hs(1367, 73, 32, 32, 'image-editor', 'Cerrar'),
      ],
    },
    { id: 'video-imagen', label: 'Video Generator · imagen a vídeo', src: `${MK}/video-imagen.webp`, hotspots: videoTabs },
    {
      id: 'video-storyboard',
      label: 'Video Generator · storyboard',
      src: `${MK}/video-storyboard.webp`,
      hotspots: videoTabs,
    },
    { id: 'studio-media', label: 'Video Studio · montaje', src: `${MK}/studio-media.webp`, hotspots: studioBar },
    { id: 'studio-rodar', label: 'Video Studio · rodaje', src: `${MK}/studio-rodar.webp`, hotspots: studioBar },
    {
      id: 'studio-arte',
      label: 'Video Studio · dirección de arte',
      src: `${MK}/studio-arte.webp`,
      hotspots: [
        hs(1005, 524, 86, 40, 'studio-rodar', 'Cancelar'),
        hs(1303, 276, 32, 32, 'studio-rodar', 'Cerrar'),
      ],
    },
    {
      id: 'voz',
      label: 'Voz en off · locutor IA',
      src: `${MK}/voz.webp`,
      hotspots: [...mkHeader, hs(409, 419, 347, 40, 'voz-voces', 'Elegir voz')],
    },
    {
      id: 'voz-voces',
      label: 'Voz en off · voces',
      src: `${MK}/voz-voces.webp`,
      hotspots: [hs(410, 112, 347, 302, 'voz', 'Elegir voz')],
    },
    {
      id: 'brochure',
      label: 'Brochure Studio · editor',
      src: `${MK}/brochure.webp`,
      hotspots: [hs(16, 8, 40, 40, 'home', 'Volver'), hs(1376, 10, 153, 36, 'brochure-ia', 'Generar con AI')],
    },
    {
      id: 'brochure-ia',
      label: 'Brochure Studio · brief para la IA',
      src: `${MK}/brochure-ia.webp`,
      hotspots: [
        hs(1000, 756, 88, 40, 'brochure', 'Cancelar'),
        hs(1240, 52, 32, 32, 'brochure', 'Cerrar'),
      ],
    },
    {
      id: 'lead-mapeo',
      label: 'Lead Cleaner · mapeo y deduplicado',
      src: `${MK}/lead-mapeo.webp`,
      hotspots: [...mkHeader, hs(716, 188, 130, 40, 'lead-perfil', 'Perfil objetivo')],
    },
    {
      id: 'lead-perfil',
      label: 'Lead Cleaner · perfil objetivo',
      src: `${MK}/lead-perfil.webp`,
      hotspots: [
        ...mkHeader,
        hs(536, 188, 155, 40, 'lead-mapeo', 'Mapeo & dedupe'),
        hs(400, 565, 65, 40, 'lead-mapeo', 'Atrás'),
      ],
    },
    {
      id: 'traductor',
      label: 'Document Translator',
      src: `${MK}/traductor.webp`,
      hotspots: [
        hs(276, 20, 36, 36, 'home', 'Volver'),
        hs(1478, 113, 166, 40, 'traductor-nuevo', 'Nuevo proyecto'),
        hs(877, 374, 166, 40, 'traductor-nuevo', 'Nuevo proyecto'),
      ],
    },
    {
      id: 'traductor-nuevo',
      label: 'Document Translator · nuevo proyecto',
      src: `${MK}/traductor-nuevo.webp`,
      hotspots: [
        hs(269, 16, 40, 40, 'home', 'Volver'),
        hs(573, 22, 93, 28, 'traductor', 'Documentos'),
        hs(569, 105, 96, 36, 'traductor', 'Volver'),
      ],
    },
    { id: 'ajustes', label: 'Configuración · Vertex AI', src: `${MK}/ajustes.webp`, hotspots: mkHeader },
    {
      id: 'admin',
      label: 'Administración de cuentas',
      src: `${MK}/admin.webp`,
      hotspots: [...mkHeader, hs(394, 620, 1158, 235, 'admin-2', 'Seguir bajando')],
    },
    {
      id: 'admin-2',
      label: 'Administración · proveedor de imágenes',
      src: `${MK}/admin-2.webp`,
      hotspots: [...mkHeader, hs(394, 57, 1158, 200, 'admin', 'Subir')],
    },
  ],
}

const ZP = '/assets/Projects/dropson-zonapro/screens'

const zpAvatar = hs(1801, 751, 80, 80, 'asistente', 'Asistente Dropson')

/** Admin panel tabs: a single row, 111px pitch */
const ADMIN_TABS: [string, string][] = [
  ['admin-usuarios', 'Usuarios'],
  ['admin-registro', 'Registro exprés'],
  ['admin-distribuidores', 'Distribuidores'],
  ['admin-permisos', 'Permisos usuarios'],
  ['admin-permisos-dist', 'Permisos distribuidores'],
  ['admin-updates', 'Updates Pro'],
  ['admin-asistente', 'Asistente'],
  ['admin-visibilidad', 'Visibilidad'],
  ['admin-analitica', 'Analítica'],
  ['admin-elite', 'Elite'],
]
const adminBar: DemoHotspot[] = [
  hs(784, 36, 145, 36, 'home', 'Volver a Home'),
  ...ADMIN_TABS.map(([to, label], i) => hs(348 + i * 111, 112, 111, 32, to, label)),
]

const piscinaHome = hs(1069, 40, 32, 32, 'home', 'Inicio')

export const zonaProDemo: Demo = {
  title: 'Zona Pro',
  baseWidth: 1920,
  baseHeight: 855,
  shared: [],
  screens: [
    {
      id: 'home',
      label: 'Inicio para instaladores',
      src: `${ZP}/home.webp`,
      hotspots: [
        hs(313, 120, 410, 281, 'acs', 'EMI SmartSelect (ACS)'),
        hs(747, 120, 410, 281, 'ducha', 'EMI SmartSelect (Ducha)'),
        hs(1182, 120, 410, 281, 'piscina-1', 'EMI SmartSelect (Piscina)'),
        hs(313, 426, 410, 281, 'academy', 'Dropson Academy'),
        hs(1182, 426, 410, 281, 'box', 'Dropson Box'),
        hs(1434, 38, 40, 36, 'admin-usuarios', 'Administración'),
        zpAvatar,
      ],
    },
    {
      id: 'asistente',
      label: 'Asistente virtual',
      src: `${ZP}/asistente.webp`,
      hotspots: [hs(1792, 81, 32, 32, 'home', 'Cerrar')],
    },
    {
      id: 'acs',
      label: 'Calculadora ACS',
      src: `${ZP}/acs.webp`,
      hotspots: [hs(1378, 26, 40, 36, 'home', 'Inicio'), zpAvatar],
    },
    {
      id: 'ducha',
      label: 'Calculadora Ducha',
      src: `${ZP}/ducha.webp`,
      hotspots: [
        hs(1381, 22, 40, 36, 'home', 'Inicio'),
        hs(178, 228, 762, 44, 'ducha-ocupacion', 'Tipo de proyecto'),
        zpAvatar,
      ],
    },
    {
      id: 'ducha-ocupacion',
      label: 'Ducha · tasa de ocupación',
      src: `${ZP}/ducha-ocupacion.webp`,
      hotspots: [
        hs(1093, 550, 98, 40, 'ducha', 'Confirmar'),
        hs(992, 550, 93, 40, 'ducha', 'Cancelar'),
      ],
    },
    {
      id: 'piscina-1',
      label: 'Piscina · 1. Proyecto',
      src: `${ZP}/piscina-1.webp`,
      hotspots: [piscinaHome, hs(1490, 526, 110, 40, 'piscina-2', 'Siguiente'), zpAvatar],
    },
    {
      id: 'piscina-2',
      label: 'Piscina · 2. Parámetros técnicos',
      src: `${ZP}/piscina-2.webp`,
      hotspots: [
        piscinaHome,
        hs(1483, 820, 110, 35, 'piscina-3', 'Siguiente'),
        hs(313, 820, 103, 35, 'piscina-1', 'Anterior'),
        zpAvatar,
      ],
    },
    {
      id: 'piscina-3',
      label: 'Piscina · 3. Equipamiento',
      src: `${ZP}/piscina-3.webp`,
      hotspots: [
        piscinaHome,
        hs(1490, 562, 110, 40, 'piscina-4', 'Siguiente'),
        hs(320, 562, 103, 40, 'piscina-2', 'Anterior'),
        zpAvatar,
      ],
    },
    {
      id: 'piscina-4',
      label: 'Piscina · 4. Recomendación',
      src: `${ZP}/piscina-4.webp`,
      hotspots: [
        piscinaHome,
        hs(782, 171, 34, 34, 'piscina-1', 'Paso 1'),
        hs(874, 171, 34, 34, 'piscina-2', 'Paso 2'),
        hs(966, 171, 34, 34, 'piscina-3', 'Paso 3'),
        hs(1524, 120, 109, 36, 'piscina-1', 'Resetear'),
        zpAvatar,
      ],
    },
    {
      id: 'torres',
      label: 'Torres de refrigeración',
      src: `${ZP}/torres.webp`,
      hotspots: [hs(1060, 38, 36, 36, 'home', 'Inicio'), zpAvatar],
    },
    {
      id: 'academy',
      label: 'Dropson Academy',
      src: `${ZP}/academy.webp`,
      hotspots: [
        hs(1554, 20, 32, 32, 'home', 'Inicio'),
        hs(248, 149, 534, 300, 'academy-video', 'Ver formación'),
        zpAvatar,
      ],
    },
    {
      id: 'academy-video',
      label: 'Academy · formación',
      src: `${ZP}/academy-video.webp`,
      hotspots: [
        hs(320, 12, 82, 36, 'academy', 'Volver'),
        hs(410, 14, 32, 32, 'home', 'Inicio'),
        hs(1003, 137, 389, 220, 'academy', 'Vídeos relacionados'),
        zpAvatar,
      ],
    },
    {
      id: 'box',
      label: 'DropsonBOX',
      src: `${ZP}/box.webp`,
      hotspots: [
        hs(1293, 20, 40, 36, 'home', 'Inicio'),
        hs(948, 233, 160, 154, 'box-archivos', 'Abrir carpeta'),
        zpAvatar,
      ],
    },
    {
      id: 'box-archivos',
      label: 'DropsonBOX · fichas técnicas',
      src: `${ZP}/box-archivos.webp`,
      hotspots: [
        hs(1293, 20, 40, 36, 'home', 'Inicio'),
        hs(296, 113, 263, 40, 'box', 'Inicio de DropsonBOX'),
        hs(608, 168, 70, 30, 'box', 'Inicio de DropsonBOX'),
        hs(596, 248, 160, 220, 'box-preview', 'Ver ficha'),
        zpAvatar,
      ],
    },
    {
      id: 'box-preview',
      label: 'DropsonBOX · visor de PDF',
      src: `${ZP}/box-preview.webp`,
      hotspots: [hs(1494, 52, 32, 32, 'box-archivos', 'Cerrar')],
    },
    {
      id: 'elite',
      label: 'Programa Elite',
      src: `${ZP}/elite.webp`,
      hotspots: [hs(688, 34, 40, 36, 'home', 'Volver'), zpAvatar],
    },
    { id: 'admin-usuarios', label: 'Admin · usuarios', src: `${ZP}/admin-usuarios.webp`, hotspots: adminBar },
    { id: 'admin-registro', label: 'Admin · registro exprés', src: `${ZP}/admin-registro.webp`, hotspots: adminBar },
    {
      id: 'admin-distribuidores',
      label: 'Admin · distribuidores',
      src: `${ZP}/admin-distribuidores.webp`,
      hotspots: adminBar,
    },
    { id: 'admin-permisos', label: 'Admin · permisos de usuarios', src: `${ZP}/admin-permisos.webp`, hotspots: adminBar },
    {
      id: 'admin-permisos-dist',
      label: 'Admin · permisos de distribuidores',
      src: `${ZP}/admin-permisos-dist.webp`,
      hotspots: adminBar,
    },
    { id: 'admin-updates', label: 'Admin · banners de novedades', src: `${ZP}/admin-updates.webp`, hotspots: adminBar },
    {
      id: 'admin-asistente',
      label: 'Admin · prompt del asistente',
      src: `${ZP}/admin-asistente.webp`,
      hotspots: [...adminBar, hs(337, 700, 1243, 155, 'admin-rag', 'Seguir bajando')],
    },
    {
      id: 'admin-rag',
      label: 'Admin · base de conocimiento (RAG)',
      src: `${ZP}/admin-rag.webp`,
      hotspots: [hs(337, 0, 1243, 60, 'admin-asistente', 'Subir')],
    },
    {
      id: 'admin-visibilidad',
      label: 'Admin · visibilidad de módulos',
      src: `${ZP}/admin-visibilidad.webp`,
      hotspots: [...adminBar, hs(362, 537, 900, 68, 'torres', 'Calculadora EMI — Torres')],
    },
    {
      id: 'admin-analitica',
      label: 'Admin · analítica de uso',
      src: `${ZP}/admin-analitica.webp`,
      hotspots: [...adminBar, hs(337, 700, 1243, 155, 'admin-analitica-2', 'Seguir bajando')],
    },
    {
      id: 'admin-analitica-2',
      label: 'Admin · uso por módulo y embudo',
      src: `${ZP}/admin-analitica-2.webp`,
      hotspots: [hs(337, 0, 1243, 60, 'admin-analitica', 'Subir')],
    },
    {
      id: 'admin-elite',
      label: 'Admin · programa Elite',
      src: `${ZP}/admin-elite.webp`,
      hotspots: [...adminBar, hs(344, 172, 296, 96, 'elite', 'Ver el programa Elite')],
    },
  ],
}

const DW = '/assets/Projects/dropson-react/screens'

type Box = [number, number, number, number]

/** Everything that changes between the Spanish, French and English captures */
interface WebLang {
  /** Screen id prefix and asset sub-folder; '' for Spanish */
  code: '' | 'fr' | 'en'
  /** Shown before each screen label, so the chips read "FR · Accueil" */
  tag: string
  /** Header links, measured per language because the labels change width */
  nav: Record<'logo' | 'home' | 'about' | 'products' | 'support' | 'study' | 'contact' | 'languages', Box>
  /** x of the Products and Languages dropdown panels */
  productsX: number
  languagesX: number
  /** Footer product links: widths (they sit 336 and 304 px above the page bottom) */
  footer: [number, number]
  heights: Record<string, number>
  /** Calls to action, in page-pixel space */
  cta: Record<string, Box>
  labels: Record<string, string>
  slides: string[]
}

/** Products dropdown order, 45px rows */
const PRODUCT_IDS = ['tecnologia', 'residencial', 'profesional', 'industrial', 'piscinas', 'gama-antical', 'lata-filtrante']
const SLIDE_IDS = ['home', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-6']
/** Where each slide's button leads */
const SLIDE_TARGETS = ['tecnologia', 'residencial', 'profesional', 'piscinas', 'industrial', 'lata-filtrante']

const buildWeb = (l: WebLang): DemoScreen[] => {
  const id = (s: string) => (l.code ? `${l.code}-${s}` : s)
  const src = (file: string) => `${DW}/${l.code ? `${l.code}/` : ''}${file}`
  const label = (key: string) => (l.tag ? `${l.tag} · ${l.labels[key]}` : l.labels[key])
  const at = (box: Box, to: string, text: string) => hs(box[0], box[1], box[2], box[3], id(to), text)

  const nav: DemoHotspot[] = [
    at(l.nav.logo, 'home', 'Dropson'),
    at(l.nav.home, 'home', l.labels.home),
    at(l.nav.about, 'quienes-somos', l.labels['quienes-somos']),
    at(l.nav.products, 'menu-productos', l.labels['menu-productos']),
    at(l.nav.support, 'menu-soporte', l.labels['menu-soporte']),
    at(l.nav.study, 'estudio-antical', l.labels['estudio-antical']),
    at(l.nav.contact, 'contacto', l.labels.contacto),
    at(l.nav.languages, 'menu-idiomas', l.labels['menu-idiomas']),
  ]

  const footer = (h: number): DemoHotspot[] => [
    hs(662, h - 336, l.footer[0], 20, id('residencial'), l.labels.residencial),
    hs(662, h - 304, l.footer[1], 20, id('lata-filtrante'), l.labels['lata-filtrante']),
  ]

  /** Full-page capture: scrolls inside the frame, footer included */
  const page = (key: string, file: string, extra: DemoHotspot[] = []): DemoScreen => ({
    id: id(key),
    label: label(key),
    src: src(file),
    height: l.heights[key],
    hotspots: [...nav, ...extra, ...footer(l.heights[key])],
  })

  /** Hero slider: arrows wrap around, one dot per slide */
  const slider = (i: number): DemoHotspot[] => [
    hs(12, 409, 38, 38, id(SLIDE_IDS[(i + 5) % 6]), '‹'),
    hs(1870, 409, 38, 38, id(SLIDE_IDS[(i + 1) % 6]), '›'),
    ...SLIDE_IDS.map((to, k) => hs(810 + k * 52, 811, 40, 20, id(to), l.slides[k])),
    at(l.cta[`slide-${i}`], SLIDE_TARGETS[i], l.slides[i]),
  ]

  const cta = (key: string, to: string) => at(l.cta[key], to, l.labels[to])
  const menu = (key: string, hotspots: DemoHotspot[] = []): DemoScreen => ({
    id: id(key),
    label: label(key),
    src: src(`${key}.webp`),
    hotspots: [...nav, ...hotspots],
  })

  return [
    page('home', 'home.webp', [...slider(0), cta('home', 'contacto')]),
    ...[1, 2, 3, 4, 5].map((i) => ({
      id: id(SLIDE_IDS[i]),
      label: `${label('home')} · ${l.slides[i]}`,
      src: src(`${SLIDE_IDS[i]}.webp`),
      hotspots: [...nav, ...slider(i)],
    })),
    menu(
      'menu-productos',
      PRODUCT_IDS.map((to, i) => hs(l.productsX, 56 + i * 45, 286, 45, id(to), l.labels[to]))
    ),
    // Both entries point at Zona Pro, which has its own case study
    menu('menu-soporte'),
    // Only the three languages the demo covers; the rest were hidden before capture
    menu('menu-idiomas', [
      hs(l.languagesX, 56, 190, 41, 'home', 'Español'),
      hs(l.languagesX, 97, 190, 41, 'fr-home', 'Français'),
      hs(l.languagesX, 138, 190, 41, 'en-home', 'English'),
    ]),
    page('quienes-somos', 'quienes-somos.webp'),
    page('tecnologia', 'tecnologia.webp', [cta('tecnologia', 'contacto')]),
    page('residencial', 'residencial.webp', [cta('residencial', 'contacto')]),
    page('profesional', 'profesional.webp', [cta('profesional', 'contacto')]),
    page('industrial', 'industrial.webp', [cta('industrial', 'contacto')]),
    page('piscinas', 'piscinas.webp', [cta('piscinas', 'contacto')]),
    page('gama-antical', 'gama-antical.webp', [
      cta('gama-antical', 'lata-filtrante'),
      cta('gama-antical-2', 'contacto'),
    ]),
    page('lata-filtrante', 'lata-filtrante.jpg', [cta('lata-filtrante', 'tecnologia')]),
    page('estudio-antical', 'estudio-antical.webp'),
    page('contacto', 'contacto.webp'),
  ]
}

/** Gama antical is still untranslated on the site, so its buttons match across languages */
const GAMA_CTA: Record<string, Box> = {
  'gama-antical': [989, 4698, 261, 44],
  'gama-antical-2': [1368, 5115, 213, 44],
}

const WEB_ES: WebLang = {
  code: '',
  tag: '',
  nav: {
    logo: [406, 16, 51, 32],
    home: [477, 13, 62, 39],
    about: [543, 13, 133, 39],
    products: [680, 13, 114, 39],
    support: [798, 13, 98, 39],
    study: [960, 13, 209, 39],
    contact: [1173, 13, 88, 39],
    languages: [1343, 13, 110, 39],
  },
  productsX: 681,
  languagesX: 1262,
  footer: [213, 203],
  heights: {
    home: 3325,
    'quienes-somos': 1894,
    tecnologia: 6106,
    residencial: 6392,
    profesional: 7438,
    industrial: 4746,
    piscinas: 5301,
    'gama-antical': 5698,
    'lata-filtrante': 16941,
    'estudio-antical': 2349,
    contacto: 3822,
  },
  cta: {
    home: [1320, 2658, 260, 44],
    'slide-0': [340, 578, 270, 40],
    'slide-1': [1004, 616, 286, 40],
    'slide-2': [340, 616, 292, 40],
    'slide-3': [1004, 600, 249, 40],
    'slide-4': [340, 638, 279, 40],
    'slide-5': [1004, 600, 293, 40],
    tecnologia: [1451, 5523, 129, 44],
    residencial: [1351, 5812, 229, 44],
    profesional: [1351, 6858, 229, 44],
    industrial: [1304, 4166, 276, 44],
    piscinas: [1410, 4860, 170, 44],
    ...GAMA_CTA,
    'lata-filtrante': [992, 6564, 212, 40],
  },
  labels: {
    home: 'Inicio',
    'menu-productos': 'Productos',
    'menu-soporte': 'Soporte',
    'menu-idiomas': 'Idiomas',
    'quienes-somos': 'Quiénes somos',
    tecnologia: 'Tecnología E.M.I.',
    residencial: 'Aplicación residencial',
    profesional: 'Aplicación profesional',
    industrial: 'Aplicación industrial',
    piscinas: 'Piscinas y fuentes',
    'gama-antical': 'Gama antical',
    'lata-filtrante': 'Lata Filtrante',
    'estudio-antical': 'Formulario estudio antical',
    contacto: 'Contacto',
  },
  slides: [
    'The new way of treating water',
    'Aplicación residencial',
    'Aplicación profesional',
    'Piscinas y fuentes',
    'Aplicación industrial',
    'Lata Filtrante',
  ],
}

const WEB_FR: WebLang = {
  code: 'fr',
  tag: 'FR',
  nav: {
    logo: [374, 16, 51, 32],
    home: [445, 13, 74, 39],
    about: [523, 13, 153, 39],
    products: [680, 13, 102, 39],
    support: [786, 13, 99, 39],
    study: [948, 13, 248, 39],
    contact: [1200, 13, 79, 39],
    languages: [1328, 13, 113, 39],
  },
  productsX: 681,
  languagesX: 1250,
  footer: [155, 145],
  heights: {
    home: 3384,
    'quienes-somos': 1923,
    tecnologia: 6129,
    residencial: 6396,
    profesional: 7517,
    industrial: 4830,
    piscinas: 5522,
    'gama-antical': 5698,
    'lata-filtrante': 17125,
    'estudio-antical': 2349,
    contacto: 3848,
  },
  cta: {
    home: [1318, 2713, 262, 44],
    'slide-0': [340, 578, 281, 40],
    'slide-1': [1004, 654, 311, 40],
    'slide-2': [340, 654, 336, 40],
    'slide-3': [1004, 600, 280, 40],
    'slide-4': [340, 616, 321, 40],
    'slide-5': [1004, 600, 295, 40],
    tecnologia: [1468, 5545, 112, 44],
    residencial: [1349, 5812, 231, 44],
    profesional: [1349, 6933, 231, 44],
    industrial: [1304, 4246, 276, 44],
    piscinas: [1412, 4938, 168, 44],
    ...GAMA_CTA,
    'lata-filtrante': [992, 6617, 191, 40],
  },
  labels: {
    home: 'Accueil',
    'menu-productos': 'Produits',
    'menu-soporte': 'Support',
    'menu-idiomas': 'Langues',
    'quienes-somos': 'Qui sommes-nous',
    tecnologia: 'Technologie E.M.I.',
    residencial: 'Application résidentielle',
    profesional: 'Application professionnelle',
    industrial: 'Application industrielle',
    piscinas: 'Piscines et fontaines',
    'gama-antical': 'Gamme anticalcaire',
    'lata-filtrante': 'Canette filtrante',
    'estudio-antical': 'Étude anticalcaire',
    contacto: 'Contact',
  },
  slides: [
    'The new way of treating water',
    'Application résidentielle',
    'Application professionnelle',
    'Piscines et fontaines',
    'Application industrielle',
    'Canette filtrante',
  ],
}

const WEB_EN: WebLang = {
  code: 'en',
  tag: 'EN',
  nav: {
    logo: [445, 16, 51, 32],
    home: [516, 13, 67, 39],
    about: [587, 13, 87, 39],
    products: [678, 13, 105, 39],
    support: [787, 13, 99, 39],
    study: [949, 13, 174, 39],
    contact: [1127, 13, 79, 39],
    languages: [1327, 13, 130, 39],
  },
  productsX: 679,
  languagesX: 1266,
  footer: [214, 175],
  heights: {
    home: 3309,
    'quienes-somos': 1894,
    tecnologia: 6227,
    residencial: 6396,
    profesional: 7437,
    industrial: 4746,
    piscinas: 5300,
    'gama-antical': 5698,
    'lata-filtrante': 16819,
    'estudio-antical': 2330,
    contacto: 3838,
  },
  cta: {
    home: [1355, 2638, 225, 44],
    'slide-0': [340, 578, 275, 40],
    'slide-1': [1004, 654, 291, 40],
    'slide-2': [340, 638, 305, 40],
    'slide-3': [1004, 600, 271, 40],
    'slide-4': [340, 638, 285, 40],
    'slide-5': [1004, 600, 260, 40],
    tecnologia: [1456, 5643, 124, 44],
    residencial: [1379, 5812, 201, 44],
    profesional: [1379, 6853, 201, 44],
    industrial: [1324, 4162, 256, 44],
    piscinas: [1412, 4716, 168, 44],
    ...GAMA_CTA,
    'lata-filtrante': [992, 6564, 222, 40],
  },
  labels: {
    home: 'Home',
    'menu-productos': 'Products',
    'menu-soporte': 'Support',
    'menu-idiomas': 'Languages',
    'quienes-somos': 'About us',
    tecnologia: 'E.M.I. technology',
    residencial: 'Residential application',
    profesional: 'Professional application',
    industrial: 'Industrial application',
    piscinas: 'Pools and fountains',
    'gama-antical': 'Anti-scale range',
    'lata-filtrante': 'Filter Can',
    'estudio-antical': 'Anti-scale study form',
    contacto: 'Contact',
  },
  slides: [
    'The new way of treating water',
    'Residential application',
    'Professional application',
    'Pools and fountains',
    'Industrial application',
    'Filter Can',
  ],
}

export const dropsonWebDemo: Demo = {
  title: 'dropson.es',
  baseWidth: 1920,
  baseHeight: 855,
  stickyTop: 64,
  // The header differs per language, so each screen carries its own
  shared: [],
  screens: [...buildWeb(WEB_ES), ...buildWeb(WEB_FR), ...buildWeb(WEB_EN)],
}

export const demos: Record<string, Demo> = {
  'landings-center': landingsCenterDemo,
  'dropson-marketing': dropsonMarketingDemo,
  'dropson-zonapro': zonaProDemo,
  'dropson-react': dropsonWebDemo,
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
