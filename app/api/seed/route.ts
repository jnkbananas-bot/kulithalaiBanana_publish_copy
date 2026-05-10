import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST() {
  try {
    const supabase = await createClient()

    // 1. Create Categories
    const categories = [
      { name: 'Table Banana', description: 'Fresh bananas for direct consumption', image_url: '/images/cavendish.png' },
      { name: 'Cooking Banana', description: 'Starchy varieties for cooking', image_url: '/images/green.png' },
      { name: 'Specialty Banana', description: 'Unique regional varieties', image_url: '/images/red.png' },
    ]

    const categoryMap: Record<string, string> = {}
    
    for (const cat of categories) {
      const { data, error } = await supabase
        .from('categories')
        .upsert(cat, { onConflict: 'name' })
        .select()
        .single()
      
      if (!error && data) {
        categoryMap[data.name] = data.id
      }
    }

    // 2. Sample products with premium generated images
    const products = [
      {
        name: 'Cavendish Bananas',
        description: 'Sweet and creamy yellow bananas, perfect for everyday consumption',
        image_url: '/images/cavendish.png',
        price_per_piece: 8,
        price_per_dozen: 70,
        price_per_kg: 55,
        thar_price: 450,
        stock_quantity: 500,
        is_active: true,
        category_id: categoryMap['Table Banana']
      },
      {
        name: 'Green Bananas',
        description: 'Unripe green bananas, great for cooking and deep frying',
        image_url: '/images/green.png',
        price_per_piece: 6,
        price_per_dozen: 60,
        price_per_kg: 45,
        thar_price: 380,
        stock_quantity: 300,
        is_active: true,
        category_id: categoryMap['Cooking Banana']
      },
      {
        name: 'Red Bananas',
        description: 'Rich red variety with a unique sweet taste and creamy texture',
        image_url: '/images/red.png',
        price_per_piece: 12,
        price_per_dozen: 120,
        price_per_kg: 75,
        thar_price: 600,
        stock_quantity: 200,
        is_active: true,
        category_id: categoryMap['Specialty Banana']
      },
      {
        name: 'Organic Bananas',
        description: 'Certified organic, pesticide-free bananas grown sustainably',
        image_url: '/images/organic.png',
        price_per_piece: 15,
        price_per_dozen: 150,
        price_per_kg: 90,
        thar_price: 720,
        stock_quantity: 100,
        is_active: true,
        category_id: categoryMap['Table Banana']
      },
    ]

    // 3. Upsert products
    const results = []
    for (const product of products) {
      // Manual update to ensure image_url is replaced if it was old Unsplash URL
      const { data: existing } = await supabase
        .from('products')
        .select('id')
        .eq('name', product.name)
        .maybeSingle()

      if (existing) {
        const { data: updated, error: updateErr } = await supabase
          .from('products')
          .update(product)
          .eq('id', existing.id)
          .select()
        if (!updateErr && updated) results.push(updated[0])
      } else {
        const { data: inserted, error: insertErr } = await supabase
          .from('products')
          .insert(product)
          .select()
        if (!insertErr && inserted) results.push(inserted[0])
      }
    }

    console.log('[v0] Seeded products:', results.length)
    return NextResponse.json(
      {
        message: 'Database seeded with categories and premium images successfully',
        categoriesCreated: Object.keys(categoryMap).length,
        productsCreated: results.length,
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('[v0] Seed error:', error)
    return NextResponse.json(
      { 
        error: 'Internal server error', 
        details: error.message || String(error),
      },
      { status: 500 }
    )
  }
}



