import { Fragment, useId, useLayoutEffect, useRef, useState } from 'react'
import { history } from '../../data/about'
import { useLanguage } from '../../i18n/LanguageContext'
import Logo from '../ui/Logo'

// Frise chronologique « serpentin » (ordinateur) : 4 dates par ligne, la ligne
// fait demi-tour en bout de rangée. Mobile / tablette : liste verticale compacte.

const PER_ROW = 4

// Une couleur par date, dans l'ordre du serpentin
const COLORS = ['#CD1719', '#E04A1B', '#F07A12', '#FAB40E', '#D9B36C', '#B9A24A', '#8FA33F', '#5E9E3B', '#3A9437', '#2F8A6B', '#2B7A8C']

// Pictogrammes (traits, 24 × 24) pour chaque date
const ICONS = [
  'M5 21V4l7 3 7-3v11l-7 3-7-3', // 1947 · fondation (drapeau)
  'M4 6h16v12H4zM8 10h8M8 14h5', // 1952 · identité
  'M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0V4zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4', // 1961 · prix
  'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 14l-2 7 5-3 5 3-2-7', // 1962 · médaille
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', // 1970 · international
  'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', // 1986 · organisation
  'M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5zM18 19v2H6', // 1993 · archives
  'M13 2L4 14h7l-1 8 9-12h-7l1-8z', // 2007 · énergie
  'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', // 2018 · Dakar
  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 7.5 4 7 3 10l2 1v2l-2 1 1 3 2-.5L7.5 18 7 20l3 1 1-2h2l1 2 3-1-.5-2 1.5-1.5 2 .5 1-3-2-1z', // 2025 · ingénierie
  'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zm0-5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0-3a1 1 0 1 0 0-2 1 1 0 0 0 0 2z', // aujourd'hui
]

function Icon({ i, className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={ICONS[i] || ICONS[0]} />
    </svg>
  )
}

function Year({ h, pick, color, className, centered = false }) {
  const year = pick(h.year)
  const mark = year === '1947' ? 'parentMark' : year === '2018' ? 'africaMark' : null
  const label = <p className={className} style={{ color }}>{year}</p>
  if (!mark) return label
  return (
    <div className={`flex items-center gap-1.5 ${centered ? 'justify-center' : ''}`}>
      <Logo variant={mark} className="h-6 w-auto shrink-0 object-contain" />
      {label}
    </div>
  )
}

function Entry({ h, i, pick, align }) {
  const c = COLORS[i % COLORS.length]
  return (
    <div className={`flex h-full min-w-0 flex-col px-2 text-center ${align === 'bottom' ? 'justify-end pb-2' : 'justify-start pt-2'}`}>
      <Year h={h} pick={pick} color={c} className="font-display text-3xl font-extrabold leading-none" centered />
      <h3 className="mt-2 text-[15px] font-medium leading-snug text-ivory">{pick(h.title)}</h3>
      <p className="mt-2 text-[13px] leading-[1.5] text-ivory/75">{pick(h.text)}</p>
    </div>
  )
}

function DesktopSnake({ rows, pick }) {
  const rootRef = useRef(null)
  const [geometry, setGeometry] = useState(null)
  const gradientId = useId().replace(/[^a-zA-Z0-9_-]/g, '')

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const rect = root.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const points = Array.from(root.querySelectorAll('[data-snake-point]')).map((node) => {
        const box = node.getBoundingClientRect()
        return { x: box.left + box.width / 2 - rect.left, y: box.top + box.height / 2 - rect.top }
      })
      setGeometry({ width: rect.width, height: rect.height, points })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    root.querySelectorAll('[data-snake-row]').forEach((row) => observer.observe(row))
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [rows.length, pick])

  const segments = geometry ? geometry.points.slice(0, -1).map((a, i) => {
    const b = geometry.points[i + 1]
    let d = `M ${a.x} ${a.y} L ${b.x} ${b.y}`
    if (Math.abs(a.y - b.y) > 1) {
      const right = i % (PER_ROW * 2) === PER_ROW - 1
      const direction = right ? 1 : -1
      const outer = right ? geometry.width - 9 : 9
      const ovalRadiusY = (b.y - a.y) / 2
      // Use the full available side space, approaching a semicircle rather than a narrow ellipse.
      const ovalRadiusX = Math.max(1, Math.min(ovalRadiusY, Math.abs(a.x - outer) - 4, Math.abs(b.x - outer) - 4))
      const near = outer - direction * ovalRadiusX
      const sweep = right ? 1 : 0
      d = `M ${a.x} ${a.y} H ${near} A ${ovalRadiusX} ${ovalRadiusY} 0 0 ${sweep} ${near} ${b.y} H ${b.x}`
    }
    return { a, b, d, i }
  }) : []

  return (
    <div ref={rootRef} className="relative mx-auto hidden w-full max-w-[1240px] px-[76px] lg:block">
      {geometry && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${geometry.width} ${geometry.height}`}>
          <defs>
            {segments.map(({ a, b, i }) => (
              <linearGradient key={i} id={`${gradientId}-${i}`} gradientUnits="userSpaceOnUse" x1={a.x} y1={a.y} x2={b.x} y2={b.y}>
                <stop offset="0%" stopColor={COLORS[i % COLORS.length]} />
                <stop offset="100%" stopColor={COLORS[(i + 1) % COLORS.length]} />
              </linearGradient>
            ))}
          </defs>
          {segments.map(({ d, i }) => (
            <path key={i} d={d} fill="none" stroke={`url(#${gradientId}-${i})`} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </svg>
      )}
      <div className="relative flex flex-col gap-3">
        {rows.map((row, r) => {
          const reverse = r % 2 === 1
          return (
            <div key={r} data-snake-row className="grid grid-cols-4 grid-rows-[auto_56px_auto] gap-x-3">
              {row.map((h, k) => {
                const i = r * PER_ROW + k
                const col = reverse ? PER_ROW - 1 - k : k
                const up = col % 2 === 0
                const c = COLORS[i % COLORS.length]
                return (
                  <Fragment key={i}>
                    <div className="relative min-w-0" style={{ gridColumn: col + 1, gridRow: up ? 1 : 3 }}>
                      <Entry h={h} i={i} pick={pick} align={up ? 'bottom' : 'top'} />
                    </div>
                    <span data-snake-point className={`relative z-10 grid place-self-center place-items-center rounded-full bg-forest ${h.highlight ? 'h-14 w-14 ring-4 ring-brand-yellow/40' : 'h-11 w-11'}`} style={{ gridColumn: col + 1, gridRow: 2, border: `3px solid ${c}`, color: c }}>
                      <Icon i={i} className={h.highlight ? 'h-6 w-6' : 'h-5 w-5'} />
                    </span>
                  </Fragment>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function HistorySnake() {
  const { pick } = useLanguage()
  const rows = []
  for (let k = 0; k < history.length; k += PER_ROW) rows.push(history.slice(k, k + PER_ROW))

  return (
    <>
      <DesktopSnake rows={rows} pick={pick} />

      {/* ---------- Mobile / tablette : liste verticale ---------- */}
      <ol className="relative lg:hidden">
        <span aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-1 rounded-full bg-gradient-to-b from-brand-red via-brand-yellow to-brand-green" />
        {history.map((h, i) => {
          const c = COLORS[i % COLORS.length]
          return (
            <li key={i} className="relative flex gap-4 pb-7">
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest" style={{ border: `3px solid ${c}`, color: c }}>
                <Icon i={i} className="h-4 w-4" />
              </span>
              <div className={`pt-1 ${h.highlight ? 'rounded-xl bg-ink/50 p-3 ring-1 ring-brand-yellow/50' : ''}`}>
                <Year h={h} pick={pick} color={c} className="font-display text-2xl font-extrabold leading-none" />
                <h3 className="mt-1.5 text-[15px] font-medium text-ivory">{pick(h.title)}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-ivory/65">{pick(h.text)}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </>
  )
}
