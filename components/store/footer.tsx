'use client'

import { MapPin, MessageCircle } from 'lucide-react'
import { WHATSAPP_NUMBER } from '@/lib/products'
import { useStore } from './store-provider'

export function Footer() {
  const { setSizeGuideOpen, setFilter } = useStore()
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <p className="font-serif text-4xl tracking-[0.28em]">AURA</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.5em] text-primary-foreground/60">Atelier</p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/70">
            Contemporary & festive wear, tailored by hand in Moradabad since 2019.
          </p>
          <p className="mt-6 flex items-start gap-2 text-sm text-primary-foreground/80">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            Kanth Road, Civil Lines, Moradabad, UP 244001
          </p>
        </div>

        <nav aria-label="Shop">
          <h2 className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">Shop</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li><a href="#shop" onClick={() => setFilter('ethnic')} className="hover:text-accent">Ethnic & Festive</a></li>
            <li><a href="#shop" onClick={() => setFilter('mens')} className="hover:text-accent">Men&apos;s Casuals</a></li>
            <li><a href="#shop" onClick={() => setFilter('coords')} className="hover:text-accent">Women&apos;s Co-ords</a></li>
            <li><a href="#shop" onClick={() => setFilter('winter')} className="hover:text-accent">Winter Layers</a></li>
          </ul>
        </nav>

        <div>
          <h2 className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">Help</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li>
              <button type="button" onClick={() => setSizeGuideOpen(true)} className="hover:text-accent">Size Guide</button>
            </li>
            <li>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                WhatsApp Support
              </a>
            </li>
            <li><a href="#lookbook" className="hover:text-accent">Lookbook</a></li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/30 text-[11px] font-semibold hover:border-accent hover:text-accent">
              IG
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/30 text-[11px] font-semibold hover:border-accent hover:text-accent">
              FB
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/30 hover:border-accent hover:text-accent">
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-primary-foreground/50 md:px-8">
          © 2026 Aura Atelier. Crafted in Moradabad.
        </p>
      </div>
    </footer>
  )
}
