'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { FILTERS, PRODUCTS } from '@/lib/products'
import { ProductCard } from './product-card'
import { useStore } from './store-provider'

type Sort = 'featured' | 'low' | 'high'

export function Catalogue() {
  const { filter, setFilter, query, setQuery } = useStore()
  const [sort, setSort] = useState<Sort>('featured')

  const products = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = PRODUCTS.filter((p) => (filter === 'all' || p.category === filter) && (!q || `${p.name} ${p.fabric}`.toLowerCase().includes(q)))
    return [...list].sort((a, b) => (sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : a.featured - b.featured))
  }, [filter, query, sort])

  return (
    <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-20 border-t border-border bg-background py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">The Collection</p>
            <h2 id="shop-heading" className="mt-4 text-balance font-serif text-4xl font-normal md:text-6xl">
              Pieces made to be <em className="italic text-accent">lived</em> in
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Small-batch garments, finished by hand. Free shipping on orders above ₹1,999.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-col gap-4 border-b border-border pb-4 md:flex-row md:items-center md:justify-between">
          <div role="tablist" aria-label="Filter by category" className="-mx-5 flex gap-1 overflow-x-auto px-5 md:mx-0 md:px-0">
            {FILTERS.map((f) => (
              <motion.button
                key={f.id}
                type="button"
                role="tab"
                whileTap={{ scale: 0.97 }}
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                  filter === f.id ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-primary"
                  />
                )}
                <span className="relative">{f.label}</span>
              </motion.button>
            ))}
          </div>
          <div className="relative flex items-center gap-2 self-start md:self-auto">
            <label htmlFor="sort" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Sort
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none bg-transparent py-1 pl-1 pr-6 text-sm focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-0 size-4" aria-hidden />
          </div>
        </div>

        {query && (
          <p className="mt-6 text-sm text-muted-foreground">
            Showing results for <span className="font-medium text-foreground">&ldquo;{query}&rdquo;</span>{' '}
            <button type="button" onClick={() => setQuery('')} className="underline underline-offset-4 hover:text-accent">
              clear
            </button>
          </p>
        )}

        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {products.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {products.length === 0 && (
          <p className="py-20 text-center font-serif text-2xl text-muted-foreground">No pieces match your search — try another word.</p>
        )}
      </div>
    </section>
  )
}
