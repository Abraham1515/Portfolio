export type ProjectCategory = 'development' | 'ux-ui' | 'branding'

export interface FigmaPrototype {
  /** Prototype URL from Figma's Share dialog (needs public view access) */
  url: string
  /** Aspect ratio of the frames, e.g. '390/844' for a phone */
  aspect: string
  /**
   * Hides Figma's own prev/next frame arrows. Use when the screens carry their
   * own navigation, so the arrows only jump around confusingly. Leave off for
   * tall pages: the same control also enables scrolling inside the frame.
   */
  hideControls?: boolean
}

/**
 * A chapter of a case study. Projects that span more than one discipline tell
 * the story in order — the identity first, then what was built on top of it —
 * instead of flattening everything into a single description.
 */
export interface ProjectSection {
  /** Sets the eyebrow label and the accent treatment */
  kind: ProjectCategory
  /** Looks up project_sections.<projectId>.<key>.{title,body} in the messages */
  key: string
  /** Reads an `eyebrow` from the same message node instead of the category label,
   *  so a case study can run "The problem / The call / The platform" */
  narrativeEyebrow?: boolean
  logo?: string
  /** Swatch groups, as hex. No colour names, so there is nothing to translate */
  palettes?: { key: 'brand' | 'sections'; colors: string[] }[]
  typography?: { family: string; role: 'display' | 'body'; sample: string }[]
  figma?: FigmaPrototype
  /** Key in lib/demos.ts — a click-through demo served from our own screenshots */
  demo?: string
  /** Key in lib/demos.ts — full-page designs scrolled inside a browser window */
  pageViewer?: string
  /** Mixed aspect ratios are fine — they lay out in a masonry grid */
  images?: string[]
}

export interface AppDownloadLink {
  label: string
  url: string
  comingSoon?: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  fullDescription?: string
  /** Primary discipline: drives the card treatment and the first chip */
  category: ProjectCategory
  /** Extra disciplines, so a project can be found under more than one filter */
  categories?: ProjectCategory[]
  /** Pinned to the Selected Work row on the homepage */
  featured?: boolean
  sections?: ProjectSection[]
  image: string
  heroImage?: string
  logo?: string
  gallery?: string[]
  screenshots?: string[]
  hidden?: boolean
  /**
   * Stronger than `hidden`: never surfaces anywhere in the UI, not even through
   * a tag filter, and its copy is stripped from the client bundle. For work that
   * has a shareable URL but must not be discoverable.
   */
  unlisted?: boolean
  /** Small exercise built to practise a technology, not a shipped product */
  practice?: boolean
  imageScale?: number
  ghLink?: string
  privateGithub?: boolean
  demoLink?: string
  downloads?: AppDownloadLink[]
  figma?: FigmaPrototype
  /** Domain shown in the fake address bar above an embedded prototype */
  siteUrl?: string
  tags?: string[]
  year?: number
  client?: string
}

export const projects: Project[] = [
  // ── Development ──────────────────────────────────────────────────────────────
  {
    id: 'licencia-f',
    title: 'Test Licencia de Armas F',
    description:
      'React Native (Expo) app to prepare the theory exam for the Spanish F firearms licence (sport shooting): 212 explained questions, timed mock exams and a psychotechnical practice test.',
    category: 'development',
    image: '/assets/Projects/licencia-f/logo.png',
    heroImage: '/assets/Projects/licencia-f/hero.webp',
    logo: '/assets/Projects/licencia-f/logo.png',
    gallery: [
      '/assets/Projects/licencia-f/mosaico-1.webp',
      '/assets/Projects/licencia-f/mosaico-2.webp',
      '/assets/Projects/licencia-f/mosaico-3.webp',
      '/assets/Projects/licencia-f/mosaico-4.webp',
      '/assets/Projects/licencia-f/mosaico-5.webp',
      '/assets/Projects/licencia-f/mosaico-6.webp',
    ],
    screenshots: [
      '/assets/Projects/licencia-f/01-inicio.webp',
      '/assets/Projects/licencia-f/02-tests-por-temas.webp',
      '/assets/Projects/licencia-f/03-pregunta-con-foto.webp',
      '/assets/Projects/licencia-f/04-correccion-explicada.webp',
      '/assets/Projects/licencia-f/05-consultar-banco.webp',
      '/assets/Projects/licencia-f/06-simulacro-tema-oscuro.webp',
      '/assets/Projects/licencia-f/07-inicio-tema-oscuro.webp',
      '/assets/Projects/licencia-f/08-pregunta-tema-oscuro.webp',
    ],
    privateGithub: true,
    demoLink: 'https://ab-lab.es/licencia-f/',
    downloads: [
      {
        label: 'Apple',
        url: 'https://apps.apple.com/us/app/test-licencia-de-armas-f/id6826502091',
      },
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.abrahamperez.testlicenciaf',
        comingSoon: true,
      },
    ],
    tags: ['React Native', 'Expo', 'iOS', 'Android'],
    year: 2026,
  },
  {
    id: 'piloto-drones',
    title: 'Test Piloto de Drones',
    description:
      'Offline React Native (Expo) app to prepare the A1/A3, A2 and STS drone pilot certificates in Spain: 6,211 questions, theory courses, timed mock exams and a revalidation calculator.',
    category: 'development',
    image: '/assets/Projects/drones/card.webp',
    heroImage: '/assets/Projects/drones/showcase.webp',
    logo: '/assets/Projects/drones/logo.png',
    gallery: [
      '/assets/Projects/drones/mosaico-1.webp',
      '/assets/Projects/drones/mosaico-2.webp',
      '/assets/Projects/drones/mosaico-3.webp',
      '/assets/Projects/drones/mosaico-4.webp',
      '/assets/Projects/drones/mosaico-5.webp',
      '/assets/Projects/drones/mosaico-6.webp',
    ],
    screenshots: [
      '/assets/Projects/drones/01-inicio.webp',
      '/assets/Projects/drones/02-inicio-a2.webp',
      '/assets/Projects/drones/03-configurar-test.webp',
      '/assets/Projects/drones/04-pregunta-de-test.webp',
      '/assets/Projects/drones/05-curso-a1a3.webp',
      '/assets/Projects/drones/06-leccion.webp',
      '/assets/Projects/drones/07-inicio-tema-oscuro.webp',
      '/assets/Projects/drones/08-ajustes-tema-oscuro.webp',
    ],
    privateGithub: true,
    demoLink: 'https://ab-lab.es/piloto-drones/',
    downloads: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.abrahamperez.testdronesaesa',
      },
      {
        label: 'Apple',
        url: 'https://apps.apple.com/us/app/test-piloto-dron-a1-a3-a2-sts/id6809159442',
      },
    ],
    tags: ['React Native', 'Expo', 'Python', 'iOS', 'Android'],
    year: 2026,
  },
  {
    id: 'empty-inbox',
    title: 'Empty Inbox',
    description:
      'Office-sim game built in Godot, released under my own label, Torrevieja Videogame Studio. Coming to Steam for PC and Mac.',
    category: 'development',
    image: '/assets/Projects/empty-inbox/card.png',
    heroImage: '/assets/Projects/empty-inbox/title-screen.png',
    // Landscape captures, in the order the game reveals itself: the hook first,
    // then the loop, then the scoring, and the quieter scenes last.
    gallery: [
      '/assets/Projects/empty-inbox/word-of-the-day.png',
      '/assets/Projects/empty-inbox/inbox.png',
      '/assets/Projects/empty-inbox/product-photo.png',
      '/assets/Projects/empty-inbox/ask-marta.png',
      '/assets/Projects/empty-inbox/urgent-post.png',
      '/assets/Projects/empty-inbox/ask-felipe.png',
      '/assets/Projects/empty-inbox/wrap-up.png',
      '/assets/Projects/empty-inbox/mai-verdict.png',
      '/assets/Projects/empty-inbox/day-score.png',
      '/assets/Projects/empty-inbox/title-screen.png',
    ],
    demoLink: 'https://www.torreviejastudio.com/en/empty-inbox',
    tags: ['Godot', 'Steam', 'PC', 'Mac'],
  },
  {
    id: 'licencia-premium',
    title: 'Licencia de Armas',
    description:
      'React Native app for firearms license exam prep. Available on Android and iOS (Premium) and Android Freemium.',
    category: 'development',
    image: '/assets/Projects/armas/appstore.png',
    heroImage: '/assets/Projects/armas/hero.webp',
    logo: '/assets/Projects/armas/appstore.png',
    gallery: [
      '/assets/Projects/armas/retrom.webp',
      '/assets/Projects/armas/deer.webp',
      '/assets/Projects/armas/contact.webp',
    ],
    screenshots: [
      '/assets/Projects/armas/app-main.webp',
      '/assets/Projects/armas/app-mini1.webp',
      '/assets/Projects/armas/app-mini2.webp',
      '/assets/Projects/armas/app-mini3.webp',
      '/assets/Projects/armas/app-mini4.webp',
    ],
    downloads: [
      {
        label: 'Android Premium',
        url: 'https://play.google.com/store/apps/details?id=com.abrahamperez.licencia.premium&hl=es_419',
      },
      {
        label: 'Android Freemium',
        url: 'https://play.google.com/store/apps/details?id=com.abrahamperez.practicateoricaarmas&hl=es_419',
      },
      {
        label: 'Apple Premium',
        url: 'https://apps.apple.com/us/app/test-licencia-de-armas-d-y-e/id6758245387',
      },
    ],
    ghLink: 'https://github.com/Abraham1515/Licencia-de-armas',
    demoLink: 'https://ab-lab.es/licencia-de-armas/',
    tags: ['React Native', 'iOS', 'Android'],
  },
  {
    id: 'contabilidad-domestica',
    title: 'Contabilidad Doméstica',
    description:
      'Flutter app to manage personal and household finances — expenses, income, budgets and visual analytics. Free with ads, available on Android and iOS.',
    category: 'development',
    image: '/assets/Projects/cont/logo512.jpg',
    heroImage: '/assets/Projects/cont/Gemini_Generated_Image_77pivo77pivo77pi.webp',
    logo: '/assets/Projects/cont/logo512.jpg',
    gallery: [
      '/assets/Projects/cont/hero.png',
    ],
    screenshots: [
      '/assets/Projects/cont/screenshot-01.jpeg',
      '/assets/Projects/cont/screenshot-02.jpeg',
      '/assets/Projects/cont/screenshot-03.jpeg',
      '/assets/Projects/cont/screenshot-04.jpeg',
      '/assets/Projects/cont/screenshot-05.jpeg',
      '/assets/Projects/cont/screenshot-06.jpeg',
      '/assets/Projects/cont/screenshot-07.jpeg',
      '/assets/Projects/cont/screenshot-08.jpeg',
      '/assets/Projects/cont/screenshot-09.jpeg',
      '/assets/Projects/cont/screenshot-10.jpeg',
      '/assets/Projects/cont/screenshot-11.jpeg',
    ],
    privateGithub: true,
    demoLink: 'https://ab-lab.es/contabilidad-domestica/',
    downloads: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.abrahamperez.contabilidaddomestica&utm_source=emea_Med',
      },
      {
        label: 'Apple',
        url: 'https://apps.apple.com/us/app/contabilidad-dom%C3%A9stica/id6775210653',
      },
    ],
    tags: ['Flutter', 'iOS', 'Android'],
  },
  {
    id: 'midosis',
    title: 'MiDosis',
    description:
      'Native Kotlin Android app for managing medication for the whole family — people and pets — with smart reminders, a digital medicine cabinet and treatment tracking.',
    category: 'development',
    image: '/assets/Projects/dosis/logo.jpg',
    heroImage: '/assets/Projects/dosis/hero.jpg',
    logo: '/assets/Projects/dosis/logo.jpg',
    privateGithub: true,
    demoLink: 'https://ab-lab.es/midosis/',
    tags: ['Kotlin', 'Android'],
  },
  {
    id: 'examen-test-pnb',
    title: 'Examen Test PNB',
    description:
      'Flutter app to prepare for the PNB (Patrón de Navegación Básica) nautical license exam in Spain. 400+ official questions, flashcards, illustrated study guide and exam simulator. Free with ads, available on Android and iOS.',
    category: 'development',
    image: '/assets/Projects/pnb/logo.jpg',
    heroImage: '/assets/Projects/pnb/fondo2.webp',
    logo: '/assets/Projects/pnb/logo.jpg',
    screenshots: [
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 165828.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 165840.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 165900.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170046.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170057.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170113.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170134.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170148.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170159.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170216.jpg',
      '/assets/Projects/pnb/Captura de pantalla 2026-02-14 170234.jpg',
    ],
    privateGithub: true,
    demoLink: 'https://ab-lab.es/licencia-pnb/',
    downloads: [
      {
        label: 'Android',
        url: 'https://play.google.com/store/apps/details?id=com.ablab.aprobar_examen_pnb&pcampaignid=web_share',
      },
      {
        label: 'Apple',
        url: 'https://apps.apple.com/us/app/test-patr%C3%B3n-b%C3%A1sico-navegaci%C3%B3n/id6763227368',
      },
    ],
    tags: ['Flutter', 'iOS', 'Android'],
  },
  {
    id: 'todo-app',
    title: 'Todo-App',
    description:
      'Task list with a Windows 95 aesthetic, built with React.',
    category: 'development',
    practice: true,
    image: '/assets/Projects/todo-app/screenshot.jpg',
    ghLink: 'https://github.com/Abraham1515/todo-app',
    demoLink: 'https://todo-app-ebon-three-25.vercel.app/',
    tags: ['React', 'JavaScript', 'Vite'],
  },
  {
    id: 'app-clima',
    title: 'App-Clima',
    description:
      'Weather search app with a clean, modern interface, built with React.',
    category: 'development',
    practice: true,
    image: '/assets/Projects/app-clima/screenshot.jpg',
    ghLink: 'https://github.com/Abraham1515/app-clima',
    demoLink: 'https://app-clima-beta-three.vercel.app/',
    tags: ['React', 'JavaScript', 'Vite'],
  },
  {
    id: 'dropson-web',
    hidden: true,
    title: 'Dropson',
    description:
      'Corporate website for Dropson built with WordPress + Kadence. Professional presentation, accessibility, and easy content management.',
    category: 'development',
    image: '/assets/Projects/dropson.png',
    demoLink: 'https://dropson.es',
    tags: ['WordPress', 'Web'],
  },
  {
    id: 'hiking-routes',
    hidden: true,
    title: 'Hiking Routes',
    description:
      'PHP web platform for discovering, sharing, and managing hiking routes. Community-driven content with a focus on simplicity and usability.',
    category: 'development',
    image: '/assets/Projects/hik.png',
    ghLink: 'https://github.com/Abraham1515/Hiking-routes',
    tags: ['PHP', 'Web'],
  },
  {
    id: 'veredict',
    hidden: true,
    title: 'Veredict',
    description:
      'Android quiz game built in Unity combining trivia with interactive minigames. Focus on engagement, progression, and replayability.',
    category: 'development',
    image: '/assets/Projects/v.png',
    ghLink: 'https://github.com/Abraham1515/Veredict',
    tags: ['Unity', 'C#', 'Android'],
  },

  // ── Branding / Design ─────────────────────────────────────────────────────────
  {
    id: 'spanish-food',
    title: 'The Spanish Food Store',
    description: 'Branding for a company selling Spanish Gourmet products in the United States.',
    category: 'branding',
    image: '/assets/Design/spanishfood.png',
  },
  {
    id: 'panaghia',
    title: 'Panaghia',
    description:
      'Branding for a confectionery and café in Alcantarilla, Murcia. Inspired by the name\'s meaning — craftsmanship, elegance, and premium quality.',
    category: 'branding',
    image: '/assets/Design/pan.png',
  },
  {
    id: 'manolhigos',
    title: 'Manolhigos',
    description:
      'Branding for a fig producer from Almoharín, Extremadura. Timeless, handcrafted visual language emphasizing origin and craftsmanship.',
    category: 'branding',
    image: '/assets/Design/man.png',
  },
  {
    id: 'biocomercio',
    title: 'Biocomercio',
    description:
      'Brand identity and e-commerce design for an organic food producer in Alicante, from the logo to a fully prototyped storefront.',
    category: 'branding',
    categories: ['ux-ui'],
    featured: true,
    image: '/assets/Design/bio.jpg',
    logo: '/assets/Projects/biocomercio/logo-square.png',
    siteUrl: 'biocomercio.es',
    tags: ['Figma', 'Branding', 'UX/UI'],
    sections: [
      {
        kind: 'branding',
        key: 'branding',
        logo: '/assets/Projects/biocomercio/logo-square.png',
        palettes: [
          // Sampled pixel by pixel from the logo itself
          { key: 'brand', colors: ['#FFCD01', '#7DC202', '#009029', '#000000', '#FFFFFF'] },
          // The wider range the site sections draw on, sampled from the Figma file
          // and ordered by how much of the design each colour actually covers.
          {
            key: 'sections',
            colors: ['#FFDF80', '#FFF7E2', '#DA7635', '#D04437', '#89AB5D', '#B7CC9C', '#F2D0C4', '#292929'],
          },
        ],
        typography: [
          { family: 'Corben', role: 'display', sample: 'Sabor en tu estilo de vida' },
          {
            family: 'Manrope',
            role: 'body',
            sample: 'Frutos secos ecológicos cultivados y envasados en Alicante.',
          },
        ],
      },
      {
        kind: 'ux-ui',
        key: 'uxui',
        pageViewer: 'biocomercio',
        images: [
          '/assets/Projects/biocomercio/menu-states.jpg',
          '/assets/Projects/biocomercio/footer.jpg',
        ],
      },
    ],
  },
  {
    id: 'dropson-platform',
    // Kept out of the grid until he is actively job hunting; the detail page is
    // unlisted and noindexed rather than deleted, so the link can be shared.
    hidden: true,
    unlisted: true,
    title: 'Landings Center',
    description:
      'Internal marketing platform designed and built end-to-end: lead capture, contact database, CRM pipeline, landing builder, email templates and campaign analytics.',
    category: 'ux-ui',
    categories: ['development'],
    image: '/assets/Projects/dropson-platform/screens/dashboard.webp',
    logo: '/assets/Design/dropson.png',
    tags: ['Figma', 'React', 'UX/UI', 'Product'],
    sections: [
      { kind: 'ux-ui', key: 'problem', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'decision', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'tension', narrativeEyebrow: true },
      {
        kind: 'ux-ui',
        key: 'platform',
        narrativeEyebrow: true,
        // No gallery: the demo above already walks through every screen
        demo: 'landings-center',
      },
    ],
  },
  {
    id: 'dropson-marketing',
    // Same treatment as Landings Center: out of the grid, reachable only by link
    hidden: true,
    unlisted: true,
    title: 'Dropson Marketing',
    description:
      'Internal AI marketing suite: SEO articles for WordPress, technical diagrams, image and video generation, voice-over, brochures, lead cleaning and document translation in one hub.',
    category: 'ux-ui',
    categories: ['development'],
    image: '/assets/Projects/dropson-marketing/screens/home.webp',
    logo: '/assets/Design/dropson.png',
    tags: ['React', 'Generative AI', 'UX/UI', 'Product'],
    sections: [
      { kind: 'ux-ui', key: 'problem', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'decision', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'tension', narrativeEyebrow: true },
      {
        kind: 'ux-ui',
        key: 'platform',
        narrativeEyebrow: true,
        demo: 'dropson-marketing',
      },
    ],
  },
  {
    id: 'dropson-zonapro',
    // Same treatment as Landings Center: out of the grid, reachable only by link
    hidden: true,
    unlisted: true,
    title: 'Zona Pro',
    description:
      'B2B portal for installers and distributors: EMI sizing calculators, training videos, technical documentation, an AI assistant and an admin panel with permissions and usage analytics.',
    category: 'ux-ui',
    categories: ['development'],
    image: '/assets/Projects/dropson-zonapro/screens/home.webp',
    logo: '/assets/Design/dropson.png',
    tags: ['React', 'B2B', 'UX/UI', 'Product'],
    sections: [
      { kind: 'ux-ui', key: 'problem', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'decision', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'tension', narrativeEyebrow: true },
      {
        kind: 'ux-ui',
        key: 'platform',
        narrativeEyebrow: true,
        demo: 'dropson-zonapro',
      },
    ],
  },
  {
    id: 'dropson-react',
    // Same treatment as Landings Center: out of the grid, reachable only by link
    hidden: true,
    unlisted: true,
    title: 'Dropson Web',
    description:
      "Migration of Dropson's corporate website from WordPress + Kadence to React: the same brand and content on custom components, with an applications slider, interactive charts, technical forms and three languages.",
    category: 'development',
    categories: ['ux-ui'],
    image: '/assets/Projects/dropson-react/screens/cover.webp',
    logo: '/assets/Design/dropson.png',
    tags: ['React', 'WordPress migration', 'Web', 'UX/UI'],
    sections: [
      { kind: 'ux-ui', key: 'problem', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'decision', narrativeEyebrow: true },
      { kind: 'ux-ui', key: 'tension', narrativeEyebrow: true },
      {
        kind: 'ux-ui',
        key: 'platform',
        narrativeEyebrow: true,
        demo: 'dropson-react',
      },
    ],
  },
  {
    id: 'plateros',
    title: "Platero's",
    description: 'Branding for a specialty coffee shop in the center of Madrid.',
    category: 'branding',
    image: '/assets/Design/platero.png',
  },
  {
    id: 'madrid-prime',
    title: 'Madrid Prime Estates',
    description:
      'Branding for a high-end real estate agency in Madrid. Exclusivity, professionalism, and trust aligned with a premium market.',
    category: 'branding',
    image: '/assets/Design/mps.png',
  },
  {
    id: 'movik',
    title: 'Movik',
    description:
      'Branding for an adaptive mobility solutions company. Inclusive, performance-driven design for people with reduced mobility.',
    category: 'branding',
    image: '/assets/Design/movik2.png',
  },
  {
    id: 'tab',
    title: 'The Authentic American Burger',
    description:
      'Branding for a burger restaurant in Guardamar inspired by classic American burger culture.',
    category: 'branding',
    image: '/assets/Design/tab.png',
  },
  {
    id: 'dropson-brand',
    title: 'Dropson Rebranding',
    description:
      'Visual identity rebranding for a water filtration company. Technological focus, sustainability values, and modern positioning.',
    category: 'branding',
    image: '/assets/Design/dropson.png',
  },
  {
    id: 'mommy-blue',
    imageScale: 0.85,
    title: 'Mommy Blue',
    description:
      'Branding for a terrace club in Orihuela Costa. Tropical atmosphere with African beats influences — exclusivity and distinctive nightlife.',
    category: 'branding',
    image: '/assets/Design/mb.jpg',
  },
  {
    id: 'orygen',
    imageScale: 1.3,
    title: 'Orygen Gym Club',
    description:
      'Branding for a fitness center in Guardamar. Strength, performance, and modernity through a bold typographic and industrial aesthetic.',
    category: 'branding',
    image: '/assets/Design/ori.jpg',
  },
  {
    id: 'guido',
    title: 'Guido Audisio',
    description:
      'Dental clinic rebranding in Torrevieja. Clean, modern, and professional — reinforcing trust and clinical precision.',
    category: 'branding',
    image: '/assets/Design/guido.jpg',
  },
  {
    id: 'pitstop',
    title: 'PitStop Food Race',
    description:
      'Branding for a motorsport-inspired burger restaurant. Racing aesthetics, speed, and power translated into a bold brand experience.',
    category: 'branding',
    image: '/assets/Design/pitstop.png',
  },
  {
    id: 'clicknoise',
    title: 'Clicknoise',
    description: 'Bold, contemporary brand identity for a creative digital studio.',
    category: 'branding',
    image: '/assets/Design/click.png',
  },
  {
    id: 'algo-vital',
    title: 'Algo Vital',
    description:
      'Branding for a nutritional supplements brand. Trust, clarity, and balance with a professional, pharmaceutical-oriented positioning.',
    category: 'branding',
    image: '/assets/Design/algo.png',
  },
  {
    id: 'auto-bavaria',
    title: 'Auto Bavaria',
    description:
      'Branding for a BMW-focused car rental service in Spain. Premium quality, reliability, and performance.',
    category: 'branding',
    image: '/assets/Design/bava.jpg',
  },
  {
    id: 'bachata-sensual',
    title: 'Bachata Sensual',
    description:
      'Branding for a bachata dance school and event organization in Germany. Movement, passion, and elegance.',
    category: 'branding',
    image: '/assets/Design/bs.png',
  },
  {
    id: 'barberia',
    title: 'Barbería Juan Rodríguez',
    description:
      'Branding for a barbershop in Elche. Classic barber aesthetics with a clean, contemporary approach.',
    category: 'branding',
    image: '/assets/Design/barb.png',
  },
  {
    id: 'bergerat',
    title: 'Bergerat Used',
    description:
      "Branding for Bergerat Monoyeur's used machinery division. Clear identity reinforcing reliability and trust in the second-hand market.",
    category: 'branding',
    image: '/assets/Design/berg.png',
  },
  {
    id: 'biome-makers',
    title: 'Biome Makers',
    description:
      'Branding for a biotech company specialized in soil microbiome analysis. Scientific rigor and technological innovation as a modern, trustworthy identity.',
    category: 'branding',
    image: '/assets/Design/bmk.png',
  },
  {
    id: 'cervera-molina',
    title: 'Cervera & Molina Abogados',
    description:
      'Branding for a law firm. Elegant and timeless identity conveying solidity, trust, and professional rigor.',
    category: 'branding',
    image: '/assets/Design/cer.png',
  },
  {
    id: 'ferso',
    title: 'Ferso',
    description:
      'Branding for a construction company. Solidity, precision, and reliability with a strong industrial character.',
    category: 'branding',
    image: '/assets/Design/fer.png',
  },
  {
    id: 'ganimedes',
    title: 'Ganímedes',
    description:
      'Branding for a blockchain initiative. Innovation, scalability, and forward momentum with futuristic aesthetics.',
    category: 'branding',
    image: '/assets/Design/gani.png',
  },
  {
    id: 'ingelanz',
    title: 'Ingelanz',
    description:
      'Branding for a green engineering company in Lanzarote. Sustainability, technical expertise, and environmental responsibility.',
    category: 'branding',
    image: '/assets/Design/inge.jpg',
  },
  {
    id: 'iscalis',
    title: 'Iscalis Abogados',
    description:
      'Branding for a law firm. Clean, elegant, and contemporary identity conveying professionalism and trust.',
    category: 'branding',
    image: '/assets/Design/isca.png',
  },
  {
    id: 'la-vieja-calle',
    imageScale: 1.15,
    title: 'La Vieja Calle',
    description:
      'Restaurant branding conveying a classic, premium identity inspired by traditional cuisine and refined dining.',
    category: 'branding',
    image: '/assets/Design/lav.png',
  },
  {
    id: 'lunn',
    title: 'Lünn',
    description:
      'Branding for a dental laboratory. Clean, modern, and professional — emphasizing precision and trust.',
    category: 'branding',
    image: '/assets/Design/lun.jpeg',
  },
]

/** Every discipline a project belongs to, primary first */
export function projectCategories(project: Project): ProjectCategory[] {
  return [project.category, ...(project.categories ?? [])]
}

export function hasCategory(project: Project, category: ProjectCategory): boolean {
  return projectCategories(project).includes(category)
}

/**
 * Whether the detail page has more to show than the card already does. Branding
 * entries that are just a logo stay unlinked, so no one clicks into a dead end.
 */
export function hasDetailPage(project: Project): boolean {
  return Boolean(
    project.category === 'development' ||
      project.sections?.length ||
      project.gallery?.length ||
      project.screenshots?.length ||
      project.figma
  )
}

/** Ids that must never reach the client bundle or any listing */
export const unlistedIds = projects.filter((p) => p.unlisted).map((p) => p.id)
