import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 text-center">
      <p className="font-heading text-8xl text-accent-dark">404</p>
      <h1 className="mt-4 text-3xl uppercase text-brand-navy">Page not found</h1>
      <p className="mt-3 text-slate-600">
        The page you are looking for may have moved or no longer exists.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110">
          Back to Home
        </Link>
        <Link href="/products" className="rounded border border-brand-blue px-6 py-3 font-semibold text-brand-blue hover:bg-brand-blue hover:text-white">
          Browse Products
        </Link>
        <Link href="/contact" className="rounded border border-brand-blue px-6 py-3 font-semibold text-brand-blue hover:bg-brand-blue hover:text-white">
          Contact Us
        </Link>
      </div>
    </section>
  )
}