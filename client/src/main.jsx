import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ErrorBoundary } from './components/common/ErrorBoundary'
import { CookieConsentProvider } from './context/CookieConsentContext'
import { ToastProvider } from './context/ToastContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <CookieConsentProvider>
          <ToastProvider>
            <App />
          </ToastProvider>
        </CookieConsentProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)
