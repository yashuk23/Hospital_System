import { Link } from 'react-router-dom'
import { Home, PhoneCall } from 'lucide-react'

function NotFoundPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-xs sm:p-10">
        <span className="inline-block rounded-full bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
          404 — Page Not Found
        </span>
        <h1 className="mt-4 font-heading text-3xl font-bold text-heading">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-body sm:text-base">
          The link you followed may be broken or the page may have moved. Use
          the options below to return home or contact our hospital desk.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-heading transition-colors hover:bg-light"
          >
            <PhoneCall className="h-4 w-4 text-primary" />
            Contact Desk
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage
