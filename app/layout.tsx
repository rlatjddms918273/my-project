import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: 'Writer Portfolio',
  description: '작가 포트폴리오 웹사이트',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={`${inter.variable} font-sans antialiased`}>
        <style>{`
          :root {
            --background: #ffffff;
            --foreground: #7dd3fc;
            --card: #ffffff;
            --card-foreground: #7dd3fc;
            --popover: #ffffff;
            --popover-foreground: #7dd3fc;
            --primary: #bae6fd;
            --primary-foreground: #0f172a;
            --secondary: #dbeafe;
            --secondary-foreground: #7dd3fc;
            --muted: #ffffff;
            --muted-foreground: #38bdf8;
            --accent: #e0f2fe;
            --accent-foreground: #7dd3fc;
            --border: #e2e8f0;
            --input: #ffffff;
            --ring: #bae6fd;
          }
          body {
            background-color: #ffffff;
            color: #7dd3fc;
          }
        `}</style>
        {children}
        <Toaster position="bottom-right" theme="light" />
        <Analytics />
      </body>
    </html>
  )
}
