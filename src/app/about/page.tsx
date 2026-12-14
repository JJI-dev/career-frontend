'use client'

/*
  About — 텍스트는 시안(Story · Experience · Work Experience · Personal Projects · Skills · Tools · Education · Award),
  레이아웃 · 움직임은 레퍼런스 느낌으로
  - 첫 화면: 이름(검정) + 역할(회색) 큰 글씨 (alexandre-araujo), 아래로 넓은 사진이 스크롤하면 초점이 맞춰짐
  - 왼쪽 라벨 칸 + 오른쪽 내용 칸, 줄마다 가는 선 (lukaszydek · formandfun)
  - 왼쪽 라벨은 화면 가운데를 지나는 줄만 검정, 나머지는 회색 (시안 색 구성 그대로), 스크롤 중 라벨이 따라옴
  - 맨 아래: 연락 유도 (lukaszydek "Have a project in mind?")
*/
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { TOOLS, TOOL_GROUPS } from './ToolIcons'
import { EMAIL } from '../components/Header'
import BracketLink from '../components/BracketLink'
import { useKoreaClock } from '../components/useKoreaClock'
import './about.css'
import { CopyEmail } from '@jji/ui'

const STORY = 'B2B 서비스 기획 및 고객사 커뮤니케이션 총괄, 모바일 서비스 정책 수립 및 사용자 플로우 설계'
/* Story 본문 — 사이트에 이미 있는 경력 · 프로젝트 내용으로 작성 (필요하면 문장만 고쳐 쓰면 됨) */
const STORY_LEAD = 'B2B 서비스 기획과 고객사 커뮤니케이션을 총괄하고, 모바일 서비스의 정책과 사용자 플로우를 설계해 온 프로덕트 매니저입니다.'
const STORY_BODY = [
  'IT 소프트웨어과에서 개발을 먼저 배운 뒤, (주)브릭메이트에서 Project Manager로 일했습니다. SmileMe · Remaker · 밀당365 같은 웹 · 모바일 서비스를 요구사항 정의부터 정책 수립, 사용자 플로우 설계, 출시와 운영까지 End-to-End로 이끌었습니다.',
  '일정 · 리소스 · 품질 사이의 트레이드오프를 조율해 실행 가능한 로드맵을 세우고, 베트남 개발팀을 포함한 여러 이해관계자의 요구사항을 Jira · Figma 기반 협업 체계 안에서 명확하게 정리해 왔습니다. 문서 체계가 없던 프로젝트를 넘겨받아 개발 프로세스를 다시 세우고, 배포 직전에 발견된 이슈를 일정 지연 없이 해결한 경험도 있습니다.',
  '사용자 데이터를 분석해 이탈 구간을 찾고 UI/UX 개선안을 도출해, 서비스의 주요 지표가 실제로 움직이도록 만드는 일에 강점이 있습니다. 밀당365에서는 맞춤형 알림 기능으로 이벤트 참여율을 6%에서 48%로 끌어올렸습니다.',
]

const EXPERIENCE = {
  company: '(주) 브릭메이트',
  /* 회사 로고 (정사각형) — 비워 두면 BrickMate의 B 마크, 이미지 경로를 적으면 그 이미지로 */
  logo: '' as string,
  position: 'Project manager',
  period: '2022.06 - 2024.01',
  summary: 'B2B 서비스 기획 및 고객사 커뮤니케이션 총괄, 모바일 서비스 정책 수립 및 사용자 플로우 설계',
  projects: [
    {
      name: 'SmileMe (이모티콘 제작 플랫폼)',
      logo: '/images/project/smileme/logo.webp',
      desc: '다날엔터테인먼트와의 협업으로 진행된 이모티콘 제작 및 판매 플랫폼',
      bullets: [
        '뷰티카메라 SDK와 AI 감정분석 기술을 활용한 차별화된 UX 구현',
        '베트남 개발팀과의 글로벌 협업 체계 구축 및 Jira 기반 프로세스 정립',
        '클라이언트 MOU 체결 성공',
        '구글/애플 스토어 누적 다운로드 10만 회 달성',
      ],
    },
    {
      name: 'Remaker (명품 리폼/수선 중개 플랫폼)',
      logo: '/images/project/remaker/logo.webp',
      desc: '프리미엄 중고 명품 리폼 서비스와 전문 마스터를 연결하는 모바일 플랫폼',
      bullets: ['카카오 알림톡 API 연동을 통한 실시간 알림 시스템 구축', '구글/애플 스토어 총 2천회 다운로드 수 달성'],
    },
    {
      name: '밀당365 (혈당 관리 플랫폼)',
      logo: '/images/project/mildang/logo.webp',
      desc: '당뇨병 환자를 위한 혈당 관리 및 건강 정보 제공 모바일 앱',
      bullets: ['사용자 맞춤형 타이머 알림 기능 기획 및 구현', 'MAU 1천 명 이상, 누적 다운로드 1만 회 달성'],
    },
  ],
}

const SKILLS = [
  { title: '기획 및 협업', items: ['서비스 기획', '프로젝트 관리', '사용자 리서치', 'UI / UX 설계', '데이터 분석'] },
  { title: '개발', items: ['HTML', 'CSS', 'JavaScript(React.js)', 'MySQL', 'Git/Github'] },
]

const EDUCATION = { school: '수원정보과학고등학교', major: 'IT 소프트웨어과', period: '2019.03 - 2022.02' }

const AWARDS = [
  { name: '2020-2 Ajou SOFTCON 고등부문 인기상', org: '아주대학교 SW중심대학사업단', date: '2020.12' },
  { name: '전기·에너지 분야 국민 아이디어 공모전 대회 금상', org: '한국전력공사', date: '2020.11' },
]

const ease = [0.22, 1, 0.36, 1] as const
const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.85, ease },
}

export default function AboutPage() {
  return (
    <div className="ab">
      <Hero />

      <Row label="Story">
        <motion.p className="ab-story" {...reveal}>{STORY_LEAD}</motion.p>
        <div className="ab-story-body">
          {STORY_BODY.map((t, i) => (
            <motion.p key={i} {...reveal} transition={{ ...reveal.transition, delay: 0.1 + i * 0.08 }}>{t}</motion.p>
          ))}
        </div>
      </Row>

      <section className="ab-title-row">
        <motion.h2 className="ab-title" initial={{ opacity: 0, y: '40%' }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }} transition={{ duration: 1, ease }}>Experience</motion.h2>
      </section>

      <Row label="Work Experience">
        <motion.div {...reveal}>
          <h3 className="ab-company">
            <LogoSquare src={EXPERIENCE.logo} />
            {EXPERIENCE.company}
          </h3>
          <p className="ab-position"><strong>{EXPERIENCE.position}</strong><span>{EXPERIENCE.period}</span></p>
          <p className="ab-summary">{EXPERIENCE.summary}</p>
        </motion.div>
        <div className="ab-projects">
          {EXPERIENCE.projects.map((p, i) => (
            <motion.article key={p.name} className="ab-project" {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }}>
              <span className="ab-project-no" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
              <h4 className="ab-project-name"><LogoSquare src={p.logo} small />{p.name}</h4>
              <p className="ab-project-desc">{p.desc}</p>
              <ul className="ab-bullets">{p.bullets.map(b => <li key={b}>{b}</li>)}</ul>
            </motion.article>
          ))}
        </div>
      </Row>

      <Row label="Personal Projects">
        <motion.p className="ab-tbu" {...reveal}>TBU</motion.p>
      </Row>

      <Row label="Skills · Tools">
        <div className="ab-skills">
          {SKILLS.map((s, i) => (
            <motion.div key={s.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }}>
              <h3 className="ab-h">{s.title}</h3>
              <ul className="ab-tags">{s.items.map(t => <li key={t}>{t}</li>)}</ul>
            </motion.div>
          ))}
        </div>
        <motion.div className="ab-tools-wrap" {...reveal}>
          <h3 className="ab-h">도구</h3>
          <div className="ab-tool-groups">
            {TOOL_GROUPS.map((g, gi) => (
              <div key={g.title} className="ab-tool-group">
                <p className="cr-label">{g.title}</p>
                <ul className="ab-tools">
                  {g.names.map((n, i) => {
                    const t = TOOLS.find(x => x.name === n)!
                    return (
                      <motion.li key={n} className="ab-tool" title={n}
                        initial={{ opacity: 0, y: 24, rotate: -8 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                        viewport={{ once: true }} transition={{ type: 'spring', stiffness: 220, damping: 15, delay: gi * 0.12 + i * 0.05 }}>
                        {t.icon}
                        <span className="ab-tool-name">{n}</span>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </Row>

      <Row label="Education">
        <motion.div {...reveal}>
          <h3 className="ab-big">{EDUCATION.school}</h3>
          <p className="ab-meta"><strong>{EDUCATION.major}</strong><span>{EDUCATION.period}</span></p>
        </motion.div>
      </Row>

      <Row label="Award" last>
        <div className="ab-awards">
          {AWARDS.map((a, i) => (
            <motion.div key={a.name} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}>
              <h3 className="ab-big">{a.name}</h3>
              <p className="ab-meta is-sub"><span>{a.org}</span><span>{a.date}</span></p>
            </motion.div>
          ))}
        </div>
      </Row>

      <Cta />
    </div>
  )
}

/* 첫 화면: 이름 + 역할, 넓은 사진은 스크롤하면 진한 유리 질감이 걷히며 약한 질감으로 (메인과 같은 두 단계) */
function Hero() {
  const photoRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ['start end', 'center center'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1])
  /* 메인처럼 진한 노이즈 → 약한 노이즈: 페이지 맨 위(0)에서 시작해 사진이 화면 위쪽에 닿을 때 진한 겹이 다 걷힘
     (원본까지 선명해지지는 않음 — 아래에 약한 노이즈 겹이 깔려 있음) */
  const { scrollY } = useScroll()
  const [end, setEnd] = useState(450)
  useEffect(() => {
    const set = () => {
      const el = photoRef.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      setEnd(Math.max(top - window.innerHeight * 0.08, window.innerHeight * 0.4))
    }
    set(); window.addEventListener('resize', set)
    return () => window.removeEventListener('resize', set)
  }, [])
  const frost = useTransform(scrollY, [0, end], [1, 0], { clamp: true })
  return (
    <section className="ab-hero">
      <h1 className="ab-hero-title">
        <motion.span initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease }}>Jo yejin</motion.span>
        <motion.span className="is-sub" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.12 }}>
          Product/Design/Flow/Dev
        </motion.span>
      </h1>
      <div ref={photoRef} className="ab-photo" aria-hidden>
        <motion.div className="ab-photo-in" style={reduce ? undefined : { scale }}>
          <div className="ab-photo-layer is-light" />
          <motion.div className="ab-photo-layer is-frost" style={{ opacity: reduce ? 0 : frost }} />
        </motion.div>
      </div>
      <div className="ab-hero-foot">
        <p className="cr-label">(Product manager)</p>
        <p className="cr-label">(Since 2022)</p>
      </div>
    </section>
  )
}

/* 이름 왼쪽 정사각형 로고 (alexandre-araujo Recognitions처럼) — 이미지가 없으면 BrickMate B 마크 */
function LogoSquare({ src, small }: { src?: string; small?: boolean }) {
  return (
    <span className={`ab-logo${small ? ' is-small' : ''}`} aria-hidden>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" />
      ) : (
        /* BrickMate 로고의 B (왼쪽 기둥 없이 벽돌 세 줄 — 공식 로고 · 파비콘에서 따옴) */
        <svg viewBox="0 0 200 200">
          <rect width="200" height="200" fill="#ffffff" />
          <path transform="translate(50.9 48.0) scale(1.04)" fill="#0a0a0a" d="M12.7 0.1 L27.1 0.0 L40.3 0.5 L54.9 1.6 L69.7 3.4 L73.9 4.5 L78.2 6.6 L82.4 9.8 L84.7 12.0 L87.8 16.5 L89.9 22.4 L89.9 30.3 L87.8 36.6 L85.7 40.1 L79.4 47.0 L79.1 48.3 L85.8 54.2 L92.1 61.2 L92.1 62.0 L93.1 63.4 L93.1 64.4 L94.2 66.8 L94.4 69.4 L94.2 77.6 L93.1 82.4 L89.9 88.2 L87.2 91.0 L80.0 95.5 L74.7 97.4 L72.1 97.6 L68.9 98.7 L49.3 100.0 L0.0 99.9 L0.1 80.7 L42.2 79.9 L56.0 79.1 L59.4 78.6 L62.0 77.5 L64.6 75.3 L66.4 71.8 L66.7 69.2 L65.3 65.2 L63.4 63.0 L61.5 61.6 L59.7 61.4 L59.1 60.8 L53.8 60.3 L0.0 60.4 L0.1 40.7 L35.6 40.7 L46.4 40.2 L50.7 39.4 L53.0 39.4 L55.7 38.4 L56.7 38.4 L59.1 37.0 L60.3 35.8 L61.9 32.4 L61.9 29.2 L61.4 27.4 L60.1 25.5 L56.7 22.8 L53.8 21.7 L47.5 21.2 L0.1 21.2 L0.0 3.3 L1.1 2.5 L1.7 1.3 L3.3 0.8Z" />
        </svg>
      )}
    </span>
  )
}

/* 라벨 칸 + 내용 칸 한 줄 — 화면 가운데를 지나는 동안 라벨이 검정 */
function Row({ label, children, last }: { label: string; children: React.ReactNode; last?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const active = useInView(ref, { margin: '-42% 0px -42% 0px' })
  return (
    <section ref={ref} className={`ab-row${last ? ' is-last' : ''}`}>
      <h2 className={`ab-label${active ? ' is-active' : ''}`}>{label}</h2>
      <div className="ab-content">{children}</div>
    </section>
  )
}

function Cta() {
  const time = useKoreaClock()
  return (
    <section className="ab-cta">
      <div className="ab-cta-top">
        <p className="cr-label">(Get in touch)</p>
        <p className="cr-label">Korea <time suppressHydrationWarning>{time}</time></p>
      </div>
      <motion.p className="ab-cta-text" {...reveal}>프로젝트 및 협업 제의는 언제든지 환영합니다.<br />편하게 연락주세요.</motion.p>
      <motion.div className="ab-cta-foot" {...reveal}>
        <CopyEmail email={EMAIL} className="ab-cta-mail cr-uline" />
        <BracketLink href="/contact" tone="light">Contact</BracketLink>
      </motion.div>
    </section>
  )
}
