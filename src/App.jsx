import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AdminApp } from './admin/AdminApp'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import AcademicsPage from './pages/AcademicsPage'
import ArtsPage from './pages/ArtsPage'
import AthleticsPage from './pages/AthleticsPage'
import AdmissionsPage from './pages/AdmissionsPage'
import NewsEventsPage from './pages/NewsEventsPage'
import './App.css'

function PublicWebsite() {
  return (
    <div className="public-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/academics" element={<AcademicsPage />} />
          <Route path="/arts" element={<ArtsPage />} />
          <Route path="/athletics" element={<AthleticsPage />} />
          <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/news-events" element={<NewsEventsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/*" element={<PublicWebsite />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
