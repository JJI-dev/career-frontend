'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Article } from './data/articles-content'

const FILTERS = ['All', 'Web', 'Mobile', 'Design'] as const

interface Props { allArticles: Article[] }

export default function ArticlesListClient({ allArticles }: Props) {
  const [active, setActive] = useState<string>('All')

  const filtered = active === 'All'
    ? allArticles
    : allArticles.filter(a => a.category === active)

  const formatDate = (d: string) => {
    const [y, m, day] = d.split('-')
    return `${y}-${m}-${day}`
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="px-8 md:px-12 lg:px-16 pt-20 pb-32">
        <div className="max-w-8xl mx-auto">

          {/* Big title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              fontSize: 'clamp(36px, 9vw, 64px)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: '#0a0a0a',
            }}
            className="mb-12"
          >
            ARTICLE
          </motion.h1>

          {/* Filter tabs */}
          <div className="flex items-center gap-8 mb-14">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                style={{
                  fontSize: '20px',
                  fontWeight: active === f ? 700 : 400,
                  letterSpacing: '-0.04em',
                  color: active === f ? '#0a0a0a' : '#aaa',
                  transition: 'color 0.2s',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* List */}
          <div className="space-y-0">
            {filtered.map((article, i) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.07 * i }}
                className="group"
                style={{ transition: 'transform 0.3s ease' }}
                onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-4px)')}
                onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <Link
                  href={`/article/${article.id}`}
                  className="flex gap-8 py-8"
                  style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', display: 'flex' }}
                >
                  {/* Thumbnail */}
                  <div
                    className="flex-shrink-0 rounded-lg overflow-hidden flex items-center justify-center"
                    style={{
                      width: '240px',
                      height: '160px',
                      background: '#f5f5f5',
                      border: '1px solid #e0e0e0',
                    }}
                  >
                    <span style={{ fontSize: '13px', color: '#bbb', letterSpacing: '-0.04em' }}>
                      {article.title.slice(0, 12)}…
                    </span>
                  </div>

                  {/* Text */}
                  <div className="flex flex-col justify-center space-y-2 flex-1">
                    <div
                      className="flex items-center gap-3"
                      style={{ fontSize: '12px', color: '#888', letterSpacing: '-0.04em' }}
                    >
                      <span>{article.category} · Admin</span>
                    </div>
                    <h3
                      style={{
                        fontSize: '22px',
                        fontWeight: 600,
                        letterSpacing: '-0.04em',
                        color: '#0a0a0a',
                        lineHeight: 1.3,
                      }}
                      className="group-hover:text-gray-500 transition-colors"
                    >
                      {article.title}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#666', letterSpacing: '-0.04em', lineHeight: 1.7 }}>
                      {article.excerpt}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      {article.tags.map((tag, ti) => (
                        <span
                          key={ti}
                          style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}
                        >
                          {tag.startsWith('#') ? tag : `#${tag}`}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: '#aaa', letterSpacing: '-0.04em', marginTop: '4rem' }}>
              해당 카테고리에 아티클이 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
