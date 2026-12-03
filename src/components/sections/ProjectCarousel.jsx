import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import Media from '../ui/Media'

function cardStyle(offset, mobile) {
  const abs = Math.abs(offset)
  const sign = Math.sign(offset)
  const x = (mobile ? [0, 95, 180, 230] : [0, 108, 180, 230])[Math.min(abs, 3)] * sign
  const z = -abs * 160
  const rotate = -sign * Math.min(abs, 2) * 28
  const scale = abs === 0 ? 1 : 0.88 - (abs - 1) * 0.08
  return {
    transform: `translateX(calc(-50% + ${x}%)) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`,
    opacity: abs > 2 ? 0 : 1,
    zIndex: 10 - abs,
    pointerEvents: abs > 2 ? 'none' : 'auto',
  }
}

export default function ProjectCarousel({ items }) {
  const { t, pick, lang } = useLanguage()
  const [active, setActive] = useState(0)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 639px)').matches)
  const drag = useRef({ startX: 0, startY: 0, dragging: false, moved: false, card: null, pointerId: null })
  const total = items.length
  const go = useCallback((step) => setActive((i) => (i + step + total) % total), [total])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const update = () => setMobile(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const offsetOf = (i) => {
    let d = i - active
    if (d > total / 2) d -= total
    if (d < -total / 2) d += total
    return d
  }

  const onPointerDown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    // Détecte la carte réellement visible, même si le navigateur cible le conteneur 3D.
    let card = e.target.closest('[data-project-index]')
    const edgeControl = e.target.closest('[data-edge-control]')
    if (!card && !edgeControl) {
      const visible = [...e.currentTarget.querySelectorAll('[data-project-index]')]
        .filter((node) => Math.abs(Number(node.dataset.offset)) <= 2)
        .sort((a, b) => Math.abs(Number(a.dataset.offset)) - Math.abs(Number(b.dataset.offset)))
      card = visible.find((node) => {
        const r = node.getBoundingClientRect()
        return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
      })
    }
    drag.current = { startX: e.clientX, startY: e.clientY, dragging: true, moved: false,
      card: card ? Number(card.dataset.projectIndex) : null, pointerId: e.pointerId }
  }
  const onPointerUp = (e) => {
    const d = drag.current
    if (!d.dragging || d.pointerId !== e.pointerId) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    d.dragging = false
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      d.moved = true
      go(dx < 0 ? 1 : -1)
    } else if (Math.abs(dx) > 12 || Math.abs(dy) > 12) {
      d.moved = true
    } else if (d.card !== null && d.card !== active) {
      d.moved = true // Empêche le clic synthétique de sélectionner une seconde carte.
      setActive(d.card)
    }
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }
  useEffect(() => setActive(0), [total])
  if (!total) return null

  return (
    <div className="mt-14">
      <div
        role="region"
        aria-roledescription="carrousel"
        aria-label={lang === 'fr' ? 'Projets' : 'Projects'}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDownCapture={onPointerDown}
        onPointerUpCapture={onPointerUp}
        onPointerCancel={() => { drag.current.dragging = false; drag.current.moved = true }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') drag.current.dragging = false }}
        onClickCapture={(e) => {
          if (drag.current.moved) {
            e.preventDefault()
            e.stopPropagation()
            drag.current.moved = false
          }
        }}
        className="relative h-[540px] cursor-grab select-none overflow-hidden [perspective:1600px] active:cursor-grabbing sm:h-[580px]"
        style={{ touchAction: 'pan-y' }}
      >
        <ul className="absolute inset-0 [transform-style:preserve-3d]">
          {items.map((project, i) => {
            const offset = offsetOf(i)
            const isActive = offset === 0
            const meta = [project.year, project.status && t(`projects.status.${project.status}`)].filter(Boolean).join(' · ')
            return (
              <li
                key={project.slug}
                data-project-index={i}
                data-offset={offset}
                aria-hidden={!isActive}
                onClick={() => {
                  if (!isActive && !drag.current.moved) setActive(i)
                  drag.current.moved = false
                }}
                style={cardStyle(offset, mobile)}
                className={`absolute left-1/2 top-6 w-[min(64vw,280px)] transition-all duration-700 ease-[cubic-bezier(.2,.7,.2,1)] sm:w-[340px] ${isActive ? '' : 'cursor-pointer'}`}
              >
                <article
                  className={`relative overflow-hidden rounded-xl bg-ivory text-ink transition-shadow duration-700 ${
                    isActive ? 'shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-brand-yellow/40' : 'shadow-xl'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-xl bg-ink transition-opacity duration-700"
                    style={{ opacity: [0, 0.5, 0.75, 0.9][Math.min(Math.abs(offset), 3)] }}
                  />
                  {!isActive && (
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-label={project.name}
                      className="absolute inset-0 z-20 cursor-pointer rounded-xl bg-transparent"
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); setActive(i) }}
                    />
                  )}
                  <Media src={project.image} alt={project.name} className="pointer-events-none aspect-[4/3] w-full" />
                  <div className="p-6">
                    <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-brand-red">
                      {String(i + 1).padStart(2, '0')} — {pick(project.sector)}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl leading-tight">{project.name}</h3>
                    <p className="mt-1 text-xs text-ink/50">
                      {project.city}, {pick(project.country)}
                    </p>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70">{pick(project.summary)}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
                      <span className="font-serif text-base italic text-ink/60">{meta}</span>
                      <Link
                        to="/projets"
                        tabIndex={isActive ? 0 : -1}
                        onClick={(e) => { if (!isActive) { e.preventDefault(); setActive(i) } }}
                        className="text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:text-brand-red"
                      >
                        {lang === 'fr' ? 'Détails' : 'Details'} →
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
        {mobile && total > 1 && [-1, 1].map((step) => (
          <button key={step} type="button" data-edge-control="true"
            aria-label={lang === 'fr' ? (step < 0 ? 'Sélectionner le projet à gauche' : 'Sélectionner le projet à droite') : (step < 0 ? 'Select left project' : 'Select right project')}
            className={`absolute top-6 z-30 h-[150px] w-[16%] bg-transparent ${step < 0 ? 'left-0' : 'right-0'}`}
            onClick={() => go(step)}
          />
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] uppercase tracking-[0.3em] text-ivory/50">
        ← {lang === 'fr' ? 'Glissez pour faire tourner' : 'Drag to rotate'} →
      </p>
      <div className="mt-6 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={lang === 'fr' ? 'Projet précédent' : 'Previous project'}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 text-lg transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-ink"
        >
          ←
        </button>
        <span className="min-w-[64px] text-center text-xs tracking-[0.2em] text-ivory/70" aria-live="polite">
          {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={lang === 'fr' ? 'Projet suivant' : 'Next project'}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-ivory text-lg transition-colors hover:border-brand-yellow hover:bg-brand-yellow hover:text-ink"
        >
          →
        </button>
      </div>
    </div>
  )
}
