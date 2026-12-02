import { Component, type ErrorInfo, type ReactNode } from 'react'

type State = { hasError: boolean; message: string }

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(error: Error, _info: ErrorInfo) {
    console.error(error)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="min-h-screen bg-paper p-8 text-ink">
        <div className="mx-auto mt-20 max-w-lg rounded-2xl border hairline bg-surface p-7">
          <p className="font-mono text-2xs uppercase tracking-[.16em] text-bad">UI recovery</p>
          <h1 className="mt-2 text-xl font-semibold">RequireClear hit an unexpected error.</h1>
          <p className="mt-2 text-sm text-muted">Refresh the page to recover. The error was isolated from the rest of the application.</p>
          <pre className="mt-4 overflow-auto rounded-xl bg-black/30 p-3 text-xs text-faint">{this.state.message}</pre>
          <button onClick={() => location.reload()} className="mt-5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-paper">Reload RequireClear</button>
        </div>
      </div>
    )
  }
}
