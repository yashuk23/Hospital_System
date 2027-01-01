import { Link } from 'react-router-dom'
import {
  Activity,
  Ambulance,
  FlaskConical,
  Syringe,
  Pill,
  CheckCircle2,
  Clock,
  ArrowRight,
} from 'lucide-react'
import SafeImage from '../components/SafeImage'

const FACILITIES = [
  {
    id: 'icu',
    icon: Activity,
    name: 'Intensive Care Unit (ICU)',
    availability: '24/7 Critical Monitoring',
    description:
      'Equipped with multi-parameter bedside monitors, modern ventilators, and round-the-clock intensivist and critical-care nursing supervision.',
    features: [
      'Continuous vitals & central nursing station',
      'Dedicated isolation and post-operative recovery beds',
      'Strict infection-control protocols',
    ],
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1100&q=80',
    alt: 'Hospital Intensive Care Unit with patient monitoring systems',
  },
  {
    id: 'emergency',
    icon: Ambulance,
    name: 'Emergency & Trauma Care',
    availability: '24/7 Rapid Response',
    description:
      'Immediate triage, trauma stabilization, and emergency medical intervention supported by on-call specialists and ambulance coordination.',
    features: [
      'Dedicated emergency entrance & triage bay',
      'Cardiac & trauma resuscitation readiness',
      'Direct coordination with ICU & Operation Theatre',
    ],
    image:
      'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1100&q=80',
    alt: 'Hospital emergency care unit ready for rapid patient intake',
  },
  {
    id: 'laboratory',
    icon: FlaskConical,
    name: 'Diagnostic Laboratory',
    availability: '7:00 AM – 9:00 PM (Emergency 24/7)',
    description:
      'Automated pathology, biochemistry, hematology, and microbiology testing delivering accurate diagnostic reports with minimal turnaround time.',
    features: [
      'Automated blood & metabolic analyzers',
      'Same-day digital & printed test reports',
      'Quality-checked sample collection',
    ],
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1100&q=80',
    alt: 'Modern hospital diagnostic laboratory equipment',
  },
  {
    id: 'operation-theatre',
    icon: Syringe,
    name: 'Modular Operation Theatre',
    availability: 'Scheduled & Emergency Surgeries',
    description:
      'Sterile, laminar-airflow surgical suites equipped with modern anesthesia workstations, surgical lighting, and dedicated recovery rooms.',
    features: [
      'HEPA-filtered sterile surgical environment',
      'Advanced anesthesia & monitoring support',
      'Dedicated pre-op and post-op recovery bays',
    ],
    image:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=1100&q=80',
    alt: 'Clean modern hospital operation theatre surgical suite',
  },
  {
    id: 'pharmacy',
    icon: Pill,
    name: 'In-House Pharmacy',
    availability: '24/7 Open for Patients',
    description:
      'Licensed hospital pharmacy stocked with genuine, temperature-controlled medicines, surgical consumables, and essential prescriptions.',
    features: [
      'Verified, quality-assured medicines',
      '24/7 availability for OPD & admitted patients',
      'Clear billing with transparent MRP pricing',
    ],
    image:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1100&q=80',
    alt: 'Well-organized hospital pharmacy with stocked medicines',
  },
]

function FacilityRow({ facility, isReversed }) {
  const Icon = facility.icon

  return (
    <article className="group grid items-center gap-8 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md sm:p-8 lg:grid-cols-12 lg:gap-12">
      <div
        className={`overflow-hidden rounded-xl lg:col-span-6 ${
          isReversed ? 'lg:order-2' : ''
        }`}
      >
        <SafeImage
          src={facility.image}
          alt={facility.alt}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
            <Icon className="h-6 w-6" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1 text-xs font-semibold text-primary-dark">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {facility.availability}
          </span>
        </div>

        <h2 className="mt-5 font-heading text-2xl font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
          {facility.name}
        </h2>
        <p className="mt-3 text-base leading-relaxed text-body">
          {facility.description}
        </p>

        <ul className="mt-5 space-y-2.5">
          {facility.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2.5 text-sm font-medium text-heading">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

function FacilitiesPage() {
  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            Hospital Infrastructure
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Modern Clinical Facilities
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            At Aryogya Seva Hospital, our critical care units, diagnostic labs,
            operation theatres, and pharmacy work together seamlessly for safe
            patient care.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {FACILITIES.map((facility, index) => (
            <FacilityRow
              key={facility.id}
              facility={facility}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>

        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-primary-dark p-8 text-white shadow-sm sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white">
                Need Emergency Assistance or Facility Information?
              </h2>
              <p className="mt-1.5 text-sm text-white/85 sm:text-base">
                Contact our 24/7 hospital helpdesk or review our transparent fee structure.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/fees"
                className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-primary-dark"
              >
                View Fee Structure
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#2C4A42] transition-colors hover:bg-white/90"
              >
                Contact Hospital
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FacilitiesPage
