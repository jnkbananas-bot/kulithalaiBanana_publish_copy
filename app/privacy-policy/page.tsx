import { ArrowLeft, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Privacy Policy - Kulithalai Bananas',
  description: 'Privacy Policy for Kulithalai Bananas.',
}

export default function PrivacyPolicyPage() {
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-[#1a4d40] tracking-tight">Privacy Policy</h1>
          <div className="w-16 h-1 bg-yellow-500 mx-auto rounded-full" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">We are committed to protecting your personal information.</p>
        </div>
        
        <div className="prose prose-slate max-w-none text-[#1a4d40]/80 bg-white/70 backdrop-blur-md p-8 sm:p-12 rounded-3xl border border-primary/10 shadow-xl shadow-primary/5">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#1a4d40] mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm text-primary">1</span>
              Information We Collect
            </h2>
            <p className="mb-4 text-base leading-relaxed">To provide you with our premium services, we collect the following essential information:</p>
            <ul className="list-disc pl-6 space-y-2 text-base marker:text-primary">
              <li>Full Name</li>
              <li>Phone number (for delivery and order updates)</li>
              <li>Delivery Address</li>
              <li>Order history and details</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#1a4d40] mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm text-primary">2</span>
              Purpose of Collection
            </h2>
            <p className="mb-4 text-base leading-relaxed">The collected information is solely used for ensuring a smooth experience:</p>
            <ul className="list-disc pl-6 space-y-2 text-base marker:text-primary">
              <li>Processing and fulfilling your orders accurately</li>
              <li>Delivery coordination and logistics</li>
              <li>Providing effective customer support</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#1a4d40] mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm text-primary">3</span>
              Data Security
            </h2>
            <p className="text-base leading-relaxed bg-white/50 p-6 rounded-2xl border border-primary/5">
              We value your trust. Customer information is stored securely using industry-standard protocols. 
              <strong> We strictly ensure that your personal information is never sold, rented, or shared with any third parties under any circumstances.</strong>
            </p>
          </section>
          
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#1a4d40] mb-4 flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm text-primary">4</span>
              Cookies
            </h2>
            <p className="text-base leading-relaxed">
              Our website uses basic functional cookies to improve your user experience and maintain your shopping cart session securely.
            </p>
          </section>

          <section className="pt-8 border-t border-primary/10 mt-12">
            <h2 className="text-xl font-bold text-[#1a4d40] mb-4">Contact Us</h2>
            <p className="text-base leading-relaxed mb-6">
              If you have any questions or concerns regarding our privacy policy or the handling of your data, please contact our support team.
            </p>
            <a href="https://wa.me/918098618407" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-full text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring bg-primary text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 hover:-translate-y-1 h-10 px-6 py-2">
              Contact Privacy Support
            </a>
          </section>
        </div>
      </div>
    </div>
  )
}
