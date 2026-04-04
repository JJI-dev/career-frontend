import type { Metadata } from 'next'
import './globals.css'
import Header from './components/Header'
import Footer from './components/Footer'
import CursorAnimation from './components/CursorAnimation'

export const metadata: Metadata = {
  title: 'Jo yejin — Product Manager & UX Designer',
  description: '프로덕트 매니저이자 UX/UI 디자이너 조예진의 포트폴리오입니다.',
  keywords: ['Product Manager', 'UX Designer', 'UI Designer', '프로덕트 매니저'],
  authors: [{ name: 'Jo yejin' }],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: 'Jo yejin — Product Manager',
    description: '프로덕트 매니저이자 UX/UI 디자이너 조예진의 포트폴리오입니다.',
    siteName: 'Jo yejin Portfolio',
  },
  alternates: {
    canonical: 'https://career.jji.kr',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin=""
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body
        style={{
          fontFamily: "'Pretendard Variable', 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
          backgroundColor: '#ffffff',
          color: '#0a0a0a',
        }}
      >
        <CursorAnimation />
        <Header />
        <main className="pt-[60px]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
