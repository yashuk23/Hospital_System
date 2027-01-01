import { Link } from 'react-router-dom'
import { ShieldCheck, FileText, HeartHandshake, Quote, ArrowRight } from 'lucide-react'

const CARE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Clear Clinical Guidance',
    description:
      'Every diagnosis and treatment option is explained in plain, respectful language before any procedure.',
  },
  {
    icon: FileText,
    title: 'Transparent Fee Structure',
    description:
      'Upfront consultation, diagnostic, and room tariffs with zero hidden billing surprises.',
  },
  {
    icon: HeartHandshake,
    title: 'Dedicated Nursing Support',
    description:
      'Attentive bedside care and post-discharge follow-up for patients and their families.',
  },
]

const SAMPLE_TESTIMONIALS = [
  {
    quote:
      'The doctors explained my father’s cardiac evaluation clearly and the nursing staff was attentive throughout his recovery.',
    author: 'Rajesh Verma',
    context: 'Cardiology Care (Sample Testimonial)',
  },
  {
    quote:
      'Clean wards, prompt diagnostic reports, and completely transparent billing. We felt genuinely cared for at every step.',
    author: 'Sneha Kulkarni',
    context: 'Pediatrics & OPD (Sample Testimonial)',
  },
]

function PatientCareSection() {
  return (
    <section className="bg-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
            Patient Care &amp; Trust
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-heading sm:text-4xl">
            Care Built Around Comfort &amp; Transparency
          </h2>
          <p className="mt-3 text-base text-body">
            We combine clinical excellence with honest communication so families
            always feel informed and supported.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARE_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="group rounded-2xl border border-border bg-surface p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-heading">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {pillar.description}
                </p>
              </div>
            )
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="rounded-2xl border border-border bg-surface p-6 shadow-xs"
            >
              <Quote className="h-6 w-6 text-primary/60" />
              <p className="mt-3 text-sm leading-relaxed text-heading sm:text-base">
                “{item.quote}”
              </p>
              <footer className="mt-4 border-t border-border pt-3">
                <p className="font-heading text-sm font-bold text-heading">
                  {item.author}
                </p>
                <p className="text-xs text-body">{item.context}</p>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary px-6 py-7 text-white shadow-sm sm:flex-row sm:items-center sm:px-8">
          <div>
            <h3 className="font-heading text-xl font-bold text-white">
              Ready to Schedule a Visit or Check Our Tariffs?
            </h3>
            <p className="mt-1 text-sm text-light">
              View our transparent fee structure or book an appointment online.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/fees"
              className="rounded-xl bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-primary-dark"
            >
              View Fee Structure
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-surface px-5 py-2.5 text-sm font-semibold text-primary-dark transition-colors hover:bg-light"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PatientCareSection
