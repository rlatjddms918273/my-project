"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { AdminAuth } from "@/components/admin-auth"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { useAppStore } from "@/lib/store"
import { Camera, Save, Edit3, ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

export default function AdminProfilePage() {
  const { profile, setProfile } = useAppStore()
  const [isAdmin, setIsAdmin] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editBio, setEditBio] = useState(profile.bio)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const img = document.createElement("img")
    const objectUrl = URL.createObjectURL(file)

    img.onload = () => {
      const canvas = document.createElement("canvas")
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0)
        const webpDataUrl = canvas.toDataURL("image/webp", 0.85)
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
    toast.success("작가 소개가 저장되었습니다")
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen p-6 md:p-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">관리자 작가 소개</h1>
              <p className="text-muted-foreground mt-1">관리자 인증 후 작가 소개와 프로필 이미지를 수정할 수 있습니다.</p>
            </div>
            <div className="flex gap-2">
              <Link href="/admin">
                <Button variant="outline" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  관리자 페이지
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost" className="gap-2">
                  일반 프로필 보기
                </Button>
              </Link>
            </div>
          </div>

          {!isAdmin ? (
            <Card className="p-8 bg-card border-border">
              <div className="space-y-4">
                <p className="text-foreground">관리자 인증을 완료해야 작가 소개를 수정할 수 있습니다.</p>
                <AdminAuth onSuccess={() => setIsAdmin(true)} triggerLabel="관리자 인증" />
              </div>
            </Card>
          ) : (
            <Card className="p-8 bg-card border-border">
              <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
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
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    className="absolute bottom-2 right-2 p-3 rounded-full"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex-1 w-full">
                  <div className="flex items-center justify-between mb-6 gap-4">
                    <h2 className="text-2xl font-bold text-foreground">사고뭉치 햄스터</h2>
                    {!isEditing && (
                      <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="gap-2">
                        <Edit3 className="w-4 h-4" /> 수정
                      </Button>
                    )}
                  </div>

                  {isEditing ? (
                    <div className="space-y-4">
                      <Textarea
                        value={editBio}
                        onChange={(e) => setEditBio(e.target.value)}
                        className="bg-input min-h-[200px]"
                        placeholder="작가 소개를 입력하세요..."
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
                          <Save className="w-4 h-4" /> 저장
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-border p-6 bg-background/50">
                      <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">
                        {profile.bio || "아직 작성된 소개가 없습니다."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
