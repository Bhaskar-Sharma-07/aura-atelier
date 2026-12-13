import { FREE_SHIPPING_THRESHOLD, formatINR } from '@/lib/products'

const ITEMS = [
  'Handcrafted in India',
  'Breathable Pure Linen & Silk',
  `Complimentary Shipping on Orders Above ${formatINR(FREE_SHIPPING_THRESHOLD)}`,
  'Custom Tailoring Available',
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-8 text-[11px] font-medium uppercase tracking-[0.2em]">{item}</span>
          <span className="size-1 rounded-full bg-accent" aria-hidden />
        </li>
      ))}
    </ul>
  )
}

export function Marquee() {
  return (
    <section aria-label="House promises" className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
    </section>
  )
}
