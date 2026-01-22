import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Analytics } from "@vercel/analytics/react"
import './App.css'

// Floating orb component with physics-based animation
const FloatingOrb = ({ delay, duration, size, color, left, top }) => (
  <motion.div
    className="floating-orb"
    style={{
      width: size,
      height: size,
      background: color,
      left: `${left}%`,
      top: `${top}%`,
    }}
    animate={{
      y: [0, -30, 0, 30, 0],
      x: [0, 20, 0, -20, 0],
      scale: [1, 1.1, 1, 0.9, 1],
    }}
    transition={{
      duration,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
)

// Particle system for background ambiance
const Particle = ({ index }) => {
  const randomX = Math.random() * 100
  const randomDelay = Math.random() * 5
  const randomDuration = 10 + Math.random() * 20
  const randomSize = 2 + Math.random() * 4

  return (
    <motion.div
      className="particle"
      style={{
        left: `${randomX}%`,
        width: randomSize,
        height: randomSize,
      }}
      initial={{ y: '100vh', opacity: 0 }}
      animate={{ y: '-100vh', opacity: [0, 1, 1, 0] }}
      transition={{
        duration: randomDuration,
        delay: randomDelay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  )
}

// Individual letter animation component
const AnimatedLetter = ({ letter, index, isHovered }) => (
  <motion.span
    className="letter"
    initial={{ y: 100, opacity: 0, rotateX: -90 }}
    animate={{
      y: 0,
      opacity: 1,
      rotateX: 0,
    }}
    whileHover={{
      scale: 1.2,
      color: '#00ffff',
      textShadow: '0 0 40px #00ffff, 0 0 80px #00ffff',
    }}
    transition={{
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: index * 0.08,
    }}
    style={{ display: letter === ' ' ? 'inline' : 'inline-block' }}
  >
    {letter === ' ' ? '\u00A0' : letter}
  </motion.span>
)

// Glowing cursor follower
const CursorFollower = ({ mousePosition }) => (
  <motion.div
    className="cursor-follower"
    animate={{
      x: mousePosition.x - 150,
      y: mousePosition.y - 150,
    }}
    transition={{
      type: "spring",
      stiffness: 50,
      damping: 20,
    }}
  />
)

// Wave animation component
const Wave = ({ index }) => (
  <motion.div
    className={`wave wave-${index}`}
    animate={{
      d: [
        "M0,200 Q250,150 500,200 T1000,200 V300 H0 Z",
        "M0,200 Q250,250 500,200 T1000,200 V300 H0 Z",
        "M0,200 Q250,150 500,200 T1000,200 V300 H0 Z",
      ],
    }}
    transition={{
      duration: 3 + index,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
)

// Typewriter effect for subtitle
const TypewriterText = ({ text, delay = 2 }) => {
  const [displayText, setDisplayText] = useState('')
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    let currentIndex = 0
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex))
          currentIndex++
        } else {
          clearInterval(interval)
        }
      }, 50)
      return () => clearInterval(interval)
    }, delay * 1000)

    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)

    return () => {
      clearTimeout(timeout)
      clearInterval(cursorInterval)
    }
  }, [text, delay])

  return (
    <motion.p
      className="subtitle"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: delay - 0.5 }}
    >
      {displayText}
      <span className={`cursor ${showCursor ? 'visible' : ''}`}>|</span>
    </motion.p>
  )
}

// Rotating rings decoration
const RotatingRings = () => (
  <div className="rings-container">
    {[0, 1, 2].map((i) => (
      <motion.div
        key={i}
        className="ring"
        style={{
          width: 300 + i * 100,
          height: 300 + i * 100,
        }}
        animate={{ rotate: 360 }}
        transition={{
          duration: 20 + i * 5,
          repeat: Infinity,
          ease: "linear",
          direction: i % 2 === 0 ? "normal" : "reverse",
        }}
      />
    ))}
  </div>
)

// Loading screen
const LoadingScreen = ({ onComplete }) => (
  <motion.div
    className="loading-screen"
    initial={{ opacity: 1 }}
    animate={{ opacity: 0 }}
    transition={{ duration: 0.8, delay: 1.5 }}
    onAnimationComplete={onComplete}
  >
    <motion.div
      className="loading-bar"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="loading-text"
    >
      Initializing awesomeness...
    </motion.p>
  </motion.div>
)

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const helloWorld = "Hello World"

  const orbs = [
    { delay: 0, duration: 8, size: 300, color: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)', left: 10, top: 20 },
    { delay: 2, duration: 10, size: 400, color: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)', left: 70, top: 60 },
    { delay: 1, duration: 12, size: 350, color: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, transparent 70%)', left: 50, top: 10 },
    { delay: 3, duration: 9, size: 250, color: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, transparent 70%)', left: 80, top: 20 },
    { delay: 4, duration: 11, size: 280, color: 'radial-gradient(circle, rgba(245,158,11,0.2) 0%, transparent 70%)', left: 20, top: 70 },
  ]

  return (
    <div className="app">
      <AnimatePresence>
        {!isLoaded && (
          <LoadingScreen onComplete={() => {
            setIsLoaded(true)
            setTimeout(() => setShowContent(true), 100)
          }} />
        )}
      </AnimatePresence>

      {/* Animated gradient background */}
      <div className="gradient-bg" />

      {/* Grid overlay */}
      <div className="grid-overlay" />

      {/* Cursor follower glow */}
      <CursorFollower mousePosition={mousePosition} />

      {/* Floating orbs */}
      {orbs.map((orb, i) => (
        <FloatingOrb key={i} {...orb} />
      ))}

      {/* Particle system */}
      {[...Array(30)].map((_, i) => (
        <Particle key={i} index={i} />
      ))}

      {/* Rotating decorative rings */}
      <RotatingRings />

      {/* Main content */}
      {showContent && (
        <motion.main
          className="main-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {/* Decorative line */}
          <motion.div
            className="decorative-line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          />

          {/* Main heading */}
          <h1 className="main-title">
            {helloWorld.split('').map((letter, index) => (
              <AnimatedLetter
                key={index}
                letter={letter}
                index={index}
              />
            ))}
          </h1>

          {/* Glowing underline */}
          <motion.div
            className="title-underline"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          />

          {/* Typewriter subtitle */}
          <TypewriterText
            text="The most over-engineered greeting in the multiverse"
            delay={1.5}
          />

          {/* Feature badges */}
          <motion.div
            className="badges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3 }}
          >
            {['React', 'Framer Motion', 'Pure CSS', 'Overkill'].map((badge, i) => (
              <motion.span
                key={badge}
                className="badge"
                whileHover={{ scale: 1.1, y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>

          {/* Interactive button */}
          <motion.button
            className="cta-button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3.5, type: "spring" }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 40px rgba(139,92,246,0.5)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => alert('You clicked the button. What did you expect? More engineering?')}
          >
            <span className="button-text">Experience More</span>
            <span className="button-shine" />
          </motion.button>
        </motion.main>
      )}

      {/* Wave decorations at bottom */}
      <svg className="waves" viewBox="0 0 1000 300" preserveAspectRatio="none">
        <motion.path
          className="wave wave-1"
          d="M0,200 Q250,150 500,200 T1000,200 V300 H0 Z"
          animate={{
            d: [
              "M0,200 Q250,100 500,200 T1000,200 V300 H0 Z",
              "M0,200 Q250,250 500,200 T1000,200 V300 H0 Z",
              "M0,200 Q250,100 500,200 T1000,200 V300 H0 Z",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          className="wave wave-2"
          d="M0,220 Q250,180 500,220 T1000,220 V300 H0 Z"
          animate={{
            d: [
              "M0,220 Q250,260 500,220 T1000,220 V300 H0 Z",
              "M0,220 Q250,150 500,220 T1000,220 V300 H0 Z",
              "M0,220 Q250,260 500,220 T1000,220 V300 H0 Z",
            ],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          className="wave wave-3"
          d="M0,240 Q250,200 500,240 T1000,240 V300 H0 Z"
          animate={{
            d: [
              "M0,240 Q250,280 500,240 T1000,240 V300 H0 Z",
              "M0,240 Q250,200 500,240 T1000,240 V300 H0 Z",
              "M0,240 Q250,280 500,240 T1000,240 V300 H0 Z",
            ],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      {/* Corner decorations */}
      <div className="corner-decoration top-left" />
      <div className="corner-decoration top-right" />
      <div className="corner-decoration bottom-left" />
      <div className="corner-decoration bottom-right" />

      {/* Version badge */}
      <motion.div
        className="version-badge"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
      >
        v∞.0.0
      </motion.div>

      <Analytics />
    </div>
  )
}

export default App
