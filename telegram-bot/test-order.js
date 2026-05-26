/**
 * Test Order Notification
 * 
 * This file tests the order notification function
 * Run: node test-order.js
 */

const { sendOrder, getAdminChatId, setAdminChatId } = require('./index.js');

// Wait for bot to initialize
setTimeout(async () => {
  console.log('\n📋 Testing Order Notification Function\n');
  console.log('=====================================\n');

  const adminId = getAdminChatId();

  if (!adminId) {
    console.log('⚠️  Admin Chat ID not set!');
    console.log('You must message the bot /start first.\n');
    console.log('Steps:');
    console.log('1. Start index.js: node index.js');
    console.log('2. Open Telegram: https://t.me/jothish_my_order_alert_bot');
    console.log('3. Send /start');
    console.log('4. Then run this test again\n');
    process.exit(0);
  }

  console.log(`✅ Admin Chat ID found: ${adminId}\n`);

  // Sample order data
  const sampleOrder = {
    id: 'ORD-2024-001',
    name: 'Raj Kumar',
    phone: '+91 98765 43210',
    email: 'raj@example.com',
    address: '123 Main Street, Chennai, TN 600001',
    items: [
      { name: 'Cavendish Bananas', quantity: 3, price: 150 },
      { name: 'Red Bananas', quantity: 2, price: 200 },
    ],
    payment_method: 'Online Payment',
    total: 850,
    status: 'Pending',
  };

  console.log('📤 Sending test order...\n');
  console.log('Order Details:');
  console.log(`- ID: ${sampleOrder.id}`);
  console.log(`- Customer: ${sampleOrder.name}`);
  console.log(`- Items: ${sampleOrder.items.length}`);
  console.log(`- Total: ₹${sampleOrder.total}\n`);

  const result = await sendOrder(sampleOrder);

  if (result) {
    console.log('✅ Test order sent successfully!');
    console.log('📲 Check your Telegram for the notification\n');
  } else {
    console.log('❌ Failed to send test order');
    console.log('Check the error message above\n');
  }

  process.exit(0);
}, 2000);
