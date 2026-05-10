import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    const { data: categories, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true })

    if (error) {
      console.error('[v0] Error fetching categories:', error)
      throw error
    }

    return NextResponse.json(categories || [])
  } catch (error) {
    console.error('[v0] Categories API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch categories', details: String(error) },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const supabase = createAdminClient()
    const body = await request.json()

    // Validate required fields
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { error: 'Category name is required' },
        { status: 400 }
      )
    }

    const { data: categories, error } = await supabase
      .from('categories')
      .insert([{
        name: body.name.trim(),
        description: body.description?.trim() || '',
        image_url: body.image_url?.trim() || '',
      }])
      .select()

    if (error) {
      console.error('[v0] Error creating category:', error)
      // Handle duplicate name constraint
      if (error.code === '23505') {
        return NextResponse.json(
          { error: `Category "${body.name.trim()}" already exists` },
          { status: 409 }
        )
      }
      throw error
    }

    return NextResponse.json(categories[0], { status: 201 })
  } catch (error: any) {
    console.error('Error creating category:', error)
    // Also catch duplicate error if it reaches here
    if (error?.code === '23505') {
      return NextResponse.json(
        { error: 'A category with that name already exists' },
        { status: 409 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create category', details: String(error) },
      { status: 500 }
    )
  }
}
