import { motion } from 'framer-motion'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import HiddenHeart from './HiddenHeart'

export default function GalleryVersions() {
  return (
    <GalleryShell
      id="versions"
      numeral="V"
      name="My Favorite Versions of You"
      title="My Favorite Versions of You"
      subtitle="A collection portrait series. Every one of them, I'd choose again."
    >
      <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {content.versionsOfYou.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="cursor-interactive overflow-hidden rounded-sm border border-[var(--color-gold)]/25 bg-[var(--color-warmwhite)] shadow-[0_20px_45px_-22px_rgba(46,33,21,0.4)]"
          >
            <div className="overflow-hidden">
              <img
                src={import.meta.env.BASE_URL + v.image}
                alt={v.title}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl text-[var(--color-brown)]">{v.title}</h3>
              <p className="mt-2 font-body text-sm font-light leading-relaxed text-[var(--color-brown-soft)]">
                {v.paragraph}
              </p>
            </div>
          </motion.div>
        ))}
        <HiddenHeart id="heart-versions" className="bottom-0 right-2" />
      </div>
    </GalleryShell>
  )
}
