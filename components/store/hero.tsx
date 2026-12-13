'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { LUXE_EASE, MaskLine } from './motion'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  return (
    <section ref={ref} id="top" className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-6 md:grid-cols-12 md:px-8 md:pb-24 md:pt-10">
      <div className="flex flex-col justify-center md:col-span-5 md:py-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: LUXE_EASE }}
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent"
        >
          Autumn / Festive 2026
        </motion.p>
        <h1 className="mt-6 font-serif text-5xl font-normal leading-[1.02] md:text-6xl lg:text-7xl">
          <MaskLine delay={0.15}>Effortless</MaskLine>
          <MaskLine delay={0.27}>Silhouettes for</MaskLine>
          <MaskLine delay={0.39}>
            <em className="italic text-accent">Every</em> Season
          </MaskLine>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: LUXE_EASE }}
          className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
        >
          Curated contemporary & festive wear crafted with breathable fabrics and timeless tailoring.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: LUXE_EASE }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <motion.a
            href="#shop"
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 bg-primary px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors duration-500 hover:bg-accent"
          >
            Shop New Collection
            <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            href="#lookbook"
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center border-b border-foreground pb-1 text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
          >
            Explore Lookbook
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, ease: LUXE_EASE }}
        className="relative overflow-hidden bg-card md:col-span-7"
      >
        <motion.div style={{ y: imageY }} className="h-full will-change-transform">
          <motion.img
            src="/images/hero.png"
            alt="Model in an ivory linen kurta set with a terracotta dupatta against a sand plaster wall"
            initial={{ scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: LUXE_EASE }}
            className="aspect-[4/5] h-full w-full object-cover md:aspect-auto md:min-h-[640px]"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: LUXE_EASE }}
          className="absolute bottom-5 left-5 bg-background/80 px-5 py-4 backdrop-blur-md"
        >
          <p className="font-serif text-xl italic">The Noor Edit</p>
          <p className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Hand-embroidered cotton mul</p>
        </motion.div>
      </motion.div>
    </section>
  )
}
