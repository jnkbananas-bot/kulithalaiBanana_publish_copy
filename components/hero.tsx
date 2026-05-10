'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  const scrollToSection = (e: React.MouseEvent, hash: string) => {
    e.preventDefault()
    const element = document.getElementById(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.pushState(null, '', `#${hash}`)
    }
  }

  return (
    <section id="about" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-secondary/20 to-background pt-10 pb-20">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute -left-32 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary leading-tight text-balance">
                Fresh Bananas,
                <span className="text-secondary"> Delivered Daily</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Premium quality bananas sourced fresh from local farms. Order by piece, dozen, or kilogram with flexible pricing options.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white rounded-full h-12 px-8 text-base"
                onClick={(e) => scrollToSection(e, 'checkout')}
              >
                <span className="flex items-center gap-2">
                  Order Now
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full h-12 px-8 text-base border-primary text-primary hover:bg-primary/5"
                onClick={(e) => scrollToSection(e, 'products')}
              >
                View Products
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Fresh Quality</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">Quick</p>
                <p className="text-sm text-muted-foreground">Same Day Delivery</p>
              </div>
            </div>
          </div>

          {/* Right image */}
          <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full h-full max-w-lg">
              {/* Floating background shapes */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/30 to-primary/10 rounded-3xl blur-2xl" />
              
              <Image
                src="/logo.jpg"
                alt="Fresh Bananas"
                fill
                className="object-contain object-center drop-shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
