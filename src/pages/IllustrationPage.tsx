interface PageProps {
  onNavigate: (page: string) => void
}

export default function IllustrationPage({ onNavigate }: PageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={() => onNavigate('home')}
          className="mb-8 text-foreground hover:text-primary transition-colors"
        >
          ← 홈으로 돌아가기
        </button>
        <h1 className="text-4xl font-bold text-foreground mb-6">일러스트 갤러리</h1>
        <p className="text-muted-foreground">일러스트 페이지가 구성 중입니다.</p>
      </div>
    </div>
  )
}
