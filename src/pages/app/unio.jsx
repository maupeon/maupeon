import Head from 'next/head'
import { useCallback, useEffect, useRef, useState } from 'react'

import s from '@/components/unio-sitio/Sitio.module.css'

/*
 * unio.maupeon.com — Unio's product page. Served at the subdomain's root by a
 * host rewrite in next.config.mjs; also reachable at /app/unio.
 * Dark, product-first layout: hero with phones, demo carousel, the launch
 * film, a wall of real prayers from the catalogue, the liturgical year,
 * Unio+, the 10 % pledge, setup, specs, FAQ, download and the maker.
 */

const APP_STORE_URL = 'https://apps.apple.com/app/id6820168371'
const LEGAL = 'https://maupeon-unio.expo.app'
const SITE = 'https://unio.maupeon.com'
const A = '/unio/sitio'

const DEMOS = [
  {
    id: 'rosario',
    lead: 'El Rosario de cada día.',
    body: 'Guiado en audio, con los misterios que tocan hoy. Sigue sonando con la pantalla bloqueada.',
  },
  {
    id: 'misa',
    lead: 'La misa de hoy, paso a paso.',
    body: 'Quién dice qué y cuándo te toca responder, con las lecturas y el salmo del día. Como el librito de tu parroquia.',
  },
  {
    id: 'biblia',
    lead: 'La Biblia completa, sin conexión.',
    body: 'Los 73 libros del canon católico. Resalta versículos, añade tus notas y lee de día o de noche.',
  },
  {
    id: 'novenas',
    lead: 'Nueve días para confiar tu intención.',
    body: 'Novenas guiadas con san José, la Virgen de Guadalupe, santa Teresita y más, un día a la vez.',
  },
  {
    id: 'inicio',
    lead: 'Todo empieza en Inicio.',
    body: 'Sigue escuchando donde te quedaste y encuentra una oración para este momento. Sin anuncios ni rastreo.',
  },
  {
    id: 'recordatorio',
    lead: 'Un aviso suave, a tu hora.',
    body: 'Elige cuándo quieres rezar y Unio te lo recuerda cada día.',
  },
]

const WALL = [
  { img: '08-rosario-dolorosos', title: 'Misterios Dolorosos', cat: 'El Rosario', meta: 'Audio guiado', free: true, body: 'Martes y viernes. La pasión y muerte del Señor.' },
  { img: '23-una-noche-dificil', title: 'Una oración para una noche difícil', cat: 'Antes de dormir', meta: 'Audio guiado', body: 'Compañía, salmos y silencio para una noche en vela.' },
  { img: 'novena-guadalupe', title: 'Bajo tu amparo', cat: 'Novena a la Virgen de Guadalupe', meta: '9 días', body: 'Confía a María tu intención y encuentra consuelo en su amor de madre.' },
  { img: '10-padrenuestro', title: 'Padrenuestro meditado', cat: 'Oraciones esenciales', meta: 'Audio guiado', free: true, body: 'La oración que el mismo Cristo nos enseñó, rezada con pausas para meditar.' },
  { img: '01-gratitud-amanecer', title: 'Gratitud al amanecer', cat: 'Para empezar el día', meta: 'Audio guiado', body: 'Una meditación breve para comenzar el día agradeciendo al Padre.' },
  { img: '24-cuando-todo-me-preocupa', title: 'Cuando todo me preocupa', cat: 'Para encontrar paz', meta: 'Audio guiado', body: 'Nombra una preocupación, recibe la paz de Jesús y reconoce un apoyo concreto.' },
  { img: 'novena-trabajo-san-josemaria', title: 'Novena del trabajo', cat: 'Novena a san Josemaría', meta: '9 días', free: true, body: 'La novena oficial para pedir trabajo o santificar el que ya tienes.' },
  { img: '41-el-senor-es-mi-pastor', title: 'El Señor es mi pastor', cat: 'Lectio divina', meta: 'Audio guiado', body: 'Lectio divina del Salmo 23.' },
  { img: '34-volver-dia-1', title: 'Volver a la oración', cat: 'Un camino de siete días', meta: '7 días', body: 'Para retomar la oración. El primer día solo pide llegar tal como estás, sin exigencias.' },
  { img: '13-angelus', title: 'Ángelus', cat: 'Oraciones esenciales', meta: 'Audio guiado', free: true, body: 'Recuerda el misterio de la Encarnación al mediodía.' },
  { img: '28-rezar-en-el-duelo', title: 'Rezar en un tiempo de duelo', cat: 'Para encontrar paz', meta: 'Audio guiado', body: 'Da lugar al dolor y a la esperanza cristiana, sin explicaciones fáciles.' },
  { img: 'novena-san-judas-tadeo', title: 'Los casos difíciles', cat: 'Novena a san Judas Tadeo', meta: '9 días', body: 'La novena tradicional al patrón de los casos difíciles y desesperados, con sus letanías, tal como se ha rezado siempre.' },
  { img: '29-rezar-por-mi-familia', title: 'Rezar por mi familia', cat: 'Por los míos', meta: 'Audio guiado', body: 'Intercede por personas concretas de tu familia y elige un gesto de atención.' },
  { img: '133-oracion-san-andres', title: 'Oración de san Andrés', cat: 'Tiempo litúrgico', meta: 'Hasta Nochebuena', free: true, body: 'La oración que se reza quince veces al día desde el 30 de noviembre hasta Nochebuena.' },
  { img: '45-prepararme-confesion', title: 'Prepararme para la confesión', cat: 'Sacramentos', meta: 'Audio guiado', body: 'Examen de conciencia y propósito para acercarte al sacramento de la reconciliación.' },
  { img: 'novena-teresita', title: 'Amar en lo pequeño', cat: 'Novena a santa Teresita', meta: '9 días', body: 'Recorre el caminito de la confianza y descubre el amor en los gestos de cada día.' },
  { img: '32-cuando-me-cuesta-perdonar', title: 'Cuando me cuesta perdonar', cat: 'Por los míos', meta: 'Audio guiado', body: 'Un acompañamiento para el camino del perdón, sin exigir reconciliación inmediata.' },
  { img: '48-adviento-esperar', title: 'Adviento 1: aprender a esperar', cat: 'Adviento', meta: '4 semanas', body: 'Esperar en Dios sin ponerle fechas.' },
  { img: 'novena-navidad', title: 'Novena de aguinaldos', cat: 'Novena de Navidad', meta: '9 días', body: 'Del 16 al 24 de diciembre: consideraciones, gozos y oraciones para esperar al Niño Jesús.' },
  { img: 'novena-inmaculada', title: 'Sin pecado concebida', cat: 'Novena a la Inmaculada', meta: '9 días', body: 'La novena tradicional a la Purísima, con sus letanías y sus gozos.' },
]

const EVENTS = [
  { img: 'adviento-2026', title: 'Adviento', body: 'Cuatro semanas para aprender a esperar, hacer silencio, preparar el corazón y recibir a Jesús.' },
  { img: 'guadalupe-2026', title: 'Virgen de Guadalupe', body: 'La novena «Bajo tu amparo», nueve días hasta el 12 de diciembre.' },
  { img: 'navidad-2026', title: 'Navidad', body: 'La novena de aguinaldos de siempre, del 16 al 24 de diciembre.' },
  { img: 'biblia-en-un-ano-2027', title: 'La Biblia en un año', body: 'La Biblia completa leída en voz alta, unos 14 minutos al día durante 365 días.' },
]

const PLUS = [
  { title: 'Tu oración personal del día.', body: 'Escribe tu intención y recibe una oración guiada con voz, creada con IA para ti. Solo si nos das permiso.' },
  { title: 'Audios y novenas de Unio+.', body: 'Las meditaciones y novenas marcadas con Unio+ en Explorar. El Rosario y las oraciones esenciales siguen gratis.' },
  { title: 'La Biblia en un año.', body: 'Toda la Biblia leída en voz alta, unos 14 minutos al día, a tu ritmo.' },
  { title: 'Notas y resaltados sin límite.', body: 'En toda la Biblia, guardados en tu cuenta.' },
  { title: 'Y el 10 % a la caridad.', body: 'Destinamos el 10 % de lo que recibimos por Unio+ a obras de caridad católicas.', gold: true },
]

const STEPS = [
  {
    tone: 'gold',
    icon: 'download',
    title: ['Descarga Unio', 'gratis', '.'],
    body: 'Ábrela y empieza a rezar sin crear cuenta. La Biblia, el Rosario y la misa de hoy ya están ahí.',
    link: { href: APP_STORE_URL, label: 'Abrir en la App Store', external: true },
  },
  {
    tone: 'rose',
    icon: 'bell',
    title: ['Elige', 'tu hora', ' de oración.'],
    body: 'Activa el recordatorio diario a la hora que quieras y añade el widget «Frase del día» a tu pantalla de inicio.',
  },
  {
    tone: 'blue',
    icon: 'bookmark',
    title: ['Guarda', 'tu camino', '.'],
    body: 'Opcional. Crea tu cuenta gratis con Apple, con Google o con tu correo para guardar favoritos, intenciones y notas.',
  },
]

const SPECS = [
  ['Dispositivos', 'iPhone con iOS 15.1 o posterior.'],
  ['Idioma', 'Español, para México, Latinoamérica y España.'],
  ['Biblia', 'Los 73 libros del canon católico, en una edición de dominio público. Funciona sin conexión.'],
  ['Misa', 'La celebración paso a paso y las lecturas del día, según el calendario litúrgico de tu región.'],
  ['Audio', 'Oraciones guiadas que siguen sonando con la pantalla bloqueada.'],
  ['Privacidad', 'Sin anuncios y sin rastreo. Explora sin cuenta.'],
  ['IA', 'Solo en tu oración personal de Unio+, y solo después de pedirte permiso.'],
  ['Precio', <><strong key="p">Gratis.</strong> Unio+ es opcional: mensual o anual, con 7 días de prueba en el plan anual.</>],
  ['Caridad', 'El 10 % de lo que Unio recibe por las suscripciones va a obras de caridad católicas. Cada trimestre publicamos a quién, cuánto y el comprobante.'],
]

const FAQ = [
  {
    q: '¿Unio es gratis?',
    a: 'Sí. La Biblia, la misa de hoy, el Rosario, las oraciones esenciales y el santo del día son gratis. Unio+ es una suscripción opcional, mensual o anual, con 7 días de prueba gratis en el plan anual. El precio lo ves en la App Store de tu país.',
  },
  {
    q: '¿Necesito crear una cuenta?',
    a: 'No. Puedes explorar sin cuenta. Una cuenta gratuita, con Apple, con Google o con tu correo, te deja guardar favoritos, intenciones y notas, y es necesaria para suscribirte a Unio+.',
  },
  {
    q: '¿Qué Biblia usa?',
    a: 'La «Biblia Libre · edición Unio»: los 73 libros del canon católico, en una edición de dominio público de la «Santa Biblia libre para el mundo». Es una traducción libre, no oficial y sin aprobación eclesiástica.',
  },
  {
    q: '¿De dónde salen los textos de la misa?',
    a: 'Siguen el calendario litúrgico de tu región: México y Latinoamérica, o España. Los textos litúrgicos vienen de fuentes públicas y pertenecen a sus titulares; si tu parroquia usa otra edición, sigue la suya.',
  },
  {
    q: '¿Cómo funciona la oración creada con IA?',
    a: 'Con Unio+, escribes tu intención y recibes una oración guiada con voz. Antes de la primera vez te explicamos qué se envía y te pedimos permiso; puedes retirarlo cuando quieras. Las oraciones con IA pueden tener errores y no son enseñanza del Magisterio.',
  },
  {
    q: '¿Cómo es eso del 10 %?',
    a: 'Unio destina el 10 % de lo que recibe por las suscripciones a obras de caridad católicas, y cada trimestre publica a quién, cuánto y el comprobante. Tu suscripción no es un donativo: es nuestro compromiso.',
  },
  {
    q: '¿Unio sustituye la misa o la confesión?',
    a: 'No. Unio es una ayuda para la oración: no sustituye los sacramentos, la dirección espiritual ni la atención profesional.',
  },
  {
    q: '¿Cómo cancelo Unio+?',
    a: 'Desde los ajustes de tu cuenta de Apple. La suscripción se renueva sola salvo que la canceles al menos 24 horas antes de que termine el periodo en curso.',
  },
  {
    q: '¿Está para Android?',
    a: 'Todavía no. Por ahora Unio es solo para iPhone; Android llegará más adelante.',
  },
]

const RELEASE_NOTES = [
  'Continúa con Apple o con Google: entra a Unio sin crear una contraseña.',
  'Nueva bienvenida, con todo lo que Unio te ofrece para rezar cada día.',
  'Nueva pantalla de inicio: el vitral de Unio se enciende al abrir la app.',
  'Mejoras y correcciones.',
]

/* ---------------------------------------------------------------- pieces */

function AppleLogo(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
      />
    </svg>
  )
}

function StoreBadge({ className = '' }) {
  return (
    <a href={APP_STORE_URL} className={`${s.badge} ${className}`} target="_blank" rel="noopener noreferrer" aria-label="Descargar Unio en la App Store">
      <AppleLogo className={s.badgeLogo} />
      <span className={s.badgeText}>
        <small>Descárgalo en la</small>
        App Store
      </span>
    </a>
  )
}

function Icon({ name }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={s.stepIcon}>
      {name === 'download' && (
        <>
          <rect x="6" y="2.5" width="12" height="19" rx="3" {...common} />
          <path d="M12 7.5v7m-3-3 3 3 3-3" {...common} />
        </>
      )}
      {name === 'bell' && (
        <>
          <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" {...common} />
          <path d="M10 20.5a2 2 0 0 0 4 0" {...common} />
        </>
      )}
      {name === 'bookmark' && <path d="M7 3.5h10a1 1 0 0 1 1 1v16l-6-4-6 4v-16a1 1 0 0 1 1-1z" {...common} />}
    </svg>
  )
}

function Phone({ src, alt, className = '', eager = false }) {
  return (
    <div className={`${s.phone} ${className}`}>
      <div className={s.phoneScreen}>
        <img src={src} alt={alt} width={780} height={1695} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        <span className={s.island} aria-hidden="true" />
      </div>
    </div>
  )
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(mq.matches)
    update()
    mq.addEventListener?.('change', update)
    return () => mq.removeEventListener?.('change', update)
  }, [])
  return reduced
}

/** Muted loop that only plays while on screen (and never with reduced motion). */
function LoopVideo({ name, label }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduced || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 }
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])
  return (
    <video
      ref={ref}
      className={s.loop}
      src={`${A}/video/${name}.mp4`}
      poster={`${A}/video/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  )
}

/** A video with sound that starts on click; native controls once it plays. */
function Film({ name, title, className = '' }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const start = () => {
    const v = ref.current
    if (!v) return
    setPlaying(true)
    v.play().catch(() => setPlaying(false))
  }
  return (
    <div className={`${s.film} ${className}`}>
      <video
        ref={ref}
        src={`${A}/video/${name}.mp4`}
        poster={`${A}/video/${name}.webp`}
        playsInline
        preload="none"
        controls={playing}
        onEnded={() => setPlaying(false)}
        aria-label={title}
      />
      {!playing && (
        <button type="button" className={s.play} onClick={start} aria-label={`Reproducir: ${title}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  )
}

/** Fades in on scroll. Visible without JavaScript (the page hides it only once mounted). */
function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`${s.reveal} ${shown ? s.revealIn : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Horizontal scroller with prev / next buttons that step one card at a time. */
function useRail() {
  const ref = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const measure = useCallback(() => {
    const el = ref.current
    if (!el) return
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }, [])
  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          measure()
        })
    }
    measure()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [measure])
  const step = (dir) => {
    const el = ref.current
    if (!el) return
    const card = el.querySelector('[data-card]')
    const gap = parseFloat(getComputedStyle(el).columnGap) || 20
    const stepW = (card ? card.offsetWidth : el.clientWidth * 0.8) + gap
    const max = el.scrollWidth - el.clientWidth
    const target = Math.min(max, Math.max(0, (Math.round(el.scrollLeft / stepW) + dir) * stepW))
    // Absolute scrollTo: Chrome drops relative smooth scrollBy in snap containers.
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: target, behavior: reduced ? 'auto' : 'smooth' })
  }
  return { ref, edges, step }
}

function RailButtons({ rail, label }) {
  return (
    <div className={s.railButtons}>
      <button type="button" onClick={() => rail.step(-1)} disabled={rail.edges.start} aria-label={`${label}: anterior`}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M12 4.5 6.5 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button type="button" onClick={() => rail.step(1)} disabled={rail.edges.end} aria-label={`${label}: siguiente`}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M8 4.5 13.5 10 8 15.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ page */

export default function UnioSite() {
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const demos = useRail()
  const events = useRail()

  useEffect(() => {
    setMounted(true)
    let raf = 0
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0
          setScrolled(window.scrollY > 12)
        })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <>
      <Head>
        <title>Unio — Oración que ayuda · App católica para iPhone</title>
        <meta
          name="description"
          content="Unio te acompaña a rezar cada día: el Rosario guiado en audio, la Biblia sin conexión, la misa de hoy paso a paso y novenas. Gratis, sin anuncios y sin rastreo. El 10 % de lo que Unio recibe por las suscripciones va a obras de caridad católicas."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#0c0e0d" />
        <meta name="color-scheme" content="dark" />
        <meta name="apple-itunes-app" content="app-id=6820168371" />
        <link rel="canonical" href={`${SITE}/`} />
        <link rel="icon" type="image/png" href={`${A}/favicon.png`} />
        <link rel="apple-touch-icon" href={`${A}/apple-touch-icon.png`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Unio" />
        <meta property="og:locale" content="es_MX" />
        <meta property="og:url" content={`${SITE}/`} />
        <meta property="og:title" content="Unio: mientras rezas, ayudas" />
        <meta
          property="og:description"
          content="El 10 % de lo que Unio recibe por las suscripciones va a obras de caridad católicas. El Rosario en audio, la Biblia y la misa de hoy, gratis para iPhone."
        />
        <meta property="og:image" content={`${SITE}/unio/og.jpg`} />
        <meta name="twitter:card" content="summary_large_image" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..600;1,9..144,400..600&family=Geist+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
        <link rel="preload" as="image" href="/unio/01-inicio.webp" />
      </Head>

      <div className={`${s.page} ${mounted ? s.js : ''}`}>
        <a href="#contenido" className={s.skip}>
          Saltar al contenido
        </a>

        <header className={`${s.nav} ${scrolled ? s.navScrolled : ''}`}>
          <a href="#inicio" className={s.brand} aria-label="Unio, inicio">
            <img src={`${A}/icono.png`} alt="" width={256} height={256} />
          </a>
          <nav className={s.navLinks} aria-label="Secciones">
            <a href="#caridad">El 10 %</a>
            <a href="#demo">Demo</a>
            <a href="#unio-plus">Unio+</a>
            <a href="#preguntas">Preguntas</a>
          </nav>
          <a href={APP_STORE_URL} className={s.navCta} target="_blank" rel="noopener noreferrer">
            Descargar Unio
          </a>
        </header>

        <main id="contenido">
          {/* ---------- Hero ---------- */}
          <section id="inicio" className={s.hero} aria-labelledby="hero-title">
            <div className={s.heroCopy}>
              <p className={`${s.eyebrow} ${s.rise}`} style={{ '--d': '0ms' }}>
                Unio · Oración que ayuda
              </p>
              <h1 id="hero-title" className={s.display}>
                <span className={s.rise} style={{ '--d': '80ms' }}>
                  Mientras <span className={s.glow}>rezas,</span>
                </span>{' '}
                <span className={s.rise} style={{ '--d': '200ms' }}>
                  <span className={s.glow}>ayudas.</span>
                </span>
              </h1>
              <p className={`${s.lede} ${s.rise}`} style={{ '--d': '320ms' }}>
                Unio te acompaña a rezar cada día, y <strong>el 10 % de lo que recibe por las suscripciones va a obras de caridad católicas.</strong>
              </p>
              <div className={`${s.heroActions} ${s.rise}`} style={{ '--d': '420ms' }}>
                <StoreBadge />
                <a href="#pelicula" className={s.ghost}>
                  Ver Unio en 28 s
                </a>
              </div>
            </div>

            <div className={s.stage} aria-hidden="false">
              <div className={s.halo} aria-hidden="true" />
              <Phone src="/unio/02-biblia.webp" alt="La Biblia en Unio, abierta en Génesis 1" className={`${s.stagePhone} ${s.stageLeft}`} />
              <Phone src="/unio/01-inicio.webp" alt="Inicio de Unio con la oración del día" className={`${s.stagePhone} ${s.stageCenter}`} eager />
              <Phone src="/unio/04-misal.webp" alt="El Misal de hoy en Unio con las lecturas del día" className={`${s.stagePhone} ${s.stageRight}`} />
              <a href="#caridad" className={s.tithe}>
                <span className={s.titheNumber}>10 %</span>
                <span className={s.titheText}>
                  <strong>para obras de caridad católicas.</strong> Cada trimestre publicamos a quién, cuánto y el comprobante.
                </span>
              </a>
            </div>

            <p className={`${s.heroNote} ${s.rise}`} style={{ '--d': '700ms' }}>
              El Rosario en audio, la Biblia y la misa de hoy · Gratis para iPhone · Sin anuncios
            </p>
          </section>

          {/* ---------- The 10 % ---------- */}
          <section id="caridad" className={`${s.section} ${s.band}`} aria-labelledby="caridad-title">
            <div className={`${s.wrap} ${s.charity}`}>
              <Reveal className={s.charityCopy}>
                <p className={s.kicker}>El 10 % para la caridad</p>
                <h2 id="caridad-title" className={s.h2}>
                  Además de rezar,
                  <span className={s.dim}>¿cómo puedo ayudar?</span>
                </h2>
                <p className={s.body}>
                  Me hacía esa pregunta desde chico. Unio es mi respuesta: <strong>el 10 % de lo que Unio recibe por las suscripciones va a obras de caridad católicas.</strong> Cada
                  trimestre publicamos a quién ayudamos, cuánto y el comprobante.
                </p>
                <a href={`${LEGAL}/ayuda`} className={s.underline} target="_blank" rel="noopener noreferrer">
                  Ver cómo rendimos cuentas ↗
                </a>
              </Reveal>
              <Reveal className={s.charityFilm} delay={100}>
                <Film name="anuncio-10" title="Por qué Unio da el 10 %" className={s.filmLight} />
              </Reveal>
            </div>
          </section>

          {/* ---------- Demo carousel ---------- */}
          <section id="demo" className={s.section} aria-labelledby="demo-title">
            <div className={`${s.wrap} ${s.rowHead}`}>
              <h2 id="demo-title" className={s.h2}>
                Míralo en acción.
              </h2>
              <RailButtons rail={demos} label="Demos" />
            </div>
            <ul ref={demos.ref} className={s.rail} aria-label="Demos de Unio">
              {DEMOS.map((d) => (
                <li key={d.id} className={s.demoCard} data-card>
                  <p className={s.demoText}>
                    <strong>{d.lead}</strong> {d.body}
                  </p>
                  <div className={s.demoMedia}>
                    <LoopVideo name={d.id} label={d.lead} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- The launch film ---------- */}
          <section id="pelicula" className={`${s.section} ${s.filmSection}`} aria-labelledby="pelicula-title">
            <Reveal className={s.center}>
              <h2 id="pelicula-title" className={s.h2Center}>
                Unio en 28 segundos.
                <span className={s.dim}>Del Rosario a la misa de hoy.</span>
              </h2>
            </Reveal>
            <Reveal className={s.filmWrap} delay={80}>
              <Film name="unio-28s" title="Unio en 28 segundos" />
            </Reveal>
            <p className={s.caption}>
              Un recorrido por <strong>el Rosario, la misa de hoy, la Biblia y las novenas</strong>, de la primera pantalla a la última.
            </p>
          </section>

          {/* ---------- Wall of prayers ---------- */}
          <section id="oraciones" className={`${s.section} ${s.wrap}`} aria-labelledby="oraciones-title">
            <div className={s.splitHead}>
              <h2 id="oraciones-title" className={s.h2}>
                Para cada momento del día
              </h2>
              <p className={s.splitText}>
                Oraciones guiadas, meditaciones, lectio divina y novenas, cada una con su propio vitral. Unas son gratis y otras de Unio+, y cada semana llega algo nuevo.
              </p>
            </div>
            <ul className={s.wall}>
              {WALL.map((w, i) => (
                <Reveal as="li" key={w.img} className={s.prayer} delay={(i % 3) * 60}>
                  <div className={s.prayerHead}>
                    <img src={`${A}/arte/${w.img}.webp`} alt="" width={240} height={240} loading="lazy" decoding="async" />
                    <div>
                      <p className={s.prayerTitle}>{w.title}</p>
                      <p className={s.prayerCat}>{w.cat}</p>
                    </div>
                    <span className={`${s.tag} ${w.free ? s.tagFree : s.tagPlus}`}>{w.free ? 'Gratis' : 'Unio+'}</span>
                  </div>
                  <p className={s.prayerBody}>{w.body}</p>
                  <p className={s.prayerMeta}>{w.meta}</p>
                </Reveal>
              ))}
            </ul>
            <a href={APP_STORE_URL} className={s.underline} target="_blank" rel="noopener noreferrer">
              Rézalas en Unio ↗
            </a>
          </section>

          {/* ---------- Liturgical year ---------- */}
          <section className={s.section} aria-labelledby="ano-title">
            <Reveal className={s.center}>
              <h2 id="ano-title" className={s.h2Center}>
                El año litúrgico, contigo.
                <span className={s.dim}>Adviento, Guadalupe, Navidad y la Biblia en un año.</span>
              </h2>
            </Reveal>
            <ul ref={events.ref} className={`${s.rail} ${s.railCenter}`} aria-label="Temporadas en Unio">
              {EVENTS.map((e) => (
                <li key={e.img} className={s.eventCard} data-card>
                  <img src={`${A}/eventos/${e.img}.webp`} alt="" width={960} height={720} loading="lazy" decoding="async" />
                  <div className={s.eventText}>
                    <p className={s.eventTitle}>{e.title}</p>
                    <p>{e.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className={s.wrap}>
              <RailButtons rail={events} label="Temporadas" />
            </div>
          </section>

          {/* ---------- Unio+ ---------- */}
          <section id="unio-plus" className={s.section} aria-labelledby="plus-title">
            <Reveal className={s.center}>
              <h2 id="plus-title" className={s.h2Center}>
                Unio<span className={s.plusMark}>+</span>.
                <span className={s.dim}>Una oración escrita para ti, cada día.</span>
              </h2>
            </Reveal>
            <div className={`${s.wrap} ${s.plusGrid}`}>
              <Reveal className={s.plusArt}>
                <div className={s.arch}>
                  <img src="/unio/oracion-personal.webp" alt="Vitral de unas manos en oración, la ilustración de la oración personal de Unio+" width={900} height={900} loading="lazy" />
                </div>
              </Reveal>
              <div className={s.plusList}>
                {PLUS.map((p, i) => (
                  <Reveal key={p.title} className={`${s.plusItem} ${p.gold ? s.plusGold : ''}`} delay={i * 70}>
                    <p>
                      <strong>{p.title}</strong> {p.body}
                    </p>
                  </Reveal>
                ))}
                <p className={s.fine}>Mensual o anual. El plan anual incluye 7 días de prueba gratis. El precio lo ves en la App Store de tu país.</p>
              </div>
            </div>
          </section>

          {/* ---------- Setup ---------- */}
          <section id="empezar" className={`${s.section} ${s.wrap}`} aria-labelledby="empezar-title">
            <Reveal>
              <h2 id="empezar-title" className={s.h2}>
                Empieza hoy.
                <span className={s.dim}>Tres pasos. Sin cuenta.</span>
              </h2>
            </Reveal>
            <ol className={s.steps}>
              {STEPS.map((st, i) => (
                <Reveal as="li" key={st.icon} className={`${s.step} ${s[st.tone]}`} delay={i * 90}>
                  <Icon name={st.icon} />
                  <h3>
                    <span className={s.srOnly}>Paso {i + 1}: </span>
                    {st.title[0]} <em>{st.title[1]}</em>
                    {st.title[2]}
                  </h3>
                  <p>{st.body}</p>
                  {st.link && (
                    <a href={st.link.href} target="_blank" rel="noopener noreferrer">
                      {st.link.label} ›
                    </a>
                  )}
                </Reveal>
              ))}
            </ol>
          </section>

          {/* ---------- Specs ---------- */}
          <section className={`${s.section} ${s.wrap}`} aria-labelledby="ficha-title">
            <h2 id="ficha-title" className={s.h3}>
              Ficha técnica
            </h2>
            <dl className={s.specs}>
              {SPECS.map(([k, v]) => (
                <div key={k} className={s.spec}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------- FAQ ---------- */}
          <section id="preguntas" className={`${s.section} ${s.faq}`} aria-labelledby="preguntas-title">
            <h2 id="preguntas-title" className={s.h3Center}>
              Preguntas
            </h2>
            <a href="mailto:yo@maupeon.com?subject=Unio" className={s.faqContact}>
              Escríbenos ↗
            </a>
            <div className={s.faqList}>
              {FAQ.map((f) => (
                <details key={f.q} className={s.faqItem}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* ---------- Download ---------- */}
          <section id="descargar" className={`${s.section} ${s.wrap}`} aria-labelledby="descargar-title">
            <Reveal className={s.center}>
              <h2 id="descargar-title" className={s.h2Center}>
                Descarga Unio.
                <span className={s.dim}>Gratis en tu iPhone.</span>
                <span className={s.dim}>Unio+, cuando quieras.</span>
              </h2>
            </Reveal>
            <div className={s.downloads}>
              <div className={s.download}>
                <img src={`${A}/icono.png`} alt="" width={256} height={256} className={s.downloadIcon} />
                <h3>Unio para iPhone</h3>
                <StoreBadge className={s.badgeLight} />
                <p className={s.downloadMeta}>Versión 1.1 · iOS 15.1 o posterior</p>
              </div>
              <div className={s.download}>
                <div className={s.androidIcon} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M17.6 9.48l1.84-3.18a.38.38 0 0 0-.66-.38l-1.87 3.23A11.4 11.4 0 0 0 12 8.13c-1.76 0-3.42.38-4.91 1.02L5.22 5.92a.38.38 0 0 0-.66.38L6.4 9.48C3.4 11.12 1.35 14.15 1 17.7h22c-.35-3.55-2.4-6.58-5.4-8.22zM7 15.25a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"
                    />
                  </svg>
                </div>
                <h3>Unio para Android</h3>
                <a href="mailto:yo@maupeon.com?subject=Av%C3%ADsame%20cuando%20Unio%20llegue%20a%20Android" className={s.softButton}>
                  Avísame cuando llegue
                </a>
                <p className={s.downloadMeta}>Llegará más adelante</p>
              </div>
            </div>
            <details className={s.notes}>
              <summary>Novedades de la versión 1.1</summary>
              <ul>
                {RELEASE_NOTES.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </details>
          </section>

          {/* ---------- Maker ---------- */}
          <section className={`${s.section} ${s.maker}`} aria-labelledby="maker-title">
            <img src={`${A}/mauricio.webp`} alt="Mauricio Peón" width={320} height={320} loading="lazy" className={s.makerPhoto} />
            <h2 id="maker-title" className={s.makerTitle}>
              Hecha por{' '}
              <a href="https://www.maupeon.com" className={s.underline}>
                Mauricio
              </a>
            </h2>
            <p className={s.makerText}>
              Soy ingeniero y emprendedor en México. Hice Unio yo solo, para rezar mejor cada día y para responder una pregunta que me hacía desde chico.
            </p>
            <div className={s.makerLinks}>
              <a href="https://www.maupeon.com" className={s.underline}>
                Conoce mi trabajo ↗
              </a>
              <a href="#descargar" className={s.underline}>
                Descarga Unio ↑
              </a>
            </div>
          </section>
        </main>

        <footer className={s.footer}>
          <p>© 2026 Mauricio Peón. iPhone y App Store son marcas de Apple Inc.</p>
          <nav aria-label="Legal y ayuda">
            <a href={`${LEGAL}/privacidad`}>Privacidad</a>
            <a href={`${LEGAL}/terminos`}>Términos</a>
            <a href={`${LEGAL}/soporte`}>Soporte</a>
            <a href={`${LEGAL}/ayuda`}>Unio ayuda</a>
            <a href="mailto:yo@maupeon.com?subject=Unio">yo@maupeon.com</a>
          </nav>
          <p className={s.footerFine}>
            Las oraciones creadas con IA pueden contener errores y no son enseñanza del Magisterio. Unio es una ayuda para la oración: no sustituye los sacramentos, la dirección espiritual ni la
            atención profesional.
          </p>
        </footer>
      </div>
    </>
  )
}
