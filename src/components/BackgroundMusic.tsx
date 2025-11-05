'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'
import dynamic from 'next/dynamic'

// Dynamically import ReactPlayer to avoid SSR issues
const ReactPlayer = dynamic(() => import('react-player'), { ssr: false })

interface BackgroundMusicProps {
  autoStart?: boolean
}

const BackgroundMusic = ({ autoStart = false }: BackgroundMusicProps) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)
  const playerRef = useRef<any>(null)

  const musicUrl = 'https://www.youtube.com/watch?v=fGloYC4kV8A'

  useEffect(() => {
    if (autoStart && isReady) {
      // Try to start music immediately when ready
      setIsPlaying(true)
      
      // Fallback: Try again after a short delay if needed
      const timer = setTimeout(() => {
        if (!isPlaying) {
          setIsPlaying(true)
        }
      }, 500)
      
      return () => clearTimeout(timer)
    }
  }, [autoStart, isReady, isPlaying])

  // Handle user interaction to enable autoplay
  useEffect(() => {
    const handleUserInteraction = () => {
      if (autoStart && isReady && !isPlaying) {
        setIsPlaying(true)
      }
    }

    // Listen for any user interaction to enable autoplay
    document.addEventListener('click', handleUserInteraction, { once: true })
    document.addEventListener('keydown', handleUserInteraction, { once: true })
    document.addEventListener('touchstart', handleUserInteraction, { once: true })

    return () => {
      document.removeEventListener('click', handleUserInteraction)
      document.removeEventListener('keydown', handleUserInteraction)
      document.removeEventListener('touchstart', handleUserInteraction)
    }
  }, [autoStart, isReady, isPlaying])

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
  }

  const handleReady = () => {
    setIsReady(true)
  }

  const handleError = (error: any) => {
    console.log('Music player error:', error)
  }

  return (
    <>
      {/* Hidden ReactPlayer */}
      <div style={{ display: 'none' }}>
        <ReactPlayer
          ref={playerRef}
          url={musicUrl}
          playing={isPlaying}
          loop={true}
          volume={0.15}
          width="0"
          height="0"
          onReady={handleReady}
          onError={handleError}
          config={{
            youtube: {
              playerVars: {
                autoplay: 1, // Enable autoplay
                controls: 0,
                disablekb: 1,
                fs: 0,
                iv_load_policy: 3,
                modestbranding: 1,
                rel: 0,
                showinfo: 0,
                mute: 0, // Don't mute initially
                start: 0, // Start from beginning
              },
            },
          }}
        />
      </div>

      {/* Music Toggle Button */}
      <AnimatePresence>
        {isReady && (
          <motion.div
            initial={{ opacity: 0, scale: 0, x: -20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="fixed bottom-6 left-6 z-40"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
          >
            <motion.button
              onClick={toggleMusic}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`relative p-4 rounded-full shadow-lg transition-all duration-300 ${
                isPlaying
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {/* Glow Effect when Playing */}
              {isPlaying && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 opacity-30 blur-lg"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              )}

              {/* Icon with Animation */}
              <motion.div
                animate={isPlaying ? { rotate: [0, 5, -5, 0] } : {}}
                transition={{
                  duration: 2,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "easeInOut",
                }}
              >
                {isPlaying ? (
                  <Volume2 size={20} />
                ) : (
                  <VolumeX size={20} />
                )}
              </motion.div>

              {/* Pulse Animation when Playing */}
              {isPlaying && (
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-white/30"
                  animate={{
                    scale: [1, 1.5],
                    opacity: [0.5, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                />
              )}
            </motion.button>

            {/* Tooltip */}
            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, x: -10, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: -10, y: 10 }}
                  className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-black/80 text-white text-sm rounded-lg whitespace-nowrap backdrop-blur-sm"
                >
                  Background Music {isPlaying ? 'On' : 'Off'}
                  <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/80" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default BackgroundMusic