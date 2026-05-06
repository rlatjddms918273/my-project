"use client"

import { useState } from "react"
import { AdminAuth } from "@/components/admin-auth"
import { PostCard } from "@/components/post-card"
import { PostModal, type Post } from "@/components/post-modal"
import { PostUploadForm } from "@/components/post-upload-form"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import { Plus, X, Image as ImageIcon } from "lucide-react"

export default function IllustrationPage() {
  const { illustrationPosts, addIllustrationPost, deleteIllustrationPost, addIllustrationComment } = useAppStore()
  const [isAdmin, setIsAdmin] = useState(false)
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddPost = (data: {
    title: string
    description: string
    images: string[]
  }) => {
    addIllustrationPost({
      title: data.title,
      description: data.description,
      images: data.images,
      thumbnail: data.images[0],
    })
    setShowUploadForm(false)
  }

  const handlePostClick = (post: Post) => {
    setSelectedPost(post)
    setIsModalOpen(true)
  }

  const handleAddComment = (postId: string, author: string, content: string) => {
    addIllustrationComment(postId, author, content)
    const updatedPost = illustrationPosts.find((p) => p.id === postId)
    if (updatedPost) {
      setSelectedPost({
        ...updatedPost,
        comments: [
          ...updatedPost.comments,
          {
            id: Math.random().toString(36).substring(2, 9),
            author,
            content,
            createdAt: new Date().toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
          },
        ],
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="min-h-screen p-6 md:p-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">일러스트</h1>
              <p className="text-muted-foreground mt-1">일러스트 갤러리</p>
            </div>
            <div className="flex items-center gap-3">
              {isAdmin ? (
                <Button
                  onClick={() => setShowUploadForm(!showUploadForm)}
                  className="gap-2"
                  variant={showUploadForm ? "outline" : "default"}
                >
                  {showUploadForm ? (
                    <>
                      <X className="w-4 h-4" />
                      취소
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      새 일러스트
                    </>
                  )}
                </Button>
              ) : (
                <AdminAuth onSuccess={() => setIsAdmin(true)} triggerLabel="관리자">
                  <span />
                </AdminAuth>
              )}
            </div>
          </div>

          {/* Upload Form */}
          {showUploadForm && isAdmin && (
            <div className="mb-8">
              <PostUploadForm
                onSubmit={handleAddPost}
                onCancel={() => setShowUploadForm(false)}
              />
            </div>
          )}

          {/* Posts Grid */}
          {illustrationPosts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {illustrationPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onClick={() => handlePostClick(post)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="p-6 bg-muted rounded-full mb-6">
                <ImageIcon className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-medium text-foreground mb-2">
                아직 일러스트가 없습니다
              </h3>
              <p className="text-muted-foreground max-w-sm">
                {isAdmin
                  ? "새 일러스트 버튼을 클릭하여 첫 번째 작품을 업로드해보세요."
                  : "관리자가 곧 일러스트를 업로드할 예정입니다."}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Post Modal */}
      <PostModal
        post={selectedPost}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedPost(null)
        }}
        onAddComment={handleAddComment}
        onDeletePost={isAdmin ? deleteIllustrationPost : undefined}
        isAdmin={isAdmin}
      />
    </div>
  )
}
