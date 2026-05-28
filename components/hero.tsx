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
    <section id="about" className="relative min-h-[75vh] flex items-center justify-center overflow-hidden py-12 sm:py-20">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/banana-farm-bg.jpg"
          alt="Banana Farm"
          fill
          priority
          className="object-cover object-[70%_center] lg:object-center transition-transform duration-700 scale-105"
        />

        {/* Soft cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f7f2e7]/95 via-[#f7f2e7]/70 to-[#f7f2e7]/95 lg:bg-gradient-to-r lg:from-[#f7f2e7]/95 lg:via-[#f7f2e7]/60 lg:to-transparent" />

        {/* Warm sunlight glow */}
        <div className="absolute top-0 right-0 w-[300px] sm:w-[700px] h-[300px] sm:h-[700px] bg-yellow-100/20 rounded-full blur-3xl opacity-50" />

        {/* Bottom fade for smooth section blend */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-primary leading-tight text-balance">
                Fresh Bananas,
                <span className="text-secondary"> Delivered Daily</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Quality is our legacy. After 25 years in the business, we know exactly what it takes to grow a banana that stands out from the rest.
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

          {/* Right image - Now visible on mobile */}
          <div className="flex relative h-[280px] sm:h-[400px] lg:h-[600px] items-center justify-center order-first lg:order-last mb-8 lg:mb-0">
            <div className="relative w-full h-full max-w-[240px] sm:max-w-md lg:max-w-lg">
              {/* Floating background shapes */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-primary/20 rounded-full blur-3xl" />
              
              <Image
                src="/logo.png"
                alt="Fresh Bananas"
                fill
                className="object-contain object-center drop-shadow-2xl animate-float"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
