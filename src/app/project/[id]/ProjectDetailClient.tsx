'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Share2, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { projects, getProject } from '../data/projects-content'

interface Props { projectId: string }

function parseMd(raw: string): string {
  const md = raw
    .replace(/^<!--[\s\S]*?-->\s*/m, '')
    .replace(/^---[\s\S]*?---\s*/m, '')
    .trim()

  return md
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>')
    .split('\n\n')
    .map(block => {
      block = block.trim()
      if (!block) return ''
      if (/^<(h[1-3]|ul|blockquote|li)/.test(block)) return block
      return `<p>${block.replace(/\n/g, '<br />')}</p>`
    })
    .join('\n')
}

function isRealHtmlContent(text: string): boolean {
  if (!text || text.trim().length < 20) return false
  if (text.includes('__NEXT_DATA__')) return false
  if (/^#{1,3} /m.test(text)) return false
  return /<[a-z][\s\S]*>/i.test(text)
}

export default function ProjectDetailClient({ projectId }: Props) {
  const [showTop, setShowTop] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [content, setContent] = useState('')
  const [isHtml, setIsHtml] = useState(false)
  const [iframeHeight, setIframeHeight] = useState(500)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const project = getProject(projectId)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const load = async () => {
      for (const ext of ['html', 'md']) {
        try {
          const res = await fetch(`/content/projects/project-${projectId}.${ext}`)
          if (!res.ok) continue
          const text = await res.text()
          if (!text || text.includes('__NEXT_DATA__')) continue

          if (isRealHtmlContent(text)) {
            setContent(text)
            setIsHtml(true)
          } else {
            setContent(parseMd(text))
            setIsHtml(false)
          }
          return
        } catch { continue }
      }
    }
    load()
  }, [projectId])

  useEffect(() => {
    if (!isHtml || !iframeRef.current) return
    const iframe = iframeRef.current
    const onLoad = () => {
      try {
        const h = iframe.contentDocument?.body?.scrollHeight
        if (h) setIframeHeight(h + 32)
      } catch { /* noop */ }
    }
    iframe.addEventListener('load', onLoad)
    return () => iframe.removeEventListener('load', onLoad)
  }, [isHtml, content])

  if (!project) return <div>Not found</div>

  const idx = projects.findIndex(p => p.id === projectId)
  const prev = idx > 0 ? projects[idx - 1] : null
  const next = idx < projects.length - 1 ? projects[idx + 1] : null

  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* noop */ }
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Hero thumbnail */}
      <div className="w-full" style={{ height: '55vh', background: '#f5f5f5', borderBottom: '1px solid #e8e8e8' }}>
        <div className="w-full h-full flex items-center justify-center">
          <span style={{ color: '#bbb', fontSize: '18px', letterSpacing: '-0.04em' }}>{project.title}</span>
        </div>
      </div>

      {/* Sub-header */}
      <div className="px-8 md:px-12 lg:px-16 py-5 flex items-center justify-between border-b border-black/5">
        <Link
          href="/project"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors"
          style={{ fontSize: '13px', letterSpacing: '-0.04em' }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          프로젝트 목록으로
        </Link>
        <button
          onClick={handleShare}
          className="text-gray-500 hover:text-black transition-colors"
          title="링크 공유"
        >
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Main content */}
      <div className="px-8 md:px-12 lg:px-16 py-16">
        <div className="max-w-6xl mx-auto">

          {/* Title + meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20"
          >
            <div>
              <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.15, color: '#0a0a0a' }}>
                {project.title}
              </h1>
            </div>
            <div className="space-y-3" style={{ fontSize: '14px', letterSpacing: '-0.04em' }}>
              {project.client && (
                <div className="flex gap-3">
                  <span style={{ color: '#888', minWidth: '70px' }}>Client :</span>
                  <span style={{ color: '#0a0a0a' }}>{project.client}</span>
                </div>
              )}
              <div className="flex gap-3">
                <span style={{ color: '#888', minWidth: '70px' }}>Category :</span>
                <span style={{ color: '#0a0a0a', fontWeight: 600 }}>{project.category.toUpperCase()}/MOBILE</span>
              </div>
              <div className="flex gap-3">
                <span style={{ color: '#888', minWidth: '70px' }}>Date :</span>
                <span style={{ color: '#0a0a0a' }}>{project.year}</span>
              </div>
              <div className="flex gap-3">
                <span style={{ color: '#888', minWidth: '70px' }}>Type :</span>
                <span style={{ color: '#0a0a0a' }}>{project.tags.slice(0, 2).join(', ')}</span>
              </div>
              <div className="flex gap-3">
                <span style={{ color: '#888', minWidth: '70px' }}>Team :</span>
                <span style={{ color: '#0a0a0a' }}>{project.team[1] || project.team[0]}</span>
              </div>
              <p style={{ marginTop: '1.5rem', color: '#444', lineHeight: 1.8, fontSize: '14px' }}>
                {project.description}
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-24"
          >
            {content ? (
              isHtml ? (
                <iframe
                  ref={iframeRef}
                  srcDoc={content}
                  style={{ width: '100%', height: iframeHeight, border: 'none', display: 'block' }}
                  sandbox="allow-scripts allow-same-origin"
                  title="project-content"
                />
              ) : (
                <div className="content-prose" dangerouslySetInnerHTML={{ __html: content }} />
              )
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div style={{ background: '#f0f0f0', borderRadius: '8px', aspectRatio: '16/10' }} />
                  <div style={{ background: '#f0f0f0', borderRadius: '8px', aspectRatio: '16/10' }} />
                </div>
                <div style={{ background: '#f0f0f0', borderRadius: '8px', aspectRatio: '16/7', width: '100%' }} />
              </div>
            )}
          </motion.div>

          {/* Prev / Next */}
          <div className="flex justify-between items-center pt-8 mb-8" style={{ borderTop: '1px solid #e0e0e0' }}>
            {prev ? (
              <Link href={`/project/${prev.id}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                <ArrowLeft className="h-3.5 w-3.5" />
                {prev.title}
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/project/${next.id}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                {next.title}
                <ArrowLeft className="h-3.5 w-3.5 rotate-180" />
              </Link>
            ) : <div />}
          </div>

        </div>
      </div>

      {showTop && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 p-3 bg-black text-white rounded-full shadow-lg hover:opacity-70 transition-opacity z-50"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
      {toastVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-lg text-sm z-50"
          style={{ letterSpacing: '-0.04em' }}
        >
          링크가 복사되었습니다
        </motion.div>
      )}
    </div>
  )
}