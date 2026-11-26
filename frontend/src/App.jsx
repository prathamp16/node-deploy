import { useState, useEffect } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Architecture from './components/Architecture'
import ApiPlayground from './components/ApiPlayground'
import Deployment from './components/Deployment'
import TechStack from './components/TechStack'
import Security from './components/Security'
import DocumentationSection from './components/DocumentationSection'
import DocsDrawer from './components/DocsDrawer'
import Footer from './components/Footer'
import { useReducedMotion } from './hooks/useReducedMotion'

export default function App() {
  const [docsOpen, setDocsOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#091326] text-[#F5EBD8] selection:bg-[#E31837] selection:text-[#FFF9EF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#E31837] focus:text-[#FFF9EF] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onOpenDocs={() => setDocsOpen(true)} />

        <main id="main-content">
          <Hero />
          <Overview />
          <Architecture />
          <ApiPlayground />
          <Deployment />
          <TechStack />
          <Security />
          <DocumentationSection onOpenDocs={() => setDocsOpen(true)} />
        </main>

        <Footer onOpenDocs={() => setDocsOpen(true)} />

        <DocsDrawer open={docsOpen} onClose={() => setDocsOpen(false)} />

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={() =>
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
              }
              aria-label="Scroll back to top"
              className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-[#101C36] border border-[#263754] hover:border-[#E31837] text-[#F5EBD8] hover:text-[#FFF9EF] flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E31837]"
            >
              <ArrowUp size={18} className="text-[#E31837]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
