import { useMemo } from 'react'
import { motion } from 'framer-motion'

/**
 * Floating dust motes + soft light rays that drift behind every gallery.
 * Purely decorative, pointer-events disabled, respects reduced motion via CSS.
 */
export default function AmbientBackground({ variant = 'light' }) {
  const dust = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.4,
        duration: 14 + Math.random() * 16,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 60,
      })),
    []
  )

  const dark = variant === 'dark'

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* light rays */}
      <div
        className="absolute -top-1/4 left-1/2 h-[140%] w-[70%] -translate-x-1/2 opacity-[0.12]"
        style={{
          background: `conic-gradient(from 180deg at 50% 0%, transparent 0deg, ${
            dark ? '#D4B679' : '#D4B679'
          } 8deg, transparent 20deg, transparent 340deg, ${dark ? '#D4B679' : '#D4B679'} 352deg, transparent 360deg)`,
          filter: 'blur(6px)',
        }}
      />
      {dust.map((d) => (
        <motion.span
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: `${d.left}%`,
            width: d.size,
            height: d.size,
            top: '-5%',
            background: dark ? 'rgba(212,182,121,0.55)' : 'rgba(139,107,60,0.35)',
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, d.drift],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
