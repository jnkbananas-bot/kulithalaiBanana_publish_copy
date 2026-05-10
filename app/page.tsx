import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { ProductsSection } from '@/components/products-section'
import { CheckoutForm } from '@/components/checkout-form'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductsSection />
      <CheckoutForm />
      <Footer />
    </div>
  )
}
