'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Phone, Mail, MapPin, CreditCard, MessageCircle } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault()
    const element = document.getElementById(hash)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.pushState(null, '', `#${hash}`)
    }
  }

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-[#1a4d40] to-[#0f2e26] text-primary-foreground overflow-hidden">
      {/* Decorative leaf shapes in footer background */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-5 pointer-events-none translate-x-1/2 -translate-y-1/2 rotate-12 bg-white rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="Kulithalai Bananas"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-bold text-lg">Kulithalai Bananas</span>
            </div>
            <p className="text-sm opacity-90">
              Quality is our legacy. After 25 years in the business, we know exactly what it takes to grow a banana that stands out from the rest.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#products"
                  onClick={(e) => scrollToSection(e, 'products')}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#checkout"
                  onClick={(e) => scrollToSection(e, 'checkout')}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Order Now
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => scrollToSection(e, 'about')}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  About Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/faq" className="opacity-80 hover:opacity-100 transition-opacity">
                  FAQ
                </Link>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <Link href="/shipping-info" className="opacity-80 hover:opacity-100 transition-opacity">
                  Shipping Info
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div className="opacity-80">
                  <div className="text-xs font-medium mb-1">Call Us:</div>
                  <div><a href="tel:+918098618407" className="hover:opacity-100 transition-opacity">+91 80986 18407</a></div>
                  <div><a href="tel:+917603826517" className="hover:opacity-100 transition-opacity">+91 76038 26517</a></div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MessageCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div className="opacity-80">
                  <div className="text-xs font-medium mb-1">WhatsApp:</div>
                  <div><a href="https://wa.me/918098618407" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">+91 80986 18407</a></div>
                  <div><a href="https://wa.me/917603826517" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">+91 76038 26517</a></div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CreditCard className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div className="opacity-80">
                  <div className="text-xs font-medium mb-1">GPay / PhonePe:</div>
                  <div className="font-mono text-xs mt-1 text-primary-foreground/90">73058 67242</div>
                  <div className="font-mono text-xs text-primary-foreground/90">80986 18407</div>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href="mailto:jnkbananas@gmail.com" className="opacity-80 hover:opacity-100 transition-opacity">
                  jnkbananas@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span className="opacity-80 text-xs">
                  4/341, South Street, Karuppathur,<br />
                  Karuppathur Po, Krishnarayapuram TK,<br />
                  Karur DT, 639 105<br />
                  Tamil Nadu, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-80">
              © {currentYear} Kulithalai Bananas. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 sm:mt-0">
              <Link href="/privacy-policy" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
