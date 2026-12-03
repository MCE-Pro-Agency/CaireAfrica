import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Hero3D from '../components/sections/Hero3D'
import HomeFigures from '../components/sections/HomeFigures'
import ProjectCarousel from '../components/sections/ProjectCarousel'
import WhyUs from '../components/sections/WhyUs'
import BrandBar from '../components/ui/BrandBar'
import { about } from '../data/about'
import { expertises } from '../data/expertises'
import { projects } from '../data/projects'
import { site } from '../data/site'
import usePageMeta from '../hooks/usePageMeta'
import { useLanguage } from '../i18n/LanguageContext'

// Les cartes d'expertise reprennent les 3 couleurs du logo, à tour de rôle
const accents = [
  { border: 'border-t-brand-red', num: 'text-brand-red' },
  { border: 'border-t-brand-yellow', num: 'text-clay' },
  { border: 'border-t-brand-green', num: 'text-brand-green' },
]

// Section « Qui sommes-nous » : texte dans src/data/about.js (partagé avec la page À propos)

const withoutFinalPeriod = (text) => typeof text === 'string' ? text.replace(/\.\s*$/, '') : text

export default function Home() {
  const { t, pick } = useLanguage()
  usePageMeta(t('home.title'), t('home.description'))
  const [portraitPage, setPortraitPage] = useState(0)
  const [portraitPaused, setPortraitPaused] = useState(false)
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 1023px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer
    const sync = () => {
      window.clearInterval(timer)
      if (mobile.matches && !reduced.matches && !portraitPaused) {
        timer = window.setInterval(() => setPortraitPage(p => (p + 1) % 4), 4000)
      }
    }
    sync()
    mobile.addEventListener('change', sync)
    reduced.addEventListener('change', sync)
    return () => {
      window.clearInterval(timer)
      mobile.removeEventListener('change', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [portraitPaused])
  const portraitRows = [[0, 133], [133, 247], [247, 358], [358, 467], [467, 571], [571, 672], [672, 765], [765, 851], [851, 941]]
  const portraitCols = [[790, 966], [966, 1120], [1120, 1274], [1274, 1457], [1457, 1644]]

  return (
    <>
      {/* 1. Bandeau principal : construction 3D au scroll */}
      <Hero3D />

      {/* 2. Promesse */}
      <section className="section">
        <div className="container-x max-w-4xl text-center">
          <p className="lead">{withoutFinalPeriod(t('home.introLead'))}</p>
          <p className="body-text mt-6">{t('home.introText')}</p>
          <Link to="/expertises" className="btn-ghost mt-10">
            {t('home.introCta')}
          </Link>
        </div>
      </section>

      {/* 3. Qui sommes-nous : texte à gauche, mosaïque à droite */}
      <section
        id="a-propos"
        className="relative scroll-mt-[72px] w-full overflow-hidden bg-[#383838] lg:grid lg:items-stretch lg:min-h-[calc(100svh-72px)] lg:grid-cols-[minmax(0,47.25fr)_minmax(0,52.75fr)]"
      >
        {/* Texte à gauche, sans superposition sur les portraits */}
        <div className="relative z-10 flex min-w-0 flex-col justify-center bg-gradient-to-b from-[#383838] via-[#606060] to-[#a5a5a5] lg:bg-gradient-to-r px-6 py-14 sm:px-10 lg:px-[3.2vw] lg:py-8 xl:py-10">
          <div className="w-full max-w-none">
            <h2 className="text-[clamp(2.25rem,3vw,4rem)] leading-[1.08]">
              {pick(about.titleStart)}
              <br />
              <span className="text-brand-yellow">{withoutFinalPeriod(pick(about.titleEnd))}</span>
            </h2>
            <BrandBar className="mt-6" />

            <p className="mt-6 text-[clamp(0.7rem,0.85vw,0.9rem)] uppercase tracking-[0.2em] text-ivory/70">
              <span className="font-bold text-ivory">CAIREAFRICA</span> · {pick({ fr: 'Groupe CAIREPRO · Dakar', en: 'CAIREPRO Group · Dakar' })}
            </p>

            <div className="mt-6 space-y-5 xl:space-y-6">
              {about.blocks.map((block) => (
                <div key={block.color} className="flex gap-3 xl:gap-5">
                  <span aria-hidden="true" className={`mt-1 h-10 w-1 shrink-0 ${block.color}`} />
                  <div>
                    <h3 className="text-[clamp(1.2rem,1.35vw,1.6rem)] font-bold leading-snug text-ivory">{withoutFinalPeriod(pick(block.title))}</h3>
                    {block.text.map((para, k) => (
                      <p key={k} className="mt-2 text-[clamp(0.95rem,0.95vw,1.1rem)] leading-relaxed text-ivory/95">
                        {pick(para)}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link to="/a-propos" className="btn-ghost">
                {t('home.aboutLink')}
              </Link>
              <a href={site.parent.href} target="_blank" rel="noopener noreferrer" className="link-line">
                cairepro.it →
              </a>
            </div>
          </div>
        </div>
        {/* Mosaïque : 45 cases de mêmes dimensions, avec cadrage individuel. */}
        <div className="relative hidden min-w-0 bg-[#dedede] lg:block lg:min-h-[56.52vw]">
          <svg
            viewBox="0 0 850 945"
            width="850"
            height="945"
            className="block h-auto w-full lg:absolute lg:inset-0 lg:h-full lg:w-full"
            preserveAspectRatio="none"
            role="img"
            aria-label={t('home.aboutImageAlt')}
          >
            {[[0, 133], [133, 247], [247, 358], [358, 467], [467, 571], [571, 672], [672, 765], [765, 851], [851, 941]].map(([top, bottom], row) => (
              [[790, 966], [966, 1120], [1120, 1274], [1274, 1457], [1457, 1644]].map(([left, right], col) => (
                <svg key={`${row}-${col}`} x={col * 170} y={row * 105} width="170" height="105"
                  viewBox={`${left} ${top} ${right - left} ${bottom - top}`}
                  preserveAspectRatio="none" overflow="hidden">
                  <image href="/images/qui-sommes-nous.png" x="0" y="0" width="1672" height="941" />
                </svg>
              ))
            ))}
            {[170, 340, 510, 680].map((x) => (
              <line key={x} x1={x} x2={x} y1="0" y2="945" stroke="#858585" strokeWidth="1.5" />
            ))}
            {Array.from({ length: 8 }, (_, row) => (
              <line key={row} x1="0" x2="850" y1={(row + 1) * 105} y2={(row + 1) * 105}
                stroke={['#CD1719', '#FAB40E', '#3A9437'][row % 3]} strokeWidth="3" />
            ))}
          </svg>
          {/* Transition douce : même gris que le bord du texte, puis transparence. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block" style={{ width: '9%', background: 'linear-gradient(to right, #a5a5a5 0%, rgba(165,165,165,0.70) 25%, rgba(165,165,165,0.18) 75%, transparent 100%)' }} />
        </div>
        {/* Mobile : quatre groupes de douze portraits, défilement automatique. */}
        <div className="relative min-w-0 bg-[#dedede] lg:hidden">
          <div className="relative overflow-hidden">
            <div className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out" style={{ transform: `translateX(-${portraitPage * 100}%)` }}>
              {Array.from({ length: 4 }, (_, page) => (
                <div key={page} className="w-full shrink-0" aria-hidden={page !== portraitPage}>
                  <svg viewBox="0 0 510 460" className="block h-auto w-full" role="img" aria-label={pick({ fr: `Portraits ${(page === 3 ? 33 : page * 12) + 1} à ${(page === 3 ? 33 : page * 12) + 12}`, en: `Portraits ${(page === 3 ? 33 : page * 12) + 1} to ${(page === 3 ? 33 : page * 12) + 12}` })}>
                    {Array.from({ length: 12 }, (_, index) => {
                      const source = (page === 3 ? 33 : page * 12) + index
                      const [top, bottom] = portraitRows[Math.floor(source / 5)]
                      const [left, right] = portraitCols[source % 5]
                      return <svg key={index} x={(index % 3) * 170} y={Math.floor(index / 3) * 115} width="170" height="115" viewBox={`${left} ${top} ${right - left} ${bottom - top}`} preserveAspectRatio="xMidYMid meet" overflow="hidden">
                        <defs><clipPath id={`mobile-portrait-${page}-${source}`}><rect x={left} y={top} width={right - left} height={bottom - top} /></clipPath></defs>
                        <image href="/images/qui-sommes-nous.png" x="0" y="0" width="1672" height="941" clipPath={`url(#mobile-portrait-${page}-${source})`} />
                      </svg>
                    })}
                    {[170, 340].map(x => <line key={x} x1={x} x2={x} y1="0" y2="460" stroke="#858585" strokeWidth="1.5" />)}
                    {[115, 230, 345, 459].map((y, row) => <line key={y} x1="0" x2="510" y1={y} y2={y} stroke={['#CD1719', '#FAB40E', '#3A9437'][row % 3]} strokeWidth="3" />)}
                  </svg>
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#a5a5a5] to-transparent" />
          </div>
          <div className="flex items-center justify-center gap-3 bg-[#383838] px-3 py-3 text-ivory">
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 text-xl" onClick={() => { setPortraitPaused(true); setPortraitPage(p => (p + 3) % 4) }} aria-label={pick({ fr: 'Portraits précédents', en: 'Previous portraits' })}>‹</button>
            {Array.from({ length: 4 }, (_, i) => <button key={i} type="button" className="grid h-8 w-5 place-items-center" aria-label={pick({ fr: `Groupe ${i + 1}`, en: `Group ${i + 1}` })} aria-current={portraitPage === i ? 'true' : undefined} onClick={() => { setPortraitPaused(true); setPortraitPage(i) }}><span className={`h-2 w-2 rounded-full ${portraitPage === i ? 'bg-brand-yellow' : 'bg-ivory/40'}`} /></button>)}
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40 text-xl" onClick={() => { setPortraitPaused(true); setPortraitPage(p => (p + 1) % 4) }} aria-label={pick({ fr: 'Portraits suivants', en: 'Next portraits' })}>›</button>
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-ivory/40" onClick={() => setPortraitPaused(p => !p)} aria-label={portraitPaused ? pick({ fr: 'Reprendre le défilement', en: 'Resume slideshow' }) : pick({ fr: 'Mettre en pause', en: 'Pause slideshow' })}>{portraitPaused ? '▶' : 'Ⅱ'}</button>
          </div>
        </div>
      </section>

      {/* 4. Chiffres clés */}
      <section className="section bg-forest">
        <div className="container-x">
          <p className="lead mt-5 max-w-3xl break-words whitespace-normal">{withoutFinalPeriod(t('home.figuresLead'))}</p>
          <HomeFigures />
          <p className="mt-6 text-sm text-ivory/60">{t('home.figuresNote')}</p>
        </div>
      </section>

      {/* 5. Expertises */}
      <section id="expertises" className="section theme-light scroll-mt-16">
        <div className="container-x">
          <div className="text-center">
            <h2 className="section-title">{t('home.expertiseHeading')}</h2>
            <p className="body-text mx-auto mt-6 max-w-3xl">{t('home.expertiseText')}</p>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertises.map((item, i) => {
              const a = accents[i % accents.length]
              return (
                <li key={item.key} className={`border-t-4 bg-white p-8 shadow-sm transition-shadow hover:shadow-md ${a.border}`}>
                  <span className={`text-2xl font-bold ${a.num}`}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-2xl text-ink">{pick(item.title)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{pick(item.text)}</p>
                </li>
              )
            })}
          </ol>
          <Link to="/expertises" className="link-line mt-10 inline-block">
            {t('home.expertiseLink')}
          </Link>
        </div>
      </section>

      {/* 6. Projets : fond noir, carrousel 3D de cartes claires */}
      <section id="projets" className="section scroll-mt-16 overflow-hidden">
        <div className="container-x text-center">
          <h2 className="section-title">{t('home.projectsHeading')}</h2>
          <p className="body-text mx-auto mt-6 max-w-2xl">{t('home.projectsText')}</p>
        </div>

        {/* Pleine largeur, pour voir les cartes latérales */}
        <ProjectCarousel items={projects} />

        <div className="container-x mt-12 text-center">
          <Link to="/projets" className="btn-ghost">
            {t('home.projectsLink')}
          </Link>
        </div>
      </section>

      {/* 7. Pourquoi nous faire confiance ? (l'équipe est sur la page À propos) */}
      <WhyUs />
    </>
  )
}