import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const DEPARTMENTS = [
  'General Medicine',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Diagnostics & Lab',
]

function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2)
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1)
  }
  return digits
}

function ContactPage() {
  const [searchParams] = useSearchParams()
  const deptParam = searchParams.get('department')
  const matchedDept = DEPARTMENTS.find(
    (d) => d.toLowerCase() === (deptParam || '').toLowerCase()
  )

  const [departmentOverride, setDepartmentOverride] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  })

  const selectedDepartment = departmentOverride ?? matchedDept ?? 'General Medicine'

  const [errors, setErrors] = useState({})
  const [submittedRef, setSubmittedRef] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'department') {
      setDepartmentOverride(value)
      return
    }
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }
    const cleanPhone = normalizePhone(formData.phone)
    if (!/^\d{10}$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      newErrors.message = 'Please enter your inquiry or preferred appointment time.'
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

    const refId = `ASH-${Date.now().toString().slice(-6)}`
    try {
      const existing = JSON.parse(localStorage.getItem('hospital-inquiries') || '[]')
      existing.unshift({
        id: refId,
        department: selectedDepartment,
        createdAt: new Date().toISOString(),
      })
      localStorage.setItem('hospital-inquiries', JSON.stringify(existing.slice(0, 10)))
    } catch {
      // Ignore storage errors
    }

    setErrors({})
    setSubmittedRef({ id: refId, department: selectedDepartment })
    setDepartmentOverride(null)
    setFormData({
      name: '',
      phone: '',
      message: '',
    })
  }

  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            Contact &amp; Appointments
          </span>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Get in Touch with Aryogya Seva Hospital
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Book an outpatient appointment, inquire about facilities, or reach
            our 24/7 emergency desk.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-heading">
                    Hospital Address
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    Aryogya Seva Hospital, Main Healthcare Avenue, Sector 4, Pune, Maharashtra 411001
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-heading">
                    Phone &amp; 24/7 Emergency
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    <a href="tel:+912012345678" className="hover:text-primary hover:underline">
                      +91 20 1234 5678
                    </a>{' '}
                    | Emergency:{' '}
                    <a href="tel:+919876543210" className="font-semibold text-heading hover:text-primary hover:underline">
                      +91 98765 43210
                    </a>
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-heading">
                    Email Desk
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    <a
                      href="mailto:care@aryogyasevahospital.com"
                      className="break-all hover:text-primary hover:underline"
                    >
                      care@aryogyasevahospital.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-sm font-bold text-heading">
                    OPD &amp; Visiting Hours
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-body">
                    Mon – Sat: 9:00 AM – 7:00 PM | Emergency: 24/7
                  </p>
                </div>
              </div>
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

                {submittedRef && (
                  <div
                    role="status"
                    className="mt-6 flex items-start justify-between gap-3 rounded-xl border border-primary/30 bg-light p-4 text-sm text-heading"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <div>
                        <p className="font-semibold">
                          Thank you! Your request ({submittedRef.id}) has been received.
                        </p>
                        <p className="mt-0.5 text-xs text-body">
                          Our {submittedRef.department} desk will contact you shortly to confirm your appointment.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="text-xs font-semibold text-primary-dark hover:underline"
                    >
                      Dismiss
                    </button>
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
                      autoComplete="name"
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
                        autoComplete="tel"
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
                        value={selectedDepartment}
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
