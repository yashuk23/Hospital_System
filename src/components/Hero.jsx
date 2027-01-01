import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Stethoscope,
  CalendarCheck,
  PhoneCall,
} from 'lucide-react'
import SafeImage from './SafeImage'

const TRUST_INDICATORS = [
  {
    icon: Clock,
    title: '24/7 Emergency',
    subtitle: 'Rapid trauma & ICU',
  },
  {
    icon: Stethoscope,
    title: 'Multi-Speciality',
    subtitle: 'Senior consultants',
  },
  {
    icon: ShieldCheck,
    title: 'Ethical Pricing',
    subtitle: 'Transparent fee policy',
  },
]

function Hero() {
  return (
    <section className="border-b border-border bg-background py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Trusted Multi-Speciality Care
            </span>

            <h1 className="mt-6 font-heading text-3xl font-bold leading-[1.15] tracking-tight text-heading sm:text-5xl">
              Compassionate Care.{' '}
              <span className="block text-primary">
                Advanced Healthcare.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
              Aryogya Seva Hospital delivers evidence-based medical treatment,
              modern diagnostics, and transparent pricing for every patient and
              family we serve.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Appointment
              </Link>

              <Link
                to="/services"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-heading shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-light/60"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {TRUST_INDICATORS.map((item) => {
                const IconComponent = item.icon
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-heading text-xs font-bold text-heading">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-body">{item.subtitle}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="group overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition-shadow duration-300 hover:shadow-md">
              <div className="overflow-hidden rounded-xl">
                <SafeImage
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=85"
                  alt="Medical specialists walking together inside Aryogya Seva Hospital"
                  loading="eager"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl bg-primary-dark px-5 py-4 text-white shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-white/80">24/7 Emergency &amp; Trauma</p>
                  <p className="font-heading text-sm font-semibold text-white">
                    Immediate ICU &amp; Critical Care Support
                  </p>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-primary-dark"
              >
                Contact Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
