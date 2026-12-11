'use client'

/*
  Blog — Work와 같은 상단 바(제목 | 카테고리 | 검색) + 번호 · 분류 · 제목 · 썸네일 한 줄 목록
  (레퍼런스 dothings Insights · formandfun 목록 느낌)
*/
import { useMemo, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { Article } from './data/articles-content'
import ListSearch from '../components/ListSearch'
import './blog.css'

const CATS = ['All', 'Web', 'Mobile', 'Design', 'PM', 'Data'] as const

export default function ArticlesListClient({ allArticles }: { allArticles: Article[] }) {
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const k = q.trim().toLowerCase()
    return allArticles.filter(a =>
      (cat === 'All' || a.category === cat) &&
      (!k || [a.title, a.excerpt, ...a.tags].join(' ').toLowerCase().includes(k)))
  }, [allArticles, cat, q])

  return (
    <div className="bl">
      <div className="cr-bar">
        <h1 className="cr-bar-title">Blog</h1>
        <div className="cr-cats" role="tablist" aria-label="카테고리">
          {CATS.map(c => (
            <button key={c} type="button" role="tab" aria-selected={cat === c}
              className={`cr-cat${cat === c ? ' is-active' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <ListSearch value={q} onChange={setQ} placeholder="글 검색" />
      </div>

      <ol className="bl-list">
        <AnimatePresence mode="popLayout">
          {list.map((a, i) => (
            <motion.li key={a.id} layout
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.05 }}>
              <Link href={`/blog/${a.slug}`} className="bl-row">
                <span className="bl-no">{String(i + 1).padStart(2, '0')}</span>
                <span className="bl-meta">{a.category}<br /><span>({a.date.split('-').join('.')})</span></span>
                <span className="bl-text">
                  <span className="bl-title">{a.title}</span>
                  <span className="bl-excerpt">{a.excerpt}</span>
                  {a.tags.length > 0 && <span className="bl-tags">{a.tags.map(t => `#${t}`).join('  ')}</span>}
                </span>
                <span className="bl-thumb" style={{ background: a.color || 'var(--c-ph)' }}>
                  {a.thumbnail && <Image src={a.thumbnail} alt="" fill quality={90} sizes="(max-width: 768px) 90vw, 18vw" />}
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ol>
      {list.length === 0 && <p className="cr-empty">조건에 맞는 글이 없어요.</p>}
    </div>
  )
}
