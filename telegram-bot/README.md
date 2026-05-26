# 🤖 Telegram Order Bot - Local Setup

Standalone Telegram bot for managing banana orders and sending real-time notifications.

## 📋 Features

✅ Real-time order notifications  
✅ Bot commands (/start, /help, /test, /status, /orders)  
✅ Order formatting with emojis and HTML styling  
✅ Automatic admin chat ID detection  
✅ Easy integration with Next.js backend  
✅ Polling for reliable message delivery  

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
cd telegram-bot
npm install
```

### Step 2: Start the Bot

```bash
npm start
```

You should see:
```
🤖 Telegram Bot Starting...
🚀 Bot is running and listening...
```

### Step 3: Register Admin

1. Open Telegram: [https://t.me/jothish_my_order_alert_bot](https://t.me/jothish_my_order_alert_bot)
2. Click `/start` button
3. Bot will display your Chat ID in terminal

### Step 4: Test Commands

Send these commands in Telegram:
- `/start` - Welcome message
- `/test` - Test bot response  
- `/help` - List all commands
- `/status` - Check bot status

## 📁 File Structure

```
telegram-bot/
├── index.js                 # Main bot server
├── package.json            # Dependencies
├── test-order.js           # Test order notification
├── .env                    # Configuration
├── INTEGRATION_GUIDE.js    # How to integrate with Next.js
└── README.md              # This file
```

## 🔧 Configuration

### .env File

```env
TELEGRAM_BOT_TOKEN=8983093081:AAFKKnQzbRLNV2SOAgQ1X3rTWUfmysE_CI8
TELEGRAM_ADMIN_CHAT_ID=        # Auto-detected after /start
TELEGRAM_BOT_USERNAME=jothish_my_order_alert_bot
```

## 📤 Send Order Notification

### Method 1: Direct Function Call (Node.js)

```javascript
const { sendOrder } = require('./index.js');

const order = {
  id: 'ORD-2024-001',
  name: 'John Doe',
  phone: '+91 98765 43210',
  email: 'john@example.com',
  address: '123 Main Street, Chennai',
  items: [
    { name: 'Cavendish Bananas', quantity: 3, price: 150 }
  ],
  payment_method: 'Online Payment',
  total: 450,
  status: 'Pending'
};

await sendOrder(order);
```

### Method 2: Test Order

```bash
npm test
```

This sends a sample order and verifies the bot is working.

## 🔌 Integration with Next.js

See `INTEGRATION_GUIDE.js` for detailed examples of:
- HTTP request integration
- Adding to order creation API
- Webhook setup
- Message queue integration

### Quick Example:

```javascript
// In your Next.js order API endpoint
import { sendOrder } from '../telegram-bot/index.js';

// After saving order to database
await sendOrder(orderData);
```

## 🛠️ Available Functions

### sendOrder(order)
Send order notification to admin

```javascript
const success = await sendOrder({
  id: 'ORD-001',
  name: 'Customer Name',
  phone: '+91 XXXXX XXXXX',
  email: 'email@example.com',
  address: 'Delivery Address',
  items: [{ name: 'Product', quantity: 1, price: 100 }],
  payment_method: 'cash_on_delivery',
  total: 100,
  status: 'Pending'
});
```

### sendCustomMessage(message)
Send custom HTML message to admin

```javascript
const success = await sendCustomMessage(
  '<b>Important Alert!</b>\nSomething needs attention.'
);
```

### getAdminChatId()
Get current admin chat ID

```javascript
const chatId = getAdminChatId();
```

### setAdminChatId(chatId)
Manually set admin chat ID

```javascript
setAdminChatId(9489673814);
```

## 📱 Bot Commands

| Command | Description |
|---------|-------------|
| `/start` | Register bot and start receiving notifications |
| `/help` | Show all available commands |
| `/test` | Test if bot is responding |
| `/status` | Check bot status and uptime |
| `/orders` | View pending orders |

## 🐛 Troubleshooting

### Bot not responding
- Check if bot is running: `npm start`
- Verify token in `.env` is correct
- Make sure polling is enabled (should show in console)

### Admin Chat ID not detected
- Open Telegram bot: https://t.me/jothish_my_order_alert_bot
- Send `/start` command
- Check terminal for Chat ID message

### Messages not being sent
- Verify admin Chat ID is set
- Check if bot has permission to send messages
- Review error logs in terminal

## 🔐 Security

- ✅ Bot token stored in `.env` (not in code)
- ✅ `.env` not committed to Git
- ✅ Use environment variables in production
- ✅ Validate all incoming order data

## 🚀 Production Deployment

### Option 1: Keep Polling (Simple)
```bash
npm start
```
Bot will continuously poll for updates.

### Option 2: Use Webhook (Recommended)
See `INTEGRATION_GUIDE.js` for webhook setup.

### Option 3: PM2 Process Manager (Reliable)

```bash
npm install -g pm2

# Start bot with PM2
pm2 start index.js --name "telegram-bot"

# Monitor
pm2 monit

# Restart on reboot
pm2 startup
pm2 save
```

## 📊 Monitoring

Bot logs all activities:
- ✓ Message received
- ✓ Order sent
- ✓ Chat IDs detected
- ✗ Errors and failures

Monitor in real-time:
```bash
npm start
```

## 🆘 Support

**Bot URL:** https://t.me/jothish_my_order_alert_bot  
**Bot Username:** @jothish_my_order_alert_bot  
**Bot ID:** 8983093081  

## 📚 Resources

- [Telegram Bot API](https://core.telegram.org/bots/api)
- [node-telegram-bot-api Docs](https://github.com/yagop/node-telegram-bot-api)
- [Integration Guide](./INTEGRATION_GUIDE.js)

---

**Status:** ✅ Ready to use  
**Last Updated:** 2024-05-26
