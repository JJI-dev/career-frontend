'use client'

/*
  헤더 — 시안: Jo yejin | Product/Design/Flow/Dev | Work(개수) · About · Blog · Contact | yejin@jji.kr · Korea 시계
  - 위치는 화면 폭 비율 기준(시안 3장 공통): 역할 14%, 메뉴 오른쪽 끝 57.2%, 메일 · 시계 오른쪽 끝 92.5%
  - 고정하지 않고 페이지와 함께 스크롤 (레퍼런스 dothings처럼) — 메뉴가 4줄이라 고정하면 내용을 많이 가림
  - 모바일: 왼쪽 이름 · 역할, 오른쪽 메뉴 (메일 · 시계는 숨김)
*/
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { projects } from '../work/data/projects-content'
import { useKoreaClock } from './useKoreaClock'
import { articles } from '../blog/data/articles-content'
import { CopyEmail } from '@jji/ui'

export const EMAIL = 'yejin@jji.kr'

const NAV = [
  { label: 'Work', href: '/work', count: projects.length },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog', count: articles.length },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const pathname = usePathname() || '/'
  const time = useKoreaClock()

  return (
    <header className="cr-header">
      <Link href="/" className="cr-h-name">Jo yejin</Link>
      <p className="cr-h-role">Product/Design/Flow/Dev</p>

      <nav className="cr-h-nav" aria-label="주요 메뉴">
        {NAV.map(n => {
          const active = pathname === n.href || pathname.startsWith(n.href + '/')
          return (
            <Link key={n.href} href={n.href} className={`cr-h-link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
              <span className="cr-h-label">{n.label}</span>
              {n.count !== undefined && <sup aria-label={`${n.count}개`}>{n.count}</sup>}
            </Link>
          )
        })}
      </nav>

      <div className="cr-h-info">
        <CopyEmail email={EMAIL} className="cr-h-mail" tip="below" />
        <span>Korea <time suppressHydrationWarning>{time}</time></span>
      </div>
    </header>
  )
}
