import { motion } from 'framer-motion'
import content from '../data/content.json'
import GalleryShell from './GalleryShell'
import SecretFlower from './SecretFlower'
import HiddenHeart from './HiddenHeart'

export default function GalleryBeginning() {
  const { eyebrow, title, date, image, paragraph } = content.beginning

  return (
    <GalleryShell id="beginning" numeral="I" name="The Beginning" title={title}>
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative rounded-sm border border-[var(--color-gold)]/30 bg-[var(--color-warmwhite)] p-3 shadow-[0_30px_60px_-25px_rgba(46,33,21,0.35)]">
            <img
              src={import.meta.env.BASE_URL + image}
              alt="Where the story began"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-[2px] object-cover"
            />
          </div>
          <HiddenHeart id="heart-beginning" className="-bottom-2 -left-2" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <p className="plaque-text mb-3 font-display text-sm italic tracking-wide">{date}</p>
          <p className="text-pretty font-body text-lg font-light leading-relaxed text-[var(--color-brown-soft)] sm:text-xl">
            {paragraph}
          </p>
          <div className="mt-8">
            <SecretFlower />
          </div>
        </motion.div>
      </div>
    </GalleryShell>
  )
}
