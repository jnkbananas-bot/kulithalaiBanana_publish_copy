/**
 * Integration Guide: Connect Next.js Orders with Telegram Bot
 * 
 * This file shows examples of how to integrate the Telegram bot
 * with your Next.js order creation endpoints.
 */

// ============================================
// OPTION 1: Using HTTP Request (from Next.js API)
// ============================================
export async function notifyTelegramOnOrderCreation(orderData) {
  try {
    // Call the local telegram bot server
    const response = await fetch('http://localhost:3001/api/order-notification', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    });

    const result = await response.json();
    console.log('Telegram notification:', result);
    return result.success;
  } catch (error) {
    console.error('Error notifying Telegram:', error);
    return false;
  }
}

// ============================================
// OPTION 2: Using Message Queue (Advanced)
// ============================================
// Example with Bull queue or similar
// This queues notifications for reliable delivery

export async function queueOrderNotification(orderData) {
  // Add to queue
  await orderQueue.add(orderData, {
    attempts: 3,
    backoff: 'exponential',
  });
}

// ============================================
// EXAMPLE: Updated Order API Endpoint
// ============================================
// File: app/api/orders/route.ts

/*
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/admin';
import { sendOrderToTelegram } from '@/lib/telegram-integration';

export async function POST(request: NextRequest) {
  try {
    const orderData = await request.json();
    const supabase = createClient();

    // Save order to database
    const { data, error } = await supabase
      .from('orders')
      .insert([orderData])
      .select()
      .single();

    if (error) throw error;

    // Send notification to Telegram bot
    await sendOrderToTelegram(data);

    return NextResponse.json({
      success: true,
      orderId: data.id,
    });
  } catch (error) {
    console.error('Order creation error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
*/

// ============================================
// EXAMPLE: Integration with checkout form
// ============================================
// File: components/checkout-form.tsx

/*
import { useState } from 'react';

export function CheckoutForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      // Create order
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        // Order created and Telegram notification sent
        console.log('Order created and admin notified');
        window.location.href = `/order-success?orderId=${result.orderId}`;
      }
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      handleSubmit(new FormData(e.currentTarget));
    }}>
      {/* Form fields */}
    </form>
  );
}
*/

// ============================================
// Data Format for Telegram Notification
// ============================================

const orderDataExample = {
  id: 'ORD-2024-001',
  customer_name: 'John Doe',
  phone_number: '+91 98765 43210',
  email: 'john@example.com',
  delivery_address: '123 Main Street, Chennai, TN 600001',
  items: [
    {
      id: 'PROD-001',
      name: 'Cavendish Bananas',
      quantity: 3,
      unit: 'bunch',
      price: 150,
    },
    {
      id: 'PROD-002',
      name: 'Red Bananas',
      quantity: 2,
      unit: 'bunch',
      price: 200,
    },
  ],
  payment_method: 'cash_on_delivery', // or 'online_payment'
  total_price: 850,
  order_status: 'pending',
  created_at: new Date().toISOString(),
};

// ============================================
// Setup: Express.js Bot Server (Optional)
// ============================================
/*
// File: telegram-bot/server.js
// If you want to run bot as a server to receive webhook calls

const express = require('express');
const { sendOrder } = require('./index.js');

const app = express();
app.use(express.json());

// Endpoint for Next.js to call
app.post('/api/order-notification', async (req, res) => {
  try {
    const orderData = req.body;
    const success = await sendOrder(orderData);

    res.json({
      success,
      message: success ? 'Notification sent' : 'Failed to send',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

app.listen(3001, () => {
  console.log('Telegram bot server listening on port 3001');
});
*/

// ============================================
// Testing
// ============================================

export const testOrderData = {
  id: 'TEST-2024-001',
  customer_name: 'Test Customer',
  phone_number: '+91 90807 54688',
  email: 'test@example.com',
  delivery_address: 'Test Address, Chennai, TN 600001',
  items: [
    {
      name: 'Test Bananas',
      quantity: 2,
      price: 100,
    },
  ],
  payment_method: 'cash_on_delivery',
  total_price: 200,
  order_status: 'pending',
};
