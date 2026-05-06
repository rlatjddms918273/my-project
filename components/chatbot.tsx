"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, Bot, User, Settings, X, MessageCircle } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface Message {
  role: "user" | "assistant"
  content: string
}

const SYSTEM_PROMPT = `당신은 친절한 남성 작가 어시스턴트입니다. 방문자들에게 따뜻하고 친근하게 대화합니다. 
작가의 작품과 창작 활동에 대해 이야기하고, 질문에 성실히 답변합니다.
항상 예의 바르고 도움이 되는 방식으로 대화하세요. 한국어로 대화합니다.`

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "안녕하세요! 작가님의 포트폴리오에 오신 것을 환영합니다. 무엇이든 물어보세요. 어떤 도움이 필요하신가요?",
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [tempApiKey, setTempApiKey] = useState("")
  const scrollRef = useRef<HTMLDivElement>(null)
  const { geminiApiKey, setGeminiApiKey } = useAppStore()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim()) return
    if (!geminiApiKey) {
      toast.error("API 키를 먼저 설정해주세요")
      setIsSettingsOpen(true)
      return
    }

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])
    setIsLoading(true)

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `${SYSTEM_PROMPT}\n\n이전 대화:\n${messages
                      .map((m) => `${m.role === "user" ? "사용자" : "어시스턴트"}: ${m.content}`)
                      .join("\n")}\n\n사용자: ${userMessage}\n\n어시스턴트:`,
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 1024,
            },
          }),
        }
      )

      if (!response.ok) {
        throw new Error("API 요청 실패")
      }

      const data = await response.json()
      const assistantMessage =
        data.candidates?.[0]?.content?.parts?.[0]?.text || "죄송합니다, 응답을 생성할 수 없습니다."

      setMessages((prev) => [...prev, { role: "assistant", content: assistantMessage }])
    } catch (error) {
      console.error("Chatbot error:", error)
      toast.error("메시지 전송에 실패했습니다. API 키를 확인해주세요.")
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "죄송합니다, 현재 응답을 생성할 수 없습니다. 잠시 후 다시 시도해주세요.",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const saveApiKey = () => {
    setGeminiApiKey(tempApiKey)
    setIsSettingsOpen(false)
    toast.success("API 키가 저장되었습니다")
  }

  return (
    <>
      {/* Floating Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-105 transition-transform z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 w-96 h-[500px] flex flex-col bg-card border-border shadow-2xl z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary rounded-full">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">AI 어시스턴트</h3>
                <p className="text-xs text-muted-foreground">무엇이든 물어보세요</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Settings className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>API 키 설정</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <p className="text-sm text-muted-foreground">
                      Gemini API 키를 입력하세요. Google AI Studio에서 발급받을 수 있습니다.
                    </p>
                    <Input
                      type="password"
                      placeholder="API 키 입력"
                      value={tempApiKey || geminiApiKey}
                      onChange={(e) => setTempApiKey(e.target.value)}
                      className="bg-input"
                    />
                    <Button onClick={saveApiKey} className="w-full">
                      저장
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`p-2 rounded-full shrink-0 ${
                      message.role === "user" ? "bg-primary" : "bg-muted"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-3 h-3 text-primary-foreground" />
                    ) : (
                      <Bot className="w-3 h-3 text-foreground" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] p-3 rounded-lg text-sm ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="p-2 bg-muted rounded-full">
                    <Bot className="w-3 h-3 text-foreground" />
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100" />
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="메시지를 입력하세요..."
                className="bg-input"
                disabled={isLoading}
              />
              <Button onClick={sendMessage} size="icon" disabled={isLoading}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  )
}
