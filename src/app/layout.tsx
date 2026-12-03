import type { Metadata } from 'next'
import { GeistMono } from 'geist/font/mono'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: '이나래 — Frontend Developer',
  description: '디자이너의 눈으로 문제를 발견하고, 끝까지 추적해 해결하는 프론트엔드 개발자 이나래의 포트폴리오',
  openGraph: {
    title: '이나래 — Frontend Developer',
    description: '14년차 디자이너에서 프론트엔드 개발자로. 측정하고 고치는 빌더.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={GeistMono.variable}>
      <body className="min-h-dvh">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  )
}
