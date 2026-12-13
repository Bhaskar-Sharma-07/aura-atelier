'use client'

import { motion } from 'framer-motion'
import { useStore } from './store-provider'

const NOTES = [
  { title: 'Breathable by design', body: 'Linen, cotton mul and modal chosen for long North Indian summers.' },
  { title: 'Tailored in Moradabad', body: 'Cut and finished by our in-house karigars on Kanth Road.' },
  { title: 'Made in small batches', body: 'Limited runs, so every piece feels considered — never mass-produced.' },
]

export function Lookbook() {
  const { setFilter } = useStore()
  return (
    <section id="lookbook" aria-labelledby="lookbook-heading" className="scroll-mt-20 bg-card py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden"
        >
          <img
            src="/images/lookbook.png"
            alt="Two models in coordinated sage and cream linen walking through a sandstone courtyard"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover sm:aspect-[16/9]"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-gradient-to-t from-foreground/70 to-transparent p-6 text-primary-foreground md:p-12">
            <p className="text-xs uppercase tracking-[0.3em]">Lookbook — Vol. 04</p>
            <h2 id="lookbook-heading" className="max-w-xl text-balance font-serif text-4xl leading-tight md:text-6xl">
              Courtyard Afternoons
            </h2>
            <a
              href="#shop"
              onClick={() => setFilter('coords')}
              className="w-fit border-b border-primary-foreground pb-1 text-xs uppercase tracking-[0.2em]"
            >
              Shop the Co-ords
            </a>
          </div>
        </motion.div>

        <ul className="mt-14 grid gap-10 md:grid-cols-3">
          {NOTES.map((n, i) => (
            <motion.li
              key={n.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="border-t border-foreground/20 pt-5"
            >
              <h3 className="font-serif text-2xl">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{n.body}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
