'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'
import { Project } from './data/projects-content'

const FILTERS = ['All', 'Web', 'Mobile', 'Design'] as const

interface Props {
  allProjects: Project[]
}

export default function ProjectsListClient({ allProjects }: Props) {
  const [active, setActive] = useState<string>('All')

  const filtered = active === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === active)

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
            PROJECT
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

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * i }}
                className="group hover-animate cursor-pointer"
              >
                <Link href={`/project/${project.id}`} className="block">
                  {/* Thumbnail */}
                  <div
                    className="aspect-[4/3] rounded-xl overflow-hidden mb-4 project-image relative"
                    style={{ background: '#f5f5f5', border: '1px solid #e8e8e8' }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span
                        style={{
                          fontSize: '15px',
                          color: '#bbb',
                          letterSpacing: '-0.04em',
                        }}
                      >
                        {project.title}
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}>
                        {project.category} · Admin
                      </span>
                      <span style={{ fontSize: '13px', color: '#888', letterSpacing: '-0.04em' }}>
                        {project.year}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontSize: '22px',
                        fontWeight: 500,
                        letterSpacing: '-0.04em',
                        color: '#0a0a0a',
                      }}
                      className="group-hover:text-gray-500 transition-colors"
                    >
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p style={{ color: '#aaa', letterSpacing: '-0.04em', marginTop: '4rem' }}>
              해당 카테고리에 프로젝트가 없습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
