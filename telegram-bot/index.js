const TelegramBot = require('node-telegram-bot-api');

// ⚠️ Bot token from @BotFather
const token = '8983093081:AAFKKnQzbRLNV2SOAgQ1X3rTWUfmysE_CI8';

// Admin chat ID (will be populated when admin messages the bot)
let adminChatId = null;

// Create bot instance with polling
const bot = new TelegramBot(token, { polling: true });

console.log('🤖 Telegram Bot Starting...');

// ============================================
// COMMAND: /start - Welcome message
// ============================================
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const firstName = msg.from.first_name;

  // Store admin chat ID if this is the first message
  if (!adminChatId) {
    adminChatId = chatId;
    console.log(`✅ Admin Chat ID detected: ${adminChatId}`);
    console.log(`📝 Update .env.local with: TELEGRAM_ADMIN_CHAT_ID=${adminChatId}`);
  }

  const welcomeMessage = `
👋 <b>Welcome to Order Alert Bot!</b>

I'm your Kulithalai Bananas order management assistant. I will notify you about:
✅ New orders
📦 Order updates
🚚 Delivery status

<b>Available Commands:</b>
/help - Show all commands
/orders - View pending orders
/status - Check bot status
/test - Test bot response

Start receiving order updates! 🎉
  `;

  bot.sendMessage(chatId, welcomeMessage, { parse_mode: 'HTML' });
});

// ============================================
// COMMAND: /test - Test bot response
// ============================================
bot.onText(/\/test/, (msg) => {
  const chatId = msg.chat.id;

  const testMessage = `
✅ <b>Bot is working perfectly!</b>

<b>Bot Information:</b>
• Name: my_order_alert_bot
• Username: @jothish_my_order_alert_bot
• Status: 🟢 Active & Polling

<b>Features:</b>
✓ Order notifications enabled
✓ Real-time updates active
✓ Admin alerts configured

Ready to receive orders! 📲
  `;

  bot.sendMessage(chatId, testMessage, { parse_mode: 'HTML' });
});

// ============================================
// COMMAND: /help - Show all commands
// ============================================
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;

  const helpMessage = `
📋 <b>Available Commands</b>

<b>Basic Commands:</b>
/start - Start the bot
/help - Show this help message
/test - Test bot connection
/status - Check bot status

<b>Order Management:</b>
/orders - View all pending orders
/clear - Clear notification history

<b>Info:</b>
/settings - View bot settings
/contact - Get support contact

For more help, contact admin.
  `;

  bot.sendMessage(chatId, helpMessage, { parse_mode: 'HTML' });
});

// ============================================
// COMMAND: /status - Check bot status
// ============================================
bot.onText(/\/status/, (msg) => {
  const chatId = msg.chat.id;
  const uptime = Math.floor(process.uptime());
  const hours = Math.floor(uptime / 3600);
  const minutes = Math.floor((uptime % 3600) / 60);

  const statusMessage = `
✅ <b>Bot Status Report</b>

<b>Connection:</b> 🟢 Online
<b>Polling:</b> 🟢 Active
<b>Uptime:</b> ${hours}h ${minutes}m
<b>Bot ID:</b> 8983093081
<b>Admin Chat:</b> ${adminChatId ? `✅ ${adminChatId}` : '⏳ Pending'}

<b>Ready to receive orders!</b>
  `;

  bot.sendMessage(chatId, statusMessage, { parse_mode: 'HTML' });
});

// ============================================
// MESSAGE HANDLER - Store chat IDs
// ============================================
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // Log all messages for debugging
  if (!text.startsWith('/')) {
    console.log(`📨 [${msg.from.first_name}] ${text}`);
  }
});

// ============================================
// ERROR HANDLER
// ============================================
bot.on('polling_error', (error) => {
  console.error('❌ Polling error:', error);
});

// ============================================
// FUNCTION: Send order notification to admin
// ============================================
async function sendOrder(order) {
  if (!adminChatId) {
    console.error('❌ Admin Chat ID not set. User must message /start first.');
    return false;
  }

  try {
    const orderMessage = `
<b>🛒 NEW ORDER RECEIVED</b>

<b>Order ID:</b> <code>${order.id || 'N/A'}</code>
<b>Customer:</b> ${order.name || 'N/A'}
<b>Phone:</b> ${order.phone || 'N/A'}
<b>Email:</b> ${order.email || 'N/A'}

<b>📍 Delivery Address:</b>
${order.address || 'N/A'}

<b>📦 Items Ordered:</b>
${
  order.items
    ? order.items.map((item) => `• ${item.name} x${item.quantity} - ₹${item.price * item.quantity}`).join('\n')
    : 'No items'
}

<b>💳 Payment Method:</b> ${order.payment_method || 'N/A'}
<b>💰 Total Amount:</b> <b>₹${order.total || 0}</b>
<b>📦 Status:</b> ${order.status || 'Pending'}

<i>⏰ ${new Date().toLocaleString('en-IN')}</i>
    `;

    await bot.sendMessage(adminChatId, orderMessage, { parse_mode: 'HTML' });
    console.log(`✅ Order notification sent for Order ID: ${order.id}`);
    return true;
  } catch (error) {
    console.error('❌ Error sending order:', error);
    return false;
  }
}

// ============================================
// FUNCTION: Send custom message
// ============================================
async function sendCustomMessage(message) {
  if (!adminChatId) {
    console.error('❌ Admin Chat ID not set.');
    return false;
  }

  try {
    await bot.sendMessage(adminChatId, message, { parse_mode: 'HTML' });
    console.log('✅ Custom message sent');
    return true;
  } catch (error) {
    console.error('❌ Error sending message:', error);
    return false;
  }
}

// ============================================
// FUNCTION: Get admin chat ID
// ============================================
function getAdminChatId() {
  return adminChatId;
}

// ============================================
// FUNCTION: Set admin chat ID manually
// ============================================
function setAdminChatId(chatId) {
  adminChatId = chatId;
  console.log(`✅ Admin Chat ID set to: ${adminChatId}`);
}

// ============================================
// Export functions for external use
// ============================================
module.exports = {
  bot,
  sendOrder,
  sendCustomMessage,
  getAdminChatId,
  setAdminChatId,
};

// ============================================
// Startup message
// ============================================
console.log('🚀 Bot is running and listening...');
console.log('📱 Open Telegram and message: @jothish_my_order_alert_bot');
console.log('💬 Send /start to register');
console.log('🔗 Bot will display your Chat ID\n');
