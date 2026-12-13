'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useStore, type Filter } from './store-provider'

const LINKS: { label: string; href: string; filter?: Filter }[] = [
  { label: 'New Arrivals', href: '#shop', filter: 'all' },
  { label: 'Ethnic Wear', href: '#shop', filter: 'ethnic' },
  { label: 'Casuals', href: '#shop', filter: 'mens' },
  { label: 'Co-ords', href: '#shop', filter: 'coords' },
  { label: 'Lookbook', href: '#lookbook' },
]

export function Navbar() {
  const { itemCount, wishlist, setBagOpen, setFilter, query, setQuery } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const handleLink = (filter?: Filter) => {
    if (filter) setFilter(filter)
    setMenuOpen(false)
  }

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md transition-colors duration-500 ${
        scrolled ? 'border-border' : 'border-transparent'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-8 ${
          scrolled ? 'h-14 md:h-16' : 'h-16 md:h-24'
        }`}
      >
        <div className="flex flex-1 items-center gap-8">
          <button
            type="button"
            className="-ml-2 p-2 lg:hidden"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="size-5" />
          </button>
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={() => handleLink(link.filter)}
                    className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/80 transition-colors duration-300 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.a
          href="#top"
          animate={{ scale: scrolled ? 0.86 : 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center leading-none"
        >
          <span className="font-serif text-2xl font-medium tracking-[0.28em] md:text-3xl">AURA</span>
          <motion.span
            animate={{ opacity: scrolled ? 0 : 1 }}
            transition={{ duration: 0.3 }}
            className="mt-1 text-[10px] uppercase tracking-[0.5em] text-muted-foreground"
          >
            Atelier
          </motion.span>
        </motion.a>

        <div className="flex flex-1 items-center justify-end gap-1 md:gap-2">
          <button
            type="button"
            aria-label={searchOpen ? 'Close search' : 'Open search'}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((s) => !s)}
            className="p-2 transition-colors hover:text-accent"
          >
            {searchOpen ? <X className="size-5" /> : <Search className="size-5" />}
          </button>
          <a href="#shop" aria-label={`Wishlist, ${wishlist.length} items`} className="relative p-2 transition-colors hover:text-accent">
            <Heart className="size-5" />
            {wishlist.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-semibold text-accent-foreground">
                {wishlist.length}
              </span>
            )}
          </a>
          <button
            type="button"
            aria-label={`Shopping bag, ${itemCount} items`}
            onClick={() => setBagOpen(true)}
            className="relative p-2 transition-colors hover:text-accent"
          >
            <ShoppingBag className="size-5" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="border-t border-border bg-background"
          >
            <form
              role="search"
              className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4"
              onSubmit={(e) => {
                e.preventDefault()
                document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <Search className="size-4 text-muted-foreground" aria-hidden />
              <label htmlFor="site-search" className="sr-only">
                Search products
              </label>
              <input
                id="site-search"
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search linen, kurta, overcoat…"
                className="flex-1 bg-transparent font-serif text-xl placeholder:text-muted-foreground/70 focus:outline-none"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground">
                  Clear
                </button>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              aria-hidden
              className="fixed inset-0 z-50 bg-foreground/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              aria-label="Mobile navigation"
              className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[82%] max-w-sm flex-col overflow-y-auto bg-background p-6 shadow-xl lg:hidden"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-2xl tracking-[0.28em]">AURA</span>
                <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="p-2">
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-10 flex flex-col gap-6">
                {LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <a href={link.href} onClick={() => handleLink(link.filter)} className="font-serif text-3xl">
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto text-xs leading-relaxed text-muted-foreground">
                Kanth Road, Civil Lines, Moradabad, UP
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
