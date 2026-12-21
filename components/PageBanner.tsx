import Link from 'next/link'

type Crumb = {label: string; href?: string}

export default function PageBanner({title, crumbs, small = false}: {title: string; crumbs: Crumb[]; small?: boolean}) {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 text-center">
        <h1 className={small ? 'mx-auto max-w-4xl text-3xl md:text-4xl' : 'text-4xl uppercase md:text-5xl'}>{title}</h1>
        <nav aria-label="Breadcrumb" className="mt-6 inline-block max-w-full">
          <ol className="flex flex-wrap items-center justify-center gap-2 bg-accent-dark px-12 py-2 text-sm text-white [clip-path:polygon(6%_0,100%_0,94%_100%,0_100%)]">
            <li>You are here:</li>
            {crumbs.map((c, i) => (
              <li key={i} className="flex gap-2">
                {c.href ? (
                  <Link href={c.href} className="font-medium underline-offset-2 hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}