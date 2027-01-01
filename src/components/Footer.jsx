import { Link } from 'react-router-dom'
import { HeartPulse, Phone, Mail } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Doctors', path: '/doctors' },
  { label: 'Services', path: '/services' },
  { label: 'Facilities', path: '/facilities' },
  { label: 'Fee Structure', path: '/fees' },
  { label: 'Contact', path: '/contact' },
]

function Footer() {
  return (
    <footer className="border-t border-border bg-primary-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
              <HeartPulse className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span className="block font-heading text-base font-bold text-white">
                Aryogya Seva Hospital
              </span>
              <span className="block text-xs text-white/80">
                Main Healthcare Avenue, Sector 4, Pune
              </span>
            </div>
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-xs font-medium text-white/85 transition-colors hover:text-white sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-xs text-white/90">
            <a
              href="tel:+912012345678"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              +91 20 1234 5678
            </a>
            <a
              href="mailto:care@aryogyasevahospital.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              care@aryogyasevahospital.com
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-white/15 pt-4 text-center text-xs text-white/75 sm:flex-row sm:text-left">
          <p>&copy; {new Date().getFullYear()} Aryogya Seva Hospital. All rights reserved.</p>
          <p>24/7 Emergency, Trauma &amp; ICU Care</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
