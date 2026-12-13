'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { useStore } from './store-provider'

const SIZE_ROWS = [
  { size: 'S', chest: '36"', waist: '30"', length: '27"' },
  { size: 'M', chest: '38"', waist: '32"', length: '28"' },
  { size: 'L', chest: '40"', waist: '34"', length: '29"' },
  { size: 'XL', chest: '42"', waist: '36"', length: '30"' },
]

export function SizeGuideModal() {
  const { sizeGuideOpen, setSizeGuideOpen } = useStore()
  return (
    <AnimatePresence>
      {sizeGuideOpen && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/40 p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSizeGuideOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            className="w-full max-w-lg bg-background p-6 md:p-8"
          >
            <div className="flex items-center justify-between">
              <h2 id="size-guide-title" className="font-serif text-3xl">Size Guide</h2>
              <button type="button" aria-label="Close size guide" onClick={() => setSizeGuideOpen(false)} className="p-2 hover:text-accent">
                <X className="size-5" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Body measurements in inches. Our linen pieces have a relaxed fit — size down for a closer silhouette.</p>
            <table className="mt-6 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-foreground text-xs uppercase tracking-[0.18em]">
                  <th scope="col" className="py-3">Size</th>
                  <th scope="col" className="py-3">Chest</th>
                  <th scope="col" className="py-3">Waist</th>
                  <th scope="col" className="py-3">Length</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map((r) => (
                  <tr key={r.size} className="border-b border-border">
                    <th scope="row" className="py-3 font-semibold">{r.size}</th>
                    <td className="py-3">{r.chest}</td>
                    <td className="py-3">{r.waist}</td>
                    <td className="py-3">{r.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function Toast() {
  const { toast } = useStore()
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-5">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="flex items-center gap-3 bg-primary px-5 py-3 text-sm text-primary-foreground"
          >
            <Check className="size-4" aria-hidden /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
