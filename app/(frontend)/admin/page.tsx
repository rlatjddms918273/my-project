"use client"

import { useState } from "react"
import Link from "next/link"
import { AdminAuth } from "@/components/admin-auth"
import { PostUploadForm } from "@/components/post-upload-form"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { toast } from "sonner"

const categories = [
  { value: "sns", label: "SNS", subtitle: "소셜 미디어 게시물" },
  { value: "webtoon", label: "웹툰", subtitle: "웹툰 연재" },
  { value: "novel", label: "웹소설", subtitle: "연재 작품 모음" },
  { value: "illustration", label: "일러스트", subtitle: "일러스트 갤러리" },
]

export default function AdminPage() {
  const {
    addSnsPost,
    addWebtoonPost,
    addNovelPost,
    addIllustrationPost,
  } = useAppStore()
  const [isAdmin, setIsAdmin] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("sns")
  const [showUploadForm, setShowUploadForm] = useState(false)

  const handleAddPost = (data: { title: string; description: string; images: string[] }) => {
    const postData = {
      title: data.title,
      description: data.description,
      images: data.images,
      thumbnail: data.images[0],
    }

    switch (selectedCategory) {
      case "sns":
        addSnsPost(postData)
        break
      case "webtoon":
        addWebtoonPost(postData)
        break
      case "novel":
        addNovelPost(postData)
        break
      case "illustration":
        addIllustrationPost(postData)
        break
      default:
        toast.error("카테고리를 선택해주세요.")
        return
    }

    toast.success(`${categories.find((cat) => cat.value === selectedCategory)?.label} 게시글이 업로드되었습니다.`)
    setShowUploadForm(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen p-6 md:p-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">관리자 업로드</h1>
              <p className="text-muted-foreground mt-1">
                관리자 인증 후 게시물을 업로드하고 프로필을 관리할 수 있습니다.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href="/admin/profile">
                <Button variant="outline" className="gap-2">
                  작가 소개 관리
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" className="gap-2">
                  홈으로
                  <ArrowRight className="w-4 h-4 rotate-180" />
                </Button>
              </Link>
            </div>
          </div>

          {!isAdmin ? (
            <Card className="p-8 bg-card border-border">
              <div className="space-y-4">
                <p className="text-foreground">
                  관리자 인증을 완료해야 게시물 업로드 기능을 사용할 수 있습니다.
                </p>
                <AdminAuth onSuccess={() => setIsAdmin(true)} triggerLabel="관리자 인증" />
              </div>
            </Card>
          ) : (
            <div className="space-y-6">
              <Card className="p-6 bg-card border-border">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-semibold text-foreground">게시물 업로드</h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      업로드할 카테고리를 선택하고 새 게시글을 등록하세요.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="text-sm font-medium text-foreground">카테고리</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="rounded-md border border-input bg-transparent px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary"
                    >
                      {categories.map((category) => (
                        <option key={category.value} value={category.value}>
                          {category.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                <Button
                  variant={showUploadForm ? "outline" : "default"}
                  onClick={() => setShowUploadForm((prev) => !prev)}
                  className="gap-2"
                >
                  {showUploadForm ? "업로드 폼 숨기기" : "새 게시글 작성"}
                </Button>

                {showUploadForm && (
                  <PostUploadForm onSubmit={handleAddPost} onCancel={() => setShowUploadForm(false)} />
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
