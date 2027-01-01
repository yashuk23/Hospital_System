import { Link } from 'react-router-dom'
import {
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Microscope,
  ArrowRight,
} from 'lucide-react'
import SafeImage from './SafeImage'

const SPECIALTIES = [
  {
    icon: HeartPulse,
    title: 'Cardiology',
    description:
      'Comprehensive heart care, ECG, echocardiography, and preventive cardiac screening.',
    image:
      'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80',
    alt: 'Cardiologist examining a patient with a stethoscope',
  },
  {
    icon: Brain,
    title: 'Neurology',
    description:
      'Specialized evaluation and treatment for stroke, migraine, epilepsy, and nerve disorders.',
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=800&q=80',
    alt: 'Medical specialist reviewing neurological brain imaging',
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    description:
      'Joint replacement, fracture care, sports injury rehabilitation, and spine support.',
    image:
      'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    alt: 'Orthopedic medical consultation and joint care',
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description:
      'Gentle child healthcare, immunization programs, growth monitoring, and newborn care.',
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
    alt: 'Pediatric doctor caring for a young patient',
  },
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description:
      'Primary consultations, fever & infection management, diabetes, and hypertension care.',
    image:
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    alt: 'Physician conducting a general medicine checkup',
  },
  {
    icon: Microscope,
    title: 'Diagnostics',
    description:
      'Accurate pathology, digital X-ray, ultrasound, and same-day lab reporting.',
    image:
      'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern hospital diagnostic laboratory equipment',
  },
]

function SpecialtyCard({ icon: Icon, title, description, image, alt }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <div className="relative overflow-hidden">
        <SafeImage
          src={image}
          alt={alt}
          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary shadow-sm transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-lg font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
          {title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">
          {description}
        </p>

        <Link
          to="/services"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-dark"
        >
          Explore Department
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  )
}

function SpecialtiesGrid() {
  return (
    <section className="border-b border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-light px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              Medical Services
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Comprehensive Care Across Key Departments
            </h2>
            <p className="mt-3 text-base text-body">
              Specialized outpatient clinics, inpatient care, and diagnostics
              designed around accurate, timely treatment.
            </p>
          </div>

          <Link
            to="/services"
            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-heading shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-light/60"
          >
            View All Services
            <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((specialty) => (
            <SpecialtyCard
              key={specialty.title}
              icon={specialty.icon}
              title={specialty.title}
              description={specialty.description}
              image={specialty.image}
              alt={specialty.alt}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SpecialtiesGrid
