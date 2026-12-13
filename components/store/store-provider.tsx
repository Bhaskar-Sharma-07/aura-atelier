'use client'

import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  SHIPPING_FEE,
  type Category,
  type Product,
  type Size,
} from '@/lib/products'

export type CartItem = { key: string; product: Product; size: Size; qty: number }
export type Filter = 'all' | Category

type StoreContextValue = {
  items: CartItem[]
  itemCount: number
  subtotal: number
  shipping: number
  total: number
  addToBag: (product: Product, size: Size) => void
  updateQty: (key: string, delta: number) => void
  removeItem: (key: string) => void
  clearBag: () => void
  wishlist: string[]
  toggleWishlist: (id: string) => void
  bagOpen: boolean
  setBagOpen: (open: boolean) => void
  checkoutOpen: boolean
  setCheckoutOpen: (open: boolean) => void
  sizeGuideOpen: boolean
  setSizeGuideOpen: (open: boolean) => void
  filter: Filter
  setFilter: (f: Filter) => void
  query: string
  setQuery: (q: string) => void
  toast: string | null
  showToast: (message: string) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<string[]>([])
  const [bagOpen, setBagOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addToBag = useCallback(
    (product: Product, size: Size) => {
      const key = `${product.id}-${size}`
      setItems((prev) => {
        const existing = prev.find((i) => i.key === key)
        if (existing) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + 1, 10) } : i))
        return [...prev, { key, product, size, qty: 1 }]
      })
      showToast(`${product.name} (${size}) added to bag`)
    },
    [showToast],
  )

  const updateQty = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + delta) } : i))
        .filter((i) => i.qty > 0),
    )
  }, [])

  const removeItem = useCallback((key: string) => setItems((prev) => prev.filter((i) => i.key !== key)), [])
  const clearBag = useCallback(() => setItems([]), [])

  const toggleWishlist = useCallback(
    (id: string) => {
      const has = wishlist.includes(id)
      const name = PRODUCTS.find((p) => p.id === id)?.name ?? 'Item'
      showToast(has ? `${name} removed from wishlist` : `${name} saved to wishlist`)
      setWishlist((prev) => (prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]))
    },
    [wishlist, showToast],
  )

  const value = useMemo<StoreContextValue>(() => {
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
    return {
      items,
      itemCount: items.reduce((n, i) => n + i.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      addToBag,
      updateQty,
      removeItem,
      clearBag,
      wishlist,
      toggleWishlist,
      bagOpen,
      setBagOpen,
      checkoutOpen,
      setCheckoutOpen,
      sizeGuideOpen,
      setSizeGuideOpen,
      filter,
      setFilter,
      query,
      setQuery,
      toast,
      showToast,
    }
  }, [items, wishlist, bagOpen, checkoutOpen, sizeGuideOpen, filter, query, toast, addToBag, updateQty, removeItem, clearBag, toggleWishlist, showToast])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}
