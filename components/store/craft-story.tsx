'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { LUXE_EASE, Reveal } from './motion'

const DETAILS = [
  { label: 'Fabric', value: 'Pure linen, cotton mul & raw silk, sourced from mills in Bhagalpur and Bengal.' },
  { label: 'Hand', value: 'Chikankari and finishing by karigars in our Kanth Road atelier.' },
  { label: 'Fit', value: 'Custom tailoring on request: tell us your measurements at checkout.' },
]

export function CraftStory() {
  return (
    <section id="craft" aria-labelledby="craft-heading" className="scroll-mt-20 bg-background py-20 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:gap-10 md:px-8">
        <div className="relative md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.1, ease: LUXE_EASE }}
            className="overflow-hidden bg-card"
          >
            <motion.img
              src="/images/craft.png"
              alt="Hands embroidering fine chikankari on ivory cotton mul"
              loading="lazy"
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: LUXE_EASE }}
              className="aspect-[4/5] w-full object-cover"
            />
          </motion.div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Fig. 01 — Chikankari, 40 hours per kurta</p>
        </div>

        <div className="flex flex-col md:col-span-6 md:col-start-7 md:pt-24">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">The Craft & Fabric Story</p>
            <h2 id="craft-heading" className="mt-5 text-balance font-serif text-4xl font-normal leading-[1.05] md:text-6xl">
              Slow hands, <em className="italic text-accent">honest</em> cloth
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
              Every Aura piece begins as a bolt of natural fibre and ends in the hands of a karigar who has spent a lifetime with the needle. We cut in small
              batches, finish by hand, and let the fabric breathe the way it was meant to.
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 overflow-hidden bg-card">
            <img
              src="/images/fabric.png"
              alt="Folded bolts of ivory, sage and rust linen on an atelier table"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </Reveal>

          <dl className="mt-10 flex flex-col">
            {DETAILS.map((d, i) => (
              <Reveal key={d.label} delay={0.1 + i * 0.08} className="flex gap-6 border-t border-border py-5">
                <dt className="w-16 shrink-0 text-[11px] font-medium uppercase tracking-[0.2em]">{d.label}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{d.value}</dd>
              </Reveal>
            ))}
          </dl>

          <Reveal delay={0.2}>
            <motion.a
              href="#lookbook"
              whileTap={{ scale: 0.97 }}
              className="group mt-6 inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-500 hover:bg-accent"
            >
              Explore Lookbook
              <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
