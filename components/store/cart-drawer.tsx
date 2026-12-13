'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { FREE_SHIPPING_THRESHOLD, formatINR } from '@/lib/products'
import { useStore } from './store-provider'
import { SPRING_PANEL } from './motion'

export function CartDrawer() {
  const { bagOpen, setBagOpen, items, updateQty, removeItem, subtotal, shipping, total, setCheckoutOpen } = useStore()
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  useEffect(() => {
    if (!bagOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setBagOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [bagOpen, setBagOpen])

  return (
    <AnimatePresence>
      {bagOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-foreground/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBagOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-background"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={SPRING_PANEL}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <h2 className="font-serif text-2xl">Your Bag</h2>
              <button type="button" aria-label="Close bag" onClick={() => setBagOpen(false)} className="p-2 hover:text-accent">
                <X className="size-5" />
              </button>
            </div>

            {items.length > 0 && (
              <div className="border-b border-border px-6 py-4">
                <p className="text-xs text-muted-foreground">
                  {remaining > 0 ? (
                    <>
                      Add <span className="font-semibold text-foreground">{formatINR(remaining)}</span> more for free shipping
                    </>
                  ) : (
                    <span className="text-sage">You&apos;ve unlocked complimentary shipping</span>
                  )}
                </p>
                <div className="mt-2 h-0.5 w-full bg-card">
                  <motion.div className="h-full origin-left bg-sage" initial={false} animate={{ scaleX: progress / 100 }} transition={{ duration: 0.5 }} />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <ShoppingBag className="size-8 text-muted-foreground" aria-hidden />
                  <p className="font-serif text-2xl">Your bag is empty</p>
                  <a
                    href="#shop"
                    onClick={() => setBagOpen(false)}
                    className="border-b border-foreground pb-1 text-xs uppercase tracking-[0.2em] hover:text-accent"
                  >
                    Continue shopping
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-border">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 py-5"
                      >
                        <img src={item.product.image} alt="" className="h-28 w-20 shrink-0 bg-card object-cover" />
                        <div className="flex flex-1 flex-col">
                          <div className="flex justify-between gap-2">
                            <h3 className="font-serif text-lg leading-tight">{item.product.name}</h3>
                            <button
                              type="button"
                              aria-label={`Remove ${item.product.name} size ${item.size}`}
                              onClick={() => removeItem(item.key)}
                              className="h-fit p-1 text-muted-foreground hover:text-accent"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">Size {item.size} · {item.product.fabric}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <div className="flex items-center border border-border">
                              <button type="button" aria-label="Decrease quantity" onClick={() => updateQty(item.key, -1)} className="p-2 hover:bg-card">
                                <Minus className="size-3" />
                              </button>
                              <span className="w-8 text-center text-sm" aria-live="polite">{item.qty}</span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                disabled={item.qty >= 10}
                                onClick={() => updateQty(item.key, 1)}
                                className="p-2 hover:bg-card disabled:opacity-40"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>
                            <p className="text-sm font-semibold">{formatINR(item.product.price * item.qty)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="flex flex-col gap-3 border-t border-border bg-card px-6 py-5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 font-serif text-xl">
                  <span>Total</span>
                  <span>{formatINR(total)}</span>
                </div>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setBagOpen(false)
                    setCheckoutOpen(true)
                  }}
                  className="mt-2 h-13 bg-primary py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-accent"
                >
                  Proceed to Checkout
                </motion.button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
