import { useState, useCallback } from 'react'

interface UploadResult {
  success: boolean
  imageUrl?: string
  error?: string
}

export function useImageUpload() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const uploadImage = useCallback(async (file: File): Promise<UploadResult> => {
    setIsUploading(true)
    setUploadError(null)

    try {
      // Validate file type client-side
      const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
      if (!allowedMimes.includes(file.type)) {
        const error = 'Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.'
        setUploadError(error)
        return { success: false, error }
      }

      // Validate file size client-side (max 5MB)
      const maxSize = 5 * 1024 * 1024
      if (file.size > maxSize) {
        const error = 'File size too large. Maximum 5MB allowed.'
        setUploadError(error)
        return { success: false, error }
      }

      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        const error = data.error || 'Failed to upload image'
        setUploadError(error)
        return { success: false, error }
      }

      return {
        success: true,
        imageUrl: data.imageUrl,
      }
    } catch (error: any) {
      const errorMsg = error?.message || 'Network error during upload'
      setUploadError(errorMsg)
      return { success: false, error: errorMsg }
    } finally {
      setIsUploading(false)
    }
  }, [])

  return {
    uploadImage,
    isUploading,
    uploadError,
    setUploadError,
  }
}
