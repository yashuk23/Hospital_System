import { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const CONTACT_INFO = [
  {
    icon: MapPin,
    title: 'Hospital Address',
    detail: 'Aryogya Seva Hospital, Main Healthcare Avenue, Sector 4, Pune, Maharashtra 411001',
  },
  {
    icon: Phone,
    title: 'Phone & 24/7 Emergency',
    detail: '+91 20 1234 5678  |  Emergency: +91 98765 43210',
  },
  {
    icon: Mail,
    title: 'Email Desk',
    detail: 'care@aryogyasevahospital.com',
  },
  {
    icon: Clock,
    title: 'OPD & Visiting Hours',
    detail: 'Mon – Sat: 9:00 AM – 7:00 PM  |  Emergency: 24/7',
  },
]

const DEPARTMENTS = [
  'General Medicine',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Diagnostics & Lab',
]

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    department: 'General Medicine',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.'
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please enter your inquiry or appointment request.'
    }
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setIsSubmitted(true)
    setFormData({
      name: '',
      phone: '',
      department: 'General Medicine',
      message: '',
    })
  }

  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-light">
            Contact &amp; Appointments
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Get in Touch with Aryogya Seva Hospital
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-light/90 sm:text-lg">
            Book an outpatient appointment, inquire about facilities, or reach
            our 24/7 emergency desk.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              {CONTACT_INFO.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-heading text-sm font-bold text-heading">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-sm leading-relaxed text-body">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs sm:p-8 lg:p-10">
                <h2 className="font-heading text-2xl font-bold text-heading">
                  Send a Message or Request an Appointment
                </h2>
                <p className="mt-1.5 text-sm text-body">
                  Our patient coordination team will call you back to confirm
                  your preferred slot.
                </p>

                {isSubmitted && (
                  <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/30 bg-light p-4 text-sm text-heading">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <p className="font-semibold">
                        Thank you! Your request has been received.
                      </p>
                      <p className="mt-0.5 text-xs text-body">
                        Our hospital desk will contact you shortly to confirm your appointment.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-heading"
                    >
                      Patient / Visitor Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-primary-dark">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-heading"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-primary-dark">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="department"
                        className="block text-sm font-semibold text-heading"
                      >
                        Department
                      </label>
                      <select
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-heading focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-heading"
                    >
                      Message or Preferred Date/Time
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Briefly describe your symptoms, preferred doctor, or inquiry..."
                      className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-heading placeholder:text-body/60 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-primary-dark">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-md sm:w-auto"
                  >
                    <Send className="h-4 w-4" />
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
