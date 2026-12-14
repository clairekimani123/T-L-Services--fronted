type Props = {title: string; subtitle?: string}

export default function PageHeader({title, subtitle}: Props) {
  return (
    <section className="bg-brand-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-4 h-1 w-12 bg-accent" />
        <h1 className="text-4xl font-bold">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-lg text-white/80">{subtitle}</p>}
      </div>
    </section>
  )
}