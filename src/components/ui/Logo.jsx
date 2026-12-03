// Logo CAIREAFRICA.
//   variant="mark"  → hexagone seul
//   variant="full"  → hexagone + nom + « Architecture Ingénierie »
// Les fichiers « -dark » sont la version pour fond sombre (contours et texte ivoire),
// générée à partir du logo officiel : à faire valider par CAIREAFRICA.
// Les originaux (fond clair) sont dans /images/brand/logo.png et mark.png.
const files = {
  mark: { src: '/images/brand/mark-dark.png', width: 455, height: 400 },
  full: { src: '/images/brand/logo-dark.png', width: 1635, height: 300 },
  original: { src: '/images/brand/caireafrica-original.png', width: 1797, height: 308 },
  originalLight: { src: '/images/brand/caireafrica-clair.png', width: 1797, height: 308 },
  parentOriginal: { src: '/images/brand/cairepro-original.png', width: 1799, height: 363 },
  africaMark: { src: '/images/brand/caireafrica-symbole.png', width: 354, height: 308 },
  parentMark: { src: '/images/brand/cairepro-symbole-blanc.png', width: 350, height: 349 },
}

export default function Logo({ variant = 'mark', className = 'h-10 w-auto', alt = '' }) {
  const file = files[variant]
  return <img src={file.src} width={file.width} height={file.height} alt={alt} className={className} />
}