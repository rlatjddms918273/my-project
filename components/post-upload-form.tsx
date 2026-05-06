"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Upload, X, ImagePlus } from "lucide-react"
import { toast } from "sonner"

interface PostUploadFormProps {
  onSubmit: (data: {
    title: string
    description: string
    images: string[]
  }) => void
  onCancel: () => void
}

export function PostUploadForm({ onSubmit, onCancel }: PostUploadFormProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [images, setImages] = useState<string[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    setIsUploading(true)
    const newImages: string[] = []

    for (const file of Array.from(files)) {
      // Convert to webp using canvas
      const img = document.createElement('img')
      const objectUrl = URL.createObjectURL(file)
      
      await new Promise<void>((resolve) => {
        img.onload = async () => {
          const canvas = document.createElement('canvas')
          canvas.width = img.width
          canvas.height = img.height
          const ctx = canvas.getContext('2d')
          if (ctx) {
            ctx.drawImage(img, 0, 0)
            const webpDataUrl = canvas.toDataURL('image/webp', 0.85)
            newImages.push(webpDataUrl)
          }
          URL.revokeObjectURL(objectUrl)
          resolve()
        }
        img.src = objectUrl
      })
    }

    setImages((prev) => [...prev, ...newImages])
    setIsUploading(false)
    toast.success(`${newImages.length}개 이미지가 WebP로 변환되었습니다`)
    
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error("제목을 입력해주세요")
      return
    }
    if (images.length === 0) {
      toast.error("이미지를 1개 이상 업로드해주세요")
      return
    }
    onSubmit({ title, description, images })
    setTitle("")
    setDescription("")
    setImages([])
  }

  return (
    <Card className="p-6 bg-card border-border">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            제목
          </label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="게시글 제목을 입력하세요"
            className="bg-input"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            설명
          </label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="게시글 내용을 입력하세요"
            className="bg-input min-h-[120px]"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-foreground mb-2 block">
            이미지 (복수 선택 가능, 자동 WebP 변환)
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full h-20 border-dashed"
          >
            {isUploading ? (
              <span>변환 중...</span>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <ImagePlus className="w-6 h-6" />
                <span className="text-sm">클릭하여 이미지 업로드</span>
              </div>
            )}
          </Button>

          {images.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {images.map((img, index) => (
                <div key={index} className="relative aspect-square group">
                  <Image
                    src={img}
                    alt={`Preview ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  {index === 0 && (
                    <span className="absolute bottom-1 left-1 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                      썸네일
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onCancel}>
            취소
          </Button>
          <Button type="submit" className="gap-2">
            <Upload className="w-4 h-4" />
            게시하기
          </Button>
        </div>
      </form>
    </Card>
  )
}
