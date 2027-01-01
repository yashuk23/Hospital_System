import { Link } from 'react-router-dom'
import {
  Activity,
  Ambulance,
  FlaskConical,
  Syringe,
  Pill,
  ArrowRight,
} from 'lucide-react'

const FACILITY_ITEMS = [
  {
    icon: Activity,
    name: 'Intensive Care Unit (ICU)',
    summary: '24/7 bedside monitoring, ventilators, and critical care nursing.',
  },
  {
    icon: Ambulance,
    name: 'Emergency & Trauma',
    summary: 'Round-the-clock triage bay and immediate trauma stabilization.',
  },
  {
    icon: FlaskConical,
    name: 'Diagnostic Laboratory',
    summary: 'Automated pathology and biochemistry with same-day reports.',
  },
  {
    icon: Syringe,
    name: 'Modular Operation Theatre',
    summary: 'Sterile surgical suites with modern anesthesia support.',
  },
  {
    icon: Pill,
    name: '24/7 In-House Pharmacy',
    summary: 'Quality-assured prescriptions and surgical essentials.',
  },
]

function FacilitiesPreview() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              Modern Infrastructure
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Facilities Built for Safe &amp; Timely Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-body">
              From round-the-clock emergency response to sterile surgical suites
              and automated diagnostics, every unit at Aryogya Seva Hospital is
              equipped for dependable patient outcomes.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface p-2 shadow-xs">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80"
                alt="Clean modern hospital ward and clinical infrastructure"
                className="aspect-[16/10] w-full rounded-xl object-cover"
              />
            </div>

            <div className="mt-6">
              <Link
                to="/facilities"
                className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
              >
                Explore All Facilities
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-7">
            {FACILITY_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.name}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-heading transition-colors group-hover:text-primary-dark">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-body">
                      {item.summary}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FacilitiesPreview
