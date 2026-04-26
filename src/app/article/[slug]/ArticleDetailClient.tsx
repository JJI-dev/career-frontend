'use client'

import { motion } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Share2, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { articles, getArticleBySlug } from '../data/articles-content'

interface Props { articleSlug: string }

function parseMd(raw: string): string {
  const md = raw.replace(/^\s*/m, '').replace(/^---[\s\S]*?---\s*/m, '').trim()
  return md.replace(/^### (.+)$/gm, '<h3>$1</h3>').replace(/^## (.+)$/gm, '<h2>$1</h2>').replace(/^# (.+)$/gm, '<h1>$1</h1>').replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>').replace(/^- (.+)$/gm, '<li>$1</li>').replace(/((?:<li>.*<\/li>\n?)+)/g, '<ul>$1</ul>').split('\n\n').map(block => {
      block = block.trim(); if (!block) return ''; if (/^<(h[1-3]|ul|blockquote|li)/.test(block)) return block; return `<p>${block.replace(/\n/g, '<br />')}</p>`
    }).join('\n')
}

function isRealHtmlContent(text: string): boolean {
  if (!text || text.trim().length < 20) return false; if (text.includes('__NEXT_DATA__')) return false; const mdPatterns = /^#{1,3} /m; if (mdPatterns.test(text)) return false; return /<[a-z][\s\S]*>/i.test(text)
}

export default function ArticleDetailClient({ articleSlug }: Props) {
  const [showTop, setShowTop] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [content, setContent] = useState('')
  const [isHtml, setIsHtml] = useState(false)
  const [iframeHeight, setIframeHeight] = useState(400)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  const article = getArticleBySlug(articleSlug)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const load = async () => {
      for (const ext of ['html', 'md']) {
        try {
          if (!article) return
          const res = await fetch(`/content/articles/article-${article.id}.${ext}`)
          if (!res.ok) continue
          const text = await res.text()
          if (!text || text.includes('__NEXT_DATA__')) continue
          if (isRealHtmlContent(text)) { setContent(text); setIsHtml(true) } else { setContent(parseMd(text)); setIsHtml(false) }
          return
        } catch { continue }
      }
    }
    load()
  }, [article?.id])

  useEffect(() => {
    if (!isHtml) return
    const handler = (e: MessageEvent) => {
      if (e.data?.type === 'resize' && typeof e.data.height === 'number') {
        // Wrapper로 무한루프를 막았으므로 안전하게 여백(+40)을 줍니다
        setIframeHeight(Math.max(400, e.data.height + 40))
      }
      if (e.data?.type === 'mousemove') {
        const rect = iframeRef.current?.getBoundingClientRect()
        if (!rect) return
        document.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, clientX: rect.left + e.data.x, clientY: rect.top + e.data.y }))
      }
      if (e.data?.type === 'openImage' && e.data.src) setLightboxImg(e.data.src)
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [isHtml])

  if (!article) return <div>Not found</div>

  const idx = articles.findIndex(a => a.slug === articleSlug)
  const prev = idx > 0 ? articles[idx - 1] : null
  const next = idx < articles.length - 1 ? articles[idx + 1] : null

  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* noop */ }
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  // ★ 아티클에도 완벽한 무한루프 방지 스크립트(Wrapper) 주입
  const injectedHtml = isHtml && content
    ? content.replace(
        /<head>/i,
        `<head><style>html,body{margin:0;padding:0;background:transparent;}</style>`
      ).replace(
        '</body>',
        `<script>
          (function() {
            var wrapper = document.createElement('div');
            wrapper.style.cssText = 'width: 100%; overflow: hidden; padding-bottom: 20px;';
            
            var childNodes = Array.from(document.body.childNodes);
            var currentScript = document.currentScript || childNodes[childNodes.length - 1];
            childNodes.forEach(function(node) {
              if (node !== currentScript) wrapper.appendChild(node);
            });
            document.body.insertBefore(wrapper, currentScript);

            var lastH = 0;
            function checkHeight() {
              var h = wrapper.offsetHeight; 
              if (Math.abs(h - lastH) > 5) {
                lastH = h;
                window.parent.postMessage({type:'resize', height: h}, '*');
              }
            }
            
            var ro = new ResizeObserver(checkHeight);
            ro.observe(wrapper);
            window.addEventListener('load', checkHeight);
            setTimeout(checkHeight, 500); 
            
            document.addEventListener('mousemove', function(e) {
              window.parent.postMessage({ type: 'mousemove', x: e.clientX, y: e.clientY }, '*');
            });
            document.addEventListener('click', function(e) {
              if (e.target.tagName === 'IMG') {
                window.parent.postMessage({ type: 'openImage', src: e.target.src }, '*');
              }
            });
            var style = document.createElement('style');
            style.innerHTML = 'img { cursor: zoom-in; }';
            document.head.appendChild(style);
          })();
        </script></body>`
      )
    : ''

  const heroImage = article.coverImage || article.thumbnail

  return (
    <div className="min-h-screen bg-white">
      <div className="px-8 md:px-12 lg:px-16 py-4 flex items-center justify-between border-b border-black/5">
        <Link href="/article" className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}><ArrowLeft className="h-3.5 w-3.5" /> 아티클 목록으로</Link>
        <button onClick={handleShare} className="text-gray-500 hover:text-black transition-colors" title="링크 공유"><Share2 className="h-4 w-4" /></button>
      </div>

      <div className="px-8 md:px-12 lg:px-16 py-14">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-8">
            <div className="flex items-center gap-3 mb-4" style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}><span>{article.category} · Admin</span><span>·</span><span>{article.date}</span><span>·</span><span>{article.readTime}</span></div>
            <h1 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.25, color: '#0a0a0a' }}>{article.title}</h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mb-6">
            <div style={{ background: '#f5f5f5', borderRadius: '10px', aspectRatio: '16/9', border: '1px solid #e8e8e8', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
               {heroImage ? (
                  <img src={heroImage} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: '14px', color: '#bbb', letterSpacing: '-0.04em' }}>{article.title}</span>
                )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }} className="mb-20 relative">
            {content ? (
              isHtml ? (
                <iframe
                  ref={iframeRef}
                  srcDoc={injectedHtml}
                  style={{ width: '100%', height: iframeHeight, border: 'none', display: 'block', overflow: 'hidden' }}
                  sandbox="allow-scripts allow-same-origin"
                  title="article-content"
                  scrolling="no"
                />
              ) : (
                <div className="content-prose" dangerouslySetInnerHTML={{ __html: content }} />
              )
            ) : (
              <p style={{ fontSize: '15px', lineHeight: 1.85, color: '#444', letterSpacing: '-0.04em' }}>{article.excerpt}</p>
            )}
          </motion.div>

          <div className="pt-6" style={{ borderTop: '1px solid #e0e0e0' }}>
            <div className="flex gap-2 mb-6">
              {article.tags.map((tag, i) => (
                <span key={i} style={{ background: '#0a0a0a', color: '#fff', fontSize: '12px', padding: '3px 10px', borderRadius: '4px', letterSpacing: '-0.04em' }}>
                  {tag.startsWith('#') ? tag : `#${tag}`}
                </span>
              ))}
            </div>
            <div className="flex items-start justify-between gap-4">
              {prev ? <Link href={`/article/${prev.slug}`} className="flex items-center gap-2 hover:opacity-60 transition-opacity" style={{ fontSize: '13px', letterSpacing: '-0.04em', color: '#444', maxWidth: '45%' }}><ArrowLeft className="h-3.5 w-3.5 flex-shrink-0" /><span className="line-clamp-2">{prev.title}</span></Link> : <div />}
              {next ? <Link href={`/article/${next.slug}`} className="flex items-center gap-2 hover:opacity-60 transition-opacity text-right" style={{ fontSize: '13px', letterSpacing: '-0.04em', color: '#444', maxWidth: '45%' }}><span className="line-clamp-2">{next.title}</span><ArrowLeft className="h-3.5 w-3.5 flex-shrink-0 rotate-180" /></Link> : <div />}
            </div>
          </div>
        </div>
      </div>

      {showTop && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 p-3 bg-black text-white rounded-full shadow-lg hover:opacity-70 transition-opacity z-50">
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
      {toastVisible && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-lg text-sm z-50" style={{ letterSpacing: '-0.04em' }}>
          링크가 복사되었습니다
        </motion.div>
      )}

      {lightboxImg && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out', padding: '40px' }}
          onClick={() => setLightboxImg(null)}
        >
          <img src={lightboxImg} alt="Enlarged view" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '8px', boxShadow: '0 4px 32px rgba(0,0,0,0.5)' }} />
        </div>
      )}
    </div>
  )
}
