import { createAdminClient } from '@/lib/supabase/admin'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    
    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedMimes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.' },
        { status: 400 }
      )
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size too large. Maximum 5MB allowed.' },
        { status: 400 }
      )
    }

    const supabase = createAdminClient()
    const buffer = await file.arrayBuffer()

    // Generate unique filename
    const timestamp = Date.now()
    const randomId = Math.random().toString(36).substring(2, 9)
    const filename = `${timestamp}-${randomId}-${file.name.replace(/\s+/g, '-')}`
    const filepath = `products/${filename}`

    console.log('[v0] Uploading file:', filepath)

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('product-images1')
      .upload(filepath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      console.error('[v0] Upload error:', error)
      return NextResponse.json(
        { error: 'Failed to upload image', details: error.message },
        { status: 500 }
      )
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('product-images1')
      .getPublicUrl(filepath)

    const imageUrl = urlData?.publicUrl || ''

    console.log('[v0] Image uploaded successfully:', imageUrl)

    return NextResponse.json(
      {
        success: true,
        imageUrl: imageUrl,
        filename: filename,
        message: 'Image uploaded successfully'
      },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('[v0] Upload API error:', error)
    return NextResponse.json(
      { error: 'Failed to upload image', details: error?.message || String(error) },
      { status: 500 }
    )
  }
}
