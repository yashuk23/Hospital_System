import { Link } from 'react-router-dom'
import { ArrowRight, GraduationCap, Clock, CalendarCheck } from 'lucide-react'
import { DOCTORS } from '../data/doctorsData'
import SafeImage from './SafeImage'

function FeaturedDoctors() {
  const featured = DOCTORS.slice(0, 3)

  return (
    <section className="border-b border-border bg-light py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-primary-dark">
              Our Specialists
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-heading sm:text-4xl">
              Experienced Doctors Dedicated to Your Care
            </h2>
            <p className="mt-3 text-base text-body">
              Consult with senior physicians and specialists across cardiology,
              neurology, orthopedics, and family medicine.
            </p>
          </div>

          <Link
            to="/doctors"
            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-heading shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-background"
          >
            View All Doctors
            <ArrowRight className="h-4 w-4 text-primary transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((doctor) => (
            <article
              key={doctor.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-background">
                <SafeImage
                  src={doctor.image}
                  alt={`${doctor.name} — ${doctor.specialization} Specialist`}
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-4 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary-dark shadow-xs">
                  {doctor.specialization}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
                  {doctor.name}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm font-medium text-heading">
                  <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
                  <span>{doctor.qualification}</span>
                </div>

                <div className="mt-2 flex items-center gap-2 text-xs text-body">
                  <Clock className="h-4 w-4 shrink-0 text-primary" />
                  <span>{doctor.schedule}</span>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    to={`/contact?department=${encodeURIComponent(doctor.specialization)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-light px-4 py-2.5 text-sm font-semibold text-primary-dark transition-colors duration-200 hover:bg-primary hover:text-white"
                  >
                    <CalendarCheck className="h-4 w-4" />
                    Book Consultation
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedDoctors
