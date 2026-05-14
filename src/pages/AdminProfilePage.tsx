interface PageProps {
  onNavigate: (page: string) => void
}

export default function AdminProfilePage({ onNavigate }: PageProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={() => onNavigate('admin')}
          className="mb-8 text-foreground hover:text-primary transition-colors"
        >
          ← 관리자로 돌아가기
        </button>
        <h1 className="text-4xl font-bold text-foreground mb-6">프로필 관리</h1>
        <p className="text-muted-foreground">프로필 관리 페이지가 구성 중입니다.</p>
      </div>
    </div>
  )
}
