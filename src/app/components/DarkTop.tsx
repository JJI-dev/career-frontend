'use client'

/*
  어두운 첫 화면 위에서는 헤더 글자를 흰색으로 — html에 cr-dark-top 클래스 (site.css)
  - 프로젝트 상세(밀당365 · Remaker), Blog 상세(어두운 커버색)에서 사용
*/
import { useEffect } from 'react'

export function useDarkHeader(on: boolean) {
  useEffect(() => {
    if (!on) return
    document.documentElement.classList.add('cr-dark-top')
    return () => document.documentElement.classList.remove('cr-dark-top')
  }, [on])
}

export default function DarkTop({ on }: { on: boolean }) {
  useDarkHeader(on)
  return null
}
