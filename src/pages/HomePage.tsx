import { ArrowRight, User, MessageSquare, BookOpen, Image, PenTool } from "lucide-react"

interface HomePageProps {
  onNavigate: (page: string) => void
}

const categories = [
  {
    name: "작가 프로필",
    description: "작가 소개 및 AI 챗봇",
    href: "profile",
    icon: User,
  },
  {
    name: "SNS",
    description: "소셜 미디어 게시물",
    href: "sns",
    icon: MessageSquare,
  },
  {
    name: "웹툰",
    description: "웹툰 연재",
    href: "webtoon",
    icon: PenTool,
  },
  {
    name: "웹소설",
    description: "연재 작품 모음",
    href: "novel",
    icon: BookOpen,
  },
  {
    name: "일러스트",
    description: "일러스트 갤러리",
    href: "illustration",
    icon: Image,
  },
]

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-background">
      <main className="w-full min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="flex flex-col items-center text-center max-w-2xl w-full">
            {/* Hero Section */}
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                Writer
                <span className="block text-foreground">Portfolio</span>
              </h1>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-4xl mx-auto place-items-center">
              {categories.map((category) => (
                <button
                  key={category.href}
                  onClick={() => onNavigate(category.href as any)}
                  className={`group p-5 bg-card border border-border rounded-xl hover:border-muted-foreground/50 transition-all duration-300 w-full max-w-[260px] text-left ${
                    category.name === "웹소설" || category.name === "일러스트" ? "lg:ml-4" : ""
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="p-2.5 bg-muted rounded-lg">
                      <category.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground mb-1">
                    {category.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {category.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="py-6 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Writer Portfolio. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  )
}
