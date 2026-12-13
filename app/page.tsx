import { StoreProvider } from '@/components/store/store-provider'
import { Navbar } from '@/components/store/navbar'
import { Hero } from '@/components/store/hero'
import { Marquee } from '@/components/store/marquee'
import { Catalogue } from '@/components/store/catalogue'
import { CraftStory } from '@/components/store/craft-story'
import { Lookbook } from '@/components/store/lookbook'
import { Footer } from '@/components/store/footer'
import { CartDrawer } from '@/components/store/cart-drawer'
import { CheckoutModal } from '@/components/store/checkout-modal'
import { SizeGuideModal, Toast } from '@/components/store/overlays'
import { MotionRoot } from '@/components/store/motion'

export default function Home() {
  return (
    <MotionRoot>
      <StoreProvider>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Catalogue />
          <CraftStory />
          <Lookbook />
        </main>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <SizeGuideModal />
        <Toast />
      </StoreProvider>
    </MotionRoot>
  )
}
