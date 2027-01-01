import { Link } from 'react-router-dom'
import { ArrowRight, Target, Eye } from 'lucide-react'

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To deliver ethical, evidence-based medical care with clinical precision, empathy, and transparent pricing for every family.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      'To be the region’s most trusted multi-speciality hospital—known for clinical outcomes, patient safety, and accessible healthcare.',
  },
]

function AboutPreview() {
  return (
    <section className="border-b border-secondary/10 bg-background py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="group overflow-hidden rounded-3xl bg-surface p-2.5 shadow-md ring-1 ring-secondary/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:ring-primary/30">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern multi-speciality hospital lobby and clinical care wing"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-primary">
              About Aryogya Seva Hospital
            </span>

            <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight tracking-tight text-secondary sm:text-4xl">
              Built on Trust, Clinical Excellence &amp;{' '}
              <span className="text-primary">Humanity.</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Aryogya Seva Hospital brings together experienced specialists,
              modern diagnostic technology, and dedicated nursing teams under
              one roof—ensuring every patient receives timely, respectful, and
              clear medical guidance.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const IconComponent = pillar.icon
                return (
                  <div
                    key={pillar.title}
                    className="group relative overflow-hidden rounded-2xl bg-surface p-5 shadow-xs ring-1 ring-secondary/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:ring-primary/30"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full"
                    />
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold text-secondary transition-colors duration-200 group-hover:text-primary">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-8">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:shadow-md"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview
