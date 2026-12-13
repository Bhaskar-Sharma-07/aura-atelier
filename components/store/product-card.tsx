'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { SIZES, formatINR, type Product, type Size } from '@/lib/products'
import { useStore } from './store-provider'
import { LUXE_EASE } from './motion'

const FALLBACK = '/images/hero.png'

function DrawnCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <motion.path
        d="M5 12.5l4.5 4.5L19 7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, ease: LUXE_EASE, delay: 0.08 }}
      />
    </svg>
  )
}

export function ProductCard({ product }: { product: Product }) {
  const { addToBag, wishlist, toggleWishlist } = useStore()
  const [size, setSize] = useState<Size | null>(null)
  const [needsSize, setNeedsSize] = useState(false)
  const [added, setAdded] = useState(false)
  const [src, setSrc] = useState(product.image)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const wished = wishlist.includes(product.id)

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current)
  }, [])

  const handleAdd = (chosen: Size | null = size) => {
    if (!chosen) {
      setNeedsSize(true)
      return
    }
    addToBag(product, chosen)
    setAdded(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setAdded(false), 1600)
  }

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-card">
        <img
          src={src}
          alt={`${product.name} in ${product.fabric}`}
          loading="lazy"
          onError={() => setSrc(FALLBACK)}
          className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.06]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,color-mix(in_oklab,var(--accent)_28%,transparent)_100%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        {product.tag && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${
              product.tag === 'New' ? 'bg-sage text-sage-foreground' : 'bg-background/80 text-foreground backdrop-blur-md'
            }`}
          >
            {product.tag}
          </span>
        )}
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={wished}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-md transition-transform duration-300 hover:scale-110"
        >
          <motion.span key={String(wished)} initial={{ scale: wished ? 0.5 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 420, damping: 14 }}>
            <Heart className={`size-4 ${wished ? 'fill-accent text-accent' : ''}`} />
          </motion.span>
        </motion.button>

        <div className="absolute inset-x-3 bottom-3 hidden translate-y-[calc(100%+0.75rem)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-focus-within:translate-y-0 group-hover:translate-y-0 md:block">
          <div className="border border-background/40 bg-background/70 p-3 backdrop-blur-md">
            <p className="text-center text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/70">Quick Add</p>
            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {SIZES.map((s) => (
                <motion.button
                  key={s}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setSize(s)
                    setNeedsSize(false)
                    handleAdd(s)
                  }}
                  className="border border-foreground/15 bg-background/50 py-1.5 text-xs font-medium transition-colors duration-300 hover:border-foreground hover:bg-primary hover:text-primary-foreground"
                  aria-label={`Quick add ${product.name} size ${s}`}
                >
                  {s}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-xl leading-tight">{product.name}</h3>
          <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{product.fabric}</p>
        </div>
        <p className="shrink-0 text-sm font-medium">{formatINR(product.price)}</p>
      </div>

      <fieldset className="mt-4">
        <legend className="sr-only">Select size for {product.name}</legend>
        <div className="flex gap-2">
          {SIZES.map((s) => (
            <motion.button
              key={s}
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-pressed={size === s}
              onClick={() => {
                setSize(s)
                setNeedsSize(false)
              }}
              className={`flex size-9 items-center justify-center rounded-full border text-xs font-medium transition-colors duration-300 ${
                size === s ? 'border-foreground bg-primary text-primary-foreground' : 'border-border hover:border-foreground'
              }`}
            >
              {s}
            </motion.button>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-1.5 h-4 text-xs text-accent">
        {needsSize ? 'Please select a size' : ''}
      </p>

      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => handleAdd()}
        className={`mt-2 flex h-12 items-center justify-center gap-2 overflow-hidden text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-500 ${
          added ? 'bg-sage text-sage-foreground' : 'border border-foreground hover:bg-primary hover:text-primary-foreground'
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {added ? (
            <motion.span
              key="added"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXE_EASE }}
              className="flex items-center gap-2"
            >
              <DrawnCheck /> Added to Bag
            </motion.span>
          ) : (
            <motion.span
              key="add"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXE_EASE }}
            >
              Add to Bag
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </article>
  )
}
