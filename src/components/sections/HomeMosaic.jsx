import { useId } from 'react'

// The original montage is a single raster image, not 45 individual portraits.
// Reference coordinates are proportional to the original 16:9 composition.
const W = 1672
const H = 941
const X = 800
const RIGHT = W - X
const ROWS = [0, 133, 247, 358, 467, 571, 672, 766, 851, 941]
const CELL_H = H / 9
const COLORS = ['#CD1719', '#FAB40E', '#3A9437']
const SOURCE = '/images/qui-sommes-nous.png'

export default function HomeMosaic({ className, alt = '' }) {
  const gradientId = useId()
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMaxYMid slice"
      className={className}
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      style={{ overflow: 'hidden' }}
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop offset="0%" stopColor="#b6b6b6" />
          <stop offset="50%" stopColor="#dedede" />
          <stop offset="100%" stopColor="#eeeeee" />
        </linearGradient>
      </defs>
      <image href={SOURCE} width={W} height={H} preserveAspectRatio="none" />
      <rect x={X} y="0" width={RIGHT} height={H} fill={`url(#${gradientId})`} />
      {ROWS.slice(0, -1).map((start, i) => {
        const height = Math.min(ROWS[i + 1] - start, CELL_H)
        // Trim lower edges of taller rows; pad shorter rows above the portraits.
        // Equal cell dimensions without stretching or regenerating faces.
        return (
          <svg
            key={start}
            x={X}
            y={i * CELL_H + CELL_H - height}
            width={RIGHT}
            height={height}
            viewBox={`${X} ${start} ${RIGHT} ${height}`}
            preserveAspectRatio="none"
            style={{ overflow: 'hidden' }}
          >
            <image href={SOURCE} width={W} height={H} preserveAspectRatio="none" />
          </svg>
        )
      })}
      {/* Five equally wide columns; nine equally high rows. */}
      {Array.from({ length: 5 }, (_, i) => (
        <line key={`v${i}`} x1={X + i * RIGHT / 5} x2={X + i * RIGHT / 5} y1="0" y2={H} stroke="#888888" strokeWidth="1.7" />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`h${i}`} x1={X} x2={W} y1={(i + 1) * CELL_H} y2={(i + 1) * CELL_H} stroke={COLORS[i % 3]} strokeWidth="2.6" />
      ))}
    </svg>
  )
}
