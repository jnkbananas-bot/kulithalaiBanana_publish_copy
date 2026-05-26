#!/usr/bin/env node

/**
 * Telegram Bot Verification Script
 * 
 * This script verifies your Telegram bot configuration and helps you get the correct Chat ID.
 * 
 * Usage: node verify-telegram-bot.js
 */

const BOT_TOKEN = '8983093081:AAFKKnQzbRLNV2SOAgQ1X3rTWUfmysE_CI8'
const BOT_USERNAME = 'jothish_my_order_alert_bot'
const ADMIN_PHONE = '9489673814'

async function verifyBotConnection() {
  console.log('🤖 Telegram Bot Verification Script')
  console.log('=====================================\n')

  try {
    // Test 1: Verify Bot Token
    console.log('📋 Test 1: Verifying Bot Token...')
    const meResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getMe`)
    const meData = await meResponse.json()

    if (!meData.ok) {
      console.error('❌ Bot token is invalid!')
      console.error('Error:', meData.description)
      return
    }

    const botInfo = meData.result
    console.log('✅ Bot Token is valid!')
    console.log(`   Bot Name: ${botInfo.first_name}`)
    console.log(`   Bot Username: @${botInfo.username}`)
    console.log(`   Bot ID: ${botInfo.id}\n`)

    // Test 2: Check Webhook Status
    console.log('📋 Test 2: Checking Webhook Status...')
    const webhookResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo`)
    const webhookData = await webhookResponse.json()

    if (webhookData.ok) {
      const webhook = webhookData.result
      if (webhook.url) {
        console.log('✅ Webhook is configured')
        console.log(`   URL: ${webhook.url}`)
        console.log(`   Last Error Date: ${webhook.last_error_date ? new Date(webhook.last_error_date * 1000) : 'None'}\n`)
      } else {
        console.log('⚠️  No webhook configured yet')
        console.log('   Set webhook after deploying your application\n')
      }
    }

    // Test 3: Get Recent Updates
    console.log('📋 Test 3: Checking Recent Updates...')
    const updatesResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/getUpdates`)
    const updatesData = await updatesResponse.json()

    if (updatesData.ok && updatesData.result.length > 0) {
      console.log('✅ Found recent updates!')
      const latestUpdate = updatesData.result[updatesData.result.length - 1]

      if (latestUpdate.message) {
        const chatId = latestUpdate.message.chat.id
        const userId = latestUpdate.message.from.id
        const userName = latestUpdate.message.from.username || 'N/A'
        const messageText = latestUpdate.message.text || '(no text)'

        console.log(`\n   📌 IMPORTANT - Your Chat ID: ${chatId}`)
        console.log(`   User ID: ${userId}`)
        console.log(`   Username: @${userName}`)
        console.log(`   Latest Message: "${messageText}"`)
        console.log(`\n   👉 Update .env.local with:`)
        console.log(`      TELEGRAM_ADMIN_CHAT_ID=${chatId}\n`)
      }

      if (latestUpdate.callback_query) {
        const chatId = latestUpdate.callback_query.message.chat.id
        console.log(`\n   📌 Chat ID from button press: ${chatId}`)
        console.log(`   👉 Update .env.local with:`)
        console.log(`      TELEGRAM_ADMIN_CHAT_ID=${chatId}\n`)
      }
    } else {
      console.log('⚠️  No recent updates found')
      console.log('   Make sure to:')
      console.log('   1. Open Telegram and go to: https://t.me/jothish_my_order_alert_bot')
      console.log('   2. Click /start')
      console.log('   3. Run this script again\n')
    }

    // Summary
    console.log('=====================================')
    console.log('📝 Configuration Summary:')
    console.log('=====================================')
    console.log(`✅ Bot Username: @${BOT_USERNAME}`)
    console.log(`✅ Bot Token: ${BOT_TOKEN.substring(0, 20)}...`)
    console.log(`⏳ Admin Chat ID: Check the output above`)
    console.log(`\nBot URL: https://t.me/${BOT_USERNAME}\n`)

    // Next Steps
    console.log('🚀 Next Steps:')
    console.log('1. Update .env.local with the Chat ID from above')
    console.log('2. Deploy your application')
    console.log('3. Set webhook by visiting:')
    console.log(`   https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=https://yourdomain.com/api/telegram`)
    console.log('4. Test by creating an order\n')
  } catch (error) {
    console.error('❌ Error during verification:', error.message)
  }
}

// Run verification
verifyBotConnection()
