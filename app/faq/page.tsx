import { ArrowLeft, MessageCircle } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'FAQ - Kulithalai Bananas',
  description: 'Frequently Asked Questions about our banana delivery service.',
}

export default function FAQPage() {
  const faqs = [
    {
      q: "How much time will delivery take?",
      a: "We provide same-day delivery. Orders are usually delivered within 5 hours. Maximum delivery time may vary slightly depending on location."
    },
    {
      q: "Is Cash on Delivery available?",
      a: "Yes. Cash on Delivery is available for all eligible orders."
    },
    {
      q: "Can I cancel my order?",
      a: "Yes. Orders can be cancelled before dispatch."
    },
    {
      q: "Are bananas fresh?",
      a: "Yes. We deliver fresh and quality-checked bananas directly from trusted sources."
    },
    {
      q: "Can I track my order?",
      a: "Our support team will provide order updates after confirmation."
    },
    {
      q: "Is there a minimum order quantity?",
      a: "Minimum order quantity may vary based on delivery area."
    }
  ]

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
          <h1 className="text-4xl sm:text-5xl font-black text-[#1a4d40] tracking-tight">Frequently Asked Questions</h1>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">Everything you need to know about our premium banana delivery service.</p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={index} className="group bg-white/70 backdrop-blur-md border border-primary/10 shadow-sm hover:shadow-md rounded-2xl overflow-hidden [&_summary::-webkit-details-marker]:hidden transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-[#1a4d40] hover:text-primary transition-colors text-lg">
                {faq.q}
                <span className="transition-transform duration-300 group-open:rotate-180 bg-primary/10 text-primary p-1 rounded-full">
                  <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-6 pt-0 text-muted-foreground border-t border-primary/5 mt-2 bg-white/40 leading-relaxed">
                <p className="mt-2">{faq.a}</p>
              </div>
            </details>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-white/60 backdrop-blur-md rounded-3xl border border-primary/10 text-center shadow-sm">
          <MessageCircle className="w-10 h-10 text-primary mx-auto mb-4 opacity-80" />
          <h3 className="text-xl font-bold text-[#1a4d40] mb-2">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">Our dedicated support team is here to help you.</p>
          <a href="https://wa.me/918098618407" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:bg-[#128C7E] hover:-translate-y-1 h-12 px-8 py-2">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
