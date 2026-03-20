'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects } from './project/data/projects-content'

const featuredProjects = projects.filter(p => p.featured).slice(0, 4)

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="px-8 md:px-12 lg:px-16 pt-20 pb-16">
        <div className="max-w-8xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main Headline — underline, no br */}
            <h1
              style={{
                fontSize: 'clamp(48px, 6.5vw, 90px)',
                fontWeight: 600,
                letterSpacing: '-0.04em',
                lineHeight: 1.15,
                color: '#0a0a0a',
                textDecoration: 'underline',
                textDecorationThickness: '2px',
                textUnderlineOffset: '6px',
              }}
              className="mb-10"
            >
              요구사항 정의부터 런칭·운영까지, 웹·앱 서비스 5개 프로젝트를 End-to-End로 리드한 PM입니다.
            </h1>

            {/* Description */}
            <p
              style={{
                fontSize: '24px',
                fontWeight: 400,
                letterSpacing: '-0.04em',
                lineHeight: 1.7,
                color: '#3a3a3a',
                maxWidth: '1800px',
              }}
            >
              웹 · 모바일 서비스 5건 이상의 End-to-End 라이프사이클 (기획-개발-출시-운영) 전반을 직접 주도하며
              실질적인 PM 역량을 쌓았습니다. 프로젝트의 일정, 리소스, 품질 간의 트레이드오프를 종합적으로
              조율하여 실행 가능한 최적의 개발 로드맵을 설계했으며, 이를 통해 복잡한 이해관계 속에서도 여러
              차례의 안정적인 서비스 런칭을 성공적으로 리딩했습니다. 사용자 데이터를 분석하여 핵심 이탈
              구간을 진단하고 UX/UI 개선안을 도출하여 서비스의 주요 지표 성장에 기여하는 것에 강점을
              보유하고 있습니다. 또한, 해외 개발팀을 포함한 다양한 이해관계자들의 요구사항을 Jira · Figma
              기반의 협업 시스템 내에서 명확히 구체화하고 프로젝트의 실행력과 효율을 극대화하는 데 능숙합니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="px-8 md:px-12 lg:px-16 py-16">
        <div className="max-w-8xl mx-auto space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '40px',
              fontWeight: 500,
              letterSpacing: '-0.04em',
              color: '#0a0a0a',
            }}
          >
            Recent Projects
          </motion.h2>

          {/* 2×2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index + 0.3 }}
                className="group hover-animate cursor-pointer"
              >
                <Link href={`/project/${project.id}`} className="block">
                  {/* Thumbnail */}
                  <div
                    className="aspect-[4/3] rounded-xl overflow-hidden mb-6 project-image"
                    style={{ background: '#f5f5f5', border: '1px solid #e8e8e8' }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span
                        style={{
                          fontSize: '15px',
                          color: '#aaa',
                          letterSpacing: '-0.04em',
                          fontWeight: 400,
                        }}
                      >
                        {project.title}
                      </span>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span
                        style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}
                      >
                        {project.category} · {project.year}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-gray-400 group-hover:text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-all"
                      />
                    </div>
                    <h3
                      style={{
                        fontSize: '20px',
                        fontWeight: 500,
                        letterSpacing: '-0.04em',
                        color: '#0a0a0a',
                      }}
                      className="group-hover:text-gray-500 transition-colors"
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{ fontSize: '14px', color: '#666', letterSpacing: '-0.04em', lineHeight: 1.7 }}
                    >
                      {project.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.slice(0, 4).map((tag, ti) => (
                        <span key={ti} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* View All */}
          <div className="pt-4 text-center">
            <Link
              href="/project"
              className="inline-flex items-center gap-2 text-black hover:opacity-60 transition-opacity"
              style={{ fontSize: '16px', fontWeight: 500, letterSpacing: '-0.04em' }}
            >
              모든 프로젝트 보기
              <ArrowUpRight className="h-4 w-4 text-black" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pb-20" />
    </div>
  )
}
