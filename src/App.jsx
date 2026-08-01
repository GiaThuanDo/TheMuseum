import { useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import Entrance from './components/Entrance'
import AudioToggle from './components/AudioToggle'
import CustomCursor from './components/CustomCursor'
import GalleryBeginning from './components/GalleryBeginning'
import GalleryWall from './components/GalleryWall'
import GalleryAdventures from './components/GalleryAdventures'
import GalleryLittleThings from './components/GalleryLittleThings'
import GalleryVersions from './components/GalleryVersions'
import GalleryLetters from './components/GalleryLetters'
import GalleryFuture from './components/GalleryFuture'
import FinalRoom from './components/FinalRoom'
import HiddenRoom from './components/HiddenRoom'
import { HeartsProvider } from './hooks/useHiddenHearts'
import { useAudio } from './hooks/useAudio'

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.2 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-[var(--color-gold)]"
    />
  )
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const { muted, toggle, start } = useAudio()

  const handleEnter = () => {
    setEntered(true)
    start()
  }

  return (
    <HeartsProvider>
      <CustomCursor />
      {!entered && <Entrance onEnter={handleEnter} />}

      {entered && (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="relative"
        >
          <ScrollProgress />
          <AudioToggle muted={muted} onToggle={toggle} />
          <GalleryBeginning />
          <GalleryWall />
          <GalleryAdventures />
          <GalleryLittleThings />
          <GalleryVersions />
          <GalleryLetters />
          <GalleryFuture />
          <FinalRoom />
          <HiddenRoom />
        </motion.main>
      )}
    </HeartsProvider>
  )
}
