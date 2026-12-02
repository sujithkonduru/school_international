import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AdminApp } from './admin/AdminApp'
import { CursorSpotlight } from './components/common/CursorSpotlight'
import { PageTransition } from './components/common/PageTransition'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import ArtsPage from './pages/ArtsPage'
import AthleticsPage from './pages/AthleticsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import NewsEventsPage from './pages/NewsEventsPage'
import ContactPage from './pages/ContactPage'
import './App.css'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
        <Route path="/academics" element={<PageTransition><AcademicsPage /></PageTransition>} />
        <Route path="/arts" element={<PageTransition><ArtsPage /></PageTransition>} />
        <Route path="/athletics" element={<PageTransition><AthleticsPage /></PageTransition>} />
        <Route path="/admissions" element={<PageTransition><AdmissionsPage /></PageTransition>} />
        <Route path="/news-events" element={<PageTransition><NewsEventsPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  )
}

function PublicWebsite() {
  return (
    <div className="public-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <AnimatedRoutes />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <CursorSpotlight />
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<PublicWebsite />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
