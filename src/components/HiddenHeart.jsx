import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHiddenHearts } from '../hooks/useHiddenHearts'

/**
 * A near-invisible heart tucked into the page. Not announced to the
 * visitor — part of the site's easter-egg trail.
 */
export default function HiddenHeart({ id, className = '', style }) {
  const { collect, found } = useHiddenHearts()
  const [caught, setCaught] = useState(found.includes(id))

  const onClick = () => {
    collect(id)
    setCaught(true)
  }

  return (
    <button
      aria-label="A small detail in the room"
      onClick={onClick}
      className={`cursor-interactive absolute z-10 flex h-7 w-7 items-center justify-center opacity-[0.16] transition-opacity duration-500 hover:opacity-70 ${className}`}
      style={style}
    >
      <AnimatePresence>
        {caught ? (
          <motion.svg
            key="filled"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="var(--color-gold)"
          >
            <path d="M12 21s-6.7-4.35-9.3-8.1C.9 10.2 1.7 6.7 4.9 5.4c2-.8 4 .1 5.1 1.8 1.1-1.7 3.1-2.6 5.1-1.8 3.2 1.3 4 4.8 2.2 7.5C18.7 16.65 12 21 12 21z" />
          </motion.svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.4">
            <path d="M12 21s-6.7-4.35-9.3-8.1C.9 10.2 1.7 6.7 4.9 5.4c2-.8 4 .1 5.1 1.8 1.1-1.7 3.1-2.6 5.1-1.8 3.2 1.3 4 4.8 2.2 7.5C18.7 16.65 12 21 12 21z" />
          </svg>
        )}
      </AnimatePresence>
    </button>
  )
}
