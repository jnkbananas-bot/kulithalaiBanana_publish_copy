import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    console.log('[v0] Updating order:', id, body)

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'processing', 'out_for_delivery', 'delivered', 'cancelled']
    if (!body.order_status) {
      return NextResponse.json({ error: 'order_status is required' }, { status: 400 })
    }
    if (!validStatuses.includes(body.order_status)) {
      return NextResponse.json({ error: 'Invalid order status' }, { status: 400 })
    }

    // Use admin client to bypass RLS
    const supabase = createAdminClient()

    const { data, error } = await supabase
      .from('orders')
      .update({ order_status: body.order_status })
      .eq('id', id)
      .select()

    if (error) {
      console.error('[v0] Error updating order:', error)
      return NextResponse.json(
        { error: 'Failed to update order', details: error.message },
        { status: 500 }
      )
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    console.log('[v0] Order updated successfully:', id, '->', body.order_status)
    return NextResponse.json(data[0])
  } catch (error: any) {
    console.error('[v0] Order PATCH API error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to update order' },
      { status: 500 }
    )
  }
}
