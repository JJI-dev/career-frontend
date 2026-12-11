import type { Metadata } from 'next'
import '@jji/ui/styles.css'
import './globals.css'
import './components/site.css'
import { TopButton } from '@jji/ui'
import Header from './components/Header'
import Footer from './components/Footer'
import CursorAnimation from './components/CursorAnimation'

export const metadata: Metadata = {
  metadataBase: new URL('https://career.jji.kr'),
  /* 다른 JJI 사이트(Canvas | JJI-NE, Studio | JJI-MO)처럼 — 하위 페이지는 "Work | Jo yejin" */
  title: { default: 'Jo yejin | JJI', template: '%s | Jo yejin' },
  description: '프로덕트 매니저이자 UX/UI 디자이너 조예진의 포트폴리오입니다.',
  keywords: ['Product Manager', 'UX Designer', 'UI Designer', '프로덕트 매니저'],
  authors: [{ name: 'Jo yejin' }],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: 'Jo yejin | JJI',
    description: '프로덕트 매니저이자 UX/UI 디자이너 조예진의 포트폴리오입니다.',
    siteName: 'Jo yejin Portfolio',
    url: '/',
    images: [
      {
        url: '/images/title.png',
        width: 1200,
        height: 630,
        alt: 'Jo yejin Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jo yejin | JJI',
    description: '프로덕트 매니저이자 UX/UI 디자이너 조예진의 포트폴리오입니다.',
    images: ['/images/title.png'],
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
        {/* 영문 UI: Zalando Sans (SIL OFL — 상업용 사용 가능, JJI 푸터와 같은 서체) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Zalando+Sans:ital,wght@0,200..900;1,200..900&display=swap" rel="stylesheet" />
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
        {/* 헤더는 고정이 아니라 위에 얹힘 → 본문은 헤더 높이만큼 아래에서 시작 (메인 비주얼만 헤더 뒤까지 올라감) */}
        <main style={{ paddingTop: 'var(--header-h)' }}>{children}</main>
        <Footer />
        <TopButton />
      </body>
    </html>
  )
}
