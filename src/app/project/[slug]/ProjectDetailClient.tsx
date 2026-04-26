'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowLeft, Share2, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import { projects, Project } from '../data/projects-content'

interface Props { 
  project: Project
  children: React.ReactNode 
}

export default function ProjectDetailClient({ project, children }: Props) {
  const [showTop, setShowTop] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  // 1. 상단 이동 버튼 스크롤 감지
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ✨ 2. 레퍼런스 사이트급 스크롤 애니메이션 (Intersection Observer)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    // MDX 내부에 있는 모든 .reveal 클래스를 찾아서 옵저버에 등록
    const revealElements = document.querySelectorAll('.project-layout .reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, [children]); // MDX 콘텐츠가 렌더링 된 직후에 실행됨

  // ✨ 3. 이미지 클릭 시 라이트박스(모달) 띄우기
  useEffect(() => {
    const handleImageClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // .project-layout 안에 있는 이미지를 클릭했을 때 모달 실행
      if (target.tagName === 'IMG' && target.closest('.project-layout')) {
        setLightboxImg((target as HTMLImageElement).src);
        document.body.style.overflow = 'hidden';
      }
    };
    
    document.addEventListener('click', handleImageClick);
    return () => {
      document.removeEventListener('click', handleImageClick);
      document.body.style.overflow = 'auto';
    };
  }, []);

  // 이전/다음 프로젝트 찾기
  const idx = projects.findIndex(p => p.slug === project.slug)
  const prev = idx > 0 ? projects[idx - 1] : null
  const next = idx < projects.length - 1 ? projects[idx + 1] : null

  // 공유 버튼 로직
  const handleShare = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* noop */ }
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  const heroImage = project.coverImage || project.thumbnail

  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. 상단 히어로 이미지 */}
      <div className="w-full" style={{ height: '55vh', background: '#f5f5f5', borderBottom: '1px solid #e8e8e8' }}>
        {heroImage ? (
          <img src={heroImage} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span style={{ color: '#bbb', fontSize: '18px', letterSpacing: '-0.04em' }}>{project.title}</span>
          </div>
        )}
      </div>

      {/* 2. 네비게이션 및 공유 버튼 */}
      <div className="px-8 md:px-12 lg:px-16 py-5 flex items-center justify-between border-b border-black/5">
        <Link href="/project" className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
          <ArrowLeft className="h-3.5 w-3.5" /> 프로젝트 목록으로
        </Link>
        <button onClick={handleShare} className="text-gray-500 hover:text-black transition-colors" title="링크 공유">
          <Share2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 3. 본문 영역 */}
      <div className="px-8 md:px-12 lg:px-16 py-16">
        <div className="max-w-8xl mx-auto">
          
          {/* 타이틀 및 메타 정보 */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div>
              <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.15, color: '#0a0a0a' }}>
                {project.title}
              </h1>
            </div>
            <div className="space-y-3" style={{ fontSize: '14px', letterSpacing: '-0.04em' }}>
              {project.client && (
                <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Client :</span><span style={{ color: '#0a0a0a' }}>{project.client}</span></div>
              )}
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Category :</span><span style={{ color: '#0a0a0a', fontWeight: 600 }}>{project.category}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Date :</span><span style={{ color: '#0a0a0a' }}>{project.year}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Type :</span><span style={{ color: '#0a0a0a' }}>{project.tags.join(', ')}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Team :</span><span style={{ color: '#0a0a0a' }}>{project.team.join(', ')}</span></div>
              <p style={{ marginTop: '1.5rem', color: '#444', lineHeight: 1.8, fontSize: '14px' }}>{project.description}</p>
            </div>
          </motion.div>

          {/* ✨ 4. MDX 콘텐츠가 렌더링 되는 곳 */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="mb-24 relative">
            {children}
          </motion.div>

          {/* 이전/다음 글 네비게이션 */}
          <div className="flex justify-between items-center pt-8 mb-8" style={{ borderTop: '1px solid #e0e0e0' }}>
            {prev ? (
              <Link href={`/project/${prev.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                <ArrowLeft className="h-3.5 w-3.5" />{prev.title}
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/project/${next.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                {next.title}<ArrowLeft className="h-3.5 w-3.5 rotate-180" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
      
      {/* 플로팅 버튼 (위로 가기) */}
      {showTop && (
        <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-8 right-8 p-3 bg-black text-white rounded-full shadow-lg hover:opacity-70 transition-opacity z-50">
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}

      {/* 토스트 알림 */}
      {toastVisible && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black text-white px-5 py-3 rounded-lg text-sm z-50" style={{ letterSpacing: '-0.04em' }}>
          링크가 복사되었습니다
        </motion.div>
      )}

      {/* ✨ 5. 이미지 클릭 시 나타나는 모달(라이트박스) UI */}
      {lightboxImg && (
        <div 
          style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out', padding: '40px' }} 
          onClick={() => { setLightboxImg(null); document.body.style.overflow = 'auto'; }}
        >
          <div 
            style={{ background: '#fff', padding: '12px', borderRadius: '12px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)', maxWidth: '90vw', maxHeight: '90vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightboxImg} alt="원본 뷰" style={{ maxWidth: '100%', maxHeight: 'calc(90vh - 24px)', objectFit: 'contain', borderRadius: '4px' }} />
          </div>
        </div>
      )}
      
    </div>
  )
}
