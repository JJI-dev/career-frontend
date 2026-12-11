'use client'

/*
  Work — 시안: Work | All · Web · Mobile · Design · Admin | 검색
  - 두 줄 격자, 오른쪽 줄은 조금 아래로 어긋나게 (dfy work 참고)
  - 캡션: Blog 목록처럼 — 왼쪽 분류(연도) 작은 영문 | 오른쪽 큰 제목 (설명 줄 없이)
  - 카테고리 · 검색으로 거르면 카드가 자리를 옮기며 정렬
*/
import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Project, WORK_TYPES } from './data/projects-content'
import ListSearch from '../components/ListSearch'
import './work.css'

const CATS = ['All', ...WORK_TYPES] as const

export default function ProjectsListClient({ allProjects }: { allProjects: Project[] }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const k = q.trim().toLowerCase()
    return allProjects.filter(p =>
      (cat === 'All' || p.types.includes(cat)) &&
      (!k || [p.title, p.description, p.client, ...p.tags, ...p.types].join(' ').toLowerCase().includes(k)))
  }, [allProjects, cat, q])

  return (
    <div className="wk">
      <div className="cr-bar">
        <h1 className="cr-bar-title">Work</h1>
        <div className="cr-cats" role="tablist" aria-label="카테고리">
          {CATS.map(c => (
            <button key={c} type="button" role="tab" aria-selected={cat === c}
              className={`cr-cat${cat === c ? ' is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <ListSearch value={q} onChange={setQ} placeholder="프로젝트 검색" />
      </div>

      <motion.ul className="wk-grid" layout>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.li key={p.id} className="wk-item" layout
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 6) * 0.06 }}>
              <Link href={`/work/${p.slug}`} className="wk-card">
                <div className="wk-media">
                  {p.thumbnail && <Image src={p.thumbnail} alt={p.title} fill quality={90} sizes="(max-width: 768px) 100vw, 50vw" priority={i < 2} />}
                </div>
                <div className="wk-info">
                  <p className="wk-meta">{p.types.join(' • ')}<br /><span>({p.year})</span></p>
                  <div className="wk-text">
                    <p className="wk-title">{p.title}</p>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="cr-empty">조건에 맞는 프로젝트가 없어요.</p>}
    </div>
  )
}
