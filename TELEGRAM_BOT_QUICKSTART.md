# 🚀 Telegram Bot - Quick Start Instructions

## ✅ What's Ready

- [x] Bot created on Telegram: `@jothish_my_order_alert_bot`
- [x] Bot token verified: `8983093081:AAFKKnQzbRLNV2SOAgQ1X3rTWUfmysE_CI8`
- [x] Dependencies installed in `telegram-bot/`
- [x] Bot server code ready (`index.js`)
- [x] Test script ready (`test-order.js`)

## 🎯 Step-by-Step Guide

### Step 1: Start the Bot Server

**In terminal (in project root directory):**

```bash
cd telegram-bot
npm start
```

**Expected output:**
```
🤖 Telegram Bot Starting...
🚀 Bot is running and listening...
📱 Open Telegram and message: @jothish_my_order_alert_bot
💬 Send /start to register
```

Keep this terminal open! The bot is now listening for messages.

### Step 2: Register Your Admin Account

1. **Open Telegram Bot:**
   - Click: https://t.me/jothish_my_order_alert_bot
   - Or search for: `@jothish_my_order_alert_bot`

2. **Send `/start` command**
   - Click the `/start` button
   - Bot will respond with welcome message

3. **Check Terminal:**
   - Look for: `✅ Admin Chat ID detected: XXXXX`
   - Your Chat ID will be displayed

### Step 3: Test Bot Commands

Send these in Telegram:
- `/start` - Welcome & registration
- `/test` - Test if bot works
- `/help` - See all commands
- `/status` - Check bot health

### Step 4: Test Order Notification

**In a NEW terminal (keep bot running):**

```bash
cd telegram-bot
npm test
```

**Expected output:**
```
📋 Testing Order Notification Function
✅ Admin Chat ID found: XXXXX
📤 Sending test order...
✅ Test order sent successfully!
Check your Telegram for the notification
```

Check your Telegram - you should receive the order notification! 📲

## 📝 Files Created

| File | Purpose |
|------|---------|
| `telegram-bot/index.js` | Main bot server |
| `telegram-bot/package.json` | Dependencies |
| `telegram-bot/test-order.js` | Test notifications |
| `telegram-bot/.env` | Configuration |
| `telegram-bot/README.md` | Full documentation |
| `telegram-bot/INTEGRATION_GUIDE.js` | Integration examples |

## 🔌 Integration with Next.js

After verifying the bot works:

1. **Get the `sendOrder` function:**
   ```javascript
   const { sendOrder } = require('./telegram-bot/index.js');
   ```

2. **Call it when order is created:**
   ```javascript
   await sendOrder(orderData);
   ```

See `telegram-bot/INTEGRATION_GUIDE.js` for detailed examples.

## 📋 Current Setup

```
✅ Bot Token: Set in .env
✅ Bot Running: Via npm start
✅ Admin Registration: Manual via /start
✅ Order Notifications: Ready to send
✅ Polling: Active (listening for messages)
```

## ⏸️ Stopping the Bot

Press `CTRL + C` in the terminal running the bot.

## 🆘 Troubleshooting

### Bot not responding
```bash
# Check if bot is running
npm start

# Should see "Bot is running and listening..."
```

### No Chat ID detected
```
1. Make sure you sent /start in Telegram
2. Wait 2-3 seconds
3. Check terminal output
4. Your Chat ID should appear
```

### Order notification not received
```
1. Verify Chat ID was detected (check terminal)
2. Telegram app must be open
3. Check bot has permission to send messages
4. Try /test command first
```

## 🎯 What's Next

1. ✅ Start bot: `npm start`
2. ✅ Send `/start` in Telegram
3. ✅ Test: `npm test`
4. ✅ Integrate with Next.js orders API
5. ✅ Deploy to production

## 🚀 Production Ready

When ready for production:
- Use PM2 for process management
- Set up webhook instead of polling
- Configure environment variables
- Enable logging and monitoring

See `telegram-bot/README.md` for production setup.

---

**Bot Status:** 🟢 Ready to Start  
**Next Step:** Run `npm start` in `telegram-bot/` directory
