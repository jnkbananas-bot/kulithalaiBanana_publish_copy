'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState, useCallback } from 'react'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/lib/cart-context'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { itemCount } = useCart()

  const scrollToSection = useCallback((e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    const element = document.getElementById(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      // Update URL hash without triggering navigation
      window.history.pushState(null, '', `#${hash}`)
    }
    setIsOpen(false)
  }, [])

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Image
              src="/logo.jpg"
              alt="Kulithalai Bananas"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="font-bold text-primary hidden sm:inline">
              Kulithalai Bananas
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, 'products')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Products
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToSection(e, 'about')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Contact
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Button
              asChild
              variant="outline"
              className="rounded-full"
            >
              <Link href="/admin/login">Admin Login</Link>
            </Button>
            <Button
              className="bg-primary hover:bg-primary/90 text-white rounded-full relative"
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById('checkout')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  window.history.pushState(null, '', '#checkout')
                }
              }}
            >
              <span className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Checkout
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-primary" />
            ) : (
              <Menu className="w-6 h-6 text-primary" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border space-y-2">
            <a
              href="#products"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
              onClick={(e) => scrollToSection(e, 'products')}
            >
              Products
            </a>
            <a
              href="#about"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
              onClick={(e) => scrollToSection(e, 'about')}
            >
              About
            </a>
            <a
              href="#contact"
              className="block py-2 text-sm font-medium text-foreground hover:text-primary"
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              Contact
            </a>
            <Button
              asChild
              variant="outline"
              className="w-full rounded-full"
            >
              <Link href="/admin/login" onClick={() => setIsOpen(false)}>Admin Login</Link>
            </Button>
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-full relative"
              onClick={(e) => {
                e.preventDefault()
                const element = document.getElementById('checkout')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  window.history.pushState(null, '', '#checkout')
                }
                setIsOpen(false)
              }}
            >
              <span className="flex items-center justify-center gap-2">
                <ShoppingCart className="w-4 h-4" />
                Checkout
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-destructive text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </span>
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
