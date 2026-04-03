'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const contactItems = [
  { label: 'E-mail',    value: 'jo.yejin121@gmail.com',  href: 'mailto:jo.yejin121@gmail.com' },
  { label: 'LinkedIn',  value: 'linkdin.com/in/예진-조',       href: 'https://linkedin.com/in/예진-조-75bb002b4' },
  { label: 'Behance',   value: 'behance.net/jjine17c',       href: 'https://www.behance.net/jjined17c' },
  { label: 'brunch',    value: '예진',          href: 'https://brunch.co.kr/@ebf20674d3f546c' },
  { label: 'Instagram', value: '@jine121',                        href: 'https://instagram.com/jine121' },
]

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="px-8 md:px-12 lg:px-16 pt-20 pb-32">
        <div className="max-w-8xl mx-auto">

          {/* CONTACT title */}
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
            className="mb-10"
          >
            CONTACT
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: '24px',
              fontWeight: 400,
              letterSpacing: '-0.04em',
              color: 'rgba(10,10,10,0.4)',
              lineHeight: 1.3,
              marginBottom: '5rem',
            }}
          >
            프로젝트 및 협업 제의는 언제든지 환영합니다. 편하게 연락주세요
          </motion.p>

          {/* Contact rows */}
          <div className="space-y-0">
            {contactItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * i + 0.2 }}
              >
                <div
                  className="flex items-center justify-between py-6"
                  style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}
                >
                  <span
                    style={{
                      fontSize: '20px',
                      fontWeight: 500,
                      letterSpacing: '-0.04em',
                      color: '#0a0a0a',
                    }}
                  >
                    {item.label}
                  </span>

                  <a
                    href={item.href}
                    target={item.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:opacity-60 transition-opacity"
                    style={{
                      fontSize: '20px',
                      fontWeight: 400,
                      letterSpacing: '-0.04em',
                      color: '#0a0a0a',
                    }}
                  >
                    {item.value}
                    <ArrowUpRight className="h-6 w-6 opacity-60" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
