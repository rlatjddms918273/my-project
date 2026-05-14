import { useState } from 'react'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import SNSPage from './pages/SNSPage'
import WebtoonPage from './pages/WebtoonPage'
import NovelPage from './pages/NovelPage'
import IllustrationPage from './pages/IllustrationPage'
import AdminPage from './pages/AdminPage'
import AdminProfilePage from './pages/AdminProfilePage'

type Page = 'home' | 'profile' | 'sns' | 'webtoon' | 'novel' | 'illustration' | 'admin' | 'admin-profile'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')

  const navigateTo = (page: Page) => {
    setCurrentPage(page)
    window.scrollTo(0, 0)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'profile':
        return <ProfilePage onNavigate={navigateTo} />
      case 'sns':
        return <SNSPage onNavigate={navigateTo} />
      case 'webtoon':
        return <WebtoonPage onNavigate={navigateTo} />
      case 'novel':
        return <NovelPage onNavigate={navigateTo} />
      case 'illustration':
        return <IllustrationPage onNavigate={navigateTo} />
      case 'admin':
        return <AdminPage onNavigate={navigateTo} />
      case 'admin-profile':
        return <AdminProfilePage onNavigate={navigateTo} />
      default:
        return <HomePage onNavigate={navigateTo} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {renderPage()}
    </div>
  )
}
