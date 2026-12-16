/**
 * Catálogo verificado de 25 proyectos reales — Mateo Ávila (MajajiCL)
 * Fuentes: sitios en producción, repos GitHub y sistemas VPS (2024–2026).
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: "agentesautonomos",
    title: "Agentes Autónomos Chile",
    subtitle: "Agencia de automatización e IA · Avolav SpA",
    domain: "agentesautonomoschile.cl",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: true,
    thumb: "assets/thumbs/agentesautonomos.webp",
    corridor: "assets/corridor/agentesautonomos.webp",
    liveUrl: "https://agentesautonomoschile.cl",
    repoUrl: null,
    summary:
      "Sitio cinematográfico de empleados digitales que venden, cobran y publican. Fondo con video y campo de partículas interactivo, liquid glass y SEO + GEO/IA 2026.",
    highlights: [
      "React + Vite + Framer Motion con campo de partículas interactivo y liquid glass sobre negro obsidiana.",
      "Nivelado al estándar SEO + GEO/IA 2026: robots.txt, llms.txt, sitemap, IndexNow y Schema JSON-LD.",
      "Páginas legales alineadas con Ley 21.719 de protección de datos personales en Chile."
    ],
    stack: ["React", "Vite", "Framer Motion", "SEO + GEO/IA"]
  },
  {
    id: "nutriendo",
    title: "Nutriendo con el Alma",
    subtitle: "Plataforma clínica de nutrición · Linares & Online",
    domain: "nutriendoconelalma.cl",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: true,
    thumb: "assets/thumbs/nutriendo.webp",
    corridor: "assets/corridor/nutriendo.webp",
    liveUrl: "https://nutriendoconelalma.cl",
    repoUrl: null,
    summary:
      "Sitio clínico de nutrición con enfoque editorial cálido, arquitectura multipágina (Vite MPA), cumplimiento SEO YMYL con registro SIS y agente WhatsApp clínico.",
    highlights: [
      "17 páginas estáticas reales con Schema médico @graph, registro SIS verificable y OG 1200×630.",
      "Conectado a flujo de orientación inicial y agendamiento vía WhatsApp.",
      "Verificado en Google Search Console y nivelado para motores de IA (llms.txt)."
    ],
    stack: ["Vite MPA", "Tailwind CSS", "SEO YMYL", "WhatsApp IA"]
  },
  {
    id: "raisur",
    title: "RaiSur Ingeniería & Servicios",
    subtitle: "Ingeniería y obras · Cauquenes y Región del Maule",
    domain: "raisuringenieria.cl",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: true,
    thumb: "assets/thumbs/raisur.webp",
    corridor: "assets/corridor/raisur.webp",
    liveUrl: "https://raisuringenieria.cl",
    repoUrl: null,
    summary:
      "Sitio corporativo de 23 páginas estáticas para servicios de ingeniería, cierres perimetrales, pozos profundos y obras civiles con GSAP + Lenis y cotizador directo.",
    highlights: [
      "Vite MPA + Tailwind + GSAP ScrollTrigger + Lenis con 0 errores de auditoría SEO local.",
      "Páginas específicas por servicio y comuna para captación orgánica real en el Maule.",
      "Cotizador interactivo que arma el mensaje técnico prellenado directo a WhatsApp."
    ],
    stack: ["Vite MPA", "GSAP + Lenis", "Tailwind CSS", "SEO Local"]
  },
  {
    id: "tiocv",
    title: "Tío Currículum Chile",
    subtitle: "Currículums ATS en 2 horas · Corredor 3D",
    domain: "tiocurriculumchile.cl",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: true,
    thumb: "assets/thumbs/tiocv.webp",
    corridor: "assets/corridor/tiocv.webp",
    liveUrl: "https://tiocurriculumchile.cl",
    repoUrl: null,
    summary:
      "Plataforma chilena de currículums optimizados para filtros ATS. Hero con corredor 3D infinito en CSS puro (0 JS), comparador visual de filtro ATS y guías por rubro.",
    highlights: [
      "Corredor 3D en perspectiva geométrica con container queries (cqw) sin dependencia de JS.",
      "MPA estático en Vite + Tailwind con guías SEO de cola larga por rubro laboral.",
      "Verificación automatizada post-build, llms.txt e IndexNow en producción."
    ],
    stack: ["Vite MPA", "CSS 3D", "Tailwind CSS", "SEO Cola Larga"]
  },
  {
    id: "teocafe",
    title: "Teo o Café",
    subtitle: "E-Commerce de café de especialidad, té de Ceilán y miel",
    domain: "teocafe.cl",
    category: "ecommerce",
    status: "En vivo",
    statusType: "live",
    featured: true,
    thumb: "assets/thumbs/teocafe.webp",
    corridor: "assets/corridor/teocafe.webp",
    liveUrl: "https://teocafe.cl",
    repoUrl: "https://github.com/MajajiCL/teocafe-ecommerce",
    summary:
      "Tienda online chilena de tostaduría de autor, tés importados de Sri Lanka y miel de precordillera, con identidad visual completa, packs y Schema OnlineStore.",
    highlights: [
      "Catálogo filtrable por categorías, packs y fichas de producto con OfferCatalog JSON-LD.",
      "Branding, banners editoriales y fotografía optimizada desplegada sobre VPS Nginx.",
      "Nivelado con robots.txt, sitemap de imágenes, llms.txt e IndexNow."
    ],
    stack: ["JavaScript", "E-Commerce", "Branding", "VPS Nginx"]
  },
  {
    id: "oneservidores",
    title: "OneServidores",
    subtitle: "Infraestructura VPS, Dedicados & Datacenter Tier III",
    domain: "oneservidores.cl · Next.js 15",
    category: "ecommerce",
    status: "Listo para corte",
    statusType: "demo",
    featured: true,
    thumb: "assets/thumbs/oneservidores.webp",
    corridor: "assets/corridor/oneservidores.webp",
    liveUrl: "https://majajicl.github.io/oneservidores-web/",
    repoUrl: "https://github.com/MajajiCL/oneservidores-web",
    summary:
      "Rediseño corporativo estilo Linear/Cloudflare para infraestructura crítica en Chile y Argentina: 30 páginas estáticas en Next.js 15, tema obsidiana + naranja y métricas interactivas.",
    highlights: [
      "30 rutas estáticas en Next.js 15 App Router + TypeScript + Tailwind CSS.",
      "Selector interactivo de uplink (1–10 Gbps), panel de racks Tier III y comparadores claros.",
      "Nivelado con SEO/GEO 2026 (sitemap de 27 URLs, JSON-LD @graph, llms.txt e IndexNow)."
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "UI Industrial"]
  },
  {
    id: "fundacion-colmena",
    title: "Fundación Aire de Colmena Chile",
    subtitle: "Sitio institucional · Precordillera de Linares",
    domain: "fundacionairedecolmenachile.org",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: false,
    thumb: "assets/thumbs/fundacion-colmena.webp",
    corridor: "assets/corridor/fundacion-colmena.webp",
    liveUrl: "https://fundacionairedecolmenachile.org",
    repoUrl: null,
    summary:
      "Portal institucional de la fundación apícola y ambiental en Linares, construido con fotografía real del domo y las colmenas bajo criterio estricto de transparencia.",
    highlights: [
      "Comunicación 100% honesta sobre la etapa actual de obra del domo y el proyecto apícola.",
      "Desplegado en VPS con SSL, OG optimizado, sitemap de imágenes y llms.txt.",
      "Preparado para postulaciones institucionales y trazabilidad pública."
    ],
    stack: ["HTML/CSS/JS", "SEO + GEO", "VPS Nginx", "Institucional"]
  },
  {
    id: "laguarida",
    title: "La Guarida del Noob",
    subtitle: "Comunidad hispana de Age of Empires II",
    domain: "laguaridadelnoob.cl",
    category: "produccion",
    status: "En vivo",
    statusType: "live",
    featured: false,
    thumb: "assets/thumbs/laguarida.webp",
    corridor: "assets/corridor/laguarida.webp",
    liveUrl: "https://laguaridadelnoob.cl",
    repoUrl: null,
    summary:
      "Portal comunitario de Age of Empires II en español con estética editorial medieval moderna, torneos, comunidad en Discord y animaciones GSAP + Lenis.",
    highlights: [
      "Vite + Tailwind + GSAP + Lenis con paleta oscura y dorada de alto contraste.",
      "Nivelado en SEO/GEO 2026 con sitemap limpio, OG optimizado y llms.txt.",
      "Integrado con comunidad activa de torneos y automatización en Discord."
    ],
    stack: ["Vite", "GSAP + Lenis", "Tailwind CSS", "Comunidad"]
  },
  {
    id: "whatsapp-crm",
    title: "WhatsApp CRM Multi-Tenant IA",
    subtitle: "SaaS propio en producción · Meta WABA Oficial",
    domain: "VPS · Meta Cloud API",
    category: "ia",
    status: "Producción VPS",
    statusType: "vps",
    featured: false,
    thumb: "assets/thumbs/whatsapp-crm.webp",
    corridor: "assets/corridor/whatsapp-crm.webp",
    liveUrl: "https://agentesautonomoschile.cl",
    repoUrl: null,
    summary:
      "CRM multi-empresa desarrollado a medida con agentes conversacionales de IA sobre la API oficial de WhatsApp Business (Meta Cloud API) y panel web en tiempo real.",
    highlights: [
      "Opera múltiples empresas y agentes especializados (ventas, clínica, pedidos) desde una sola plataforma.",
      "Panel en tiempo real con Socket.IO, etiquetas automáticas, pausa humana y control de acceso.",
      "Corriendo 24/7 en VPS con PM2, respaldos cifrados y controles de seguridad."
    ],
    stack: ["Node.js", "Socket.IO", "Meta WABA API", "LLMs", "PM2"]
  },
  {
    id: "valeria-cm",
    title: "ValerIA CM & Fábrica de Reels",
    subtitle: "Motor multimarca de video y publicación automática",
    domain: "VPS · Remotion & HyperFrames",
    category: "ia",
    status: "Producción VPS",
    statusType: "vps",
    featured: false,
    thumb: "assets/thumbs/valeria-cm.webp",
    corridor: "assets/corridor/valeria-cm.webp",
    liveUrl: "https://agentesautonomoschile.cl",
    repoUrl: null,
    summary:
      "Sistema automatizado multimarca que redacta guiones, diseña piezas gráficas, renderiza reels 9:16 con subtítulos por palabra y publica mediante Meta Graph API.",
    highlights: [
      "Pipeline de video programático con Remotion, HyperFrames, FFmpeg y normalización EBU R128.",
      "Auditoría visual automatizada cuadro a cuadro (zonas seguras, encuadre y legibilidad).",
      "Agenda estacional y publicación programada para múltiples marcas chilenas."
    ],
    stack: ["Remotion", "HyperFrames", "Python", "FFmpeg", "Meta API"]
  },
  {
    id: "santa-maria",
    title: "Supermercado Santa María",
    subtitle: "E-Commerce + OMS + Balanza EAN-13 · Villa Bosch, AR",
    domain: "santamariasuper.com.ar/tienda",
    category: "ecommerce",
    status: "Pre-producción",
    statusType: "vps",
    featured: false,
    thumb: "assets/thumbs/santa-maria.webp",
    corridor: "assets/corridor/santa-maria.webp",
    liveUrl: "https://santamariasuper.com.ar/tienda/",
    repoUrl: null,
    summary:
      "Plataforma completa de supermercado en Argentina: tienda online con categorías y ofertas, backend OMS/inventario, lectura de códigos de balanza EAN-13 y asistente IA.",
    highlights: [
      "Catálogo masivo sincronizado con departamentos, precios actualizados y productos pesables.",
      "Panel operativo para gestión de pedidos, retiro en local y control diario.",
      "Integrado con asistente conversacional (Clara) para pedidos asistidos."
    ],
    stack: ["Full-Stack", "E-Commerce", "OMS", "EAN-13", "IA"]
  },
  {
    id: "wowpos",
    title: "WowPOS",
    subtitle: "Sistema POS para eventos masivos, bares y discotecas",
    domain: "wowpos.cl",
    category: "ecommerce",
    status: "En vivo",
    statusType: "live",
    featured: false,
    thumb: "assets/thumbs/wowpos.webp",
    corridor: "assets/corridor/wowpos.webp",
    liveUrl: "https://wowpos.cl",
    repoUrl: "https://github.com/MajajiCL/wowpos-carta-tragos",
    summary:
      "Landing de alto impacto comercial para plataforma integral de boletería, barras, estacionamientos y pagos en eventos masivos.",
    highlights: [
      "Narrativa visual directa orientada a productores de eventos y dueños de locales nocturnos.",
      "Acompañado por un catálogo HD de carta de tragos y landings del ecosistema WowTicket.",
      "Desplegado en producción estable en wowpos.cl."
    ],
    stack: ["HTML/CSS/JS", "POS Eventos", "UI Comercial", "Producción"]
  },
  {
    id: "mtsolutions",
    title: "MT Solutions (OEE & IIoT)",
    subtitle: "Software industrial y telemetría de planta en vivo",
    domain: "majajicl.github.io/mtsolutions-web",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/mtsolutions.webp",
    corridor: "assets/corridor/mtsolutions.webp",
    liveUrl: "https://majajicl.github.io/mtsolutions-web/",
    repoUrl: "https://github.com/MajajiCL/mtsolutions-web",
    summary:
      "Sitio corporativo B2B para plataforma de monitoreo OEE en tiempo real, IoT industrial, integración con SAP/Oracle/PLCs y calculadora de ahorro de planta.",
    highlights: [
      "Construido en Next.js 15 + TypeScript + Tailwind CSS con foco en claridad industrial B2B.",
      "Secciones de suite modular, beneficios OEE y agenda de demostración en vivo.",
      "Exportación estática navegable en GitHub Pages."
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "IIoT / B2B"]
  },
  {
    id: "elpatron",
    title: "Cocinas El Patrón",
    subtitle: "Cocinas integrales en madera sólida · Sonora, México",
    domain: "majajicl.github.io/cocinas-elpatron",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/elpatron.webp",
    corridor: "assets/corridor/elpatron.webp",
    liveUrl: "https://majajicl.github.io/cocinas-elpatron/",
    repoUrl: "https://github.com/MajajiCL/cocinas-elpatron",
    summary:
      "Landing editorial de alto nivel para taller de carpintería y cocinas a medida en Caborca, Sonora, integrando renders 3D reales y cotización directa.",
    highlights: [
      "Fotografía y renders 3D de proyectos entregados presentados con claridad y honestidad.",
      "Diseño sobrio con paleta de taller maderero y tiempos reales de fabricación.",
      "Desplegada en GitHub Pages."
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "UI Editorial"]
  },
  {
    id: "observatorio",
    title: "Observatorio Territorial & de Medios",
    subtitle: "Brecha territorial en Chile · 346 comunas y 70 indicadores",
    domain: "majajicl.github.io/chile-observatorio-medios",
    category: "apps",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/observatorio.webp",
    corridor: "assets/corridor/observatorio.webp",
    liveUrl: "https://majajicl.github.io/chile-observatorio-medios/",
    repoUrl: "https://github.com/MajajiCL/chile-observatorio-medios",
    summary:
      "Plataforma interactiva de datos abiertos en Python + Web que cruza 70 indicadores oficiales en las 346 comunas de Chile con mapas coropléticos y rankings comparativos.",
    highlights: [
      "Mapa interactivo por macrozona (Norte, Centro, Sur) y tabla comparativa de comunas.",
      "Pipeline reproducible en Python con datos públicos verificables.",
      "Repositorio abierto y sitio funcional en GitHub Pages."
    ],
    stack: ["Python", "Datos Abiertos", "Mapas / Dataviz", "GitHub Pages"]
  },
  {
    id: "haztetuexamen",
    title: "Haztetuexamen.cl (MVP)",
    subtitle: "Prototipo e-commerce médico chileno · HL7 FHIR R4",
    domain: "majajicl.github.io/haztetuexamen",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/haztetuexamen.webp",
    corridor: "assets/corridor/haztetuexamen.webp",
    liveUrl: "https://majajicl.github.io/haztetuexamen/",
    repoUrl: "https://github.com/MajajiCL/haztetuexamen",
    summary:
      "Monorepo MVP de órdenes médicas digitales con catálogo Fonasa, buscador instantáneo, checkout con validación real de RUT chileno y esquema NestJS + Prisma FHIR R4.",
    highlights: [
      "Next.js 15 + React 19 + Tailwind v4 + Zustand + paquete compartido HL7 FHIR R4.",
      "Validación algorítmica de RUT chileno, consentimiento informado y flujo en 5 pasos.",
      "Arquitectura preparada para PostgreSQL + pgcrypto, Webpay Plus y firma FES."
    ],
    stack: ["Next.js 15", "React 19", "NestJS", "Prisma", "FHIR R4"]
  },
  {
    id: "combustible-chile",
    title: "Combustible Chile",
    subtitle: "App móvil Android de telemetría vehicular y bencineras",
    domain: "Android · Capacitor + GPS",
    category: "apps",
    status: "App Móvil",
    statusType: "app",
    featured: false,
    thumb: "assets/thumbs/combustible-chile.webp",
    corridor: "assets/corridor/combustible-chile.webp",
    liveUrl: null,
    repoUrl: null,
    summary:
      "Aplicación móvil para conductores en Chile con mapa en ruta, ajuste a red vial OpenStreetMap, límites de velocidad, precios oficiales CNE y servicio en primer plano.",
    highlights: [
      "Tracking GPS nativo en segundo plano para medir recorridos y consumo real sin cortes.",
      "Integración de precios de combustible CNE y límites de velocidad en mapa oscuro.",
      "Interfaz de alta visibilidad diseñada para uso seguro en vehículo."
    ],
    stack: ["Capacitor", "Android", "GPS / OSM", "API CNE"]
  },
  {
    id: "mateo-tv",
    title: "Mateo TV",
    subtitle: "App nativa minimalista para Android TV con canal OTA",
    domain: "Android TV · Kotlin + OTA",
    category: "apps",
    status: "App Nativa",
    statusType: "app",
    featured: false,
    thumb: "assets/thumbs/mateo-tv.webp",
    corridor: "assets/corridor/mateo-tv.webp",
    liveUrl: null,
    repoUrl: "https://github.com/MajajiCL/mateo-tv-updates",
    summary:
      "Aplicación nativa para Android TV centrada en simplicidad y contenido 100% legal: TV abierta numerada, cine clásico de dominio público, Internet Archive y PeerTube.",
    highlights: [
      "Navegación limpia con control remoto (D-Pad) y zapping numerado directo.",
      "Sistema propio de actualizaciones OTA vía GitHub Releases para catálogos y APK.",
      "Sin publicidad invasiva ni inicio de sesión obligatorio."
    ],
    stack: ["Android TV", "Kotlin", "OTA Releases", "Streaming Legal"]
  },
  {
    id: "umbral",
    title: "UMBRAL — Test de CI de Alto Rango",
    subtitle: "Evaluación cognitiva interactiva · 30 problemas, 60 min",
    domain: "majajicl.github.io/umbral-test-ci",
    category: "apps",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/umbral.webp",
    corridor: "assets/corridor/umbral.webp",
    liveUrl: "https://majajicl.github.io/umbral-test-ci/",
    repoUrl: "https://github.com/MajajiCL/umbral-test-ci",
    summary:
      "Aplicación web editorial minimalista con 30 problemas originales (matrices, series numéricas y lógica) cronometrados en 60 minutos, sin registro y 100% local.",
    highlights: [
      "Estética oscura de lectura profunda con cero distracciones durante la evaluación.",
      "Estimación transparente con margen de error y cero envío de datos personales.",
      "Ejecutable al instante en GitHub Pages."
    ],
    stack: ["HTML/CSS", "JavaScript", "UX Editorial", "Lógica"]
  },
  {
    id: "motorock",
    title: "MotoRock E-Commerce",
    subtitle: "Tienda online de equipamiento y repuestos · Talca",
    domain: "majajicl.github.io/motorock-ecommerce",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/motorock.webp",
    corridor: "assets/corridor/motorock.webp",
    liveUrl: "https://majajicl.github.io/motorock-ecommerce/",
    repoUrl: "https://github.com/MajajiCL/motorock-ecommerce",
    summary:
      "Tienda online para motociclistas con catálogo por categorías (cascos, transmisión, aceites, accesorios), buscador y despacho express / retiro en tienda en Talca.",
    highlights: [
      "React 19 + Vite 6 + Tailwind con carga segmentada del catálogo para rendimiento rápido.",
      "Identidad oscura con acentos rojos de alto contraste.",
      "Demo interactiva publicada en GitHub Pages."
    ],
    stack: ["React 19", "Vite 6", "Tailwind CSS", "E-Commerce"]
  },
  {
    id: "wowpos-carta",
    title: "WowPOS Carta de Tragos HD",
    subtitle: "Catálogo visual interactivo · +200 referencias HD",
    domain: "majajicl.github.io/wowpos-carta-tragos",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/wowpos-carta.webp",
    corridor: "assets/corridor/wowpos-carta.webp",
    liveUrl: "https://majajicl.github.io/wowpos-carta-tragos/",
    repoUrl: "https://github.com/MajajiCL/wowpos-carta-tragos",
    summary:
      "Herramienta visual y carta digital con buscador instantáneo y filtros por destilado para nutrir cartas y puntos de venta en barras y eventos.",
    highlights: [
      "Más de 200 productos organizados por categoría con copia rápida de link e imagen HD.",
      "Filtro instantáneo sin recarga para operar rápido desde tablet o computador.",
      "Publicado en GitHub Pages."
    ],
    stack: ["HTML/CSS", "JavaScript", "Catálogo HD", "POS"]
  },
  {
    id: "gpa",
    title: "GPA Ingeniería & Multiservicios",
    subtitle: "Arquitectura, Ingeniería y Construcción · Maule",
    domain: "majajicl.github.io/gpa-ingenieria-landing",
    category: "ecommerce",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/gpa.webp",
    corridor: "assets/corridor/gpa.webp",
    liveUrl: "https://majajicl.github.io/gpa-ingenieria-landing/",
    repoUrl: "https://github.com/MajajiCL/gpa-ingenieria-landing",
    summary:
      "Landing corporativa para servicios de Revisor Independiente de Arquitectura, Tercero Revisor SAG y construcción en la Región del Maule.",
    highlights: [
      "Diseño técnico sobrio con foco en credibilidad y cotización directa por WhatsApp.",
      "Totalmente responsiva y publicada en GitHub Pages."
    ],
    stack: ["HTML5", "CSS3", "Responsive", "Landing B2B"]
  },
  {
    id: "debate-mediator",
    title: "AI Debate Mediator",
    subtitle: "Moderador estructurado de debates asistido por IA",
    domain: "majajicl.github.io/ai-debate-mediator",
    category: "ia",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/debate-mediator.webp",
    corridor: "assets/corridor/debate-mediator.webp",
    liveUrl: "https://majajicl.github.io/ai-debate-mediator/",
    repoUrl: "https://github.com/MajajiCL/ai-debate-mediator",
    summary:
      "Aplicación web interactiva para mediar debates entre dos posturas en tiempo real con turnos estructurados y análisis asistido por IA.",
    highlights: [
      "Flujo de turnos claro entre Sujeto 1, Sujeto 2 y moderador IA.",
      "Interfaz oscura limpia desplegada en GitHub Pages."
    ],
    stack: ["JavaScript", "IA Generativa", "UI Interactiva"]
  },
  {
    id: "the-quest",
    title: "THE QUEST MMORPG (3D)",
    subtitle: "Prototipo open-source en Three.js + WebSockets",
    domain: "majajicl.github.io/the-quest-mmorpg",
    category: "apps",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/the-quest.webp",
    corridor: "assets/corridor/the-quest.webp",
    liveUrl: "https://majajicl.github.io/the-quest-mmorpg/",
    repoUrl: "https://github.com/MajajiCL/the-quest-mmorpg",
    summary:
      "Experimento 3D open-source de MMORPG interplanetario y marítimo directamente en el navegador con Three.js, WebGL y arquitectura WebSockets.",
    highlights: [
      "Escena 3D interactiva en el navegador con selección de clase y despliegue en mapa.",
      "Código abierto y demo jugable en GitHub Pages."
    ],
    stack: ["Three.js", "WebGL", "WebSockets", "JavaScript"]
  },
  {
    id: "alke-wallet",
    title: "Alke Wallet (Suite Multi-Stack)",
    subtitle: "Billetera digital · Web, Java Web & Android Kotlin",
    domain: "majajicl.github.io/alke-wallet",
    category: "apps",
    status: "Demo Pages",
    statusType: "demo",
    featured: false,
    thumb: "assets/thumbs/alke-wallet.webp",
    corridor: "assets/corridor/alke-wallet.webp",
    liveUrl: "https://majajicl.github.io/alke-wallet/",
    repoUrl: "https://github.com/MajajiCL/alke-wallet",
    summary:
      "Billetera digital multimoneda construida en tres arquitecturas independientes: simulador web interactivo, Java Web + SQL y app nativa Android en Kotlin.",
    highlights: [
      "Simulador dual consola + tarjeta visual interactiva en vivo con conversión de divisas.",
      "Versiones separadas en GitHub para Android Kotlin, Java Web y base de datos."
    ],
    stack: ["JavaScript", "Java Web", "Kotlin Android", "SQL"]
  }
];

window.PORTFOLIO_CAPABILITIES = [
  {
    id: "webs",
    index: "01",
    short: "Webs & SEO / GEO",
    title: "Sitios web diseñados para posicionar y convertir",
    desc: "Nada de plantillas lentas. Construyo sitios estáticos multipágina (Vite MPA) o Next.js con HTML real por URL, animaciones medidas (GSAP + Lenis) y nivelación completa para Google y motores de IA.",
    deliverables: [
      "Arquitectura Vite MPA o Next.js 15 con carga ultrarrápida y cero bloat.",
      "SEO técnico real: JSON-LD @graph, sitemaps con imágenes, llms.txt e IndexNow.",
      "Verificación visual en escritorio y móvil + despliegue en cPanel, VPS o GitHub Pages."
    ],
    stack: ["Next.js 15", "Vite MPA", "Tailwind CSS", "GSAP + Lenis", "JSON-LD", "llms.txt"],
    examples: ["agentesautonomos", "nutriendo", "raisur", "tiocv"]
  },
  {
    id: "ecommerce",
    index: "02",
    short: "E-Commerce & Sistemas",
    title: "Tiendas online, catálogos y operación real",
    desc: "Desde tiendas de nicho con identidad propia hasta plataformas completas de supermercado con inventario, lectura de códigos de balanza EAN-13 y paneles operativos.",
    deliverables: [
      "Catálogos rápidos con filtros instantáneos, packs y fichas estructuradas (OfferCatalog).",
      "Integración con paneles administrativos, inventario, balanzas y flujos de pedido.",
      "Conversión limpia hacia checkout o pedido asistido por WhatsApp."
    ],
    stack: ["E-Commerce", "React / Next.js", "OMS / Inventario", "EAN-13", "Nginx VPS"],
    examples: ["teocafe", "santa-maria", "oneservidores", "wowpos"]
  },
  {
    id: "ia",
    index: "03",
    short: "Agentes IA & CRM",
    title: "WhatsApp CRM multi-tenant y empleados digitales",
    desc: "Operación comercial automatizada sobre la API oficial de Meta WhatsApp Business (WABA): agentes que atienden consultas, califican leads y derivan a humanos cuando corresponde.",
    deliverables: [
      "Conexión oficial Meta Cloud API con panel en tiempo real (Socket.IO) y control humano.",
      "Entrenamiento con reglas de negocio reales, trazabilidad y cumplimiento Ley 21.719.",
      "Infraestructura estable en VPS con PM2 y respaldos cifrados."
    ],
    stack: ["Node.js", "Meta WABA API", "Socket.IO", "LLMs", "PM2 / VPS"],
    examples: ["whatsapp-crm", "agentesautonomos", "debate-mediator"]
  },
  {
    id: "video-apps",
    index: "04",
    short: "Fábrica de Video & Apps",
    title: "Pipelines audiovisuales y aplicaciones nativas",
    desc: "Fábricas de reels y piezas gráficas multimarca con render programático (Remotion, HyperFrames, FFmpeg) más aplicaciones nativas para Android, Android TV y visualizadores de datos.",
    deliverables: [
      "Render automatizado 9:16 con subtítulos sincronizados, audio EBU R128 y publicación Meta.",
      "Apps Android / Android TV (Kotlin, Capacitor) con GPS nativo y canal de actualizaciones OTA.",
      "Herramientas web interactivas, datos abiertos (Python) y prototipos WebGL / Three.js."
    ],
    stack: ["Remotion", "HyperFrames", "FFmpeg", "Kotlin", "Capacitor", "Python", "Three.js"],
    examples: ["valeria-cm", "combustible-chile", "mateo-tv", "observatorio"]
  }
];
