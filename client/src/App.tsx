import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import CustomCursor from './components/CustomCursor'
import GlobalLottieLoader from './components/GlobalLottieLoader'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import { useGlobalLoading } from './lib/globalLoading'

export default function App() {
  const location = useLocation()
  const isNetworkLoading = useGlobalLoading()
  const [isDomBootLoading, setIsDomBootLoading] = useState(true)

  useEffect(() => {
    let finishTimeout: ReturnType<typeof setTimeout> | undefined

    const finishBootLoading = () => {
      finishTimeout = setTimeout(() => {
        setIsDomBootLoading(false)
      }, 250)
    }

    const safetyTimeout = setTimeout(() => {
      setIsDomBootLoading(false)
    }, 4500)

    if (document.readyState === 'complete') {
      finishBootLoading()
    } else {
      window.addEventListener('load', finishBootLoading, { once: true })
    }

    return () => {
      if (finishTimeout) clearTimeout(finishTimeout)
      clearTimeout(safetyTimeout)
      window.removeEventListener('load', finishBootLoading)
    }
  }, [])

  const showGlobalLoader = isDomBootLoading || isNetworkLoading

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--color-cream)', color: 'var(--color-ink)' }}>
      <CustomCursor />
      <GlobalLottieLoader visible={showGlobalLoader} />
      <Navbar />
      <main className="flex-1">
        <PageTransition>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/proyectos/:id" element={<ProjectDetail />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
    </div>
  )
}
