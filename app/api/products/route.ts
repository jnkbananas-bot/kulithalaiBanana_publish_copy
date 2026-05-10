import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const all = url.searchParams.get('all') === 'true'
    const supabase = await createClient()
    
    let query = supabase.from('products').select('*')
    if (!all) {
      query = query.eq('is_active', true)
    }
    
    const { data: products, error } = await query.order('created_at', { ascending: false })

    if (error) {
      console.error('[v0] Error fetching products:', error)
      throw error
    }

    console.log('[v0] Fetched', products?.length || 0, 'active products')
    return NextResponse.json(products || [])
  } catch (error) {
    console.error('[v0] Products API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products', details: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const supabase = createAdminClient()
    const body = await request.json()

    console.log('[v0] Creating product with data:', body)

    // Validate required fields
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { error: 'Product name is required' },
        { status: 400 }
      )
    }

    const { data: products, error } = await supabase
      .from('products')
      .insert([body])
      .select()

    if (error) {
      console.error('[v0] Error creating product:', error)
      return NextResponse.json(
        { error: 'Failed to create product', details: error.message },
        { status: 500 }
      )
    }

    if (!products || products.length === 0) {
      return NextResponse.json(
        { error: 'Product creation failed - no data returned' },
        { status: 500 }
      )
    }

    console.log('[v0] Product created successfully:', products[0].id)
    return NextResponse.json(products[0], { status: 201 })
  } catch (error: any) {
    console.error('[v0] Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product', details: error?.message || String(error) },
      { status: 500 }
    )
  }
}
