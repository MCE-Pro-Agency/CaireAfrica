
import { useLanguage } from '../../i18n/LanguageContext'
import BrandBar from '../ui/BrandBar'

export default function Hero3D() {
  const { pick } = useLanguage()

  return (
    <section
      id="hero"
      className="
        relative isolate mt-[72px] flex
        min-h-[65svh] md:min-h-[calc(100svh-72px)]
        w-full items-center justify-center
        overflow-hidden bg-[#101010]
      "
    >
      {/* Image de fond */}
      <img
        src="/images/hero.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="
          absolute inset-0 h-full w-full
          object-cover object-center
        "
      />

      {/* Voile sombre sur la photographie */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/50"
      />

      {/* Dégradé vers la section suivante */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            to bottom,
            rgba(16, 16, 16, 0.05) 0%,
            rgba(16, 16, 16, 0.08) 40%,
            rgba(16, 16, 16, 0.45) 70%,
            #101010 100%
          )`,
        }}
      />

      {/* Contenu central */}
      <div
        className="
          relative z-10 mx-auto flex w-full
          max-w-6xl flex-col items-center
          min-w-0 px-5 py-7 text-center
          text-ivory md:py-12
        "
      >

        {/* Logo original : symbole tricolore, puis nom blanc original */}
        <img
          src="/images/brand/caireafrica-symbole.png"
          alt=""
          aria-hidden="true"
          className="mb-3 h-auto w-20 md:mb-5 md:w-24"
          fetchPriority="high"
        />
        <h1 className="w-full max-w-[min(690px,75vw)]">
          <img
            src="/images/brand/caireafrica-nom-blanc.png"
            alt="CAIREAFRICA"
            className="mx-auto h-auto w-[85%] max-w-full object-contain md:w-full"
            fetchPriority="high"
          />
        </h1>

        {/* Domaines d'activité */}
        <p
          className="
            mt-5 flex flex-wrap
            items-center justify-center
            gap-x-4 gap-y-2 md:gap-y-3
            text-[9px] font-medium uppercase
            tracking-[0.18em] text-ivory/90
            md:mt-10 md:text-[11px]
            md:tracking-[0.25em]
          "
        >
          <span>
            {pick({
              fr: 'Architecture',
              en: 'Architecture',
            })}
          </span>

          <span className="text-ivory/40">|</span>

          <span>
            {pick({
              fr: 'Ingénierie',
              en: 'Engineering',
            })}
          </span>

          <span className="text-ivory/40">|</span>

          <span>
            {pick({
              fr: 'Dakar · Afrique de l’Ouest',
              en: 'Dakar · West Africa',
            })}
          </span>
        </p>

        {/* Barre aux couleurs de la marque */}
        <BrandBar className="mx-auto mt-5 md:mt-10" />

        
{/* Slogan */}
<p
  className="
    mt-5 max-w-3xl
    font-serif text-xl italic leading-relaxed
    text-ivory/95
    md:mt-9 md:text-[28px]
  "
  style={{
    fontWeight: 400,
    fontStyle: 'italic',
    letterSpacing: '-0.5px',
  }}
>
  {pick({
    fr: 'L’excellence architecturale au service de vos ambitions',
    en: 'Architectural excellence in service of your ambitions',
  })}
</p>


      </div>
    </section>
  )
}
