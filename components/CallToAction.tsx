'use client'

import { motion } from 'framer-motion'

export default function CallToAction() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* CTA CARD */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-blue-600 rounded-3xl px-6 md:px-12 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
        >
          {/* Decorative glow */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-black/10 rounded-full blur-3xl" />

          {/* TEXT */}
          <div className="relative z-10 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="text-xs md:text-sm text-blue-100 mb-1"
            >
              We are happy to hear from you!
            </motion.p>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl font-bold text-white"
            >
              Contact Our Experts Now
            </motion.h3>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="relative z-10 bg-blue-900 hover:bg-blue-950 text-white px-7 py-3 rounded-xl font-semibold shadow-lg"
          >
            Contact Us!
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
