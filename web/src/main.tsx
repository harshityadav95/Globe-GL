import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './styles.css'
import ErrorBoundary from './components/ErrorBoundary'

const root = document.getElementById('root')!

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const swUrl = new URL('sw.js', import.meta.env.BASE_URL)
  navigator.serviceWorker.register(swUrl, { scope: import.meta.env.BASE_URL }).catch((e) => {
    // eslint-disable-next-line no-console
    console.warn('SW registration failed', e)
  })
}
