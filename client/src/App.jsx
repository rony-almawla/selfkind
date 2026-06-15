import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { MotionConfig } from 'framer-motion'
import { Layout } from './components/layout/Layout'
import { Spinner } from './components/common/Spinner'

// Route-level code splitting
const Home = lazy(() => import('./pages/Home'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const JournalPost = lazy(() => import('./pages/JournalPost'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Spinner className="h-7 w-7" />
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    // reducedMotion="user" makes every Framer Motion animation respect the
    // OS-level "reduce motion" setting automatically.
    <MotionConfig reducedMotion="user">
      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/journal/:slug" element={<JournalPost />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </AnimatePresence>
      </Suspense>
    </MotionConfig>
  )
}
