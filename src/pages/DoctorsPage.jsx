import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarCheck, Clock, GraduationCap, Stethoscope } from 'lucide-react'
import { DOCTORS, SPECIALIZATIONS } from '../data/doctorsData'
import SafeImage from '../components/SafeImage'

function DoctorCard({ doctor }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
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
        <h2 className="font-heading text-xl font-bold text-heading transition-colors duration-200 group-hover:text-primary-dark">
          {doctor.name}
        </h2>

        <div className="mt-2 flex items-center gap-2 text-sm font-medium text-heading">
          <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
          <span>{doctor.qualification}</span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-xs text-body">
          <Stethoscope className="h-4 w-4 shrink-0 text-primary" />
          <span>{doctor.experience}</span>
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
  )
}

function DoctorsPage() {
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')

  const filteredDoctors =
    selectedSpecialty === 'All'
      ? DOCTORS
      : DOCTORS.filter((doc) => doc.specialization === selectedSpecialty)

  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            Medical Specialists
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Meet Our Experienced Doctors
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Filter by medical department to view qualifications, OPD timings,
            and book an appointment with our specialists.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="group"
            aria-label="Filter doctors by specialization"
          >
            {SPECIALIZATIONS.map((specialty) => {
              const isActive = selectedSpecialty === specialty
              return (
                <button
                  key={specialty}
                  type="button"
                  onClick={() => setSelectedSpecialty(specialty)}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-xs'
                      : 'border border-border bg-surface text-body hover:bg-light hover:text-primary-dark'
                  }`}
                >
                  {specialty}
                </button>
              )
            })}
          </div>

          <p className="mt-5 text-sm text-body">
            Showing <span className="font-semibold text-heading">{filteredDoctors.length}</span>{' '}
            {filteredDoctors.length === 1 ? 'specialist' : 'specialists'}
            {selectedSpecialty !== 'All' ? ` in ${selectedSpecialty}` : ''}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DoctorsPage
