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
      throw error
    }

    return NextResponse.json(orders || [])
  } catch (error) {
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
      throw error
    }

    // Send Email notification to admin
    try {
      const emailjsServiceId = process.env.EMAILJS_SERVICE_ID
      const emailjsTemplateId = process.env.EMAILJS_TEMPLATE_ID
      const emailjsPublicKey = process.env.EMAILJS_PUBLIC_KEY
      const emailjsPrivateKey = process.env.EMAILJS_PRIVATE_KEY
      const adminEmail = process.env.ADMIN_EMAIL || 'jnkbananas@gmail.com'

      if (emailjsServiceId && emailjsTemplateId && emailjsPublicKey) {
        const formattedOrders = body.items.map((item: any) => ({
          name: item.name || 'Product',
          price: (item.price || 0).toFixed(2),
          quantity: item.quantity || 1,
          units: item.quantity || 1,
          unit: item.unit || 'piece'
        }))

        const itemsText = body.items.map((item: any) =>
          `- ${item.name} (x${item.quantity}): ₹${(item.price * item.quantity).toFixed(2)}`
        ).join('\n')
        
        await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsTemplateId,
            user_id: emailjsPublicKey,
            accessToken: emailjsPrivateKey,
            template_params: {
              email: adminEmail,
              order_id: order.id.slice(0, 8),
              customer_name: body.customer_name,
              contact: body.phone_number,
              phone_number: body.phone_number,
              phone: body.phone_number,
              address: body.delivery_address,
              delivery_address: body.delivery_address,
              payment_method: body.payment_method,
              order_status: body.order_status || 'pending',
              orders: formattedOrders,
              items: formattedOrders,
              items_text: itemsText,
              total: (body.total_price || 0).toFixed(2),
              total_price: (body.total_price || 0).toFixed(2),
              total_amount: (body.total_price || 0).toFixed(2)
            }
          }),
        })
      }
    } catch (emailError) {
      console.error('Email error:', emailError)
    }

    // Send Telegram notification
    try {
      const botToken = process.env.TELEGRAM_BOT_TOKEN
      const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID
      if (botToken && chatId) {
        const messageText = formatTelegramMessage(body)
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: chatId, text: messageText })
        })
      }
    } catch (tgError) {
      console.error('Telegram error:', tgError)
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

function formatTelegramMessage(body: any) {
  const name = body.customer_name
  const phone = body.phone_number
  const address = body.delivery_address
  const method = body.payment_method === 'cash_on_delivery' ? 'Cash on Delivery' : 'Online Payment'
  const status = body.order_status || 'Pending'
  const total = (body.total_price || 0).toFixed(2)
  const itemsText = body.items.map((item: any) =>
    `• ${item.name} x ${item.quantity} (${item.unit}) - ₹${(item.price * item.quantity).toFixed(2)}`
  ).join('\n')
  return `🛒 New Order Received\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}\nPayment: ${method}\nStatus: ${status}\nItems:\n${itemsText}\nTotal: ₹${total}`
}
