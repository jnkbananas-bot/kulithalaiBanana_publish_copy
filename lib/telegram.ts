/**
 * Telegram Bot Utilities
 * Handles sending messages to Telegram for order confirmations
 */

const TELEGRAM_API_URL = 'https://api.telegram.org/bot'

export interface TelegramMessageOptions {
  parseMode?: 'HTML' | 'Markdown' | 'MarkdownV2'
  replyMarkup?: any
}

/**
 * Send a message via Telegram Bot API
 */
export async function sendTelegramMessage(
  chatId: string,
  message: string,
  options?: TelegramMessageOptions
): Promise<boolean> {
  try {
    const botToken = process.env.TELEGRAM_BOT_TOKEN
    if (!botToken) {
      console.error('[Telegram] Bot token not configured')
      return false
    }

    const url = `${TELEGRAM_API_URL}${botToken}/sendMessage`

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: options?.parseMode || 'HTML',
        reply_markup: options?.replyMarkup,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error('[Telegram] Send message failed:', errorData)
      return false
    }

    const data = await response.json()
    console.log('[Telegram] Message sent successfully:', data.result?.message_id)
    return true
  } catch (error) {
    console.error('[Telegram] Error sending message:', error)
    return false
  }
}

/**
 * Format order data for Telegram message
 */
export function formatOrderForTelegram(order: any): string {
  const name = order.customer_name || 'N/A'
  const phone = order.phone_number || 'N/A'
  const email = order.email || 'N/A'
  const address = order.delivery_address || 'N/A'
  const method =
    order.payment_method === 'cash_on_delivery'
      ? 'Cash on Delivery'
      : 'Online Payment'
  const status = order.order_status || 'Pending'
  const total = (order.total_price || 0).toFixed(2)
  const orderId = order.id || 'N/A'

  const itemsText = Array.isArray(order.items)
    ? order.items
        .map(
          (item: any) =>
            `<b>${item.name}</b> x ${item.quantity} (${item.unit}) - ₹${(item.price * item.quantity).toFixed(2)}`
        )
        .join('\n')
    : 'No items'

  return `<b>🛒 New Order Received</b>

<b>Order Details:</b>
Order ID: <code>${orderId}</code>

<b>👤 Customer Information:</b>
Name: ${name}
Phone: ${phone}
Email: ${email}

<b>📍 Delivery Address:</b>
${address}

<b>💳 Payment Method:</b> ${method}
<b>📦 Status:</b> ${status}

<b>🧾 Items Ordered:</b>
${itemsText}

<b>💰 Total Amount:</b> ₹${total}

<i>Please review and confirm this order.</i>`
}

/**
 * Send fallback order message when full details aren't available
 */
export function formatFallbackOrderForTelegram(
  customerName: string,
  totalPrice: string,
  orderId: string
): string {
  return `<b>🛒 New Order Received</b>

<b>Quick Details:</b>
Order ID: <code>${orderId}</code>
Customer: ${customerName || 'N/A'}
Amount: ₹${totalPrice || '0.00'}

<i>Full details are loading. Please wait for the complete order information.</i>`
}

/**
 * Send order confirmation to admin via Telegram
 */
export async function notifyAdminOrderConfirmation(order: any): Promise<boolean> {
  const adminChatId = process.env.TELEGRAM_ADMIN_CHAT_ID
  if (!adminChatId) {
    console.error('[Telegram] Admin chat ID not configured')
    return false
  }

  const message = formatOrderForTelegram(order)
  return sendTelegramMessage(adminChatId, message, { parseMode: 'HTML' })
}

/**
 * Get customer chat ID from Telegram username (if available)
 * This is optional and requires customer to have interacted with the bot
 */
export async function getCustomerChatId(username: string): Promise<string | null> {
  // This would require a database to store the mapping
  // For now, return null - you can implement this based on your needs
  return null
}

/**
 * Send order confirmation to customer via Telegram (if chat ID is available)
 */
export async function notifyCustomerOrderConfirmation(
  customerChatId: string,
  order: any
): Promise<boolean> {
  if (!customerChatId) {
    console.warn('[Telegram] Customer chat ID not available')
    return false
  }

  const message = `
<b>✅ Order Confirmed!</b>

Thank you for your order. We have received it and are preparing your items.

<b>Order ID:</b> <code>${order.id}</code>
<b>Total Amount:</b> ₹${(order.total_price || 0).toFixed(2)}

We'll notify you once your order is out for delivery!
  `

  return sendTelegramMessage(customerChatId, message.trim(), {
    parseMode: 'HTML',
  })
}

/**
 * Create inline keyboard for order actions
 */
export function createOrderActionKeyboard() {
  return {
    inline_keyboard: [
      [
        {
          text: '✅ Confirm Order',
          callback_data: 'confirm_order',
        },
        {
          text: '❌ Reject Order',
          callback_data: 'reject_order',
        },
      ],
      [
        {
          text: '📞 Call Customer',
          callback_data: 'call_customer',
        },
      ],
    ],
  }
}
