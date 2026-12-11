'use client'

/*
  메인 비주얼 — 유리 질감(Figma texture) 쥐 사진 + 22 · 26 + PDFD + [ + - ] + Scroll
  - 사진은 세 겹: 선명 / 질감(시안과 같은 값) / 진한 질감 — Figma에서 내보낸 SVG 필터를 그대로 렌더링해 둔 이미지
    → 겹의 투명도만 바꿔서 [ + - ]로 초점을 맞추거나 흐리게 (필터를 매번 다시 계산하지 않아 가벼움)
  - 처음 열리면 진한 질감 → 시안 질감으로 초점이 맞춰지고, 22 · 26은 바깥에서, PDFD는 한 글자씩 떨어지며 등장
  - 마우스를 올리면 커서 주변만 맑게 보이는 렌즈 (터치 기기는 없음)
  - 스크롤하면 아래 흰 화면이 사진 위로 덮이면서 22 · 26은 양옆으로, PDFD 글자는 제각각 흩어짐
*/
import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const IMG = {
  sharp: '/images/home/mouse.jpg',
  frost: '/images/home/mouse-frost.jpg',
  heavy: '/images/home/mouse-frost-heavy.jpg',
}
/* 초점 단계: 0 아주 흐림 · 1 시안 · 2 반쯤 맑음 · 3 선명 */
const FOCUS_MAX = 3
const DEFAULT_FOCUS = 1

/* PDFD — 시안처럼 글자가 겹치고 F만 시계 방향으로 기울어 살짝 떠 있음. dy·dr: 스크롤 때 흩어지는 정도 */
const LETTERS = [
  { ch: 'P', word: 'Product', r: 0, dy: 0.55, dr: -14 },
  { ch: 'D', word: 'Design', r: 2, dy: 0.9, dr: 10 },
  { ch: 'F', word: 'Flow', r: 8, dy: 0.4, dr: 22 },
  { ch: 'D', word: 'Dev', r: 1, dy: 0.75, dr: 16 },
]

export default function HomeHero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [focus, setFocus] = useState(0)
  const [ready, setReady] = useState(false)

  /* 이미지가 준비되면 초점 맞추기 (진한 질감 → 시안 질감) */
  useEffect(() => {
    let alive = true
    Promise.all(Object.values(IMG).map(src => new Promise<void>(res => {
      const im = new Image(); im.onload = im.onerror = () => res(); im.src = src
    }))).then(() => {
      if (!alive) return
      setReady(true)
      window.setTimeout(() => alive && setFocus(DEFAULT_FOCUS), reduce ? 0 : 450)
    })
    return () => { alive = false }
  }, [reduce])

  /* 렌즈: 커서를 살짝 늦게 따라감 (CSS 변수만 바꿈) */
  useEffect(() => {
    const el = heroRef.current
    if (!el || reduce || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false
    const loop = () => {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18
      el.style.setProperty('--lx', `${x.toFixed(1)}px`)
      el.style.setProperty('--ly', `${y.toFixed(1)}px`)
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0
    }
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = e.clientX - r.left; ty = e.clientY - r.top
      if (!on) { on = true; x = tx; y = ty; el.classList.add('is-lens') }
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const leave = () => { on = false; el.classList.remove('is-lens') }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [reduce])

  /* 스크롤: 첫 화면 높이만큼 내려가는 동안 0 → 1 */
  const { scrollY } = useScroll()
  const [vh, setVh] = useState(900)
  useEffect(() => {
    const set = () => setVh(window.innerHeight)
    set(); window.addEventListener('resize', set)
    return () => window.removeEventListener('resize', set)
  }, [])
  const p = useTransform(scrollY, [0, vh], [0, 1], { clamp: true })
  const photoScale = useTransform(p, [0, 1], [1, reduce ? 1 : 1.08])
  const shade = useTransform(p, [0, 1], [0, 0.35])
  const yearL = useTransform(p, v => `${(-v * 14).toFixed(2)}vw`)
  const yearR = useTransform(p, v => `${(v * 14).toFixed(2)}vw`)
  const fade = useTransform(p, [0, 0.7], [1, 0])

  return (
    <section ref={heroRef} className={`hm-hero${ready ? ' is-ready' : ''}`} data-focus={focus} aria-label="Jo yejin — Product · Design · Flow · Dev">
      <motion.div className="hm-photo" style={{ scale: photoScale }} aria-hidden>
        <div className="hm-layer hm-sharp" />
        <div className="hm-layer hm-frost" />
        <div className="hm-layer hm-heavy" />
        <div className="hm-layer hm-lens" />
        <motion.div className="hm-shade" style={{ opacity: shade }} />
      </motion.div>

      <motion.p className="hm-year hm-year--l" style={{ x: yearL, opacity: fade }} aria-hidden>
        <span>22</span>
      </motion.p>
      <motion.p className="hm-year hm-year--r" style={{ x: yearR, opacity: fade }} aria-hidden>
        <span>26</span>
      </motion.p>

      <h1 className="hm-mark" aria-label="PDFD — Product, Design, Flow, Dev">
        {LETTERS.map((l, i) => <Letter key={i} i={i} l={l} p={p} reduce={!!reduce} />)}
      </h1>

      <motion.div className="hm-focus" style={{ opacity: fade }}>
        <span className="hm-bracket" aria-hidden>[</span>
        <button type="button" className="hm-focus-btn" onClick={() => setFocus(f => Math.min(FOCUS_MAX, f + 1))}
          disabled={focus >= FOCUS_MAX} aria-label="사진 더 선명하게">+</button>
        <button type="button" className="hm-focus-btn" onClick={() => setFocus(f => Math.max(0, f - 1))}
          disabled={focus <= 0} aria-label="사진 더 흐리게">-</button>
        <span className="hm-bracket" aria-hidden>]</span>
      </motion.div>

      <motion.a href="#intro" className="hm-scroll" style={{ opacity: fade }}>Scroll</motion.a>
    </section>
  )
}

function Letter({ i, l, p, reduce }: { i: number; l: (typeof LETTERS)[number]; p: MotionValue<number>; reduce: boolean }) {
  const y = useTransform(p, v => `${(-v * l.dy * 60).toFixed(2)}vh`)
  const rotate = useTransform(p, v => l.r + v * l.dr)
  return (
    <motion.span className="hm-l" style={reduce ? { rotate: l.r } : { y, rotate }}>
      <motion.span className="hm-l-in"
        initial={reduce ? false : { y: '-70%', opacity: 0, rotate: (i % 2 ? 1 : -1) * 24 }}
        animate={{ y: '0%', opacity: 1, rotate: 0 }}
        transition={{ delay: 0.55 + i * 0.12, type: 'spring', stiffness: 260, damping: 16, mass: 0.9 }}
        whileHover={reduce ? undefined : { y: '-8%', rotate: (i % 2 ? 1 : -1) * 6, transition: { type: 'spring', stiffness: 400, damping: 12 } }}>
        {l.ch}
        <span className="hm-l-word" aria-hidden>{l.word}</span>
      </motion.span>
    </motion.span>
  )
}
