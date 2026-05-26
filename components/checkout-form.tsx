'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { useCart } from '@/lib/cart-context'
import { Truck, CreditCard, AlertCircle, Plus, Minus, Trash2 } from 'lucide-react'

export function CheckoutForm() {
  const router = useRouter()
  const { items, total, clearCart, updateItem, removeItem } = useCart()

  const [formData, setFormData] = useState({
    customer_name: '',
    phone_number: '',
    email: '',
    delivery_address: '',
    payment_method: 'cash_on_delivery' as 'cash_on_delivery' | 'online_payment',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handlePaymentMethodChange = (method: 'cash_on_delivery' | 'online_payment') => {
    setFormData((prev) => ({
      ...prev,
      payment_method: method,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.customer_name.trim()) {
      setError('Please enter your name')
      return
    }
    if (!formData.phone_number.trim() || formData.phone_number.length < 10) {
      setError('Please enter a valid phone number')
      return
    }
    if (!formData.delivery_address.trim()) {
      setError('Please enter your delivery address')
      return
    }
    if (items.length === 0) {
      setError('Your cart is empty')
      return
    }

    setIsSubmitting(true)

    try {
      const orderData = {
        customer_name: formData.customer_name,
        phone_number: formData.phone_number,
        email: formData.email || null,
        delivery_address: formData.delivery_address,
        items: items.map((item) => ({
          productId: item.productId,
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          price: item.price,
        })),
        total_price: total,
        order_status: 'pending',
        payment_method: formData.payment_method,
      }

      console.log('[v0] Submitting order:', orderData)

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.error || 'Failed to create order')
      }

      console.log('[v0] Order created successfully:', result.orderId)

      // Clear cart
      clearCart()

      // Redirect to success page - NO WhatsApp redirect
      const successUrl = `/order-success?orderId=${result.orderId}&totalPrice=${total}&customerName=${encodeURIComponent(formData.customer_name)}`
      router.push(successUrl)
    } catch (err) {
      console.error('[v0] Order submission error:', err)
      setError(err instanceof Error ? err.message : 'Failed to create order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  // If cart is empty
  if (items.length === 0) {
    return (
      <section id="checkout" className="relative py-24 px-4 bg-background min-h-[60vh] flex items-center">
        <div className="relative z-10 max-w-lg mx-auto w-full">
          <Card className="p-12 text-center glass-morphism border-border/50 shadow-xl rounded-3xl">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-8">Add some fresh bananas to your cart to proceed with checkout.</p>
            <Button 
              asChild 
              className="bg-primary hover:bg-primary/90 text-white rounded-full px-8"
              onClick={() => {
                const element = document.getElementById('products')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              <a href="#products">Browse Products</a>
            </Button>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="checkout" className="relative py-24 px-4 bg-background overflow-hidden">

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-12 text-center space-y-4">
          <h2 className="text-4xl font-bold text-foreground">Complete Your Order</h2>
          <div className="w-16 h-1 bg-secondary mx-auto rounded-full" />
          <p className="text-muted-foreground">Secure checkout for your fresh banana delivery</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <Card className="p-8 glass-morphism border-border/50 shadow-sm rounded-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer Information */}
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Your Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="customer_name"
                        value={formData.customer_name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleInputChange}
                        placeholder="9876543210"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Delivery Address
                      </label>
                      <textarea
                        name="delivery_address"
                        value={formData.delivery_address}
                        onChange={handleInputChange}
                        placeholder="Street address, area, city..."
                        rows={3}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 bg-background"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Payment Method</h3>
                  <div className="space-y-3">
                    {/* Cash on Delivery */}
                    <label className="flex items-start p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/20 transition-colors">
                      <input
                        type="radio"
                        name="payment_method"
                        value="cash_on_delivery"
                        checked={formData.payment_method === 'cash_on_delivery'}
                        onChange={() => handlePaymentMethodChange('cash_on_delivery')}
                        className="mt-1 w-4 h-4"
                      />
                      <div className="ml-3">
                        <div className="flex items-center gap-2">
                          <Truck className="w-5 h-5 text-primary" />
                          <span className="font-semibold text-foreground">Cash on Delivery</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Pay directly when your bananas are delivered
                        </p>
                      </div>
                    </label>

                    {/* Online Payment */}
                    <label className="flex items-start p-4 border border-border rounded-lg opacity-60 cursor-not-allowed">
                      <input
                        type="radio"
                        name="payment_method"
                        value="online_payment"
                        disabled
                        className="mt-1 w-4 h-4"
                      />
                      <div className="ml-3">
                        <div className="flex items-center gap-2">
                          <CreditCard className="w-5 h-5 text-muted-foreground" />
                          <span className="font-semibold text-foreground">Online Payment (Razorpay)</span>
                          <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">Coming Soon</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          Pay securely using Razorpay
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="bg-destructive/10 border border-destructive/30 text-destructive px-4 py-3 rounded-lg text-sm">
                    {error}
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-3 font-semibold text-lg rounded-lg"
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Order details will be sent to our team for processing.
                </p>

              </form>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 glass-morphism border-primary/20 shadow-lg rounded-2xl">
              <h3 className="text-xl font-semibold text-foreground mb-6">Order Summary</h3>

              <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                {items.map((item) => (
                  <div
                    key={`${item.productId}-${item.unit}`}
                    className="flex items-start justify-between py-3 border-b border-border last:border-b-0"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-xs text-muted-foreground mb-2">
                        {item.unit === 'piece' ? 'Piece' : item.unit === 'dozen' ? 'Dozen' : item.unit === 'kg' ? 'KG' : 'Thar'}
                      </p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-muted/30 rounded-md border border-border px-1">
                          <button
                            type="button"
                            onClick={() => updateItem(item.productId, item.unit, { quantity: Math.max(1, item.quantity - 1) })}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold min-w-[1.5rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItem(item.productId, item.unit, { quantity: item.quantity + 1 })}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.unit)}
                          className="text-muted-foreground hover:text-destructive transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        ₹{item.price} / unit
                      </p>
                    </div>

                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="border-t-2 border-primary/20 pt-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground font-medium">₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="text-foreground font-medium">Free</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">₹{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Items Count */}
              <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  {items.reduce((sum, item) => sum + item.quantity, 0)} items in your order
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
