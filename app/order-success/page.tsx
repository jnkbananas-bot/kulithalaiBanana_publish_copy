'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, Leaf } from 'lucide-react'
import { useEffect, useState, Suspense } from 'react'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  const orderId = searchParams.get('orderId')
  const totalPrice = searchParams.get('totalPrice')
  const customerName = searchParams.get('customerName')

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center shadow-xl">
          {/* Success Icon */}
          <div className="mb-6 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse" />
              <CheckCircle2 className="w-20 h-20 text-primary relative" />
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Booking Confirmed ✅
          </h1>

          {/* Subheading */}
          <p className="text-muted-foreground text-lg mb-6">
            Thank you for your order.
          </p>

          {/* Main Message */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Leaf className="w-5 h-5 text-primary" />
              <p className="text-xl font-semibold text-foreground">
                You will receive your fresh banana order soon.
              </p>
            </div>
            <p className="text-muted-foreground">
              Our team is preparing your order and will deliver it shortly.
            </p>
          </div>

          {/* Order Details */}
          <div className="space-y-3 mb-8 text-left bg-muted/20 p-4 rounded-lg">
            {orderId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID:</span>
                <span className="font-mono text-sm font-medium">{orderId.slice(0, 8)}...</span>
              </div>
            )}
            {customerName && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-medium">{customerName}</span>
              </div>
            )}
            {totalPrice && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount:</span>
                <span className="font-semibold text-primary">₹{totalPrice}</span>
              </div>
            )}
          </div>

          {/* Additional Info */}
          <div className="bg-secondary/10 border border-secondary/30 rounded-lg p-4 mb-8 text-sm text-foreground">
            <p className="font-semibold mb-2">What happens next?</p>
            <ul className="space-y-1 text-muted-foreground">
              <li>✓ Order confirmed and stored</li>
              <li>✓ Admin notified automatically</li>
              <li>✓ Delivery will be arranged soon</li>
              <li>✓ You&apos;ll receive your fresh bananas</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => router.push('/')}
              className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6"
            >
              Back to Home
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/#products')}
              className="w-full"
            >
              Order More
            </Button>
          </div>

          {/* Footer Note */}
          <p className="text-xs text-muted-foreground mt-6">
            Order ID has been saved. Check your email for confirmation details.
          </p>
        </Card>
      </div>
    </div>
  )
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>}>
      <OrderSuccessContent />
    </Suspense>
  )
}
