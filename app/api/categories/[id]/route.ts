import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const supabase = createAdminClient()

    // Check if any products are using this category
    const { count, error: countError } = await supabase
      .from('products')
      .select('id', { count: 'exact', head: true })
      .eq('category_id', id)

    if (countError) throw countError

    if (count && count > 0) {
      return NextResponse.json(
        { error: `Cannot delete: ${count} product(s) are still using this category.` },
        { status: 400 }
      )
    }

    // Delete the category
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('[v0] Error deleting category:', error)
      return NextResponse.json(
        { error: 'Failed to delete category', details: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error('[v0] Category DELETE API error:', error)
    return NextResponse.json(
      { error: error?.message || 'Failed to delete category' },
      { status: 500 }
    )
  }
}
