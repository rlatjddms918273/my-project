"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Lock } from "lucide-react"
import { toast } from "sonner"

const ADMIN_PASSWORD = "1991.10.25"

interface AdminAuthProps {
  children: React.ReactNode
  onSuccess: () => void
  triggerLabel?: string
}

export function AdminAuth({ children, onSuccess, triggerLabel = "관리자 모드" }: AdminAuthProps) {
  const [password, setPassword] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      setIsOpen(false)
      onSuccess()
      toast.success("관리자 인증 성공")
    } else {
      toast.error("비밀번호가 올바르지 않습니다")
    }
    setPassword("")
  }

  if (isAuthenticated) {
    return <>{children}</>
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Lock className="w-4 h-4" />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>관리자 인증</DialogTitle>
          <DialogDescription>
            게시글을 작성하려면 관리자 비밀번호를 입력하세요.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="password"
            placeholder="비밀번호 입력"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-input"
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setIsOpen(false)}>
              취소
            </Button>
            <Button type="submit">확인</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false)

  const authenticate = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
  }

  return { isAdmin, authenticate, logout }
}
