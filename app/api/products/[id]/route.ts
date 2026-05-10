import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const body = await request.json()

    console.log('[v0] Updating product:', id, body)

    // Use admin client to bypass RLS
    const supabase = createAdminClient()

    const { data, error } = await supabase
      .from('products')
      .update(body)
      .eq('id', id)
      .select()

    if (error) {
      console.error('[v0] Error updating product:', error)
      return NextResponse.json(
        { error: 'Failed to update product', details: error.message },
        { status: 500 }
      )
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    console.log('[v0] Product updated successfully:', id)
    return NextResponse.json(data[0])
  } catch (error: any) {
    console.error('[v0] Product PATCH API error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to update product' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    console.log('[v0] DELETE request received for product ID:', id)

    // Validate ID
    if (!id || id.trim() === '') {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      )
    }
    
    const supabase = createAdminClient()
    console.log('[v0] Admin client created successfully')

    // First check if product exists
    const { data: productExists, error: checkError } = await supabase
      .from('products')
      .select('id')
      .eq('id', id)
      .single()

    if (checkError || !productExists) {
      console.error('[v0] Product not found:', id, checkError)
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    // Force delete related order items so the product can be deleted
    console.log('[v0] Deleting related order items for product:', id)
    const { error: deleteOrderItemsError } = await supabase
      .from('order_items')
      .delete()
      .eq('product_id', id)

    if (deleteOrderItemsError && deleteOrderItemsError.code !== '42P01') {
      console.error('[v0] Error deleting related order_items:', deleteOrderItemsError)
      // Continue anyway - the product might not have order items
    } else {
      console.log('[v0] Related order items deleted successfully')
    }

    // Now delete the product
    console.log('[v0] Deleting product:', id)
    const { data: deletedData, error: deleteError } = await supabase
      .from('products')
      .delete()
      .eq('id', id)
      .select()

    if (deleteError) {
      console.error('[v0] Error deleting product:', deleteError)
      return NextResponse.json(
        { error: 'Failed to delete product', details: deleteError.message },
        { status: 500 }
      )
    }

    console.log('[v0] Product deleted successfully:', id)
    return NextResponse.json(
      { 
        success: true, 
        message: 'Product deleted successfully',
        deletedProduct: deletedData?.[0] || { id }
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('[v0] Product DELETE API error:', error)
    return NextResponse.json(
      { error: 'Failed to delete product', details: error?.message || String(error) },
      { status: 500 }
    )
  }
}
