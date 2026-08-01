import { motion } from 'framer-motion'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'

export default function GalleryLittleThings() {
  return (
    <GalleryShell
      id="little-things"
      numeral="IV"
      name="The Little Things"
      title="The Little Things"
      subtitle="Nothing here is extraordinary — that's exactly why it matters."
      tone="beige"
    >
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {content.littleThings.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.1 }}
            className="group"
          >
            <div className="overflow-hidden rounded-sm border border-[var(--color-gold)]/20 bg-[var(--color-warmwhite)]">
              <img
                src={import.meta.env.BASE_URL + item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="mt-4 font-display text-lg text-[var(--color-brown)]">{item.title}</p>
            <p className="mt-1 font-body text-sm font-light leading-relaxed text-[var(--color-brown-soft)]">
              {item.note}
            </p>
          </motion.div>
        ))}
      </div>
    </GalleryShell>
  )
}
