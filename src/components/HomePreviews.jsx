import { Link } from 'react-router-dom'
import { ArrowRight, Stethoscope, UserRoundCheck, Building2, FileText } from 'lucide-react'
import SafeImage from './SafeImage'

const PREVIEW_CARDS = [
  {
    icon: Stethoscope,
    title: 'Medical Services',
    description:
      'Cardiology, Neurology, Orthopedics, Pediatrics, General Medicine, and Diagnostics.',
    linkLabel: 'Explore Services',
    path: '/services',
    image:
      'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
    alt: 'Cardiologist performing clinical heart checkup',
  },
  {
    icon: UserRoundCheck,
    title: 'Experienced Doctors',
    description:
      'Consult senior specialists with transparent OPD timings across key departments.',
    linkLabel: 'Meet Our Doctors',
    path: '/doctors',
    image:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
    alt: 'Senior specialist doctor at Aryogya Seva Hospital',
  },
  {
    icon: Building2,
    title: 'Modern Facilities',
    description:
      '24/7 ICU, Emergency & Trauma, Diagnostic Lab, Modular OT, and In-House Pharmacy.',
    linkLabel: 'View Facilities',
    path: '/facilities',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern hospital ward and clinical infrastructure',
  },
]

function HomePreviews() {
  return (
    <section className="bg-background py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              Explore Aryogya Seva Hospital
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Quick Access to Departments, Specialists &amp; Care
            </h2>
          </div>

          <Link
            to="/about"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
          >
            About Our Hospital
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PREVIEW_CARDS.map((card) => {
            const Icon = card.icon
            return (
              <article
                key={card.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={card.image}
                    alt={card.alt}
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-heading text-lg font-bold text-heading">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
                    {card.description}
                  </p>
                  <Link
                    to={card.path}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark"
                  >
                    {card.linkLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-light p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-heading">
                Transparent Fee Structure
              </h3>
              <p className="mt-0.5 text-sm text-body">
                Check standard OPD, diagnostic, and room tariffs upfront with zero hidden charges.
              </p>
            </div>
          </div>
          <Link
            to="/fees"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            View Fee Structure
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomePreviews
