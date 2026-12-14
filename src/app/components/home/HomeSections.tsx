'use client'

/*
  메인 — 비주얼 아래 (dfy 흐름을 참고해 career에 맞게 다시 구성)
  1. Intro        : 흰 화면이 사진 위로 덮이며 등장, 큰 문장은 스크롤에 따라 한 단어씩 진해짐
  2. Capabilities : P · D · F · D 네 칸 — 실제 작업 산출물(스토리보드 · Figma · 플로우 · 알림톡 연동)
  3. Work         : 거대한 Work 타이포 + 크기 · 위치가 제각각인 프로젝트 카드 (조금씩 다른 속도로 움직임)
  4. Blog         : 번호 · 분류 · 제목 · 썸네일 한 줄 목록
  5. Contact      : 연락 문구 + 메일 + 한국 시간
*/
import { useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import BracketLink from '../BracketLink'
import type { Project } from '../../work/data/projects-content'
import type { Article } from '../../blog/data/articles-content'
import { EMAIL } from '../Header'
import { useKoreaClock } from '../useKoreaClock'
import { CopyEmail } from '@jji/ui'

const reveal = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -12% 0px' },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
}

/* ── 1. Intro ── */
const INTRO = '요구사항 정의부터 런칭·운영까지, 웹·앱 서비스 5개 프로젝트를 End-to-End로 리드해왔습니다.'
const INTRO_DESC = '웹 · 모바일 서비스 5건 이상의 End-to-End 라이프사이클 (기획-개발-출시-운영) 전반을 직접 주도하며 실질적인 PM 역량을 쌓았습니다. 프로젝트의 일정, 리소스, 품질 간의 트레이드오프를 종합적으로 조율하여 실행 가능한 최적의 개발 로드맵을 설계했으며, 이를 통해 복잡한 이해관계 속에서도 여러 차례의 안정적인 서비스 런칭을 성공적으로 리딩했습니다. 사용자 데이터를 분석하여 핵심 이탈 구간을 진단하고 UI/UX 개선안을 도출하여 서비스의 주요 지표 성장에 기여하는 것에 강점을 보유하고 있습니다. 또한, 해외 개발팀을 포함한 다양한 이해관계자들의 요구사항을 Jira · Figma 기반의 협업 시스템 내에서 명확히 구체화하고 프로젝트의 실행력과 효율을 극대화하는 데 능숙합니다.'

export function HomeIntro() {
  const ref = useRef<HTMLHeadingElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = INTRO.split(' ')
  return (
    <section id="intro" className="hm-intro">
      <div className="hm-row">
        <p className="cr-label">(Intro)</p>
        <p className="cr-label">2022 — 2026</p>
      </div>
      <h2 ref={ref} className="hm-intro-text">
        {words.map((w, i) => (
          <Word key={i} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>{w}</Word>
        ))}
      </h2>
      <motion.div className="hm-intro-foot" {...reveal}>
        <p className="hm-intro-desc">{INTRO_DESC}</p>
        <BracketLink href="/about">About me</BracketLink>
      </motion.div>
    </section>
  )
}

function Word({ children, p, range, still }: { children: string; p: MotionValue<number>; range: [number, number]; still: boolean }) {
  const opacity = useTransform(p, range, [0.14, 1])
  return <motion.span style={still ? undefined : { opacity }}>{children} </motion.span>
}

/* ── 2. Capabilities (PDFD) — 3D 글자 ──
   글자마다 13개 각도로 렌더링한 이미지(public/images/home/caps/*.webp, 가로로 이어 붙임)
   스크롤하면 천천히 돌고, 마우스를 올리면 커서 위치를 따라 돌아감 */
const FRAMES = 13
const CAPS = [
  { ch: 'P', key: 'p', title: 'Product', items: ['서비스 기획', '요구사항 정의', '프로젝트 관리', '일정 · 리소스 조율'] },
  { ch: 'D', key: 'd1', title: 'Design', items: ['UI / UX 설계', '사용자 리서치', 'Figma 프로토타입'] },
  { ch: 'F', key: 'f', title: 'Flow', items: ['사용자 플로우 설계', '서비스 정책 수립', '데이터 분석 (GA)'] },
  { ch: 'D', key: 'd2', title: 'Dev', items: ['HTML · CSS', 'JavaScript (React.js)', 'MySQL · Git'] },
]

export function HomeCapabilities() {
  return (
    <section className="hm-caps" aria-label="Capabilities">
      <div className="hm-row">
        <p className="cr-label">(Capabilities)</p>
        <p className="cr-label">Product / Design / Flow / Dev</p>
      </div>
      <ul className="hm-caps-grid">
        {CAPS.map((c, i) => (
          <motion.li key={c.title} className="hm-cap" {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
            <Cap3D k={c.key} label={`${c.ch} — ${c.title}`} i={i} />
            <h3 className="hm-cap-title">{c.title}</h3>
            <ul className="hm-cap-items">{c.items.map(t => <li key={t}>{t}</li>)}</ul>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function Cap3D({ k, label, i }: { k: string; label: string; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const hover = useMotionValue(-1)                                   // -1: 마우스 없음, 0~1: 카드 안 가로 위치
  const target = useTransform([scrollYProgress, hover] as MotionValue<number>[], ([s, h]: number[]) =>
    h >= 0 ? h * (FRAMES - 1) : 2 + s * 6)
  const frame = useSpring(target, { stiffness: 140, damping: 22 })
  const bgX = useTransform(frame, v => `${(Math.round(Math.min(FRAMES - 1, Math.max(0, v))) / (FRAMES - 1)) * 100}%`)
  return (
    <div ref={ref} className={`hm-cap-media hm-cap--${k}`} role="img" aria-label={label}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); hover.set((e.clientX - r.left) / r.width) }}
      onPointerLeave={() => hover.set(-1)}>
      <span className="hm-cap-shadow" aria-hidden style={{ animationDelay: `${i * -1.1}s` }} />
      <motion.span className="hm-cap-obj" aria-hidden
        style={{ backgroundImage: `url(/images/home/caps/${k}.webp)`, backgroundPositionX: reduce ? '33%' : bgX, animationDelay: `${i * -1.1}s` }} />
    </div>
  )
}

/* ── 3. Work ── */
/* 카드 자리: 12칸 중 [시작 칸, 칸 수, 위로 띄우기(vh), 비율] — 프로젝트가 늘면 다시 처음부터 반복
   비율은 썸네일(16:9)에 맞춤 — 세로 칸(4:5)에 꽉 채우면 원본이 3배 가까이 확대돼 흐려짐 */
const SLOTS: [number, number, number, string][] = [
  [1, 7, 0, '16 / 9'],
  [9, 4, 18, '16 / 10'],
  [3, 6, -2, '16 / 9'],
  [9, 4, -8, '16 / 10'],
]

export function HomeWorks({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion()
  const giantRef = useRef<HTMLDivElement>(null)
  const giantIn = useInView(giantRef, { once: true, margin: '0px 0px -15% 0px' })
  return (
    <section className="hm-works" aria-label="Work">
      <div className="hm-row hm-works-link">
        <Link href="/work" className="hm-all">View all works <span aria-hidden>→</span></Link>
      </div>
      <div ref={giantRef} className="hm-giant-wrap" aria-hidden>
        <p className="hm-giant">
          {'Work'.split('').map((ch, i) => (
            <motion.span key={i} className="hm-giant-ch"
              initial={reduce ? false : { y: '105%' }} animate={giantIn || reduce ? { y: '0%' } : undefined}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}>{ch}</motion.span>
          ))}
          <sup>{projects.length}</sup>
        </p>
      </div>
      <div className="hm-row">
        <p className="cr-label">(Selected projects)</p>
        <Link href="/work" className="cr-label cr-uline">See all works ({projects.length})</Link>
      </div>
      <div className="hm-works-grid">
        {projects.map((p, i) => <WorkCard key={p.id} p={p} slot={SLOTS[i % SLOTS.length]} i={i} />)}
      </div>
    </section>
  )
}

function WorkCard({ p, slot, i }: { p: Project; slot: (typeof SLOTS)[number]; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const speed = [4, 5, 3, 5][i % 4]          // 움직일 여유(위아래 6%) 안에서만
  const y = useTransform(scrollYProgress, [0, 1], [`${speed}%`, `${-speed}%`])
  const [col, span, lift, ratio] = slot
  const vw = Math.ceil((span / 12) * 100 * 1.15)   // 실제 보이는 폭(+여유)만큼 받아오기
  return (
    <motion.div className="hm-work" style={{ gridColumn: `${col} / span ${span}`, marginTop: `${lift}vh` }} {...reveal}>
      <Link ref={ref} href={`/work/${p.slug}`} className="hm-work-link">
        <div className="hm-work-media" style={{ aspectRatio: ratio }}>
          <motion.div className="hm-work-img" style={reduce ? undefined : { y }}>
            {p.thumbnail && <Image src={p.thumbnail} alt={p.title} fill quality={90} sizes={`(max-width: 768px) 100vw, ${vw}vw`} />}
          </motion.div>
        </div>
        {/* 캡션 — Work 목록과 같은 구성 (site.css .wk-*) */}
        <div className="wk-info">
          <p className="wk-meta">{p.types.join(' • ')}<br /><span>({p.year})</span></p>
          <div className="wk-text">
            <h3 className="wk-title">{p.title}</h3>
            <p className="wk-desc">{p.description}</p>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

/* ── 4. Blog ── */
export function HomeBlog({ articles }: { articles: Article[] }) {
  return (
    <section className="hm-blog" aria-label="Blog">
      <div className="hm-row hm-blog-head">
        <p className="cr-label">(Blog)</p>
        <p className="cr-label hm-blog-mid">From the desk</p>
        <Link href="/blog" className="cr-label cr-uline">See all posts</Link>
      </div>
      <ol className="hm-blog-list">
        {articles.slice(0, 4).map((a, i) => (
          <motion.li key={a.id} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
            <Link href={`/blog/${a.slug}`} className="hm-post">
              <span className="hm-post-no">{String(i + 1).padStart(2, '0')}</span>
              <span className="hm-post-meta">{a.category}<br />({a.date.split('-').join('.')})</span>
              <span className="hm-post-title">{a.title}</span>
              <span className="hm-post-thumb" style={{ background: a.color || 'var(--c-ph)' }}>
                {a.thumbnail && <Image src={a.thumbnail} alt="" fill unoptimized />}
              </span>
            </Link>
          </motion.li>
        ))}
      </ol>
    </section>
  )
}

/* ── 5. Contact ── */
export function HomeContact() {
  const time = useKoreaClock()
  return (
    <section className="hm-contact" aria-label="Contact">
      <div className="hm-row">
        <p className="cr-label">(Get in touch)</p>
        <p className="cr-label">Korea <time suppressHydrationWarning>{time}</time></p>
      </div>
      <motion.p className="hm-contact-text" {...reveal}>
        프로젝트 및 협업 제의는<br />언제든지 환영합니다.
      </motion.p>
      <motion.div className="hm-contact-foot" {...reveal}>
        <CopyEmail email={EMAIL} className="hm-contact-mail cr-uline" />
        <BracketLink href="/contact">Contact</BracketLink>
      </motion.div>
    </section>
  )
}
