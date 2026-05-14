import { User, MessageSquare, BookOpen, Menu, X, Image, PenTool, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

const menuItems = [
  { name: "작가 프로필", href: "profile", icon: User },
  { name: "SNS", href: "sns", icon: MessageSquare },
  { name: "웹소설", href: "novel", icon: BookOpen },
  { name: "웹툰", href: "webtoon", icon: PenTool },
  { name: "일러스트", href: "illustration", icon: Image },
]

const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"]
const DAYS = ["일", "월", "화", "수", "목", "금", "토"]

function MiniCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1))
  
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  
  const prevMonth = () => {
    if (year === 2026 && month === 0) return
    setCurrentDate(new Date(year, month - 1, 1))
  }
  
  const nextMonth = () => {
    if (year === 2040 && month === 11) return
    setCurrentDate(new Date(year, month + 1, 1))
  }
  
  const days = []
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="aspect-square" />)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const isToday = new Date().getFullYear() === year && new Date().getMonth() === month && new Date().getDate() === i
    days.push(
      <div
        key={i}
        className={cn(
          "aspect-square flex items-center justify-center text-xs rounded",
          isToday ? "bg-primary text-primary-foreground font-bold" : "text-muted-foreground"
        )}
      >
        {i}
      </div>
    )
  }
  
  return (
    <div className="px-4 py-3 border-t border-sidebar-border">
      <div className="flex items-center justify-between mb-3">
        <button 
          onClick={prevMonth} 
          disabled={year === 2026 && month === 0}
          className="p-1 hover:bg-sidebar-accent rounded disabled:opacity-30"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span className="text-xs font-medium text-sidebar-foreground">
          {year}년 {MONTHS[month]}
        </span>
        <button 
          onClick={nextMonth}
          disabled={year === 2040 && month === 11}
          className="p-1 hover:bg-sidebar-accent rounded disabled:opacity-30"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-1">
        {DAYS.map((day) => (
          <div key={day} className="aspect-square flex items-center justify-center text-[10px] text-muted-foreground font-medium">
            {day}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days}
      </div>
    </div>
  )
}

interface SidebarProps {
  currentPage?: string
  onNavigate?: (page: string) => void
}

export function Sidebar({ currentPage = "home", onNavigate }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavigate = (href: string) => {
    if (onNavigate) {
      onNavigate(href as any)
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 p-2 bg-card rounded-lg border border-border md:hidden"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-background/80 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 overflow-hidden",
          "md:translate-x-0 md:sticky",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <button 
            onClick={() => handleNavigate("home")}
            className="p-6 border-b border-sidebar-border text-left hover:bg-sidebar-accent transition-colors"
          >
            <h1 className="text-xl font-semibold tracking-tight text-sidebar-foreground">
              Writer
            </h1>
            <p className="text-sm text-sidebar-foreground mt-1">Portfolio</p>
          </button>

          {/* Navigation */}
          <nav className="p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const isActive = currentPage === item.href
                return (
                  <li key={item.href}>
                    <button
                      onClick={() => handleNavigate(item.href)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 text-left",
                        "hover:bg-sidebar-accent",
                        isActive
                          ? "bg-sidebar-accent text-sidebar-foreground"
                          : "text-muted-foreground hover:text-sidebar-foreground"
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Calendar */}
          <MiniCalendar />

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border">
            <p className="text-xs text-muted-foreground text-center">
              &copy; 2026 Writer Portfolio
            </p>
          </div>
        </div>
      </aside>
    </>
  )
}
