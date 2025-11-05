'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HeroSection from '@/components/HeroSection'
import AboutSection from '@/components/AboutSection'
import ProjectsSection from '@/components/ProjectsSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import ChatBot from '@/components/ChatBot'
import ScrollToTop from '@/components/ScrollToTop'
import CursorEffect from '@/components/CursorEffect'
import Preloader from '@/components/Preloader'
import BackgroundMusic from '@/components/BackgroundMusic'


export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [showPreloader, setShowPreloader] = useState(true)
  const [startMusic, setStartMusic] = useState(false)


  useEffect(() => {
    setMounted(true)
    
    // Fallback: Hide preloader after 5 seconds if it doesn't complete
    const fallbackTimer = setTimeout(() => {
      setShowPreloader(false)
    }, 5000)
    
    return () => clearTimeout(fallbackTimer)
  }, [])

  const handlePreloaderComplete = () => {
    setShowPreloader(false)
    // Start music immediately after preloader completes
    setStartMusic(true)
  }

  if (!mounted) {
    return null
  }

  return (
    <>
      <AnimatePresence mode="wait">
        {showPreloader && (
          <Preloader key="preloader" onComplete={handlePreloaderComplete} />
        )}
      </AnimatePresence>

      {!showPreloader && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative min-h-screen bg-white dark:bg-dark-300 transition-colors duration-300"
        >
          <CursorEffect />
          <Navbar />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <ContactSection />
            <Footer />
          </motion.div>

          <ChatBot />
          <ScrollToTop />
          <BackgroundMusic autoStart={startMusic} />
        </motion.main>
      )}
    </>
  )
}