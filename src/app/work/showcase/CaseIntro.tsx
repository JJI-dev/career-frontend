'use client'

/*
  프로젝트 상세 첫 화면 — 프로젝트마다 다른 구성, 글자는 사이트처럼 가볍게
  - editorial (SmileMe) : Form&Fun OREO 상세처럼 — 화면 폭 거대한 제목 → 둥근 모서리 큰 사진
  - split     (밀당365)  : Robinhood 케이스처럼 — 검정 배경, 라벨 | 분류 | 오른쪽 큰 제목 → 풀폭 사진
  - dark      (Remaker) : No-Mercy BMW처럼 — 검정 배경, 거대한 제목이 사진 위로 살짝 보임
  첫 화면 아래는 셋 다 같은 줄: //프로젝트명 + 큰 문장 → Context → Role (Remaker 방식)
  사진: project.coverImage (썸네일과 같은 장면)
  + 공통: 목록으로 · 링크 복사 줄, 마지막 '다음 프로젝트'
*/
import { useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { Project } from '../data/projects-content'
import type { Showcase } from './showcase-data'
import { useDarkHeader } from '../../components/DarkTop'   // 검정 첫 화면 위에서는 헤더 글자를 흰색으로
import './cases.css'

const EASE = [0.16, 1, 0.3, 1] as const
const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 1, ease: EASE },
}

/* 글자가 하나씩 아래에서 올라오는 제목 */
function RiseChars({ text, className, delay = 0.15 }: { text: string; className: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <h1 className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="cs-ch" aria-hidden>
          <motion.span initial={reduce ? false : { y: '110%' }} animate={{ y: '0%' }}
            transition={{ duration: 1.2, ease: EASE, delay: delay + i * 0.04 }}>{ch === ' ' ? ' ' : ch}</motion.span>
        </span>
      ))}
    </h1>
  )
}

/* 큰 사진 — 스크롤하면 안쪽 사진이 살짝 줌아웃되며 움직임 */
function Media({ src, alt, className }: { src?: string; alt: string; className: string }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.14, 1])
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '4%'])
  return (
    <motion.figure ref={ref} className={className}
      initial={reduce ? false : { opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.3, ease: EASE, delay: 0.25 }}>
      <motion.div className="cs-media-in" style={{ scale, y }}>
        {src && <Image src={src} alt={alt} fill priority sizes="100vw" quality={90} />}
      </motion.div>
    </motion.figure>
  )
}

/* Intro(//프로젝트명 + 큰 문장) · Context(정보 칸) · Role 줄 — 세 프로젝트 모두 Remaker 방식으로 같게 */
function IntroRows({ project, data, dark }: { project: Project; data: Showcase; dark?: boolean }) {
  const { hero } = data
  const cols = [
    { k: 'Client', v: [project.client ?? '—'] },
    { k: 'Highlights', v: hero.highlights },
    { k: 'Platform', v: project.types },
    { k: 'Year', v: [project.year, project.duration] },
  ]
  return (
    <section className={`cs-rows${dark ? ' is-dark' : ''}`}>
      <div className="cs-lead">
        <p className="cs-lead-tag"><span>//</span>{hero.title}</p>
        <motion.p className="cs-lead-big" {...reveal}>{hero.summary}</motion.p>
      </div>
      <div className="cs-row">
        <p className="cs-row-k">Context</p>
        <div>
          <motion.p className="cs-row-p" {...reveal}>{project.description}<br /><span className="cs-row-team">Team — {project.team.join(', ')}</span></motion.p>
          <motion.dl className="cs-row-dl" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
            {cols.map(c => (
              <div key={c.k}><dt>{c.k}</dt>{c.v.map(v => <dd key={v}>{v}</dd>)}</div>
            ))}
          </motion.dl>
        </div>
      </div>
      <div className="cs-row">
        <p className="cs-row-k">Role</p>
        <ul className="cs-pills">
          {hero.roles.map((r, i) => (
            <motion.li key={r} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.05 }}>{r}</motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function CaseIntro({ project, data }: { project: Project; data: Showcase }) {
  if (data.layout === 'split') return <RobinIntro project={project} data={data} />
  if (data.layout === 'dark') return <NoMercyIntro project={project} data={data} />
  return <OreoIntro project={project} data={data} />
}

const projNo = (s: Showcase) => s.hero.no.replace('PROJECT ', 'Project ')

/* ── SmileMe: 거대한 제목 + 둥근 큰 사진 ── */
function OreoIntro({ project, data }: { project: Project; data: Showcase }) {
  return (
    <>
      <section className="cs-of">
        <div className="cs-of-meta">
          <span>({projNo(data)})</span>
          <span>{data.hero.kicker}</span>
          <span>{project.year}</span>
        </div>
        <RiseChars text={data.hero.title} className="cs-of-title" />
        <Media src={project.coverImage} alt={`${data.hero.title} 대표 이미지`} className="cs-of-media" />
      </section>
      <IntroRows project={project} data={data} />
    </>
  )
}

/* ── 밀당365: 검정, 라벨 | 분류 | 큰 제목 → 풀폭 사진 → Information ── */
function RobinIntro({ project, data }: { project: Project; data: Showcase }) {
  useDarkHeader(true)
  return (
    <>
      <section className="cs-rh">
        <div className="cs-rh-top">
          <p className="cs-rh-label">({projNo(data)})</p>
          <p className="cs-rh-cat">{data.hero.kicker}</p>
          <RiseChars text={data.hero.title} className="cs-rh-title" />
        </div>
        <Media src={project.coverImage} alt={`${data.hero.title} 대표 이미지`} className="cs-rh-media" />
      </section>
      <IntroRows project={project} data={data} dark />
    </>
  )
}

/* ── Remaker: 검정, 사진 위로 살짝 보이는 거대한 제목 → //ReMaker + 큰 문장 ── */
function NoMercyIntro({ project, data }: { project: Project; data: Showcase }) {
  useDarkHeader(true)
  return (
    <>
      <section className="cs-nm">
        <div className="cs-nm-head" aria-hidden>
          <RiseChars text={data.hero.title.toUpperCase()} className="cs-nm-title" delay={0.05} />
        </div>
        <Media src={project.coverImage} alt={`${data.hero.title} 대표 이미지`} className="cs-nm-media" />
      </section>
      <IntroRows project={project} data={data} dark />
    </>
  )
}

/* ── 공통: 목록으로 · 링크 복사 ── */
export function CaseBar({ dark }: { dark?: boolean }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href) } catch { /* 권한 없음 */ }
    setCopied(true); window.setTimeout(() => setCopied(false), 1800)
  }
  return (
    <div className={`cs-bar${dark ? ' is-dark' : ''}`}>
      <Link href="/work" className="cr-uline">← All work</Link>
      <button type="button" onClick={share} className="cs-bar-share">{copied ? 'Copied!' : 'Share link'}</button>
    </div>
  )
}

/* ── 공통: 다음 프로젝트 ── */
export function NextProject({ next, dark }: { next: Project; dark?: boolean }) {
  return (
    <Link href={`/work/${next.slug}`} className={`cs-next${dark ? ' is-dark' : ''}`}>
      <p className="cr-label">(Next project)</p>
      <div className="cs-next-row">
        <span className="cs-next-title">{next.title}</span>
        <span className="cs-next-thumb">{next.thumbnail && <Image src={next.thumbnail} alt="" fill sizes="30vw" />}</span>
      </div>
      <span className="cs-next-go" aria-hidden>→</span>
    </Link>
  )
}
