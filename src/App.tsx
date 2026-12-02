import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import works from 'virtual:works'

const pages = [
  { id: 'photoshop', label: 'Photoshop' },
  { id: 'illustrator', label: 'Illustrator' },
  { id: 'figma', label: 'Figma' },
  { id: 'work-process', label: 'Work process' },
  { id: 'project', label: 'Project' },
  { id: 'web', label: 'Web' },
  { id: 'traditional-artwork', label: 'Traditional artwork' },
  { id: 'orders', label: 'Orders' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

type PageId = (typeof pages)[number]['id']
type WorkId = Exclude<PageId, 'about' | 'contact'>

const education = [
  { years: '2006–2011', place: 'Tallinna vanalinna kunstikeskus', note: 'TVLKEK' },
  { years: '2013–2016', place: 'Informaatika ja Arvutustehnika Instituudi OÜ', note: 'IATI' },
  { years: '2016–2021', place: 'Eesti Ettevõtluskõrgkool Mainor', note: 'Applied higher education' },
  { years: '2020', place: 'Smirnov School', note: 'Basics of CG Drawing' },
]

const skills = [
  'User Experience Design',
  'User Interface Design',
  'Web Design',
  'Product Design',
  'Interaction Design',
  'Visual Design / Graphic Design',
  'Design Systems',
  'Prototyping',
  'Wireframing',
  'User Research',
  'Usability Testing',
  'User Testing',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Figma',
  'AI Tools',
  'HTML5',
  'CSS',
  'Python',
  'AutoCAD',
]

const diplomas = [
  {
    src: './about/education-2.jpg',
    title: 'Art school diploma',
    detail: 'Tallinna vanalinna kunstikeskus, 2011',
  },
  {
    src: './about/education-1.jpg',
    title: 'Vocational certificate',
    detail: 'Software and database administration, 2016',
  },
]

const competitions = [
  {
    src: './about/competition-1.jpg',
    title: 'Linnalaps 2006',
    detail: 'Tubli laps, Linnaleht',
  },
  {
    src: './about/competition-2.jpg',
    title: 'Honorable mention',
    detail: 'International Environmental Children’s Drawing Contest, 2006',
  },
]

const phrases = [
  "I'm Erik Sabin, I am 30 years old. Originally from Estonia.",
  'I graduated from Eesti Ettevõtluskõrgkool Mainor.',
  "I'm study web design.",
]

type Obj = {
  src: string
  back?: boolean
  l: number
  t: number
  w: number
  d: [number, number]
  m: [number, number]
  sp: number
}

type Slide = {
  id: WorkId
  tab: string
  lines: string[]
  page: string
  card: string
  objects: Obj[]
}

const layouts: Obj[][] = [
  [
    { src: '', back: true, l: 50, t: 8, w: 27, d: [23, 13], m: [33, 23], sp: 0.9 },
    { src: '', l: 2, t: 40, w: 43, d: [7, 41], m: [2, 51], sp: 1.1 },
    { src: '', l: 60, t: 46, w: 31, d: [70, 45], m: [62, 55], sp: 1.2 },
  ],
  [
    { src: '', back: true, l: 16, t: 3, w: 27, d: [19, 9], m: [10, 21], sp: 0.9 },
    { src: '', l: 6, t: 46, w: 28, d: [11, 47], m: [4, 53], sp: 1.1 },
    { src: '', l: 50, t: 38, w: 47, d: [64, 41], m: [46, 54], sp: 1.25 },
  ],
  [
    { src: '', back: true, l: 46, t: 3, w: 28, d: [22, 10], m: [30, 20], sp: 0.9 },
    { src: '', l: 4, t: 42, w: 29, d: [7, 44], m: [3, 52], sp: 1.1 },
    { src: '', l: 58, t: 42, w: 38, d: [68, 43], m: [58, 55], sp: 1.2 },
  ],
  [
    { src: '', back: true, l: 36, t: 1, w: 44, d: [24, 7], m: [14, 20], sp: 0.9 },
    { src: '', l: 6, t: 46, w: 30, d: [11, 46], m: [4, 52], sp: 1.1 },
    { src: '', l: 56, t: 42, w: 40, d: [67, 43], m: [56, 56], sp: 1.3 },
  ],
  [
    { src: '', back: true, l: 52, t: 5, w: 30, d: [22, 12], m: [33, 22], sp: 0.9 },
    { src: '', l: 4, t: 38, w: 46, d: [8, 41], m: [2, 51], sp: 1.1 },
    { src: '', l: 62, t: 46, w: 27, d: [70, 46], m: [62, 56], sp: 1.2 },
  ],
]

const featured: {
  id: WorkId
  tab: string
  lines: string[]
  page: string
  card: string
  names: string[]
}[] = [
  {
    id: 'photoshop',
    tab: 'Photoshop',
    lines: ['Photoshop'],
    page: '#EBEBD8',
    card: '#9BA685',
    names: ['ps-elk.jpg', 'ps-eye.jpg', 'ps-whale.jpg'],
  },
  {
    id: 'illustrator',
    tab: 'Illustrator',
    lines: ['Illustrator'],
    page: '#9BA685',
    card: '#EBEBD8',
    names: ['ai-stag.png', 'ai-lion.png', 'ai-skull.png'],
  },
  {
    id: 'figma',
    tab: 'Figma',
    lines: ['Figma'],
    page: '#EBEBD8',
    card: '#9BA685',
    names: ['web-powerbank.png', 'concept2.png', 'plant - 1440_830.png'],
  },
  {
    id: 'work-process',
    tab: 'Work process',
    lines: ['Work', 'process'],
    page: '#9BA685',
    card: '#EBEBD8',
    names: [],
  },
  {
    id: 'project',
    tab: 'Project',
    lines: ['Project'],
    page: '#EBEBD8',
    card: '#9BA685',
    names: ['frame-122.png', 'frame-126.png', 'frame-123.png'],
  },
  {
    id: 'web',
    tab: 'Web',
    lines: ['Web', 'design'],
    page: '#9BA685',
    card: '#EBEBD8',
    names: ['art-index.png', 'art-products.png', 'art-blog.png'],
  },
  {
    id: 'traditional-artwork',
    tab: 'Traditional artwork',
    lines: ['Traditional', 'artwork'],
    page: '#EBEBD8',
    card: '#9BA685',
    names: ['art-citadel.jpg', 'IMG_0010.jpg', 'IMG_20200930_210346.jpg'],
  },
  {
    id: 'orders',
    tab: 'Orders',
    lines: ['Orders'],
    page: '#9BA685',
    card: '#EBEBD8',
    names: ['IMG_6488.JPG', 'IMG_6490.JPG', 'mops_edited.jpg'],
  },
]

function pickImages(id: string, names: string[]) {
  const list = works[id] ?? []
  const chosen = names
    .map((name) => list.find((src) => decodeURIComponent(src).includes(name)))
    .filter((src): src is string => Boolean(src))
  const merged = [...chosen]
  for (const src of list) if (!merged.includes(src)) merged.push(src)
  return merged.slice(0, 3)
}

const slides: Slide[] = featured.map((item, index) => {
  const images = pickImages(item.id, item.names)
  const layout = layouts[index % layouts.length]
  return {
    id: item.id,
    tab: item.tab,
    lines: item.lines,
    page: item.page,
    card: item.card,
    objects:
      images.length === 0
        ? []
        : layout.map((box, objectIndex) => ({
            ...box,
            src: images[Math.min(objectIndex, images.length - 1)],
          })),
  }
})

const N = Math.max(1, slides.length)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Route =
  | { kind: 'home' }
  | { kind: 'about' }
  | { kind: 'contact' }
  | { kind: 'work'; id: WorkId }

type Screen = Route & { enter?: 'fade' | 'morph' }

function parseRoute(): Route {
  const id = window.location.hash.replace(/^#\/?/, '').split('?')[0]
  if (!id || id === 'home') return { kind: 'home' }
  if (id === 'about') return { kind: 'about' }
  if (id === 'contact') return { kind: 'contact' }
  if (pages.some((page) => page.id === id)) return { kind: 'work', id: id as WorkId }
  return { kind: 'home' }
}

function labelOf(id: string) {
  return pages.find((page) => page.id === id)?.label ?? id
}

function real(value: number) {
  return ((value % N) + N) % N
}

function hexRgb(hex: string): [number, number, number] {
  const n = Number.parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function mix(a: [number, number, number], b: [number, number, number], t: number) {
  return `rgb(${a.map((channel, index) => Math.round(channel + (b[index] - channel) * t)).join(',')})`
}

function quint(t: number) {
  return t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2
}

type Gsap = {
  to: (target: object, vars: Record<string, unknown>) => void
  set: (target: object, vars: Record<string, unknown>) => void
  killTweensOf: (target: object) => void
}

function gsap(): Gsap | undefined {
  return (window as unknown as { gsap?: Gsap }).gsap
}

function tween(target: object, vars: Record<string, unknown>) {
  const api = gsap()
  if (!api || reduceMotion) {
    const next = { ...vars }
    delete next.onComplete
    delete next.duration
    delete next.ease
    delete next.overwrite
    Object.assign(target, next)
    if (typeof vars.onComplete === 'function') vars.onComplete()
    return
  }
  api.to(target, vars)
}

function Arrow() {
  return (
    <svg viewBox="0 0 26 12" aria-hidden="true">
      <path d="M0 6h24M19 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function FooterLinks({ onReplay }: { onReplay?: () => void }) {
  return (
    <>
      <span>Copyright © 2020–2026 Erik Sabin</span>
      <a href="https://www.facebook.com/roy.krontju/" target="_blank" rel="noreferrer">
        Facebook
      </a>
      <a href="https://www.linkedin.com/in/erik-sabin-990b0312b/" target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <a href="https://www.behance.net/erik_sabin" target="_blank" rel="noreferrer">
        Behance
      </a>
      {onReplay && (
        <button type="button" onClick={onReplay}>
          Replay
        </button>
      )}
    </>
  )
}

function Ask({ go }: { go: (hash: string) => void }) {
  return (
    <section className="ask">
      <h2 className="reveal">Let’s work together.</h2>
      <p className="reveal">For a commission, a collaboration, or a question about the work.</p>
      <a
        className="pill reveal"
        href="#/contact"
        onClick={(event) => {
          event.preventDefault()
          go('#/contact')
        }}
      >
        Contact us →
      </a>
    </section>
  )
}

function OtherCards({ current, go }: { current?: string; go: (hash: string) => void }) {
  const items = slides.filter((slide) => slide.id !== current).slice(0, 4)
  if (items.length === 0) return null
  return (
    <section className="band">
      <div className="cards">
        {items.map((slide) => (
          <a
            key={slide.id}
            className="mini"
            href={`#/${slide.id}`}
            style={{ background: slide.card }}
            onClick={(event) => {
              event.preventDefault()
              go(`#/${slide.id}`)
            }}
          >
            {slide.objects.map((object) => (
              <img
                key={`${object.l}-${object.src}`}
                src={object.src}
                alt=""
                style={{ left: `${object.l}%`, top: `${object.t}%`, width: `${object.w}%` }}
              />
            ))}
            <span className="mini-name">{slide.tab}</span>
            <span className="mini-arrow" aria-hidden="true">
              →
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

function Shots({
  items,
  onOpen,
}: {
  items: { src: string; title: string; detail: string }[]
  onOpen: (sources: string[], index: number) => void
}) {
  const sources = items.map((item) => item.src)
  return (
    <div className="pair">
      {items.map((item, index) => (
        <figure key={item.src}>
          <button type="button" aria-label={item.title} onClick={() => onOpen(sources, index)}>
            <img src={item.src} alt={`${item.title}. ${item.detail}`} />
          </button>
          <figcaption>
            <strong>{item.title}</strong>
            {item.detail}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

const galleryGap = 12

function galleryRows(images: string[], ratios: Record<string, number>, width: number) {
  if (width <= 0) return []
  const items = images.map((src) => ({ src, ratio: ratios[src] || 1 }))
  const minHeight = Math.max(180, Math.min(340, width * 0.32))
  const rows: { src: string; width: number; height: number }[][] = []
  let pending: { src: string; ratio: number }[] = []
  let previousHeight = minHeight

  const heightOf = (group: { ratio: number }[]) => {
    const gaps = galleryGap * Math.max(0, group.length - 1)
    const sum = group.reduce((total, item) => total + item.ratio, 0)
    return sum > 0 ? (width - gaps) / sum : minHeight
  }

  const place = (group: { src: string; ratio: number }[], height: number, fill: boolean) => {
    const gaps = galleryGap * Math.max(0, group.length - 1)
    const rowHeight = Math.max(1, Math.round(height))
    const widths = group.map((item) => Math.max(1, Math.round(item.ratio * rowHeight)))
    if (fill) {
      let leftover = Math.round(width - gaps - widths.reduce((sum, item) => sum + item, 0))
      const order = widths.map((_, index) => index).sort((a, b) => widths[b] - widths[a])
      const step = leftover < 0 ? -1 : 1
      let guard = widths.length * 8
      while (leftover !== 0 && guard > 0 && order.length) {
        const index = order[(Math.abs(leftover) - 1) % order.length]
        if (widths[index] + step <= 0) break
        widths[index] += step
        leftover -= step
        guard -= 1
      }
    }
    previousHeight = rowHeight
    rows.push(group.map((item, index) => ({ src: item.src, width: widths[index], height: rowHeight })))
  }

  const commit = (group: { src: string; ratio: number }[], fill: boolean) => {
    const fitted = heightOf(group)
    if (!fill && fitted > previousHeight * 1.15) place(group, previousHeight, false)
    else place(group, fitted, true)
  }

  for (const item of items) {
    const trial = [...pending, item]
    if (pending.length && heightOf(trial) < minHeight) {
      commit(pending, true)
      pending = [item]
    } else {
      pending = trial
    }
  }
  if (pending.length) commit(pending, width < 720)
  return rows
}

function WorkGallery({
  images,
  onOpen,
}: {
  images: string[]
  onOpen: (sources: string[], index: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [ratios, setRatios] = useState<Record<string, number>>({})

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setWidth(el.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let alive = true
    images.forEach((src) => {
      const image = new Image()
      const save = (ratio: number) => {
        if (!alive) return
        setRatios((current) => (current[src] === ratio ? current : { ...current, [src]: ratio }))
      }
      image.onload = () => {
        if (!image.naturalWidth || !image.naturalHeight) return
        save(image.naturalWidth / image.naturalHeight)
      }
      image.onerror = () => save(1)
      image.src = src
    })
    return () => {
      alive = false
    }
  }, [images])

  const ready = images.every((src) => ratios[src])
  const rows = useMemo(
    () => (ready ? galleryRows(images, ratios, width) : []),
    [images, ratios, width, ready],
  )

  return (
    <div className="gallery" ref={ref}>
      {rows.map((row) => (
        <div className="gallery-row" key={row.map((item) => item.src).join('|')}>
          {row.map((item) => {
            const index = images.indexOf(item.src)
            return (
              <button
                key={item.src}
                className="frame"
                type="button"
                style={{ width: item.width, height: item.height }}
                aria-label={`View work ${index + 1}`}
                onClick={() => onOpen(images, index)}
              >
                <img src={item.src} alt="" />
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

const workProcess = {
  title: 'Book (working process)',
  lines: [
    'Several references were selected for the book.',
    'The process of writing the book and studying details took 2 weeks.',
    'Drawn in Photoshop.',
    '2020',
  ],
}

const projectDecks = [
  {
    title: 'Product Designer',
    lines: [
      'Kursify - Behavioral Ad Campaign & Multi Channel Design System',
      'Data Driven Ad Creatives Engineered with Fogg B=MAP, CREATE Action Funnel, Nudge Theory & Dual Process Theory',
      'Category: UI/UX Design, Advertising, Graphic Design, Art Direction',
      'Tools used: Figma, Photoshop',
    ],
    href: 'https://www.behance.net/gallery/255709001/Kursify-Behavioral-Ad-Campaign-Multi-Channel-System',
    files: ['frame-122.png', 'frame-126.png', 'frame-123.png'],
  },
  {
    title: 'Brand Identity Design',
    lines: [
      'MORI CANDLE CO. - Minimal Brand Identity',
      'MORI is a conceptual candle brand inspired by the Japanese word for "forest". The project covers logo design, packaging, and visual language development. From hand-drawn sketches to final product mockups - using AI-assisted visualization with full art direction control over composition, lighting, and references. A cohesive, minimal, and premium brand identity.',
    ],
    href: 'https://www.behance.net/gallery/246035929/MORI-CANDLE-CO-Minimal-Brand-Identity',
    files: ['web-mori.png', 'image2.png', 'image1.png'],
  },
]

const webDecks = [
  {
    heading: 'ArtWork',
    title: 'Option 1',
    lead: [
      'Business idea: the site will collect information about',
      'all art stores in Estonia. (what kind of products are in the stock, where can they be find, how much they cost and where could be to order).',
      'Made HTML and CSS.',
      'Subject: analysis and design of web pages.',
      '2019',
    ],
    lines: [] as string[],
    href: 'https://krokodil96.github.io/ArtWork/',
    linkLabel: 'Link',
    files: ['art-index.png', 'art-products.png', 'art-products-2.jpg', 'art-blog.png', 'art-contact.png'],
  },
  {
    title: 'Option 2',
    heading: '',
    lead: [] as string[],
    lines: [] as string[],
    href: 'https://krokodil96.github.io/ArtWork3/',
    linkLabel: 'Link',
    files: ['art-banner.png', 'shop-5.png', 'shop-6.png', 'shop-7.png', 'shop-8.png', 'shop-9.png', 'shop-10.png'],
  },
]

const orderBlocks = [
  {
    title: 'Bulldog with pipe',
    name: '',
    lines: ['Ordering a sticker for a mobile case.', 'Drawn in Photoshop and printed.', '2016'],
    layout: 'row',
    files: ['IMG_6488.JPG', 'IMG_6490.JPG', 'mops_edited.jpg'],
  },
  {
    title: 'Flower patterns',
    name: '',
    lines: [
      'Ordering for flower patters for a ski bag.',
      'Several options were made to choose from.',
      'Drawn in Illustrator.',
      '2017',
    ],
    layout: 'stack',
    files: [
      '5.2-01.jpg',
      '5.1-01-01.jpg',
      '4.1-01.jpg',
      '4.2-01.jpg',
      '3.2-01.jpg',
      '3.1-01.jpg',
      '1.2-01.jpg',
      '1.1-01.jpg',
      '2.1-01.jpg',
      '2.2-01.jpg',
      '10-01.jpg',
      'flower-unnamed.jpg',
    ],
  },
  {
    title: 'Logo and site header for an online store',
    name: '',
    lines: [
      'Ordering for logo and site header.',
      'Several options were made to choose.',
      'Drawn in Illustrator.',
      '2019',
    ],
    layout: 'row',
    files: [
      'logo-unnamed.png',
      'logoWHITE.png',
      'logoo.png',
      'wool55656y36-01.png',
      'wool56746456-01.png',
      'wool6-01.png',
      'additional-work.png',
      'lamb3-01.png',
      'lamb142-01.png',
      'lamb2-01.png',
    ],
  },
]

const traditionalArtwork = {
  lines: ['The work was done while studying at TVLKEK and after.', '2011-2015'],
}

function filesOf(id: string, names: string[]) {
  const list = works[id] ?? []
  return names
    .map((name) => list.find((src) => decodeURIComponent(src).endsWith(`/${name}`) || decodeURIComponent(src).endsWith(name)))
    .filter((src): src is string => Boolean(src))
}

function ProcessDeck({
  images,
  title,
  lines,
  lead = [],
  heading = '',
  href,
  linkLabel = 'View full project on Behance',
  onOpen,
}: {
  images: string[]
  title: string
  lines: string[]
  lead?: string[]
  heading?: string
  href?: string
  linkLabel?: string
  onOpen: (sources: string[], index: number) => void
}) {
  const [index, setIndex] = useState(0)
  const [round, setRound] = useState(0)
  const [frameHeight, setFrameHeight] = useState(0)
  const frameRef = useRef<HTMLButtonElement>(null)
  const count = images.length
  const current = count === 0 ? 0 : ((index % count) + count) % count
  const step = (delta: number) => {
    if (count === 0) return
    setIndex((value) => (value + delta + count) % count)
    setRound((value) => value + 1)
  }
  const deckKey = images.join('|')
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    let alive = true
    const measure = () => {
      const width = frame.clientWidth
      if (!width) return
      const cap = window.innerHeight * 0.72
      Promise.all(
        images.map(
          (src) =>
            new Promise<number>((resolve) => {
              const probe = new Image()
              probe.onload = () => {
                const ratio = probe.naturalWidth / probe.naturalHeight
                resolve(ratio ? Math.min(width / ratio, cap) : 0)
              }
              probe.onerror = () => resolve(0)
              probe.src = src
            }),
        ),
      ).then((heights) => {
        if (!alive) return
        const next = Math.ceil(Math.max(0, ...heights))
        if (next > 0) setFrameHeight(next)
      })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => {
      alive = false
      window.removeEventListener('resize', measure)
    }
  }, [deckKey, images])
  useEffect(() => {
    if (reduceMotion || count < 2) return
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % count)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [count, round])
  if (count === 0) return null
  return (
    <section className="process" aria-label={heading || title}>
      <button className="process-arrow" type="button" aria-label="Previous step" onClick={() => step(-1)}>
        <span aria-hidden="true">‹</span>
      </button>
      <button
        ref={frameRef}
        className="process-frame"
        type="button"
        style={frameHeight ? { height: frameHeight } : undefined}
        aria-label={`View step ${current + 1} of ${count}`}
        onClick={() => onOpen(images, current)}
      >
        <img src={images[current]} alt="" />
      </button>
      <button className="process-arrow" type="button" aria-label="Next step" onClick={() => step(1)}>
        <span aria-hidden="true">›</span>
      </button>
      <div className="process-copy">
        {heading && <h2>{heading}</h2>}
        {lead.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {title && <h2>{title}</h2>}
        {lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {href && (
          <a className="pill process-link" href={href} target="_blank" rel="noreferrer">
            {linkLabel}
          </a>
        )}
        <p className="process-count">
          {current + 1} / {count}
        </p>
      </div>
    </section>
  )
}

function WorkView({
  id,
  enter,
  go,
  onOpen,
}: {
  id: WorkId
  enter: 'fade' | 'morph'
  go: (hash: string) => void
  onOpen: (sources: string[], index: number) => void
}) {
  const slide = slides.find((item) => item.id === id)
  const images = works[id] ?? []
  const hasCard = Boolean(slide && slide.objects.length > 0)
  const broad = id === 'figma'
  const project = id === 'project'
  return (
    <div style={{ background: '#EBEBD8' }}>
      <section className={hasCard ? `hero is-open${broad ? ' is-broad' : ''}${project ? ' is-wide' : ''}` : 'hero no-card'}>
        {hasCard && slide && (
          <div className="hero-card">
            {slide.objects.map((object) => {
              const grow = broad ? 1.45 : project ? 1.12 : 1
              const w = Math.min(object.w * grow, project ? 50 : 52)
              const l = Math.min(Math.max(object.l + object.w / 2 - w / 2, 0), 100 - w)
              const room = Math.max(28, 100 - object.t)
              return (
              <div
                key={`${object.l}-${object.src}`}
                className={object.back ? 'float is-back' : 'float'}
                style={{ left: `${l}%`, top: `${object.t}%`, width: `${w}%` }}
              >
                <img src={object.src} alt="" style={{ maxHeight: `calc(${room / 100} * var(--hero-span) - 36px)` }} />
                <i className="shade" />
              </div>
              )
            })}
          </div>
        )}
        <div className="hero-copy">
          <h1 className="rise" style={{ animationDelay: enter === 'morph' ? '0.08s' : '0.08s' }}>
            {labelOf(id)}
          </h1>
        </div>
      </section>
      {id === 'work-process' ? (
        <div className="gallery-wrap process-wrap" style={{ background: '#9BA685' }}>
          <ProcessDeck images={images} title={workProcess.title} lines={workProcess.lines} onOpen={onOpen} />
        </div>
      ) : id === 'project' ? (
        <div className="gallery-wrap process-wrap" style={{ background: '#9BA685' }}>
          {projectDecks.map((deck) => (
            <ProcessDeck
              key={deck.title}
              images={filesOf('project', deck.files)}
              title={deck.title}
              lines={deck.lines}
              href={deck.href}
              onOpen={onOpen}
            />
          ))}
        </div>
      ) : id === 'web' ? (
        <div className="gallery-wrap process-wrap" style={{ background: '#9BA685' }}>
          {webDecks.map((deck) => (
            <ProcessDeck
              key={deck.title}
              images={filesOf('web', deck.files)}
              title={deck.title}
              heading={deck.heading}
              lead={deck.lead}
              lines={deck.lines}
              href={deck.href}
              linkLabel={deck.linkLabel}
              onOpen={onOpen}
            />
          ))}
        </div>
      ) : id === 'traditional-artwork' ? (
        <section className="gallery-wrap" style={{ background: '#9BA685' }}>
          <div className="caption">
            {traditionalArtwork.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <WorkGallery images={images} onOpen={onOpen} />
        </section>
      ) : id === 'orders' ? (
        <section className="gallery-wrap" style={{ background: '#9BA685' }}>
          {orderBlocks.map((block) => {
            const sources = filesOf('orders', block.files)
            return (
              <article key={block.title} className="order-block">
                <div className="caption">
                  <h2>{block.title}</h2>
                  {block.name && <p className="caption-name">{block.name}</p>}
                  {block.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className={block.layout === 'stack' ? 'order-stack' : 'order-row'}>
                  {sources.map((src, index) => (
                    <button
                      key={src}
                      className="frame"
                      type="button"
                      aria-label={`View work ${index + 1}`}
                      onClick={() => onOpen(sources, index)}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              </article>
            )
          })}
        </section>
      ) : (
        images.length > 0 && (
          <section className="gallery-wrap" style={{ background: '#9BA685' }}>
            <WorkGallery images={images} onOpen={onOpen} />
          </section>
        )
      )}
      <Ask go={go} />
      <OtherCards current={id} go={go} />
      <div className="page-foot">
        <FooterLinks />
      </div>
    </div>
  )
}

function AboutView({
  go,
  onOpen,
}: {
  go: (hash: string) => void
  onOpen: (sources: string[], index: number) => void
}) {
  return (
    <div style={{ background: '#9BA685' }}>
      <section className="cover">
        <img className="cover-photo" src="./about/portrait.jpg" alt="Erik Sabin" />
        <div className="cover-card">
          <p className="kicker">About</p>
          <h1>Erik Sabin</h1>
          <p className="role-line">Web designer, computer graphic designer</p>
          <p>I'm Erik Sabin, I am 30 years old. Originally from Estonia.</p>
          <p>I graduated from Eesti Ettevõtluskõrgkool Mainor.</p>
          <p>I'm study web design.</p>
        </div>
      </section>
      <div className="blocks">
        <section className="block">
          <div className="block-copy">
            <h2>Education</h2>
            <ol className="timeline">
              {education.map((item) => (
                <li key={item.years + item.place}>
                  <span className="years">{item.years}</span>
                  <span>
                    <strong>{item.place}</strong>
                    <span className="note">{item.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="block-visual">
            <Shots items={diplomas} onOpen={onOpen} />
          </div>
        </section>
        <section className="block is-flip">
          <div className="block-copy">
            <h2>Skills</h2>
            <ul className="skills">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
          <div className="block-visual">
            <h2>Participation in competitions</h2>
            <Shots items={competitions} onOpen={onOpen} />
          </div>
        </section>
      </div>
      <div style={{ background: '#9BA685' }}>
        <Ask go={go} />
        <OtherCards go={go} />
        <div className="page-foot">
          <FooterLinks />
        </div>
      </div>
    </div>
  )
}

function ContactView({ go }: { go: (hash: string) => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [ready, setReady] = useState(false)
  return (
    <div style={{ background: '#EBEBD8' }}>
      <div className="contact-grid">
        <div className="contact-copy">
          <p className="kicker">Contact</p>
          <h1>Let’s work together.</h1>
          <p className="lead">For a commission, a collaboration, or a question about the work.</p>
          <a className="contact-mail" href="mailto:krokoba4ka@gmail.com">
            krokoba4ka@gmail.com
          </a>
          <div className="contact-links">
            <a href="https://www.facebook.com/roy.krontju/" target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href="https://www.linkedin.com/in/erik-sabin-990b0312b/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.behance.net/erik_sabin" target="_blank" rel="noreferrer">
              Behance
            </a>
          </div>
        </div>
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault()
            const subject = encodeURIComponent(`Portfolio message from ${name}`)
            const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
            window.location.href = `mailto:krokoba4ka@gmail.com?subject=${subject}&body=${body}`
            setReady(true)
          }}
        >
          <label className="field">
            <span>Your name</span>
            <input
              name="name"
              autoComplete="name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Your email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label className="field">
            <span>Your message</span>
            <textarea
              name="message"
              required
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          <button className="send" type="submit">
            Send message
          </button>
          {ready && <p className="form-note">The message is ready in your email app. Send it from there.</p>}
        </form>
      </div>
      <OtherCards go={go} />
      <div className="page-foot">
        <FooterLinks />
      </div>
    </div>
  )
}

function IntroFilm({ onDone }: { onDone: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const phraseRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const countRef = useRef<HTMLDivElement>(null)
  const finishRef = useRef<() => void>(() => {})
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    let finished = false
    let raf = 0
    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      const root = rootRef.current
      if (!root) {
        onDoneRef.current()
        return
      }
      root.style.transition = 'opacity .8s ease'
      root.style.opacity = '0'
      window.setTimeout(() => onDoneRef.current(), reduceMotion ? 0 : 800)
    }
    finishRef.current = finish
    const windows: [number, number][] = [
      [0.4, 3],
      [3.4, 6.2],
      [6.6, 9.4],
    ]
    let shown = -2
    let leaving = false
    const paint = (index: number, leave: boolean) => {
      const el = phraseRef.current
      if (!el) return
      if (index < 0) {
        el.replaceChildren()
        el.classList.remove('is-leaving')
        return
      }
      if (leave) {
        el.classList.add('is-leaving')
        return
      }
      el.classList.remove('is-leaving')
      el.replaceChildren()
      phrases[index].split(/(\s+)/).forEach((part, indexPart) => {
        if (!part.trim()) {
          el.append(part)
          return
        }
        const word = document.createElement('span')
        word.className = 'intro-word'
        word.style.animationDelay = `${indexPart * 0.04}s`
        word.textContent = part
        el.append(word, ' ')
      })
    }
    const start = performance.now()
    const tick = (now: number) => {
      const t = (now - start) / 1000
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.min(1, t / 10)})`
      if (countRef.current) {
        countRef.current.textContent = `00:${String(Math.max(0, Math.ceil(10 - t))).padStart(2, '0')}`
      }
      let index = -1
      windows.forEach(([from, to], phrase) => {
        if (t >= from && t < to + 0.4) index = phrase
      })
      const leave = index >= 0 && t >= windows[index][1]
      if (index !== shown) paint(index, false)
      else if (leave !== leaving) paint(index, leave)
      shown = index
      leaving = leave
      if (t >= 10) finish()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="intro" ref={rootRef}>
      <img className="intro-still" src="./hero-crocodile.jpg" alt="" />
      <div className="intro-progress" ref={barRef} />
      <div className="intro-phrase" ref={phraseRef} />
      <div className="intro-foot">
        <div className="count" ref={countRef}>
          00:10
        </div>
        <button className="skip" type="button" onClick={() => finishRef.current()}>
          Skip →
        </button>
      </div>
    </div>
  )
}

type Engine = {
  beginMorph: (id: string, done: () => void) => void
  beginReverse: (id: string) => void
  fadeIn: () => void
  prepareIntro: () => void
  entrance: () => void
  goto: (index: number) => void
  step: (direction: number) => void
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => parseRoute())
  const [leaving, setLeaving] = useState(false)
  const [active, setActive] = useState(0)
  const [menu, setMenu] = useState(false)
  const [preview, setPreview] = useState(0)
  const [intro, setIntro] = useState(() => !reduceMotion && parseRoute().kind === 'home')
  const [viewer, setViewer] = useState<{ images: string[]; index: number } | null>(null)

  const screenRef = useRef(screen)
  const introFlag = useRef(intro)
  const activeRef = useRef(0)
  const menuRef = useRef<HTMLDivElement>(null)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const pageRef = useRef<HTMLDivElement>(null)
  const apiRef = useRef<Engine | null>(null)
  const intent = useRef<'fade' | 'morph' | 'reverse'>('fade')
  const timer = useRef(0)
  const pendingIntro = useRef(false)
  const flags = useRef({ home: true, menu: false, intro: false })

  screenRef.current = screen
  introFlag.current = intro
  flags.current = {
    home: screen.kind === 'home' && !leaving,
    menu,
    intro,
  }

  const go = (hash: string, how: 'fade' | 'morph' | 'reverse' = 'fade') => {
    intent.current = how
    const next = hash || '#/'
    const current = window.location.hash || '#/'
    if (current === next || (next === '#/' && (current === '#' || current === ''))) apply(parseRoute(), how)
    else window.location.hash = next
  }

  const apply = (route: Route, how: 'fade' | 'morph' | 'reverse') => {
    window.clearTimeout(timer.current)
    setViewer(null)
    const current = screenRef.current
    if (route.kind === 'home') {
      if (current.kind === 'home') {
        setLeaving(false)
        if (pendingIntro.current) {
          pendingIntro.current = false
          apiRef.current?.prepareIntro()
          setIntro(true)
        }
        return
      }
      if (how === 'reverse' && current.kind === 'work') {
        apiRef.current?.beginReverse(current.id)
        setLeaving(true)
        timer.current = window.setTimeout(() => {
          setLeaving(false)
          setScreen({ kind: 'home' })
        }, reduceMotion ? 0 : 350)
        return
      }
      setLeaving(true)
      timer.current = window.setTimeout(
        () => {
          setLeaving(false)
          setScreen({ kind: 'home' })
          if (pendingIntro.current) {
            pendingIntro.current = false
            apiRef.current?.prepareIntro()
            setIntro(true)
          } else apiRef.current?.fadeIn()
        },
        reduceMotion ? 0 : 450,
      )
      return
    }
    const next: Screen = { ...route, enter: how === 'morph' ? 'morph' : 'fade' }
    if (current.kind === 'home' || how === 'morph') {
      setLeaving(false)
      setScreen(next)
      return
    }
    setLeaving(true)
    timer.current = window.setTimeout(
      () => {
        setLeaving(false)
        setScreen(next)
      },
      reduceMotion ? 0 : 600,
    )
  }

  useEffect(() => {
    const onHash = () => {
      const how = intent.current
      intent.current = 'fade'
      apply(parseRoute(), how)
    }
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.clearTimeout(timer.current)
    }
    // apply reads refs and setState; binding it once keeps the listener stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('is-home', screen.kind === 'home')
    document.documentElement.classList.toggle('is-intro', intro)
    document.documentElement.classList.toggle('is-menu', menu)
    if (screen.kind !== 'home') {
      const color = screen.kind === 'about' ? '#9BA685' : '#EBEBD8'
      document.body.style.background = color
      document.documentElement.style.setProperty('--pbg', color)
    }
  }, [screen, intro, menu])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const show = screen.kind === 'home' || leaving
    stage.style.visibility = show ? 'visible' : 'hidden'
    stage.style.pointerEvents = screen.kind === 'home' && !leaving && !intro ? 'auto' : 'none'
  }, [screen, leaving, intro])

  useLayoutEffect(() => {
    const stage = stageRef.current
    if (!(stage instanceof HTMLDivElement) || slides.length === 0) return
    const root = document.documentElement
    const slideMotion = { goto: 0, smooth: 0 }
    const morph = { rc: 0 }
    const fade = { alpha: introFlag.current ? 0 : 1 }
    let trans = false
    let int = 0
    let alive = true
    let raf = 0
    let wheelTimer = 0
    let last = performance.now()
    const auto = { from: Number.POSITIVE_INFINITY }
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const drag = { on: false, x: 0, y: 0, lastY: 0, lastT: 0, startSmooth: 0 }
    let velocity = 0
    const mds = slides.map((slide) => slide.objects.map(() => ({ x: 0, y: 0 })))
    let shown = hexRgb(slides[0].page)
    const color = {
      from: shown,
      to: shown,
      t: 1,
      dur: 1,
      ease: 'linear' as 'linear' | 'quint',
    }
    let placed: {
      w: number
      h: number
      pcx: number
      pcy: number
      phx: number
      phy: number
      sp: number
      back: boolean
    }[][] = []
    let layout = measure()

    const tabs = stage.parentElement?.querySelector('.tabs') as HTMLElement | null
    const bar = stage.parentElement?.querySelector('.bar') as HTMLElement | null
    const progress = bar?.querySelector('i') as HTMLElement | null
    const discover = stage.parentElement?.querySelector('.discover') as HTMLElement | null
    const bg = stage.querySelector('.stage-bg') as HTMLElement
    const card = stage.querySelector('.stage-card') as HTMLElement

    function measure() {
      const W = window.innerWidth
      const H = window.innerHeight
      const phone = W <= 820 && H >= W
      const tablet = phone && W >= 600
      const short = !phone && W > H && H <= 540
      const u = phone ? W / 390 : short ? W / 1000 : W / 1440
      root.style.setProperty('--u', `${u}px`)
      root.style.setProperty('--vh', `${H / 100}px`)
      root.classList.toggle('is-phone', phone)
      root.classList.toggle('is-tablet', tablet)
      root.classList.toggle('is-short', short)
      const fsBase = phone ? 0.13125 * W : Math.round(Math.min(0.099 * W, 0.19 * H))
      const fs = phone ? fsBase : Math.min(fsBase, (W * 0.62) / (11 * 0.56))
      const coeffWidth = phone ? 1.5 : 1
      const cardW = phone ? 0.78 * W : 0.36 * W
      const cardH = phone ? 1.2675 * cardW : 0.64 * H
      const cardX = phone ? 0.11 * W : (W - cardW) / 2
      const dcx = phone ? 0 : 0.1 * W
      const dcy = phone ? -0.1 * H : 0
      root.style.setProperty('--card-w', `${cardW}px`)
      root.style.setProperty('--card-h', `${cardH}px`)
      root.style.setProperty('--card-x', `${cardX}px`)
      root.style.setProperty('--fs', `${fs}px`)
      placed = slides.map((slide, slideIndex) =>
        slide.objects.map((object, objectIndex) => {
          const image = stage?.querySelector<HTMLImageElement>(
            `.obj[data-slide="${slideIndex}"][data-k="${objectIndex}"] img`,
          )
          const ratio =
            image && image.naturalWidth > 0 && image.naturalHeight > 0
              ? image.naturalWidth / image.naturalHeight
              : 0.8
          const wide = ratio > 1.15
          const figma = slide.id === 'figma'
          const scale = figma ? 2.45 : wide ? 1.65 : slide.id === 'orders' ? 1.48 : 1.3
          let w = ((cardW * object.w) / 100) * scale
          const dx = phone ? object.m[0] : 20 + 0.76 * object.d[0]
          const x = (dx / 100) * W
          let anchor = x
          if (!phone && figma) {
            const titleCenter = 0.56 * W
            const titleHalf = Math.max(...slide.lines.map((line) => line.length)) * fs * 0.28
            if (object.d[1] >= 22 && object.d[0] < 40) anchor = Math.max(28, x - 0.08 * W)
            const room =
              object.d[1] < 22
                ? titleCenter + titleHalf - anchor
                : object.d[0] > 50
                  ? W - 108 - anchor
                  : titleCenter - titleHalf - 18 - anchor
            w = Math.min(w, Math.max(160, room))
          } else if (!phone && object.d[0] > 50) {
            w = Math.min(w, Math.max(120, W - 112 - x))
          }
          const h = wide ? w / ratio : w * 1.25
          const pcx = cardX + (object.l / 100) * cardW
          const pcy = (object.t / 100) * cardH
          let hy = (object.d[1] / 100) * H
          if (phone) {
            const titleTop = H / 2 - 1.36 * fs - 0.04 * H
            const dockTop = H * 0.68
            hy = object.back
              ? Math.min(hy, titleTop - h * 0.85)
              : Math.min(Math.max(hy, titleTop + fs), dockTop - h - 12)
          }
          return {
            w,
            h,
            pcx,
            pcy,
            phx: anchor - pcx,
            phy: hy - pcy,
            sp: object.sp,
            back: Boolean(object.back),
          }
        }),
      )
      stage?.querySelectorAll<HTMLElement>('.obj').forEach((element) => {
        const i = Number(element.dataset.slide)
        const k = Number(element.dataset.k)
        const box = placed[i]?.[k]
        if (!box) return
        element.style.width = `${box.w}px`
        element.style.height = `${box.h}px`
      })
      stage?.querySelectorAll<HTMLElement>('.stage-title').forEach((element) => {
        element.style.fontSize = `${fs}px`
      })
      return { W, H, phone, fs, coeffWidth, cardW, cardH, cardX, dcx, dcy }
    }

    function paintBar(index: number) {
      const tab = tabs?.querySelectorAll<HTMLElement>('.tab')[index]
      if (!bar || !tab) return
      const y = tab.offsetTop
      const scaleY = tab.offsetHeight / 100
      const api = gsap()
      if (!api || reduceMotion) {
        bar.style.transform = `translateY(${y}px) scaleY(${scaleY})`
        return
      }
      api.to(bar, { y, scaleY, duration: 0.6, ease: 'quint.inOut', overwrite: true })
    }

    function arm(delay = 0) {
      auto.from = performance.now() + delay
      if (progress) progress.style.transform = 'scaleY(0)'
    }

    function onChange(index: number) {
      int = index
      activeRef.current = index
      if (alive) setActive(index)
      color.from = shown
      color.to = hexRgb(slides[index].page)
      color.t = 0
      color.dur = trans ? 2.5 : 1
      color.ease = trans ? 'quint' : 'linear'
      paintBar(index)
      arm(reduceMotion ? 0 : 1000)
    }

    function finishSlide() {
      trans = false
      slideMotion.smooth = real(slideMotion.smooth)
      slideMotion.goto = real(slideMotion.goto)
    }

    function gotoIdx(target: number) {
      if (morph.rc > 0.02) return
      gsap()?.killTweensOf(slideMotion)
      slideMotion.smooth = real(slideMotion.smooth)
      slideMotion.goto = real(slideMotion.goto)
      let dest = real(target)
      if (dest - slideMotion.goto > N / 2) dest -= N
      if (slideMotion.goto - dest > N / 2) dest += N
      trans = true
      const index = real(target)
      if (index !== int) onChange(index)
      else arm(reduceMotion ? 0 : 1000)
      tween(slideMotion, {
        goto: dest,
        duration: 2.5,
        ease: 'power4.inOut',
        overwrite: true,
        onComplete: finishSlide,
      })
    }

    layout = measure()
    stage.querySelectorAll('img').forEach((img) => {
      if (!(img instanceof HTMLImageElement) || (img.complete && img.naturalWidth > 0)) return
      img.addEventListener(
        'load',
        () => {
          if (alive) layout = measure()
        },
        { once: true },
      )
    })
    paintBar(0)
    if (!introFlag.current && parseRoute().kind === 'home') {
      fade.alpha = 1
      arm(reduceMotion ? 0 : 800)
    }

    const frame = (now: number) => {
      const dt = Math.min(40, now - last)
      last = now
      layout = layout.W ? layout : measure()
      if (trans) slideMotion.smooth = slideMotion.goto
      else {
        const k = drag.on ? 0.1 : 0.05
        const diff = slideMotion.goto - slideMotion.smooth
        if (Math.abs(diff) < 1e-5) slideMotion.smooth = slideMotion.goto
        else slideMotion.smooth += diff * k
        const next = real(Math.round(slideMotion.smooth))
        if (next !== int) onChange(next)
      }
      color.t = Math.min(1, color.t + dt / (color.dur * 1000))
      const eased = color.ease === 'quint' ? quint(color.t) : color.t
      shown = color.from.map((channel, index) => channel + (color.to[index] - channel) * eased) as [
        number,
        number,
        number,
      ]
      const shownCss = mix(shown, shown, 0)
      if (bg) bg.style.background = shownCss
      if (flags.current.home) {
        root.style.setProperty('--pbg', shownCss)
        document.body.style.background = shownCss
      }
      const { W, H, phone, fs, coeffWidth, cardW, cardH, cardX, dcx, dcy } = layout
      const rc = morph.rc
      const r = 1 - rc
      const sx = (W * r + cardW * rc) / W
      const sy = (H * r + cardH * rc) / H
      if (card) {
        card.style.transform = `translate3d(${cardX * rc}px,0,0) scale(${sx},${sy})`
        card.style.opacity = rc > 0.001 ? '1' : '0'
        card.style.background = mix(shown, hexRgb(slides[int].card), rc)
      }
      const smooth = real(slideMotion.smooth)
      const objects = stage.querySelectorAll<HTMLElement>('.obj')
      objects.forEach((element) => {
        const i = Number(element.dataset.slide)
        const k = Number(element.dataset.k)
        const box = placed[i]?.[k]
        if (!box) return
        let n = i - smooth
        if (n > N / 2) n -= N
        if (n < -N / 2) n += N
        const visible = n > -1 && n < 1
        const dy = n * H * coeffWidth
        const ratioObj = box.back ? 0.005 + (0.005 * k) / 2 : 0.02 + (0.03 * k) / 2
        const mr = 0.05 + 0.95 * rc
        const mouseX = -(pointer.x - W / 2) * r
        const mouseY = -(pointer.y - H / 2) * r
        const md = mds[i][k]
        md.x += (mouseX * ratioObj - md.x) * mr
        md.y += (mouseY * ratioObj - md.y) * mr
        const x = box.pcx + box.phx * r + md.x
        const y = box.pcy + dy * box.sp + box.phy * r + md.y
        element.style.transform = `translate3d(${x}px,${y}px,0)`
        const edge = Math.min(1, Math.max(0, (1 - Math.abs(n)) / 0.2))
        element.style.opacity = String(visible ? edge : 0)
        element.style.visibility = visible ? 'visible' : 'hidden'
        const shade = element.querySelector('.shade') as HTMLElement | null
        if (shade) {
          shade.style.height = `${0.11 * box.w}px`
          shade.style.top = `${box.h * 1.02 + 0.05 * H * r}px`
          shade.style.opacity = String(fade.alpha * (0.55 + 0.45 * r) * (box.back ? 0.6 : 1) * edge)
        }
      })
      stage.querySelectorAll<HTMLElement>('.stage-title').forEach((element, i) => {
        let n = i - smooth
        if (n > N / 2) n -= N
        if (n < -N / 2) n += N
        const dy = n * H * coeffWidth
        const lines = slides[i]?.lines.length ?? 1
        const y = H / 2 - (lines * fs * 1.02) / 2 - (phone ? 0.04 * H : 0) + rc * dcy + dy
        const x = phone ? W / 2 : 0.56 * W + rc * dcx
        const edge = Math.min(1, Math.max(0, (1 - Math.abs(n)) / 0.2))
        element.style.transform = `translate3d(${x}px, ${y}px, 0) translateX(-50%)`
        element.style.opacity = String(r * fade.alpha * edge)
      })
      const ui = Math.max(0, r) ** 3 * fade.alpha
      const events = ui > 0.35 ? 'auto' : 'none'
      if (tabs) {
        tabs.style.opacity = String(ui)
        tabs.style.pointerEvents = events
      }
      if (discover) {
        discover.style.opacity = String(ui)
        discover.style.pointerEvents = events
      }
      const paused = drag.on || flags.current.menu || flags.current.intro || !flags.current.home || trans
      if (paused) {
        if (Number.isFinite(auto.from)) auto.from += dt
      } else if (Number.isFinite(auto.from) && progress) {
        const t = (now - auto.from) / 5000
        progress.style.transform = `scaleY(${Math.max(0, Math.min(1, t))})`
        if (t >= 1) {
          auto.from = Number.POSITIVE_INFINITY
          gotoIdx(int + 1)
        }
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const onResize = () => {
      layout = measure()
      pointer.x = window.innerWidth / 2
      pointer.y = window.innerHeight / 2
    }

    const onDown = (event: PointerEvent) => {
      if (trans || morph.rc > 0.02 || !flags.current.home || flags.current.menu || flags.current.intro) return
      if (event.button !== 0) return
      drag.on = true
      drag.x = event.clientX
      drag.y = event.clientY
      drag.lastY = event.clientY
      drag.lastT = performance.now()
      drag.startSmooth = slideMotion.smooth
      velocity = 0
      root.classList.add('is-grabbing')
    }
    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX
      pointer.y = event.clientY
      if (!drag.on) return
      const Vy = layout.H * layout.coeffWidth
      const pan = -(event.clientY - drag.y) / Vy
      slideMotion.goto = drag.startSmooth + pan
      const now = performance.now()
      const dt = now - drag.lastT || 16
      const instant = -(event.clientY - drag.lastY) / dt / Vy
      velocity = velocity * 0.6 + instant * 0.4
      drag.lastY = event.clientY
      drag.lastT = now
    }
    const onUp = () => {
      if (!drag.on) return
      drag.on = false
      root.classList.remove('is-grabbing')
      const pan = slideMotion.goto - drag.startSmooth
      let n = Math.round(slideMotion.goto + velocity * 140)
      if (real(n) === real(Math.round(drag.startSmooth)) && Math.abs(pan) > 0.3) {
        n = Math.round(drag.startSmooth) + (pan > 0 ? 1 : -1)
      }
      slideMotion.goto = n
    }
    const onWheel = (event: WheelEvent) => {
      if (!flags.current.home || flags.current.menu || flags.current.intro || morph.rc > 0.02 || trans) return
      event.preventDefault()
      const useX = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      const raw = (useX ? -event.deltaX : -event.deltaY) * 0.5
      slideMotion.goto -= raw / (3 * window.innerWidth)
      window.clearTimeout(wheelTimer)
      wheelTimer = window.setTimeout(() => {
        if (!trans) slideMotion.goto = Math.round(slideMotion.goto)
      }, 50)
    }

    stage.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('resize', onResize)

    const api: Engine = {
      beginMorph(id, done) {
        const index = slides.findIndex((slide) => slide.id === id)
        if (index < 0) {
          done()
          return
        }
        gsap()?.killTweensOf(slideMotion)
        gsap()?.killTweensOf(morph)
        slideMotion.smooth = real(slideMotion.smooth)
        slideMotion.goto = real(slideMotion.goto)
        let dest = index
        if (dest - slideMotion.goto > N / 2) dest -= N
        if (slideMotion.goto - dest > N / 2) dest += N
        trans = true
        if (int !== index) onChange(index)
        auto.from = Number.POSITIVE_INFINITY
        let pending = 2
        const step = () => {
          pending -= 1
          if (pending > 0) return
          finishSlide()
          done()
        }
        tween(morph, { rc: 1, duration: 1.5, ease: 'expo.inOut', overwrite: true, onComplete: step })
        tween(slideMotion, { goto: dest, duration: 1.5, ease: 'expo.inOut', overwrite: true, onComplete: step })
      },
      beginReverse(id) {
        const index = Math.max(0, slides.findIndex((slide) => slide.id === id))
        gsap()?.killTweensOf(slideMotion)
        gsap()?.killTweensOf(morph)
        trans = false
        slideMotion.goto = index
        slideMotion.smooth = index
        int = index
        activeRef.current = index
        setActive(index)
        morph.rc = 1
        fade.alpha = 1
        shown = hexRgb(slides[index].page)
        color.from = shown
        color.to = shown
        color.t = 1
        auto.from = Number.POSITIVE_INFINITY
        tween(morph, {
          rc: 0,
          duration: 1.5,
          ease: 'power4.inOut',
          overwrite: true,
          onComplete: () => arm(0),
        })
      },
      fadeIn() {
        morph.rc = 0
        fade.alpha = 0
        tween(fade, { alpha: 1, duration: 1.5, ease: 'none', overwrite: true, onComplete: () => arm(0) })
      },
      prepareIntro() {
        gsap()?.killTweensOf(fade)
        fade.alpha = 0
        morph.rc = 0
        auto.from = Number.POSITIVE_INFINITY
      },
      entrance() {
        gsap()?.killTweensOf(slideMotion)
        gsap()?.killTweensOf(fade)
        slideMotion.smooth = int - 0.45
        slideMotion.goto = int - 0.45
        trans = true
        fade.alpha = 0
        tween(slideMotion, {
          goto: int,
          duration: 2,
          ease: 'power3.out',
          overwrite: true,
          onComplete: finishSlide,
        })
        tween(fade, { alpha: 1, duration: 1.1, ease: 'none', overwrite: true, onComplete: () => arm(0) })
      },
      goto: gotoIdx,
      step(direction) {
        if (trans || morph.rc > 0.02) return
        gotoIdx(int + direction)
      },
    }
    apiRef.current = api

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      window.clearTimeout(wheelTimer)
      stage.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('resize', onResize)
      gsap()?.killTweensOf(slideMotion)
      gsap()?.killTweensOf(morph)
      gsap()?.killTweensOf(fade)
      apiRef.current = null
    }
  }, [])

  useEffect(() => {
    const page = pageRef.current
    if (!page) return
    const onScroll = () => {
      document.documentElement.classList.toggle('is-scrolled', page.scrollTop > 40)
      const limit = window.innerHeight * 0.88
      page.querySelectorAll<HTMLElement>('.reveal').forEach((element) => {
        if (element.getBoundingClientRect().top < limit) element.classList.add('is-in')
      })
      page.querySelectorAll<HTMLElement>('[data-parallax]').forEach((element) => {
        const speed = Number(element.dataset.parallax || 1)
        const rect = element.getBoundingClientRect()
        const delta = rect.top + rect.height / 2 - window.innerHeight / 2
        element.style.transform = `translateY(${-delta * (speed - 1)}px)`
      })
    }
    page.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    onScroll()
    return () => {
      page.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      document.documentElement.classList.remove('is-scrolled')
    }
  }, [screen, leaving])

  useEffect(() => {
    if (screen.kind !== 'work' || reduceMotion) return
    const page = pageRef.current
    if (!page) return
    const floats = [...page.querySelectorAll<HTMLElement>('.hero .float')]
    if (!floats.length) return
    let px = window.innerWidth / 2
    let py = window.innerHeight / 2
    const shift = floats.map(() => ({ x: 0, y: 0 }))
    let frame = 0
    const onMove = (event: PointerEvent) => {
      px = event.clientX
      py = event.clientY
    }
    const tick = () => {
      const mouseX = -(px - window.innerWidth / 2)
      const mouseY = -(py - window.innerHeight / 2)
      floats.forEach((element, index) => {
        const ratio = element.classList.contains('is-back') ? 0.008 : 0.02 + index * 0.012
        const aimX = Math.max(-42, Math.min(42, mouseX * ratio))
        const aimY = Math.max(-42, Math.min(42, mouseY * ratio))
        const point = shift[index]
        point.x += (aimX - point.x) * 0.05
        point.y += (aimY - point.y) * 0.05
        element.style.transform = `translate3d(${point.x.toFixed(2)}px, ${point.y.toFixed(2)}px, 0)`
      })
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove)
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      floats.forEach((element) => {
        element.style.transform = ''
      })
    }
  }, [screen])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (event.key === 'Escape') {
        setMenu(false)
        setViewer(null)
        return
      }
      if (viewer) {
        if (event.key === 'ArrowRight') {
          setViewer((current) =>
            current ? { ...current, index: (current.index + 1) % current.images.length } : current,
          )
        }
        if (event.key === 'ArrowLeft') {
          setViewer((current) =>
            current
              ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length }
              : current,
          )
        }
        return
      }
      if (menu || intro || screen.kind !== 'home') return
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') apiRef.current?.step(1)
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') apiRef.current?.step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [viewer, menu, intro, screen.kind])

  useLayoutEffect(() => {
    const el = menuRef.current
    const burger = burgerRef.current
    if (!el || !burger || !menu) return
    const box = burger.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    const api = gsap()
    if (!api || reduceMotion) {
      el.style.clipPath = 'none'
      return
    }
    api.set(el, { clipPath: `circle(0px at ${x}px ${y}px)` })
    api.to(el, {
      clipPath: `circle(${radius}px at ${x}px ${y}px)`,
      duration: 1,
      ease: 'expo.inOut',
      overwrite: true,
    })
    return () => api.killTweensOf(el)
  }, [menu])

  const closeMenu = (after?: () => void) => {
    const el = menuRef.current
    const burger = burgerRef.current
    if (!menu || !el || !burger) {
      setMenu(false)
      after?.()
      return
    }
    const box = burger.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const api = gsap()
    const done = () => {
      setMenu(false)
      after?.()
    }
    if (!api || reduceMotion) {
      done()
      return
    }
    api.to(el, {
      clipPath: `circle(0px at ${x}px ${y}px)`,
      duration: 0.8,
      ease: 'expo.inOut',
      overwrite: true,
      onComplete: done,
    })
  }

  const openMenu = () => {
    const current =
      screen.kind === 'work' ? Math.max(0, slides.findIndex((slide) => slide.id === screen.id)) : active
    setPreview(current < 0 ? 0 : current)
    setMenu(true)
  }

  const replay = () => {
    if (reduceMotion) {
      if (screen.kind !== 'home') go('#/')
      return
    }
    if (screen.kind !== 'home') {
      pendingIntro.current = true
      go('#/')
      return
    }
    apiRef.current?.prepareIntro()
    setIntro(true)
  }

  const onLogo = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    const follow = () => {
      if (screen.kind === 'home') return
      if (screen.kind === 'work' && slides.some((slide) => slide.id === screen.id)) {
        const top = pageRef.current?.scrollTop ?? 0
        if (top < window.innerHeight * 0.3) {
          go('#/', 'reverse')
          return
        }
      }
      go('#/')
    }
    if (menu) closeMenu(follow)
    else follow()
  }

  const pageKey = screen.kind === 'work' ? screen.id : screen.kind
  const discoverId = slides[active]?.id ?? slides[0]?.id

  return (
    <div className="app">
      <div className="topbar" />
      <a className="logo" href="#/" onClick={onLogo}>
        <span>
          <span className="word">
            Erik
            <br />
            Sabin
          </span>
          <span className="role">Web designer, computer graphic designer</span>
        </span>
      </a>
      <button
        ref={burgerRef}
        className={menu ? 'burger is-open' : 'burger'}
        type="button"
        aria-label={menu ? 'Close menu' : 'Open menu'}
        aria-expanded={menu}
        onClick={() => (menu ? closeMenu() : openMenu())}
      >
        <span className="burger-bg" />
        <span className="burger-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <footer className="chrome-foot">
        <FooterLinks onReplay={replay} />
      </footer>

      <div className="stage" ref={stageRef}>
        <div className="stage-bg" />
        <div className="stage-card" />
        {slides.map((slide, index) =>
          slide.objects.map((object, objectIndex) => (
            <div
              key={`${slide.id}-${object.l}`}
              className={object.back ? 'obj is-back' : 'obj is-front'}
              data-slide={index}
              data-k={objectIndex}
            >
              <i className="shade" />
              <img src={object.src} alt="" draggable={false} />
            </div>
          )),
        )}
        {slides.map((slide) => (
          <h2 className="stage-title" key={slide.id}>
            {slide.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        ))}
      </div>

      <div className="dock">
        <nav className="tabs" aria-label="Works">
          <div className="bar">
            <i />
          </div>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={index === active ? 'tab is-on' : 'tab'}
              type="button"
              onClick={() => apiRef.current?.goto(index)}
            >
              <span className="tab-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="tab-name">{slide.tab}</span>
            </button>
          ))}
        </nav>
        {discoverId && (
          <a
            className="discover"
            href={`#/${discoverId}`}
            onClick={(event) => {
              event.preventDefault()
              apiRef.current?.beginMorph(discoverId, () => go(`#/${discoverId}`, 'morph'))
            }}
          >
            Discover
            <Arrow />
          </a>
        )}
      </div>

      {screen.kind !== 'home' && (
        <div
          className={`page${leaving ? ' is-leaving' : ''}${!leaving && screen.enter === 'fade' ? ' is-fade' : ''}${!leaving && screen.enter === 'morph' ? ' is-morph' : ''}`}
          ref={pageRef}
          key={pageKey}
        >
          {screen.kind === 'work' ? (
            <WorkView
              id={screen.id}
              enter={screen.enter ?? 'fade'}
              go={go}
              onOpen={(images, index) => setViewer({ images, index })}
            />
          ) : screen.kind === 'about' ? (
            <AboutView go={go} onOpen={(images, index) => setViewer({ images, index })} />
          ) : (
            <ContactView go={go} />
          )}
        </div>
      )}

      <div className={menu ? 'menu is-open' : 'menu'} ref={menuRef} aria-hidden={!menu}>
        <div className="menu-preview" aria-hidden="true">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={index === preview ? 'preview is-on' : 'preview'}
              style={{ background: slide.card }}
            >
              {slide.objects.map((object) => (
                <img
                  key={`${object.l}-${object.src}`}
                  src={object.src}
                  alt=""
                  style={{ left: `${object.l}%`, top: `${object.t}%`, width: `${object.w}%` }}
                />
              ))}
            </div>
          ))}
        </div>
        <nav className="menu-links" aria-label="Menu">
          {[
            ['#/', '01', 'Works'],
            ['#/about', '02', 'About'],
            ['#/contact', '03', 'Contact'],
          ].map(([hash, number, name], index) => (
            <a
              key={hash}
              className="rise"
              style={{ ['--d' as string]: index }}
              href={hash}
              onClick={(event) => {
                event.preventDefault()
                closeMenu(() => go(hash))
              }}
            >
              <span>{number}</span>
              {name}
            </a>
          ))}
        </nav>
        <div className="menu-items">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              className={
                (screen.kind === 'work' && screen.id === slide.id) || index === preview ? 'row is-on' : 'row'
              }
              type="button"
              onMouseEnter={() => setPreview(index)}
              onFocus={() => setPreview(index)}
              onClick={() => closeMenu(() => go(`#/${slide.id}`))}
            >
              <span className="thumb" style={{ background: slide.card }}>
                {(slide.objects[1]?.src ?? slide.objects[0]?.src) && (
                  <img src={slide.objects[1]?.src ?? slide.objects[0].src} alt="" />
                )}
              </span>
              {slide.tab}
            </button>
          ))}
        </div>
      </div>

      {intro && (
        <IntroFilm
          onDone={() => {
            setIntro(false)
            apiRef.current?.entrance()
          }}
        />
      )}

      {viewer && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Work" onClick={() => setViewer(null)}>
          <button className="lightbox-close" type="button" onClick={() => setViewer(null)}>
            Close
          </button>
          {viewer.images.length > 1 && (
            <button
              className="lightbox-nav prev"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setViewer((current) =>
                  current
                    ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length }
                    : current,
                )
              }}
            >
              Prev
            </button>
          )}
          <img
            src={viewer.images[viewer.index]}
            alt=""
            onClick={(event) => event.stopPropagation()}
          />
          {viewer.images.length > 1 && (
            <button
              className="lightbox-nav next"
              type="button"
              onClick={(event) => {
                event.stopPropagation()
                setViewer((current) =>
                  current ? { ...current, index: (current.index + 1) % current.images.length } : current,
                )
              }}
            >
              Next
            </button>
          )}
        </div>
      )}
    </div>
  )
}
