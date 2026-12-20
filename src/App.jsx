import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/home/Hero'
import MarqueeBanner from './components/home/MarqueeBanner'
import SelectedWorks from './components/home/SelectedWorks'
import Contact from './components/home/Contact'
import ProjectDetail from './pages/ProjectDetail'
import Project3DDetail from './pages/Project3DDetail'
import ProjectDesignDetail from './pages/ProjectDesignDetail'
import WebsiteDetail from './pages/WebsiteDetail'

function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#0A213D] selection:bg-[#FFB800] selection:text-[#0A213D]">

      {/* Floating Pill Navbar in Deep Blue with Yellow Accent */}
      <Navbar />

      {/* Hero Section (Selection Box Tag, Dual-Pill Button, Organic Yellow Blob Portrait, Rotating Badge, Floating Cursors) */}
      <Hero />

      {/* Marquee Banner Ticker (Yellow Strip with Asterisks & Blue Text) */}
      <MarqueeBanner />

      {/* Selected Works Section */}
      <SelectedWorks />

      {/* Contact Section */}
      <Contact />

      {/* Minimalist Footer with Social Icons */}
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work/3d-portfolio" element={<Project3DDetail />} />
        <Route path="/work/3d-projects" element={<Project3DDetail />} />
        <Route path="/work/qupro-event-stage-2024" element={<Project3DDetail />} />
        <Route path="/work/design-portfolio" element={<ProjectDesignDetail />} />
        <Route path="/work/design-detail" element={<ProjectDesignDetail />} />
        <Route path="/work/website-portfolio" element={<WebsiteDetail />} />
        <Route path="/work/website-detail" element={<WebsiteDetail />} />
        <Route path="/work/web-development" element={<WebsiteDetail />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
      </Routes>
    </Router>
  )
}

export default App
