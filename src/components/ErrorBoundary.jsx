import { Component } from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  handleReset = () => {
    this.setState({ hasError: false })
    window.location.href = '/'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[60vh] items-center justify-center bg-background px-4 py-16">
          <div className="max-w-md rounded-2xl border border-border bg-surface p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-light text-primary">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-heading text-xl font-bold text-heading">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-body">
              We encountered an unexpected issue loading this section. Please
              reload or return to the home page.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <RotateCcw className="h-4 w-4" />
              Return to Home
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
