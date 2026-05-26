# Telegram Bot Implementation Guide

## Overview
This guide will help you set up the Telegram bot for order confirmations to replace WhatsApp functionality.

## Step 1: Create a Telegram Bot

### 1.1 Talk to BotFather
1. Open Telegram and search for **@BotFather**
2. Click `/start` to begin
3. Send `/newbot` command
4. BotFather will ask for a name (e.g., "Kulithalai Bananas Bot")
5. BotFather will ask for a username (e.g., "kulithalai_bananas_bot" - must end with `_bot`)
6. You'll receive your **API Token** - save this securely

### 1.2 Configure Bot Settings
```
/setcommands - Set available commands
```

**Commands to add:**
- start - Start the bot
- help - Show help information
- orders - View pending orders
- status - Check bot status

## Step 2: Get Your Chat IDs

### 2.1 Get Admin Chat ID
1. Forward a message to your bot or message it directly
2. Go to: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for your message in the JSON response
4. Find the `chat.id` value - this is your admin chat ID

### 2.2 Get Customer Chat IDs (Optional)
- Customers can start the bot to get their own chat ID
- You can collect and store these in the database if needed

## Step 3: Set Up Environment Variables

Update your `.env.local` file:

```env
# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=your_actual_bot_token_here
TELEGRAM_ADMIN_CHAT_ID=your_admin_chat_id_here
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=your_bot_username_here
```

**Example:**
```env
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklmnoPQRstuvWXYZabcdefgh
TELEGRAM_ADMIN_CHAT_ID=987654321
NEXT_PUBLIC_TELEGRAM_BOT_USERNAME=kulithalai_bananas_bot
```

## Step 4: Register Webhook (Optional but Recommended)

### 4.1 Using cURL (from your server):
```bash
curl -X POST https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://yourdomain.com/api/telegram",
    "allowed_updates": ["message", "callback_query"]
  }'
```

### 4.2 Verify Webhook:
```bash
curl https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getWebhookInfo
```

## Step 5: Test the Implementation

### 5.1 Test Order Notification
1. Create a test order through the website
2. Check if the admin receives a notification on Telegram
3. Verify the order details are correctly formatted

### 5.2 Test Bot Commands
In Telegram, try:
- `/start` - Should receive welcome message
- `/help` - Should receive help information
- `/orders` - Should see pending orders
- `/status` - Should see bot status

## API Endpoints

### Order Success Page
**File:** `app/order-success/page.tsx`
- Automatically notifies admin when order is created
- Displays Telegram bot link to customer

### Telegram Webhook
**File:** `app/api/telegram/route.ts`
- Handles incoming messages from Telegram
- Processes commands: `/start`, `/help`, `/orders`, `/status`
- Handles callback queries from buttons

### Telegram Utilities
**File:** `lib/telegram.ts`
- `sendTelegramMessage()` - Send message to any chat
- `formatOrderForTelegram()` - Format order data for display
- `notifyAdminOrderConfirmation()` - Notify admin of new orders
- `createOrderActionKeyboard()` - Create inline buttons

## Features

### ✅ Implemented
- Admin receives order notifications immediately
- Order details formatted with HTML styling
- Bot commands for checking order status
- Webhook integration for real-time updates
- Customer can chat with bot for support

### 🔄 Inline Buttons (Ready to Use)
The webhook supports inline buttons for:
- ✅ Confirm Order
- ❌ Reject Order
- 📞 Call Customer

## Troubleshooting

### Bot not receiving messages
- Check if `TELEGRAM_BOT_TOKEN` is correct
- Verify webhook URL is accessible from the internet
- Check Telegram API status: https://core.telegram.org/bots/api

### Messages not sent
- Ensure `TELEGRAM_ADMIN_CHAT_ID` is correct
- Check bot has permission to send messages
- Verify network connectivity

### Webhook not working
- Ensure your domain has HTTPS (Telegram requires HTTPS)
- Check firewall allows incoming connections to /api/telegram
- Verify webhook registration succeeded

## Security Best Practices

1. **Never share your Bot Token publicly**
   - Keep it in `.env.local` (not in `.env.example`)
   - Don't commit actual tokens to git

2. **Validate updates**
   - The code already validates callback queries
   - Implement additional auth if needed for sensitive actions

3. **Rate limiting**
   - Telegram API has rate limits
   - The implementation handles these gracefully

4. **Privacy**
   - Don't log sensitive customer data
   - Handle chat IDs securely

## File Structure
```
lib/
  └── telegram.ts                 # Telegram utilities
app/
  ├── order-success/
  │   └── page.tsx               # Order confirmation page
  └── api/
      └── telegram/
          └── route.ts           # Webhook handler
components/
  └── footer.tsx                 # Updated with Telegram link
.env.local                        # Configuration (not versioned)
.env.example                      # Configuration template
```

## Migration from WhatsApp

Removed files/code:
- WhatsApp Cloud API configuration
- WhatsApp message formatting
- WhatsApp links on order success page

Replaced with:
- Telegram Bot API integration
- Telegram message formatting with HTML support
- Telegram bot link on order success page

## Additional Resources

- [Telegram Bot API Documentation](https://core.telegram.org/bots/api)
- [BotFather Commands](https://t.me/botfather)
- [Webhook Documentation](https://core.telegram.org/bots/webhooks)

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review server logs in `/api/telegram` endpoint
3. Test bot commands directly in Telegram
4. Verify environment variables are set correctly
