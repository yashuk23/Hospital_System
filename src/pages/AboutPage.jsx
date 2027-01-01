import { Link } from 'react-router-dom'
import { Target, Eye, CheckCircle2, ArrowRight } from 'lucide-react'
import SafeImage from '../components/SafeImage'

const CORE_VALUES = [
  'Evidence-based diagnosis and ethical treatment plans',
  '24/7 emergency readiness with dedicated critical care',
  'Transparent fee structure with zero hidden charges',
  'Respectful, patient-centered nursing and support staff',
]

const INFRASTRUCTURE_GALLERY = [
  {
    title: 'Modern Patient Wards',
    subtitle: 'Calm, hygienic recovery rooms designed for patient comfort',
    image:
      'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80',
    alt: 'Clean and bright modern hospital patient ward corridor',
  },
  {
    title: 'Diagnostic & Imaging Suite',
    subtitle: 'High-precision pathology, ultrasound, and digital radiology',
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern hospital diagnostic laboratory and testing equipment',
  },
  {
    title: 'Surgical & Critical Care Wing',
    subtitle: 'Modular operation theatres and 24/7 monitored ICU beds',
    image:
      'https://images.unsplash.com/photo-1551190822-a9333d879b1f?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern hospital operation theatre and critical care unit',
  },
]

function AboutPage() {
  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            About Aryogya Seva Hospital
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Dedicated to Ethical &amp; Compassionate Healthcare
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Learn about our hospital’s journey, clinical standards, and the
            modern infrastructure built to support every patient’s recovery.
          </p>
        </div>
      </section>

      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">
                Our Story &amp; Commitment
              </h2>
              <p className="mt-4 text-base leading-relaxed text-body">
                Founded with the goal of making dependable multi-speciality
                healthcare accessible to local families, Aryogya Seva Hospital
                brings experienced physicians, modern diagnostic equipment, and
                compassionate nursing care together under one roof.
              </p>
              <p className="mt-3 text-base leading-relaxed text-body">
                We believe quality healthcare begins with listening carefully to
                every patient, explaining treatment options clearly, and
                maintaining complete transparency in hospital fees.
              </p>

              <ul className="mt-6 space-y-3">
                {CORE_VALUES.map((value) => (
                  <li key={value} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm font-medium text-heading sm:text-base">
                      {value}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  to="/doctors"
                  className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md"
                >
                  Meet Our Specialists
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-border bg-surface p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="overflow-hidden rounded-xl">
                  <SafeImage
                    src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85"
                    alt="Exterior view of modern multi-speciality hospital building"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-light py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="group rounded-2xl border border-border bg-surface p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-heading">
                Our Mission
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
                To deliver safe, ethical, and evidence-based medical care with
                clinical precision, empathy, and transparent pricing for every
                patient who walks through our doors.
              </p>
            </div>

            <div className="group rounded-2xl border border-border bg-surface p-7 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-heading text-xl font-bold text-heading">
                Our Vision
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-body sm:text-base">
                To be the region’s most trusted multi-speciality hospital—setting
                benchmarks in patient safety, modern diagnostics, and
                accessible community healthcare.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              Infrastructure Gallery
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold text-heading sm:text-3xl">
              Designed for Clinical Safety &amp; Comfort
            </h2>
            <p className="mt-2 text-base text-body">
              A look inside our patient wards, diagnostic laboratories, and
              critical care wings.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INFRASTRUCTURE_GALLERY.map((item) => (
              <figure
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
              >
                <div className="overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="font-heading text-base font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-body">{item.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
