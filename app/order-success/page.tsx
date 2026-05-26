'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, Leaf } from 'lucide-react'
import { useEffect, useState, Suspense } from 'react'
import { createClient } from '@/lib/supabase/client'
import { notifyAdminOrderConfirmation } from '@/lib/telegram'

function OrderSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [orderData, setOrderData] = useState<any>(null)
  const [notificationSent, setNotificationSent] = useState(false)

  const orderId = searchParams.get('orderId')
  const totalPrice = searchParams.get('totalPrice')
  const customerName = searchParams.get('customerName')

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!orderId) return
    const fetchOrder = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .eq('id', orderId)
          .single()
        
        if (error) {
          console.error('[v0] Error fetching order for Telegram:', error)
          return
        }
        if (data) {
          console.log('[v0] Successfully loaded order details for Telegram notification.')
          setOrderData(data)
          // Send Telegram notification to admin
          const sent = await notifyAdminOrderConfirmation(data)
          setNotificationSent(sent)
        }
      } catch (err) {
        console.error('[v0] Failed to fetch order details (non-blocking):', err)
      }
    }
    fetchOrder()
  }, [orderId])

  if (!mounted) return null

  const telegramBotUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || 'your_bot_username'
  const telegramLink = `https://t.me/${telegramBotUsername}`

  // Format fallback message if orderData is still fetching
  const getFallbackMessage = () => {
    return `*🛒 Order Placed Successfully*

👤 *Customer:* ${customerName || 'Customer'}
📍 *Location:* N/A

💰 *Total:* ₹${totalPrice || '0.00'}
📦 *Status:* Pending

Order details are being processed...`
  }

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
              <li>✓ Admin notified via Telegram</li>
              <li>✓ Delivery will be arranged soon</li>
              <li>✓ You&apos;ll receive your fresh bananas</li>
            </ul>
          </div>

          {/* Notification Status */}
          {notificationSent && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6 text-sm text-green-800">
              ✅ Admin has been notified about your order
            </div>
          )}

          {/* Buttons */}
          <div className="space-y-3">
            {/* Telegram Confirmation Button */}
            <a
              href={telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 w-full bg-[#0088cc] hover:bg-[#0077b5] text-white text-lg font-bold py-4 rounded-xl shadow-md transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] animate-pulse hover:animate-none"
            >
              <svg
                className="w-6 h-6 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm3.5 6c-.828 0-1.5.672-1.5 1.5s.672 1.5 1.5 1.5 1.5-.672 1.5-1.5-.672-1.5-1.5-1.5zm-7 0c-.828 0-1.5.672-1.5 1.5s.672 1.5 1.5 1.5 1.5-.672 1.5-1.5-.672-1.5-1.5-1.5zm3.5 6.5c2.33 0 4.31-1.46 5.35-3.5h-10.7c1.04 2.04 3.02 3.5 5.35 3.5z" />
              </svg>
              Chat on Telegram 💬
            </a>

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
            Order ID has been saved. Our admin team has been notified via Telegram and will process your order shortly.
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

