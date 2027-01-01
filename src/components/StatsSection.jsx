import { Award, UserRoundCheck, Building2, Activity } from 'lucide-react'

const HOSPITAL_STATS = [
  {
    icon: Award,
    value: '25+',
    label: 'Years of Experience',
    description: 'Serving families with trusted clinical care',
  },
  {
    icon: UserRoundCheck,
    value: '60+',
    label: 'Specialist Doctors',
    description: 'Experienced physicians & surgeons across fields',
  },
  {
    icon: Building2,
    value: '12+',
    label: 'Medical Departments',
    description: 'Coordinated multi-speciality outpatient & inpatient units',
  },
  {
    icon: Activity,
    value: '10+',
    label: 'Available Facilities',
    description: '24/7 ICU, Emergency, Lab, OT & Pharmacy',
  },
]

function StatCard({ icon: Icon, value, label, description }) {
  return (
    <div className="group rounded-2xl border border-border bg-surface p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
        <Icon className="h-6 w-6" />
      </div>

      <p className="mt-5 font-heading text-3xl font-bold tracking-tight text-heading sm:text-4xl">
        {value}
      </p>
      <h3 className="mt-1 font-heading text-base font-semibold text-heading">
        {label}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-body">
        {description}
      </p>
    </div>
  )
}

function StatsSection() {
  return (
    <section
      aria-label="Hospital key statistics"
      className="border-b border-border bg-light py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOSPITAL_STATS.map((stat) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              description={stat.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
