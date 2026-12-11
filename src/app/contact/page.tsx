'use client'

/*
  Contact — 시안: 화면 61.6% 지점에 오른쪽 정렬된 "Contact Us" + 연락처 목록,
  Phone 줄만 목록 오른쪽 끝 바로 옆(63.5%)에서 시작
  - 줄마다 아래에서 위로 차례로 올라오며 등장, 링크는 밑줄이 지나가는 효과
  - Instagram · Brunch · Twitter(x)는 시안처럼 '@' 자리 — handle에 아이디를 넣으면 그대로 표시되고 링크가 걸려요
*/
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EMAIL } from '../components/Header'
import './contact.css'

interface ContactItem { label: string; value: string; href?: string }

const ITEMS: ContactItem[] = [
  { label: 'Mail', value: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'Instagram', value: '@' },                                     // 예: { value: '@아이디', href: 'https://www.instagram.com/아이디' }
  { label: 'Behance', value: 'behance.net/jjined17c', href: 'https://www.behance.net/jjined17c' },
  { label: 'Brunch', value: '@', href: 'https://brunch.co.kr/@ebf20674d3f546c' },
  { label: 'Twitter(x)', value: '@' },                                    // 예: { value: '@아이디', href: 'https://x.com/아이디' }
]
const PHONE = { value: '+82 10 5729 9936', href: 'tel:+821057299936' }

const line = (i: number) => ({
  initial: { y: '105%' },
  animate: { y: '0%' },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 + i * 0.07 },
})

/* 클립보드 API가 막힌 환경(권한·http 등)에서는 textarea + execCommand 로 복사 */
async function copyText(text: string) {
  try { await navigator.clipboard.writeText(text); return true } catch { /* 아래 방법으로 */ }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch { return false }
}

export default function ContactPage() {
  // Mail: 누르면 메일 앱으로 가지 않고 주소만 복사 + 옆에 Copied!
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  const copyMail = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    if (!(await copyText(EMAIL))) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section className="ct" aria-label="Contact">
      <div className="ct-block">
        <h1 className="ct-title"><span className="ct-mask"><motion.span {...line(0)}>Contact Us</motion.span></span></h1>
        <ul className="ct-list">
          {ITEMS.map((it, i) => (
            <li key={it.label} className={it.href?.startsWith('mailto:') ? 'ct-mail' : undefined}>
              <span className="ct-mask">
                <motion.span {...line(i + 1)}>
                  {it.label}.{' '}
                  {it.href?.startsWith('mailto:')
                    ? <a href={it.href} className="cr-uline" onClick={copyMail} aria-label={`${it.value} 복사`}>{it.value}</a>
                    : it.href
                      ? <a href={it.href} className="cr-uline" target={it.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{it.value}</a>
                      : <span>{it.value}</span>}
                </motion.span>
              </span>
              {/* 마스크(overflow hidden) 밖에 둬야 잘리지 않음 */}
              {it.href?.startsWith('mailto:') && (
                <span className={'ct-copied' + (copied ? ' on' : '')} aria-live="polite">{copied ? 'Copied!' : ''}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="ct-phone">
          <span className="ct-mask">
            <motion.span {...line(ITEMS.length + 1)}>
              <a href={PHONE.href} className="cr-uline">Phone. {PHONE.value}</a>
            </motion.span>
          </span>
        </p>
      </div>
    </section>
  )
}
