"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { MessageCircle } from "lucide-react"
import type { Post } from "./post-modal"

interface PostCardProps {
  post: Post
  onClick: () => void
}

export function PostCard({ post, onClick }: PostCardProps) {
  return (
    <Card
      onClick={onClick}
      className="group cursor-pointer overflow-hidden bg-card border-border hover:border-muted-foreground/50 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={post.thumbnail}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex items-center gap-2 text-foreground">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">{post.comments.length}</span>
          </div>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm truncate">{post.title}</h3>
        <p className="text-xs text-muted-foreground mt-1">{post.createdAt}</p>
      </div>
    </Card>
  )
}
