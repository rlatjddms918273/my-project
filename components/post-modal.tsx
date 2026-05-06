"use client"

import { useState } from "react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Trash2, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"

export interface Post {
  id: string
  title: string
  description: string
  images: string[]
  thumbnail: string
  createdAt: string
  comments: Comment[]
}

export interface Comment {
  id: string
  author: string
  content: string
  createdAt: string
}

interface PostModalProps {
  post: Post | null
  isOpen: boolean
  onClose: () => void
  onAddComment: (postId: string, author: string, content: string) => void
  onDeletePost?: (postId: string) => void
  isAdmin?: boolean
}

export function PostModal({
  post,
  isOpen,
  onClose,
  onAddComment,
  onDeletePost,
  isAdmin = false,
}: PostModalProps) {
  const [commentAuthor, setCommentAuthor] = useState("")
  const [commentContent, setCommentContent] = useState("")
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!post) return null

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentAuthor.trim() || !commentContent.trim()) {
      toast.error("이름과 댓글 내용을 입력해주세요")
      return
    }
    onAddComment(post.id, commentAuthor, commentContent)
    setCommentAuthor("")
    setCommentContent("")
    toast.success("댓글이 등록되었습니다")
  }

  const handleDelete = () => {
    if (onDeletePost && window.confirm("정말 삭제하시겠습니까?")) {
      onDeletePost(post.id)
      onClose()
      toast.success("게시글이 삭제되었습니다")
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev < post.images.length - 1 ? prev + 1 : 0
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev > 0 ? prev - 1 : post.images.length - 1
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden">
        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Image Section */}
          <div className="relative w-full md:w-1/2 bg-black flex items-center justify-center min-h-[300px]">
            {post.images.length > 0 && (
              <>
                <Image
                  src={post.images[currentImageIndex]}
                  alt={post.title}
                  width={600}
                  height={600}
                  className="object-contain max-h-[400px] md:max-h-[600px]"
                />
                {post.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-2 p-2 bg-background/50 rounded-full hover:bg-background/80 transition"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-2 p-2 bg-background/50 rounded-full hover:bg-background/80 transition"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                      {post.images.map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          className={`w-2 h-2 rounded-full transition ${
                            idx === currentImageIndex
                              ? "bg-primary"
                              : "bg-muted-foreground/50"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Content Section */}
          <div className="flex flex-col w-full md:w-1/2 bg-card">
            <DialogHeader className="p-4 border-b border-border">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg">{post.title}</DialogTitle>
                {isAdmin && onDeletePost && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleDelete}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{post.createdAt}</p>
            </DialogHeader>

            <ScrollArea className="flex-1 p-4">
              <p className="text-sm text-foreground/90 whitespace-pre-wrap mb-6">
                {post.description}
              </p>

              {/* Comments */}
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-muted-foreground">
                  댓글 {post.comments.length}개
                </h4>
                {post.comments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-3 bg-muted rounded-lg space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{comment.author}</span>
                      <span className="text-xs text-muted-foreground">
                        {comment.createdAt}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/80">{comment.content}</p>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Comment Form */}
            <form
              onSubmit={handleSubmitComment}
              className="p-4 border-t border-border space-y-3"
            >
              <Input
                placeholder="이름"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                className="bg-input"
              />
              <div className="flex gap-2">
                <Textarea
                  placeholder="댓글을 입력하세요..."
                  value={commentContent}
                  onChange={(e) => setCommentContent(e.target.value)}
                  className="bg-input resize-none"
                  rows={2}
                />
                <Button type="submit" size="icon" className="shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
