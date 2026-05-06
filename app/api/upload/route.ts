import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    
    const convertedImages: string[] = []
    
    for (const file of files) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      
      // Convert to base64 (in production, you'd save to storage and convert to webp)
      const base64 = buffer.toString('base64')
      const mimeType = 'image/webp'
      convertedImages.push(`data:${mimeType};base64,${base64}`)
    }
    
    return NextResponse.json({ images: convertedImages })
  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Upload failed' },
      { status: 500 }
    )
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
}
