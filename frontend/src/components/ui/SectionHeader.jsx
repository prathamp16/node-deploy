import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export default function SectionHeader({ index, eyebrow, title, subtitle, align = 'center' }) {
  const prefersReducedMotion = useReducedMotion()
  const isLeft = align === 'left'

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className={`${isLeft ? 'text-left' : 'text-center mx-auto max-w-2xl'} mb-14 md:mb-16`}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#263754] bg-[#101C36] text-xs font-mono uppercase tracking-[0.18em] text-[#A6A9B0] mb-5 ${
          isLeft ? '' : 'mx-auto'
        }`}
      >
        <span className="text-[#E31837] font-bold">{index}</span>
        <span className="h-3 w-px bg-[#263754]" aria-hidden="true" />
        <span className="text-[#F5EBD8]">{eyebrow}</span>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FFF9EF] tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#A6A9B0] text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
