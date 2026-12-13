'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowLeft, Banknote, Check, CreditCard, MessageCircle, Smartphone, X } from 'lucide-react'
import { STORE_UPI_ID, WHATSAPP_NUMBER, formatINR } from '@/lib/products'
import { useStore, type CartItem } from './store-provider'
import { SPRING_PANEL } from './motion'

type Step = 1 | 2 | 3
type PayMode = 'upi' | 'card' | 'cod'
type Delivery = { name: string; phone: string; address: string; city: string; pincode: string }
type PlacedOrder = {
  id: string
  items: CartItem[]
  subtotal: number
  shipping: number
  total: number
  delivery: Delivery
  payMode: PayMode
  eta: string
}

const PAY_LABEL: Record<PayMode, string> = { upi: 'UPI', card: 'Credit / Debit Card', cod: 'Cash on Delivery' }
const initialDelivery: Delivery = { name: '', phone: '', address: '', city: 'Moradabad, UP', pincode: '244001' }

const inputClass =
  'w-full border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground/70 focus:border-foreground focus:outline-none'

function formatCardNumber(v: string) {
  return v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim()
}
function formatExpiry(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

export function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, items, subtotal, shipping, total, clearBag } = useStore()
  const [step, setStep] = useState<Step>(1)
  const [delivery, setDelivery] = useState<Delivery>(initialDelivery)
  const [errors, setErrors] = useState<Partial<Record<keyof Delivery, string>>>({})
  const [payMode, setPayMode] = useState<PayMode>('upi')
  const [upiId, setUpiId] = useState('')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [payError, setPayError] = useState('')
  const [placing, setPlacing] = useState(false)
  const [order, setOrder] = useState<PlacedOrder | null>(null)

  useEffect(() => {
    if (!checkoutOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkoutOpen])

  function close() {
    setCheckoutOpen(false)
    setTimeout(() => {
      setStep(1)
      setOrder(null)
      setPayError('')
    }, 400)
  }

  function validateDelivery() {
    const e: Partial<Record<keyof Delivery, string>> = {}
    if (delivery.name.trim().length < 2) e.name = 'Please enter your full name'
    if (!/^[6-9]\d{9}$/.test(delivery.phone)) e.phone = 'Enter a valid 10-digit mobile number'
    if (delivery.address.trim().length < 8) e.address = 'Please enter your complete address'
    if (delivery.city.trim().length < 2) e.city = 'Please enter your city'
    if (!/^\d{6}$/.test(delivery.pincode)) e.pincode = 'Enter a valid 6-digit pincode'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function validatePayment() {
    if (payMode === 'upi' && upiId && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upiId)) return 'Enter a valid UPI ID (e.g. name@okaxis) or scan the QR'
    if (payMode === 'card') {
      if (card.number.replace(/\s/g, '').length !== 16) return 'Enter a valid 16-digit card number'
      if (card.name.trim().length < 2) return 'Enter the name on card'
      const [mm, yy] = card.expiry.split('/')
      if (!mm || !yy || Number(mm) < 1 || Number(mm) > 12 || yy.length !== 2) return 'Enter a valid expiry (MM/YY)'
      if (!/^\d{3}$/.test(card.cvv)) return 'Enter a valid 3-digit CVV'
    }
    return ''
  }

  function placeOrder() {
    const err = validatePayment()
    setPayError(err)
    if (err) return
    setPlacing(true)
    setTimeout(() => {
      const eta = new Date()
      eta.setDate(eta.getDate() + 4)
      setOrder({
        id: `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        items,
        subtotal,
        shipping,
        total,
        delivery,
        payMode,
        eta: eta.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }),
      })
      clearBag()
      setPlacing(false)
      setStep(3)
    }, 1200)
  }

  const whatsappHref = order
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        [
          `Hello AURA ATELIER! My order ${order.id} has been placed.`,
          '',
          ...order.items.map((i) => `• ${i.product.name} (${i.size}) × ${i.qty} — ${formatINR(i.product.price * i.qty)}`),
          '',
          `Subtotal: ${formatINR(order.subtotal)}`,
          `Shipping: ${order.shipping === 0 ? 'Free' : formatINR(order.shipping)}`,
          `Total: ${formatINR(order.total)}`,
          `Payment: ${PAY_LABEL[order.payMode]}`,
          '',
          `Name: ${order.delivery.name}`,
          `Phone: ${order.delivery.phone}`,
          `Address: ${order.delivery.address}, ${order.delivery.city} - ${order.delivery.pincode}`,
          `Estimated delivery: ${order.eta}`,
        ].join('\n'),
      )}`
    : '#'

  const upiLink = `upi://pay?pa=${STORE_UPI_ID}&pn=${encodeURIComponent('Aura Atelier')}&am=${total}&cu=INR`

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-foreground/40 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 48, scale: 0.98, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 32, scale: 0.98, opacity: 0 }}
            transition={SPRING_PANEL}
            className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden bg-background"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <div className="flex items-center gap-3">
                {step === 2 && (
                  <button type="button" aria-label="Back to delivery details" onClick={() => setStep(1)} className="p-1 hover:text-accent">
                    <ArrowLeft className="size-4" />
                  </button>
                )}
                <h2 id="checkout-title" className="font-serif text-2xl">
                  {step === 3 ? 'Order Confirmed' : 'Checkout'}
                </h2>
              </div>
              <button type="button" aria-label="Close checkout" onClick={close} className="p-2 hover:text-accent">
                <X className="size-5" />
              </button>
            </div>

            {step !== 3 && (
              <ol className="flex gap-2 px-6 pt-5" aria-label="Checkout progress">
                {['Delivery', 'Payment', 'Confirm'].map((label, i) => (
                  <li key={label} className="flex flex-1 flex-col gap-2">
                    <span className={`h-0.5 ${i + 1 <= step ? 'bg-accent' : 'bg-card'}`} />
                    <span className={`text-[10px] uppercase tracking-[0.2em] ${i + 1 === step ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {i + 1}. {label}
                    </span>
                  </li>
                ))}
              </ol>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.form
                    key="s1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    noValidate
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (validateDelivery()) setStep(2)
                    }}
                    className="grid gap-4 md:grid-cols-2"
                  >
                    <Field label="Full Name" error={errors.name} className="md:col-span-2">
                      <input id="name" autoComplete="name" className={inputClass} value={delivery.name} onChange={(e) => setDelivery({ ...delivery, name: e.target.value })} placeholder="Ananya Sharma" />
                    </Field>
                    <Field label="Phone Number" error={errors.phone} className="md:col-span-2">
                      <div className="flex">
                        <span className="flex items-center border border-r-0 border-input bg-card px-3 text-sm">+91</span>
                        <input id="phone" inputMode="numeric" autoComplete="tel-national" className={inputClass} value={delivery.phone} onChange={(e) => setDelivery({ ...delivery, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })} placeholder="98765 43210" />
                      </div>
                    </Field>
                    <Field label="Full Address" error={errors.address} className="md:col-span-2">
                      <textarea id="address" rows={3} autoComplete="street-address" className={inputClass} value={delivery.address} onChange={(e) => setDelivery({ ...delivery, address: e.target.value })} placeholder="House no., street, landmark" />
                    </Field>
                    <Field label="City" error={errors.city}>
                      <input id="city" list="city-suggestions" autoComplete="address-level2" className={inputClass} value={delivery.city} onChange={(e) => setDelivery({ ...delivery, city: e.target.value })} />
                      <datalist id="city-suggestions">
                        <option value="Moradabad, UP" />
                        <option value="Rampur, UP" />
                        <option value="Bareilly, UP" />
                        <option value="Delhi" />
                      </datalist>
                    </Field>
                    <Field label="Pincode" error={errors.pincode}>
                      <input id="pincode" inputMode="numeric" autoComplete="postal-code" className={inputClass} value={delivery.pincode} onChange={(e) => setDelivery({ ...delivery, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })} />
                    </Field>
                    <button type="submit" className="mt-2 bg-primary py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-accent md:col-span-2">
                      Continue to Payment · {formatINR(total)}
                    </button>
                  </motion.form>
                )}

                {step === 2 && (
                  <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-5">
                    <div role="radiogroup" aria-label="Payment mode" className="grid gap-3 sm:grid-cols-3">
                      {([
                        { id: 'upi', label: 'UPI', sub: 'GPay · PhonePe · Paytm', icon: Smartphone },
                        { id: 'card', label: 'Card', sub: 'Credit / Debit', icon: CreditCard },
                        { id: 'cod', label: 'COD', sub: 'Cash on Delivery', icon: Banknote },
                      ] as const).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          role="radio"
                          aria-checked={payMode === m.id}
                          onClick={() => {
                            setPayMode(m.id)
                            setPayError('')
                          }}
                          className={`relative flex flex-col items-start gap-3 border p-4 text-left transition-colors ${
                            payMode === m.id ? 'border-foreground bg-card' : 'border-border hover:border-foreground/50'
                          }`}
                        >
                          <m.icon className="size-5" />
                          <span>
                            <span className="block text-sm font-semibold">{m.label}</span>
                            <span className="block text-xs text-muted-foreground">{m.sub}</span>
                          </span>
                          {payMode === m.id && (
                            <motion.span layoutId="pay-check" className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                              <Check className="size-3" />
                            </motion.span>
                          )}
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      {payMode === 'upi' && (
                        <motion.div key="upi" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex flex-col items-center gap-5 bg-card p-5 sm:flex-row">
                          <div className="bg-background p-3">
                            <QRCodeSVG value={upiLink} size={132} bgColor="#FAF7F2" fgColor="#1E1B18" />
                          </div>
                          <div className="flex w-full flex-1 flex-col gap-3">
                            <p className="text-sm leading-relaxed">
                              Scan with any UPI app to pay <span className="font-semibold">{formatINR(total)}</span> to{' '}
                              <span className="font-mono text-xs">{STORE_UPI_ID}</span>
                            </p>
                            <label htmlFor="upi-id" className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                              Or enter your UPI ID
                            </label>
                            <input id="upi-id" className={inputClass} value={upiId} onChange={(e) => setUpiId(e.target.value.trim())} placeholder="yourname@okaxis" />
                          </div>
                        </motion.div>
                      )}
                      {payMode === 'card' && (
                        <motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex flex-col gap-4">
                          <div className="flex aspect-[1.7/1] max-w-xs flex-col justify-between bg-sage p-5 text-sage-foreground">
                            <div className="flex items-center justify-between">
                              <span className="font-serif text-lg tracking-[0.2em]">AURA</span>
                              <CreditCard className="size-5" />
                            </div>
                            <p className="font-mono text-lg tracking-widest">{card.number || '•••• •••• •••• ••••'}</p>
                            <div className="flex justify-between text-xs uppercase tracking-wider">
                              <span className="truncate">{card.name || 'Name on card'}</span>
                              <span>{card.expiry || 'MM/YY'}</span>
                            </div>
                          </div>
                          <div className="grid gap-3 sm:grid-cols-4">
                            <label className="sr-only" htmlFor="cc-number">Card number</label>
                            <input id="cc-number" inputMode="numeric" autoComplete="cc-number" className={`${inputClass} sm:col-span-4`} placeholder="Card number" value={card.number} onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })} />
                            <label className="sr-only" htmlFor="cc-name">Name on card</label>
                            <input id="cc-name" autoComplete="cc-name" className={`${inputClass} sm:col-span-2`} placeholder="Name on card" value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} />
                            <label className="sr-only" htmlFor="cc-exp">Expiry</label>
                            <input id="cc-exp" inputMode="numeric" autoComplete="cc-exp" className={inputClass} placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })} />
                            <label className="sr-only" htmlFor="cc-cvv">CVV</label>
                            <input id="cc-cvv" inputMode="numeric" type="password" autoComplete="cc-csc" className={inputClass} placeholder="CVV" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
                          </div>
                        </motion.div>
                      )}
                      {payMode === 'cod' && (
                        <motion.p key="cod" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="bg-card p-5 text-sm leading-relaxed">
                          Pay <span className="font-semibold">{formatINR(total)}</span> in cash or UPI when your order arrives. Our courier will call before delivery.
                        </motion.p>
                      )}
                    </AnimatePresence>

                    <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} />

                    <p aria-live="polite" className="min-h-4 text-xs text-destructive">{payError}</p>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      disabled={placing}
                      onClick={placeOrder}
                      className="bg-primary py-4 text-xs font-medium uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-accent disabled:opacity-70"
                    >
                      {placing ? 'Placing your order…' : `Place Order · ${formatINR(total)}`}
                    </motion.button>
                  </motion.div>
                )}

                {step === 3 && order && (
                  <motion.div key="s3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center text-center">
                    <div className="relative flex size-20 items-center justify-center">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <motion.span
                          key={i}
                          aria-hidden
                          className={`absolute size-1.5 rounded-full ${i % 2 ? 'bg-accent' : 'bg-sage'}`}
                          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                          animate={{
                            x: Math.cos((i / 10) * Math.PI * 2) * 56,
                            y: Math.sin((i / 10) * Math.PI * 2) * 56,
                            opacity: 0,
                            scale: 1.4,
                          }}
                          transition={{ duration: 1.1, delay: 0.35, ease: 'easeOut' }}
                        />
                      ))}
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                        className="flex size-20 items-center justify-center rounded-full bg-sage text-sage-foreground"
                      >
                        <Check className="size-9" strokeWidth={1.5} />
                      </motion.span>
                    </div>
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mt-6 w-full">
                      <p className="text-xs uppercase tracking-[0.3em] text-accent">Thank you, {order.delivery.name.split(' ')[0]}</p>
                      <h3 className="mt-2 font-serif text-4xl">Your order is placed</h3>
                      <p className="mt-2 font-mono text-sm">{order.id}</p>
                      <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">
                        <div className="bg-card p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Estimated delivery</p>
                          <p className="mt-1 font-serif text-lg">{order.eta}</p>
                        </div>
                        <div className="bg-card p-4">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Payment</p>
                          <p className="mt-1 font-serif text-lg">{PAY_LABEL[order.payMode]}</p>
                        </div>
                      </div>
                      <div className="mt-4 text-left">
                        <OrderSummary items={order.items} subtotal={order.subtotal} shipping={order.shipping} total={order.total} />
                      </div>
                      <p className="mt-4 text-left text-xs leading-relaxed text-muted-foreground">
                        Delivering to {order.delivery.address}, {order.delivery.city} – {order.delivery.pincode}
                      </p>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 flex items-center justify-center gap-2 bg-sage py-4 text-xs font-medium uppercase tracking-[0.2em] text-sage-foreground transition-opacity hover:opacity-90"
                      >
                        <MessageCircle className="size-4" /> Send Order Receipt on WhatsApp
                      </a>
                      <button type="button" onClick={close} className="mt-4 text-xs uppercase tracking-[0.2em] text-muted-foreground underline-offset-4 hover:underline">
                        Continue Shopping
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: React.ReactNode }) {
  const id = label === 'Full Name' ? 'name' : label === 'Phone Number' ? 'phone' : label === 'Full Address' ? 'address' : label.toLowerCase()
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ''}`}>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

function OrderSummary({ items, subtotal, shipping, total }: { items: CartItem[]; subtotal: number; shipping: number; total: number }) {
  return (
    <div className="border border-border p-4">
      <ul className="flex flex-col gap-2">
        {items.map((i) => (
          <li key={i.key} className="flex justify-between gap-3 text-sm">
            <span className="text-muted-foreground">
              {i.product.name} <span className="text-xs">({i.size}) × {i.qty}</span>
            </span>
            <span>{formatINR(i.product.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-col gap-1 border-t border-border pt-3 text-sm">
        <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatINR(subtotal)}</span></div>
        <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span></div>
        <div className="flex justify-between font-semibold"><span>Total</span><span>{formatINR(total)}</span></div>
      </div>
    </div>
  )
}
