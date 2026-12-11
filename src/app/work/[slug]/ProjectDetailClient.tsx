'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ArrowLeft, Share2, ArrowUp } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { RevealScope } from '@jji/ui'
import { projects, Project } from '../data/projects-content'
import type { Showcase } from '../showcase/showcase-data'
import { ShowcaseBody } from '../showcase/ProjectShowcase'
import CaseIntro, { CaseBar, NextProject } from '../showcase/CaseIntro'

interface Props {
  project: Project
  children?: React.ReactNode
  /** 비주얼 · 모션 쇼케이스 (히어로 교체 + 메타 아래 풀폭 섹션) — RevealScope 밖에서 렌더링 */
  showcase?: Showcase
}

export default function ProjectDetailClient({ project, children, showcase }: Props) {
  const [showTop, setShowTop] = useState(false)
  const [toastVisible, setToastVisible] = useState(false)
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  // 1. 상단 이동 버튼 스크롤 감지
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 2. 스크롤 애니메이션 → @jji/ui RevealScope (ne·mo 상세와 동일한 움직임, MDX의 .reveal 포함)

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

  /* 쇼케이스가 있는 프로젝트: 프로젝트마다 다른 첫 화면 + 본문 + 다음 프로젝트 */
  if (showcase) {
    const nextProject = projects[(idx + 1) % projects.length]
    const dark = showcase.layout !== 'editorial'   // 밀당365 · Remaker는 검정 배경
    return (
      <div className={dark ? 'cs-page is-dark' : 'cs-page'} style={dark ? { background: '#000' } : undefined}>
        <CaseIntro project={project} data={showcase} />
        <CaseBar dark={dark} />
        <ShowcaseBody data={showcase} />
        {nextProject && nextProject.slug !== project.slug && <NextProject next={nextProject} dark={dark} />}
        {lightboxImg && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 999999, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'zoom-out', padding: '40px' }}
            onClick={() => { setLightboxImg(null); document.body.style.overflow = 'auto' }}>
            <Image src={lightboxImg} alt="원본 보기" width={1920} height={1080} unoptimized style={{ maxWidth: '90vw', maxHeight: '90vh', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '8px' }} />
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <RevealScope>

      {/* 1. 상단 히어로 이미지 (쇼케이스 히어로가 있으면 생략) */}
      {!showcase && <div data-reveal="image" className="relative w-full overflow-hidden" style={{ height: '55vh', background: '#f5f5f5', borderBottom: '1px solid #e8e8e8' }}>
        {heroImage ? (
          <Image src={heroImage} alt={project.title} fill sizes="100vw" style={{ objectFit: 'cover' }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span style={{ color: '#bbb', fontSize: '18px', letterSpacing: '-0.04em' }}>{project.title}</span>
          </div>
        )}
      </div>}

      {/* 2. 네비게이션 및 공유 버튼 */}
      <div className="px-8 md:px-12 lg:px-16 py-5 flex items-center justify-between border-b border-black/5">
        <Link href="/work" className="inline-flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div>
              <h1 style={{ fontSize: 'clamp(28px, 3.5vw, 46px)', fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.15, color: '#0a0a0a' }}>
                {project.title}
              </h1>
            </div>
            <div data-reveal className="space-y-3" style={{ fontSize: '14px', letterSpacing: '-0.04em' }}>
              {project.client && (
                <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Client :</span><span style={{ color: '#0a0a0a' }}>{project.client}</span></div>
              )}
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Category :</span><span style={{ color: '#0a0a0a', fontWeight: 600 }}>{project.category}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Date :</span><span style={{ color: '#0a0a0a' }}>{project.year}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Type :</span><span style={{ color: '#0a0a0a' }}>{project.tags.join(', ')}</span></div>
              <div className="flex gap-3"><span style={{ color: '#888', minWidth: '70px' }}>Team :</span><span style={{ color: '#0a0a0a' }}>{project.team.join(', ')}</span></div>
              <p style={{ marginTop: '1.5rem', color: '#444', lineHeight: 1.8, fontSize: '14px' }}>{project.description}</p>
            </div>
          </div>
        </div>
      </div>
      </RevealScope>

      {/* ✨ 4-a. 풀폭 비주얼 쇼케이스 (자체 모션) */}
      {showcase && <ShowcaseBody data={showcase} />}

      <RevealScope>
      <div className="px-8 md:px-12 lg:px-16 pb-16">
        <div className="max-w-8xl mx-auto">
          {/* ✨ 4-b. MDX 콘텐츠가 렌더링 되는 곳 */}
          {children && (
            <div className="mb-24 relative">
              {children}
            </div>
          )}

          {/* 이전/다음 글 네비게이션 */}
          <div className="flex justify-between items-center pt-8 mb-8" style={{ borderTop: '1px solid #e0e0e0' }}>
            {prev ? (
              <Link href={`/work/${prev.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                <ArrowLeft className="h-3.5 w-3.5" />{prev.title}
              </Link>
            ) : <div />}
            {next ? (
              <Link href={`/work/${next.slug}`} className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors" style={{ fontSize: '13px', letterSpacing: '-0.04em' }}>
                {next.title}<ArrowLeft className="h-3.5 w-3.5 rotate-180" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
      
      </RevealScope>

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
            <Image src={lightboxImg} alt="원본 뷰" width={1920} height={1080} unoptimized style={{ maxWidth: '100%', maxHeight: 'calc(90vh - 24px)', width: 'auto', height: 'auto', objectFit: 'contain', borderRadius: '4px' }} />
          </div>
        </div>
      )}
      
    </div>
  )
}
