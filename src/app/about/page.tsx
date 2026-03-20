'use client'

import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2
    style={{
      fontSize: '40px',
      fontWeight: 500,
      letterSpacing: '-0.04em',
      color: '#0a0a0a',
      marginBottom: '2rem',
    }}
  >
    {children}
  </h2>
)

export default function AboutPage() {
  const handleDownload = (lang: 'KR' | 'EN') => {
    if (lang === 'EN') {
      alert('EN 이력서는 준비 중입니다 (TBU)')
      return
    }
    const a = document.createElement('a')
    a.href = '/resume-kr.pdf'
    a.download = '조예진_이력서_KR.pdf'
    a.click()
  }

  const experience = [
    {
      company: '(주) 브릭메이트',
      position: 'Project manager',
      period: '2022.06 - 2024.01',
      summary: 'B2B 서비스 기획 및 고객사 커뮤니케이션 총괄, 모바일 서비스 정책 수립 및 사용자 플로우 설계',
      projects: [
        {
          name: 'SmileMe (이모티콘 제작 플랫폼)',
          desc: '다날엔터테인먼트와의 협업으로 진행된 이모티콘 제작 및 판매 플랫폼',
          bullets: [
            '뷰티카메라 SDK와 AI 감정분석 기술을 활용한 차별화된 UX 구현',
            '베트남 개발팀과의 글로벌 협업 체계 구축 및 Jira 기반 프로세스 정립',
            '사용자 전환율 22.1% 향상 및 클라이언트 MOU 체결 성공',
          ],
        },
        {
          name: 'Remaker (명품 리폼/수선 중개 플랫폼)',
          desc: '프리미엄 중고 명품 리폼 서비스와 전문 마스터를 연결하는 모바일 플랫폼',
          bullets: [
            '카카오 알림톡 API 연동을 통한 실시간 알림 시스템 구축',
            '사용자 의뢰 후 재의뢰율 12.3% 향상',
            '구글/애플 스토어 총 2천회 다운로드 수 달성',
          ],
        },
        {
          name: '밀당365 (혈당 관리 플랫폼)',
          desc: '당뇨병 환자를 위한 혈당 관리 및 건강 정보 제공 모바일 앱',
          bullets: [
            '사용자 맞춤형 타이머 알림 기능 기획 및 구현',
            '이벤트 참여율 6%에서 48%로 대폭 개선',
            'Google Analytics 기반 MAU 1천 명 이상, 누적 다운로드 1만 회 달성',
          ],
        },
      ],
    },
  ]

  const personalProjects = [
    {
      name: 'TMF (Time Management Framework)',
      period: '2024.06',
      desc: '개인 업무 스케줄링 툴',
      bullets: [
        'GTD(Getting Things Done) 기반 UX 플로우 및 UI 구조 설계',
        'Inbox – Planning Desk – Calendar – Archive 단계로 서비스 플로우 정의',
        '회고 문화 도입 및 프로세스 정의로 프로젝트 효율성 향상',
      ],
    },
  ]

  const skills = {
    '기획 및 협업': ['서비스 기획', '프로젝트 관리', '사용자 리서치', 'UI / UX 설계', '데이터 분석'],
    '도구': ['Figma', 'Notion', 'Slack', 'Adobe XD', 'Jira', 'Google Analytics'],
    '개발': ['HTML', 'CSS', 'JavaScript(React.js)', 'MySQL', 'Git/Github'],
  }

  const education = {
    school: '수원정보과학고등학교',
    major: 'IT 소프트웨어과',
    period: '2019.03 - 2022.02',
  }

  const awards = [
    { name: '2020-2 Ajou SOFTCON 고등부문 인기상', org: '아주대학교 SW중심대학사업단', date: '2020.12' },
    { name: '전기·에너지 분야 국민 아이디어 공모전 대회 금상', org: '한국전력공사', date: '2020.11' },
  ]

  const fadeProp = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i },
  })

  return (
    <div className="min-h-screen bg-white">
      <div className="px-8 md:px-12 lg:px-16 pt-20 pb-32">
        <div className="max-w-6xl mx-auto space-y-24">

          {/* KR / EN download */}
          <motion.div {...fadeProp(0)} className="flex items-center justify-center gap-10 pt-4">
            {(['KR', 'EN'] as const).map(lang => (
              <button
                key={lang}
                onClick={() => handleDownload(lang)}
                className="inline-flex items-center gap-2 hover:opacity-60 transition-opacity"
                style={{
                  fontSize: '18px',
                  fontWeight: 500,
                  letterSpacing: '-0.04em',
                  color: lang === 'EN' ? '#aaa' : '#0a0a0a',
                }}
              >
                {lang}
                {lang === 'KR' && <Download className="h-4 w-4" />}
                {lang === 'EN' && (
                  <span style={{ fontSize: '12px', color: '#aaa' }}>TBU</span>
                )}
              </button>
            ))}
          </motion.div>

          {/* Work Experience */}
          <motion.section {...fadeProp(1)}>
            <SectionTitle>Work Experience</SectionTitle>
            {experience.map((exp, ei) => (
              <div key={ei} className="space-y-10">
                {/* Company header */}
                <div className="flex items-start justify-between pb-3" style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <div className="flex items-center gap-3">
                    <div style={{ width: 10, height: 10, background: '#0a0a0a', borderRadius: 2, flexShrink: 0, marginTop: 4 }} />
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '17px', letterSpacing: '-0.04em' }}>{exp.company}</p>
                      <p style={{ fontSize: '14px', color: '#555', letterSpacing: '-0.04em' }}>{exp.position} &nbsp; {exp.period}</p>
                      <p style={{ fontSize: '13px', color: '#777', letterSpacing: '-0.04em', marginTop: 4 }}>{exp.summary}</p>
                    </div>
                  </div>
                </div>

                {/* Sub-projects */}
                {exp.projects.map((proj, pi) => (
                  <div key={pi} className="ml-4 space-y-2">
                    <p style={{ fontWeight: 600, fontSize: '16px', letterSpacing: '-0.04em' }}>{proj.name}</p>
                    <p style={{ fontSize: '13px', color: '#666', letterSpacing: '-0.04em' }}>{proj.desc}</p>
                    <ul className="space-y-1 ml-2">
                      {proj.bullets.map((b, bi) => (
                        <li key={bi} style={{ fontSize: '13px', color: '#444', letterSpacing: '-0.04em', display: 'flex', gap: '0.5rem' }}>
                          <span style={{ color: '#aaa' }}>•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </motion.section>

          {/* Personal Projects */}
          <motion.section {...fadeProp(2)}>
            <SectionTitle>Personal Projects</SectionTitle>
            <div className="flex items-center gap-3 pb-3 mb-6" style={{ borderBottom: '1px solid #e0e0e0' }}>
              <div style={{ width: 10, height: 10, background: '#0a0a0a', borderRadius: 2, flexShrink: 0 }} />
              <span style={{ fontSize: '13px', color: '#aaa', letterSpacing: '-0.04em' }}>TBU</span>
            </div>
            {personalProjects.map((p, pi) => (
              <div key={pi} className="ml-4 space-y-2 mt-6">
                <div className="flex justify-between items-start">
                  <p style={{ fontWeight: 600, fontSize: '16px', letterSpacing: '-0.04em' }}>{p.name}</p>
                  <span style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}>{p.period}</span>
                </div>
                <p style={{ fontSize: '13px', color: '#666', letterSpacing: '-0.04em' }}>{p.desc}</p>
                <ul className="space-y-1 ml-2">
                  {p.bullets.map((b, bi) => (
                    <li key={bi} style={{ fontSize: '13px', color: '#444', letterSpacing: '-0.04em', display: 'flex', gap: '0.5rem' }}>
                      <span style={{ color: '#aaa' }}>•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.section>

          {/* Skills · Tools */}
          <motion.section {...fadeProp(3)}>
            <SectionTitle>Skills · Tools</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category} className="space-y-4">
                  <p style={{ fontSize: '14px', fontWeight: 600, letterSpacing: '-0.04em', color: '#0a0a0a' }}>
                    {category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {items.map((s, si) => (
                      <span key={si} className="tag">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Education */}
          <motion.section {...fadeProp(4)}>
            <SectionTitle>Education</SectionTitle>
            <div className="flex items-start justify-between pb-4" style={{ borderBottom: '1px solid #e0e0e0' }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: '17px', letterSpacing: '-0.04em' }}>{education.school}</p>
                <p style={{ fontSize: '14px', color: '#666', letterSpacing: '-0.04em', marginTop: 4 }}>{education.major}</p>
              </div>
              <span style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}>{education.period}</span>
            </div>
          </motion.section>

          {/* Award */}
          <motion.section {...fadeProp(5)}>
            <SectionTitle>Award</SectionTitle>
            <div className="space-y-6">
              {awards.map((a, ai) => (
                <div key={ai} className="flex items-start justify-between pb-6" style={{ borderBottom: '1px solid #e8e8e8' }}>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: '16px', letterSpacing: '-0.04em' }}>{a.name}</p>
                    <p style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em', marginTop: 4 }}>{a.org}</p>
                  </div>
                  <span style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em', flexShrink: 0, marginLeft: '2rem' }}>{a.date}</span>
                </div>
              ))}
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  )
}
