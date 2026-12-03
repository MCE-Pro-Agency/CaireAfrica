import { useLanguage } from '../../i18n/LanguageContext'

const groups = [
  {
    name: 'CAIREPRO',
    logo: '/images/brand/cairepro-symbole-blanc.png',
    figures: [
      { value: '1947', label: { fr: 'Fondation de CAIREPRO', en: 'CAIREPRO founded' } },
      { value: '+50', label: { fr: 'Collaborateurs', en: 'Team members' } },
      { value: { fr: '3 000', en: '3,000' }, label: { fr: 'Projets gérés', en: 'Projects managed' } },
      { value: '+1', label: { fr: 'Siège de Reggio Emilia', en: 'Reggio Emilia office' } },
    ],
  },
  {
    name: 'CAIREAFRICA',
    logo: '/images/brand/caireafrica-symbole.png',
    figures: [
      { value: '2018', label: { fr: 'Fondation de CAIREAFRICA', en: 'CAIREAFRICA founded' } },
      { value: '+6', label: { fr: 'Collaborateurs', en: 'Team members' } },
      { value: '70', label: { fr: 'Projets gérés', en: 'Projects managed' } },
      { value: '+1', label: { fr: 'Siège de Dakar', en: 'Dakar office' } },
    ],
  },
]

export default function HomeFigures() {
  const { pick } = useLanguage()
  return (
    <div className="mt-12 space-y-4">
      {groups.map((group) => (
        <div key={group.name} className="grid grid-cols-2 gap-px border border-ivory/15 bg-ivory/15 md:grid-cols-5" role="group" aria-label={group.name}>
          <div className="col-span-2 flex min-h-[100px] items-center justify-center bg-forest p-5 md:col-span-1 md:min-h-[138px]">
            <img src={group.logo} alt={group.name} loading="lazy" className="h-16 w-auto max-w-full object-contain md:h-20" />
          </div>
          {group.figures.map((figure) => (
            <div key={figure.label.fr} className="flex min-h-[110px] flex-col items-center justify-center bg-forest px-2 py-5 text-center md:min-h-[138px] md:px-3">
              <span className="font-sans text-3xl font-bold leading-none text-brand-yellow lg:text-4xl xl:text-5xl">{pick(figure.value)}</span>
              <span className="mt-3 text-[9px] font-medium uppercase leading-relaxed tracking-[0.12em] text-ivory/80 lg:text-[10px]">{pick(figure.label)}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
