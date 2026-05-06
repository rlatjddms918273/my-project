"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { Chatbot } from "@/components/chatbot"
import { AdminAuth } from "@/components/admin-auth"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import { Camera, Save, Edit3 } from "lucide-react"
import { toast } from "sonner"

export default function ProfilePage() {
  const { profile, setProfile } = useAppStore()
  const [isAdmin, setIsAdmin] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editBio, setEditBio] = useState(profile.bio)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Convert to webp
    const img = document.createElement('img')
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0)
        const webpDataUrl = canvas.toDataURL('image/webp', 0.85)
        setProfile({ image: webpDataUrl })
        toast.success("프로필 이미지가 업데이트되었습니다")
      }
      URL.revokeObjectURL(objectUrl)
    }
    img.src = objectUrl
  }

  const handleSaveBio = () => {
    setProfile({ bio: editBio })
    setIsEditing(false)
    toast.success("프로필이 저장되었습니다")
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen p-6 md:p-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">작가 프로필</h1>
              <p className="text-muted-foreground mt-1">작가 소개 및 정보</p>
            </div>
            {!isAdmin && (
              <AdminAuth onSuccess={() => setIsAdmin(true)} triggerLabel="관리자">
                <span />
              </AdminAuth>
            )}
          </div>

          {/* Profile Card */}
          <Card className="p-8 bg-card border-border">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Profile Image */}
                <div className="relative group">
                  <div className="w-48 h-48 rounded-full overflow-hidden bg-muted border-4 border-border">
                    {profile.image ? (
                      <Image
                        src={profile.image}
                        alt="프로필 이미지"
                        width={192}
                        height={192}
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-4xl text-muted-foreground">W</span>
                      </div>
                    )}
                  </div>
                  {isAdmin && (
                    <>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-2 right-2 p-3 bg-primary text-primary-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <Camera className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

              {/* Profile Info */}
              <div className="flex-1 w-full">
                <h2 className="text-2xl font-bold text-foreground mb-6 text-center md:text-left">
                  사고뭉치 햄스터
                </h2>

                {isEditing ? (
                  <div className="space-y-4">
                    <Textarea
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      className="bg-input min-h-[200px]"
                      placeholder="자기소개를 입력하세요..."
                    />
                    <div className="flex gap-2 justify-end">
                      <Button
                        variant="ghost"
                        onClick={() => {
                          setIsEditing(false)
                          setEditBio(profile.bio)
                        }}
                      >
                        취소
                      </Button>
                      <Button onClick={handleSaveBio} className="gap-2">
                        <Save className="w-4 h-4" />
                        저장
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="relative group">
                    <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">
                      {profile.bio || "아직 작성된 소개가 없습니다."}
                    </p>
                    {isAdmin && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsEditing(true)}
                        className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Edit3 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Card>

        </div>
      </main>

      {/* Chatbot */}
      <Chatbot />
    </div>
  )
}
