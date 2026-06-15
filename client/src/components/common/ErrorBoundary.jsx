import { Component } from 'react'

/** Catches unexpected render errors and shows a calm, branded fallback. */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    // In production this is where you'd report to an error service.
    if (import.meta.env.DEV) console.error('ErrorBoundary caught:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false })
    window.location.assign('/')
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream-100 px-6 text-center">
          <p className="font-display text-5xl text-slate-300">Oh.</p>
          <h1 className="mt-4 font-display text-2xl text-slate-700">Something went off-balance.</h1>
          <p className="mt-3 max-w-sm text-sm text-ink-muted">
            An unexpected error occurred. Refreshing usually sets things right again.
          </p>
          <button onClick={this.handleReset} className="btn-primary mt-7">
            Return home
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
