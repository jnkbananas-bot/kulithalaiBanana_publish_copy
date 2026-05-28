import { ArrowLeft, Truck, Clock, MapPin, Headset } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Shipping Information - Kulithalai Bananas',
  description: 'Learn about our shipping and delivery process.',
}

export default function ShippingInfoPage() {
  return (
    <div className="min-h-screen bg-[#f7f2e7] pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Soft warm glow background elements */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-yellow-400/10 rounded-full blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#1a4d40]/5 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center text-sm font-bold text-primary/70 hover:text-primary mb-8 transition-colors bg-white/50 px-4 py-2 rounded-full border border-primary/10 hover:shadow-sm">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>
        
        <div className="text-center mb-12 space-y-4">
          <h1 className="text-4xl sm:text-5xl font-black text-[#1a4d40] tracking-tight">Shipping Information</h1>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Fast, reliable, and fresh delivery directly from our farms to you.</p>
        </div>
        
        <div className="bg-white/70 backdrop-blur-md border border-primary/10 rounded-3xl p-8 sm:p-12 shadow-xl shadow-primary/5">
          <p className="text-lg text-[#1a4d40]/80 mb-10 font-medium text-center">
            We strive to provide the fastest and most reliable delivery for our fresh bananas. Here is what you need to know about our process.
          </p>
          
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="flex gap-4 p-6 rounded-2xl bg-white/60 border border-primary/5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1a4d40] mb-1">Same Day Delivery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Available for all eligible orders placed during working hours.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 rounded-2xl bg-white/60 border border-primary/5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1a4d40] mb-1">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Estimated delivery within 5 hours of order confirmation.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 rounded-2xl bg-white/60 border border-primary/5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1a4d40] mb-1">Service Area</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Delivery is currently available in selected locations around Kulithalai.</p>
              </div>
            </div>
            
            <div className="flex gap-4 p-6 rounded-2xl bg-white/60 border border-primary/5 hover:border-primary/20 hover:shadow-md transition-all duration-300">
              <div className="bg-primary/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
                <Headset className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1a4d40] mb-1">Customer Support</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Available from 8 AM to 9 PM for any shipping assistance.</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-primary/10 text-center">
            <p className="text-sm font-medium text-[#1a4d40] mb-4">
              Need help with an existing order?
            </p>
            <a href="https://wa.me/918098618407" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-sm font-bold text-primary hover:text-[#1a4d40] transition-colors group">
              Contact us regarding your shipment
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
