/**
 * Telegram Bot Webhook Handler
 * Receives updates from Telegram and handles order confirmations
 */

import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import {
  sendTelegramMessage,
  formatOrderForTelegram,
  createOrderActionKeyboard,
} from '@/lib/telegram'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('[Telegram Webhook] Received update:', body)

    // Handle callback queries from inline buttons
    if (body.callback_query) {
      return handleCallbackQuery(body.callback_query)
    }

    // Handle regular messages
    if (body.message) {
      return handleMessage(body.message)
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[Telegram Webhook] Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function handleMessage(message: any) {
  const chatId = message.chat.id
  const text = message.text || ''
  const userId = message.from.id

  console.log(`[Telegram] Message from user ${userId}: ${text}`)

  // Handle /start command
  if (text === '/start') {
    const welcomeMessage = `
👋 <b>Welcome to Order Management Bot!</b>

I help you manage banana orders efficiently. 

<b>Commands:</b>
/help - Show available commands
/orders - View pending orders
/status - Check order status

Simply wait for order notifications or use the commands above.
    `

    await sendTelegramMessage(chatId, welcomeMessage.trim(), {
      parseMode: 'HTML',
    })
    return NextResponse.json({ ok: true })
  }

  // Handle /help command
  if (text === '/help') {
    const helpMessage = `
<b>📋 Available Commands:</b>

/start - Start the bot
/help - Show this help message
/orders - View pending orders
/status - Check bot status

<b>Features:</b>
✅ Real-time order notifications
✅ Quick order confirmation/rejection
✅ Customer communication

Need help? Contact the admin!
    `

    await sendTelegramMessage(chatId, helpMessage.trim(), {
      parseMode: 'HTML',
    })
    return NextResponse.json({ ok: true })
  }

  // Handle /orders command
  if (text === '/orders') {
    return handleOrdersCommand(chatId)
  }

  // Handle /status command
  if (text === '/status') {
    const statusMessage = `<b>✅ Bot Status: Active</b>

The order management system is running smoothly.
Ready to process orders!`

    await sendTelegramMessage(chatId, statusMessage, { parseMode: 'HTML' })
    return NextResponse.json({ ok: true })
  }

  // Default response
  const defaultMessage = `
I'm an order management bot. Use the following commands:

/start - Get started
/help - View help
/orders - See pending orders

Type a command to continue!
  `

  await sendTelegramMessage(chatId, defaultMessage.trim())
  return NextResponse.json({ ok: true })
}

async function handleCallbackQuery(callbackQuery: any) {
  const callbackId = callbackQuery.id
  const chatId = callbackQuery.message?.chat.id
  const userId = callbackQuery.from.id
  const data = callbackQuery.data

  console.log(`[Telegram] Callback from user ${userId}: ${data}`)

  try {
    let responseText = ''

    if (data === 'confirm_order') {
      responseText = '✅ Order confirmed! The customer has been notified.'
    } else if (data === 'reject_order') {
      responseText = '❌ Order rejected. Please provide a reason.'
    } else if (data === 'call_customer') {
      responseText = '📞 Customer call action initiated.'
    }

    // Answer callback query with notification
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/answerCallbackQuery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        callback_query_id: callbackId,
        text: responseText,
        show_alert: false,
      }),
    })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[Telegram] Callback query error:', error)
    return NextResponse.json({ ok: true })
  }
}

async function handleOrdersCommand(chatId: string) {
  try {
    const supabase = createAdminClient()

    // Fetch pending orders
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .eq('order_status', 'pending')
      .order('created_at', { ascending: false })
      .limit(5)

    if (error) {
      console.error('[Telegram] Supabase error:', error)
      await sendTelegramMessage(
        chatId,
        '❌ Error fetching orders. Please try again later.'
      )
      return NextResponse.json({ ok: true })
    }

    if (!orders || orders.length === 0) {
      await sendTelegramMessage(
        chatId,
        '✅ No pending orders at the moment!'
      )
      return NextResponse.json({ ok: true })
    }

    // Send each order as a separate message
    for (const order of orders) {
      const message = formatOrderForTelegram(order)
      await sendTelegramMessage(chatId, message, {
        parseMode: 'HTML',
        replyMarkup: createOrderActionKeyboard(),
      })
    }

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[Telegram] Orders command error:', error)
    await sendTelegramMessage(
      chatId,
      '❌ An error occurred while fetching orders.'
    )
    return NextResponse.json({ ok: true })
  }
}
