import React from 'react'

type State = { hasError: boolean; message?: string }

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(err: any): State {
    return { hasError: true, message: String(err?.message || err) }
  }

  componentDidCatch(error: any, info: any) {
    // eslint-disable-next-line no-console
    console.error('ErrorBoundary caught error', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 16 }}>
          <h3>Something went wrong</h3>
          <pre style={{ whiteSpace: 'pre-wrap', opacity: .8 }}>{this.state.message}</pre>
        </div>
      )
    }
    return this.props.children
  }
}
