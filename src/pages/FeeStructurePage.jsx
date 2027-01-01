import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShieldCheck, Calendar, Info, ArrowRight, X } from 'lucide-react'
import { FEES_DATA, FEE_CATEGORIES } from '../data/feesData'

function FeeStructurePage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFees = FEES_DATA.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory

    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.notes.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  const resetFilters = () => {
    setSelectedCategory('All')
    setSearchQuery('')
  }

  return (
    <div className="bg-background">
      <section className="bg-primary-dark py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
              Transparent Pricing Policy
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/70 px-3.5 py-1.5 text-xs font-medium text-white">
              <Calendar className="h-3.5 w-3.5" />
              Last Updated: January 2027
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Hospital Fee Structure
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Clear, upfront charges for consultations, diagnostics, rooms, and
            emergency procedures at Aryogya Seva Hospital.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3.5 rounded-2xl border border-primary/25 bg-light p-4 sm:p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-dark" />
            <p className="text-sm leading-relaxed text-heading">
              <span className="font-semibold">
                Government Fee Limits Notice:
              </span>{' '}
              All listed charges are indicative standard tariffs and remain
              subject to applicable state/central government fee caps and
              clinical requirements. Please confirm final estimates at the
              billing desk prior to admission or procedures.
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Filter fees by category"
            >
              {FEE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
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

            <div className="relative w-full lg:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search service or test..."
                aria-label="Search hospital fees"
                className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-10 text-sm text-heading placeholder:text-body/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-body hover:bg-light hover:text-heading"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
            {filteredFees.length > 0 ? (
              <>
                {/* Mobile Card Layout */}
                <div className="divide-y divide-border sm:hidden">
                  {filteredFees.map((item) => (
                    <div key={item.id} className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-heading text-sm font-semibold text-heading">
                          {item.name}
                        </h3>
                        <span className="shrink-0 font-heading text-base font-bold text-primary">
                          {item.fee}
                        </span>
                      </div>
                      <span className="mt-2 inline-block rounded-full bg-light px-2.5 py-0.5 text-[11px] font-semibold text-primary-dark">
                        {item.category}
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-body">
                        {item.notes}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Desktop Table Layout */}
                <div className="hidden overflow-x-auto sm:block">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b border-border bg-light/70">
                        <th className="px-6 py-4 font-heading text-xs font-bold uppercase tracking-wider text-heading">
                          Service / Procedure
                        </th>
                        <th className="px-6 py-4 font-heading text-xs font-bold uppercase tracking-wider text-heading">
                          Category
                        </th>
                        <th className="px-6 py-4 font-heading text-xs font-bold uppercase tracking-wider text-heading">
                          Details
                        </th>
                        <th className="px-6 py-4 text-right font-heading text-xs font-bold uppercase tracking-wider text-heading">
                          Standard Fee
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredFees.map((item) => (
                        <tr
                          key={item.id}
                          className="transition-colors duration-150 hover:bg-background"
                        >
                          <td className="px-6 py-4 font-heading text-sm font-semibold text-heading">
                            {item.name}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-block whitespace-nowrap rounded-full bg-light px-3 py-1 text-xs font-semibold text-primary-dark">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-body">
                            {item.notes}
                          </td>
                          <td className="px-6 py-4 text-right font-heading text-base font-bold text-primary whitespace-nowrap">
                            {item.fee}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="px-6 py-14 text-center">
                <p className="font-heading text-base font-bold text-heading">
                  No matching services found
                </p>
                <p className="mt-1 text-sm text-body">
                  Try a different search term or reset the category filter.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface p-6 shadow-xs sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-lg font-bold text-heading">
                Need a Custom Treatment Estimate?
              </h2>
              <p className="mt-1 text-sm text-body">
                Reach out to our billing helpdesk for package details or insurance queries.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Contact Billing Desk
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FeeStructurePage
