"use client"

import { useState } from "react"
import { Chatbot } from "@/components/chatbot"
import { AdminAuth } from "@/components/admin-auth"
import { PostCard } from "@/components/post-card"
import { PostModal, type Post } from "@/components/post-modal"
import { PostUploadForm } from "@/components/post-upload-form"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import { Plus, X } from "lucide-react"

export default function SnsPage() {
  const { snsPosts, addSnsPost, deleteSnsPost, addSnsComment } = useAppStore()
  const [isAdmin, setIsAdmin] = useState(false)
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [selectedPost, setSelectedPost] = useState<Post | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddPost = (data: {
    title: string
    description: string
    images: string[]
  }) => {
    addSnsPost({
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
    addSnsComment(postId, author, content)
    // Update selected post to show new comment
    const updatedPost = snsPosts.find((p) => p.id === postId)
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
              <h1 className="text-3xl font-bold text-foreground">SNS</h1>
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
                      새 게시글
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
          {snsPosts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {snsPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onClick={() => handlePostClick(post)}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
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
        onDeletePost={isAdmin ? deleteSnsPost : undefined}
        isAdmin={isAdmin}
      />

      {/* Chatbot */}
      <Chatbot />
    </div>
  )
}
