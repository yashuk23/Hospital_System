import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Microscope,
  Ambulance,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'
import SafeImage from '../components/SafeImage'

const SERVICES = [
  {
    id: 'cardiology',
    category: 'Specialty Care',
    icon: HeartPulse,
    title: 'Cardiology & Heart Care',
    description:
      'Preventive cardiac screening, non-invasive diagnostics, and long-term management of heart conditions by senior cardiologists.',
    highlights: ['ECG & 2D Echocardiography', 'Hypertension & Lipid Clinic', 'Post-Cardiac Rehabilitation'],
    image:
      'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80',
    alt: 'Cardiologist performing heart checkup with stethoscope',
  },
  {
    id: 'neurology',
    category: 'Specialty Care',
    icon: Brain,
    title: 'Neurology & Brain Care',
    description:
      'Accurate diagnosis and structured treatment plans for stroke recovery, migraines, epilepsy, and peripheral nerve disorders.',
    highlights: ['Stroke Evaluation & Care', 'Migraine & Headache Clinic', 'Nerve Conduction Guidance'],
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80',
    alt: 'Neurology specialist reviewing brain scan images',
  },
  {
    id: 'orthopedics',
    category: 'Specialty Care',
    icon: Bone,
    title: 'Orthopedics & Joint Care',
    description:
      'Comprehensive bone, joint, and spine care—from fracture management and sports injuries to guided physiotherapy.',
    highlights: ['Fracture & Trauma Care', 'Arthritis & Joint Pain Clinic', 'Post-Surgery Physiotherapy'],
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80',
    alt: 'Orthopedic consultation for joint and bone health',
  },
  {
    id: 'pediatrics',
    category: 'Specialty Care',
    icon: Baby,
    title: 'Pediatrics & Child Health',
    description:
      'Compassionate healthcare for infants, children, and adolescents in a warm, child-friendly outpatient environment.',
    highlights: ['Routine Childhood Vaccinations', 'Growth & Nutrition Monitoring', 'Newborn & Pediatric OPD'],
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80',
    alt: 'Pediatrician caring for a young child',
  },
  {
    id: 'general-medicine',
    category: 'Specialty Care',
    icon: Stethoscope,
    title: 'General Medicine',
    description:
      'First-line adult medical care for acute fevers, infections, diabetes, thyroid disorders, and preventive health checkups.',
    highlights: ['Diabetes & Thyroid Management', 'Annual Preventive Checkups', 'Acute Illness & Fever Care'],
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80',
    alt: 'General physician consulting with a patient',
  },
  {
    id: 'diagnostics',
    category: 'Diagnostics & Emergency',
    icon: Microscope,
    title: 'Diagnostics & Pathology',
    description:
      'Reliable clinical laboratory testing, digital X-ray, and ultrasound imaging with fast, accurate same-day reporting.',
    highlights: ['Complete Blood & Metabolic Panels', 'Digital X-Ray & Ultrasound', 'Same-Day Digital Reports'],
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=900&q=80',
    alt: 'Modern hospital diagnostic laboratory testing equipment',
  },
  {
    id: 'emergency',
    category: 'Diagnostics & Emergency',
    icon: Ambulance,
    title: '24/7 Emergency & Trauma',
    description:
      'Round-the-clock emergency stabilization, rapid triage, ambulance coordination, and immediate critical care transfer.',
    highlights: ['24/7 Trauma Triage', 'On-Call Emergency Physicians', 'Direct ICU & OT Access'],
    image:
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=900&q=80',
    alt: 'Hospital emergency care bed and monitoring equipment',
  },
]

const CATEGORIES = ['All', 'Specialty Care', 'Diagnostics & Emergency']

function ServiceDetailCard({ service }) {
  const Icon = service.icon

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <div className="relative overflow-hidden">
        <SafeImage
          src={service.image}
          alt={service.alt}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-4 top-3 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-primary-dark shadow-xs">
          {service.category}
        </span>
        <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-heading text-xl font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
          {service.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-body">
          {service.description}
        </p>

        <ul className="mt-4 flex-1 space-y-2 border-t border-border pt-4">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs font-medium text-heading">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-3 pt-2">
          <Link
            to="/fees"
            className="text-xs font-semibold text-primary-dark underline-offset-4 hover:text-primary hover:underline"
          >
            View Related Fees
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-light px-4 py-2 text-xs font-semibold text-primary-dark transition-colors hover:bg-primary hover:text-white"
          >
            Book Visit
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  )
}

function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredServices =
    selectedCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory)

  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            Medical Services
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Specialized Clinical Care &amp; Diagnostics
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Explore our multi-speciality departments, outpatient clinics, and
            round-the-clock diagnostic and emergency services at Aryogya Seva Hospital.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Filter medical services"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : 'border border-border bg-surface text-body hover:bg-light hover:text-primary-dark'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <ServiceDetailCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicesPage
