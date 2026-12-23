import { useId } from 'react'

// Small repeat prints, one per job. These are local artwork, independent of the UI theme.
const inks = [
  ['#183f4b', '#68b6a0', '#ffe5a1'],
  ['#eadbbb', '#bb3e27', '#263f5d'],
  ['#344675', '#f9c64c', '#fff9da'],
  ['#b74831', '#f3b679', '#ffecc4'],
  ['#a0c6cb', '#215f67', '#fff8cb'],
  ['#f5bd64', '#902e38', '#fbecc6'],
  ['#1c5942', '#95b65d', '#f5db9e'],
]
export function Swatch({ id }: { id: number }) {
  const print = useId()
  const [base, ink, accent] = inks[(id + 4) % inks.length]
  return (
    <svg className="swatch" viewBox="0 0 72 72" aria-hidden="true">
      <defs>
        <pattern
          id={print}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
          patternTransform={'rotate(' + (id % 2 ? 12 : 45) + ')'}
        >
          <rect width="36" height="36" fill={base} />
          <g fill={ink}>
            {id % 3 === 0 ? (
              <path d="M18 18Q-10 20 5 5Q20-10 18 18Q16-10 31 5Q46 20 18 18Q46 16 31 31Q16 46 18 18Q20 46 5 31Q-10 16 18 18" />
            ) : id % 3 === 1 ? (
              <path d="M0 0L18 10L36 0L26 18L36 36L18 26L0 36L10 18Z" />
            ) : (
              <path d="M0 17Q0 0 17 0Q16 17 0 17M19 36Q19 19 36 19Q35 36 19 36M0 36Q0 19 17 19Q16 36 0 36M19 17Q19 0 36 0Q35 17 19 17" />
            )}
          </g>
          <path d="M18 11L23 18L18 25L13 18Z" fill={accent} />
          <circle cx="18" cy="18" r="2" fill={base} />
        </pattern>
      </defs>
      <rect width="72" height="72" fill={'url(#' + print + ')'} />
    </svg>
  )
}
