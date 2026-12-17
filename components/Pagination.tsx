import Link from 'next/link'

type Props = {page: number; pages: number; q?: string; basePath: string}

export default function Pagination({page, pages, q, basePath}: Props) {
  if (pages <= 1) return null

  const href = (p: number) => {
    const sp = new URLSearchParams()
    if (q) sp.set('q', q)
    if (p > 1) sp.set('page', String(p))
    const s = sp.toString()
    return s ? `${basePath}?${s}` : basePath
  }

  const nums = Array.from({length: pages}, (_, i) => i + 1).filter(
    (p) => pages <= 7 || p === 1 || p === pages || Math.abs(p - page) <= 1,
  )
  const box = 'flex h-10 min-w-10 items-center justify-center rounded border px-3 text-sm font-medium'

  return (
    <nav aria-label="Pagination" className="mt-10">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {page > 1 && (
          <li>
            <Link href={href(page - 1)} className={`${box} border-slate-300 text-brand-blue hover:bg-slate-100`}>
              Previous
            </Link>
          </li>
        )}
        {nums.map((p, i) => (
          <li key={p} className="flex items-center gap-2">
            {i > 0 && p - nums[i - 1] > 1 && <span aria-hidden>…</span>}
            <Link
              href={href(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`${box} ${p === page ? 'border-brand-blue bg-brand-blue text-white' : 'border-slate-300 text-brand-blue hover:bg-slate-100'}`}
            >
              {p}
            </Link>
          </li>
        ))}
        {page < pages && (
          <li>
            <Link href={href(page + 1)} className={`${box} border-slate-300 text-brand-blue hover:bg-slate-100`}>
              Next
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}