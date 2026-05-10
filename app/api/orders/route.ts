import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50)

    if (error) {
      console.error('[v0] Error fetching orders:', error)
      throw error
    }

    console.log('[v0] Fetched', orders?.length || 0, 'orders')
    return NextResponse.json(orders || [])
  } catch (error) {
    console.error('[v0] Orders GET API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders', details: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    console.log('[v0] Creating order with data:', {
      customer_name: body.customer_name,
      phone_number: body.phone_number,
      items_count: Array.isArray(body.items) ? body.items.length : 0,
    })

    // Validate required fields
    if (!body.customer_name || !body.phone_number || !body.delivery_address) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const { data: order, error } = await supabase
      .from('orders')
      .insert([body])
      .select()
      .single()

    if (error) {
      console.error('[v0] Error creating order:', error)
      throw error
    }

    console.log('[v0] Order created successfully:', order.id)

    // Send Email notification to admin via EmailJS
    try {
      const serviceId = process.env.EMAILJS_SERVICE_ID || 'service_8rok78c'
      const templateId = process.env.EMAILJS_TEMPLATE_ID || 'template_gffpd7e'
      const publicKey = process.env.EMAILJS_PUBLIC_KEY || 'GlNyCWQekI5jYXDKw'
      const privateKey = process.env.EMAILJS_PRIVATE_KEY || 'yNExYhPF4mK9VkAZxZLgj' // Added for server-side access

      // Format items for EmailJS template
      // 1. Array format for templates using loops
      const formattedOrders = body.items.map((item: any) => ({
        name: item.name || 'Product',
        price: (item.price || 0).toFixed(2),
        quantity: item.quantity || 1,
        units: item.quantity || 1,
        unit: item.unit || 'piece'
      }))

      // 2. String format for extra reliability (Checklist #10)
      const itemsText = body.items.map((item: any) =>
        `- ${item.name} (x${item.quantity}): ₹${(item.price * item.quantity).toFixed(2)}`
      ).join('\n')

      const emailResponse = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: serviceId,
          template_id: templateId,
          user_id: publicKey,
          accessToken: privateKey,
          template_params: {
            email: process.env.ADMIN_EMAIL || 'jothiswarankrishnamurthy@gmail.com',
            order_id: order.id.slice(0, 8),
            customer_name: body.customer_name,
            // Try different variations of contact/phone to match template
            contact: body.phone_number,
            phone_number: body.phone_number,
            phone: body.phone_number,
            // Try different variations of address to match template
            address: body.delivery_address,
            delivery_address: body.delivery_address,
            // Try different variations of payment/status
            payment_method: body.payment_method,
            order_status: body.order_status || 'pending',
            // Try different variations of items/orders
            orders: formattedOrders,
            items: formattedOrders,
            items_text: itemsText,
            // Try different variations of total
            total: (body.total_price || 0).toFixed(2),
            total_price: (body.total_price || 0).toFixed(2),
            total_amount: (body.total_price || 0).toFixed(2)
          }
        }),
      })

      if (!emailResponse.ok) {
        const errText = await emailResponse.text()
        console.error('[v0] EmailJS send failed:', errText)
      } else {
        console.log('[v0] EmailJS notification sent successfully.')
      }

    } catch (emailError) {
      console.error('[v0] EmailJS send failed (non-blocking):', emailError)
      // Continue - don't fail the order if Email fails
    }

    return NextResponse.json(
      {
        success: true,
        orderId: order.id,
        message: 'Order created successfully. Admin notified.',
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('[v0] Orders POST API error:', error)
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to create order',
        details: String(error)
      },
      { status: 500 }
    )
  }
}
