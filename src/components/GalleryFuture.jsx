import { motion } from 'framer-motion'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import HiddenHeart from './HiddenHeart'

export default function GalleryFuture() {
  return (
    <GalleryShell
      id="future"
      numeral="VII"
      name="The Future Wing"
      title="The Future Wing"
      subtitle="This part of the museum is still under construction. On purpose."
      tone="ink"
    >
      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {content.futureWing.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: i * 0.12 }}
            className="flex aspect-[3/4] flex-col items-center justify-center gap-4 border border-dashed border-[var(--color-gold)]/40 p-6 text-center"
          >
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" opacity="0.7">
              <rect x="3" y="3" width="18" height="18" rx="1" />
              <path d="M3 16l5-5 4 4 5-6 4 5" />
            </svg>
            <h3 className="font-display text-xl text-[var(--color-cream)]">{item.title}</h3>
            <p className="plaque-text font-display text-xs tracking-[0.2em] opacity-80">
              {item.status.toUpperCase()}
            </p>
          </motion.div>
        ))}
        <HiddenHeart id="heart-future" className="left-0 top-0" />
      </div>
    </GalleryShell>
  )
}
