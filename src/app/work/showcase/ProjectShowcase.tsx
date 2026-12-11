'use client'

/* ──────────────────────────────────────────────────────────────
   ProjectShowcase — 프로젝트 상세 비주얼 · 모션 섹션
   레퍼런스: plus-ex (스크롤 문장 · 큰 이미지), does.kr (풀블리드 이미지 나열),
            vinylc (고정 텍스트 + 흐르는 이미지)
   데이터: ./showcase-data.ts
────────────────────────────────────────────────────────────── */

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import Image from 'next/image'
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import type { Showcase, ShowcaseSection, Shot } from './showcase-data'
import './showcase.css'

const EASE = [0.16, 1, 0.3, 1] as const
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const themeVars = (t: Showcase['theme']) =>
  ({ '--sc-accent': t.accent, '--sc-accent-soft': t.accentSoft, '--sc-hero-bg': t.bg, '--sc-hero-fg': t.fg }) as CSSProperties

/* ── 공통 조각 ─────────────────────────────────────────── */

function Label({ children }: { children: ReactNode }) {
  return (
    <motion.span
      className="sc-label"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      {children}
    </motion.span>
  )
}

/** 줄 단위로 아래에서 올라오는 제목 (\n 줄바꿈) */
function RiseTitle({ text, className = 'sc-title' }: { text: string; className?: string }) {
  return (
    // 관찰 대상은 h2 (안쪽 줄은 overflow로 잘려 있어 IntersectionObserver가 감지하지 못함)
    <motion.h2
      className={className}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px' }}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
    >
      {text.split('\n').map((line, i) => (
        <span key={i} className="sc-line">
          <motion.span
            className="sc-line-inner"
            variants={{ hide: { y: '110%' }, show: { y: '0%', transition: { duration: 1, ease: EASE } } }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}

function FadeUp({ children, delay = 0, className, style }: { children: ReactNode; delay?: number; className?: string; style?: CSSProperties }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  )
}

function Phone({ shot, className = '', priority = false }: { shot: Shot; className?: string; priority?: boolean }) {
  return (
    <div className={`sc-phone ${className}`}>
      <div className="sc-phone-screen">
        <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 320px, 60vw" style={{ objectFit: 'cover', objectPosition: 'top' }} priority={priority} />
      </div>
    </div>
  )
}

/** 포인터 위치에 따라 기울어지는 3D 틸트 */
function useTilt(strength = 10) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-strength, strength]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [strength, -strength]), { stiffness: 120, damping: 18 })
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onPointerLeave = () => { px.set(0); py.set(0) }
  return { rotateX, rotateY, onPointerMove, onPointerLeave }
}

/* ── HERO ─────────────────────────────────────────────── */

export function ShowcaseHero({ data }: { data: Showcase }) {
  const { hero, theme } = data
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.86])
  const visualRotate = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -6])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80])
  const tilt = useTilt(9)

  return (
    <section
      ref={ref}
      className="sc-hero"
      style={themeVars(theme)}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
    >
      <div className="sc-hero-glow" aria-hidden />

      <motion.div className="sc-hero-copy" style={{ y: textY }}>
        <motion.span className="sc-hero-no" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          {hero.no}
        </motion.span>
        <motion.p className="sc-hero-kicker" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }}>
          {hero.kicker}
        </motion.p>
        <h1 className="sc-hero-title" aria-label={hero.title}>
          {Array.from(hero.title).map((ch, i) => (
            <span key={i} className="sc-char" aria-hidden>
              <motion.span
                initial={{ y: '115%', rotate: 8 }}
                animate={{ y: '0%', rotate: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.15 + i * 0.045 }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="sc-hero-summary" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease: EASE }}>
          {hero.summary}
        </motion.p>
        <motion.div className="sc-hero-tags" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.7 } } }}>
          {hero.roles.map(r => (
            <motion.span key={r} className="sc-tag" variants={{ hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>{r}</motion.span>
          ))}
          {hero.highlights.map(h => (
            <motion.span key={h} className="sc-tag sc-tag--accent" variants={{ hide: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>{h}</motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="sc-hero-visual" style={{ y: visualY, scale: visualScale, rotate: visualRotate }}>
        <motion.div className="sc-hero-stage" style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}>
          {hero.visual.kind === 'float' ? (
            <motion.div
              className="sc-hero-float"
              initial={{ opacity: 0, y: 80, rotateX: 24 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            >
              <Image src={hero.visual.image.src} alt={hero.visual.image.alt} fill priority sizes="(min-width: 1024px) 60vw, 100vw" style={{ objectFit: 'contain' }} />
            </motion.div>
          ) : (
            <div className="sc-hero-duo">
              <motion.div className="sc-hero-duo-back" initial={{ opacity: 0, x: 60, rotateY: -30 }} animate={{ opacity: 1, x: 0, rotateY: -14 }} transition={{ duration: 1.4, ease: EASE, delay: 0.35 }}>
                <Image src={hero.visual.back.src} alt={hero.visual.back.alt} fill sizes="30vw" style={{ objectFit: 'contain' }} />
              </motion.div>
              <motion.div className="sc-hero-duo-front" initial={{ opacity: 0, y: 80, rotateY: 20 }} animate={{ opacity: 1, y: 0, rotateY: 6 }} transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}>
                <Image src={hero.visual.front.src} alt={hero.visual.front.alt} fill priority sizes="30vw" style={{ objectFit: 'contain' }} />
              </motion.div>
            </div>
          )}
          <motion.div
            className="sc-hero-logo"
            initial={{ opacity: 0, scale: 0.6, z: 0 }}
            animate={{ opacity: 1, scale: 1, z: 80 }}
            transition={{ duration: 1, ease: EASE, delay: 0.8 }}
          >
            <div className="sc-hero-logo-bob">
              <Image src={hero.logo} alt="" width={96} height={96} />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div className="sc-scroll-cue" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} aria-hidden>
        <span>Scroll</span>
        <i />
      </motion.div>
    </section>
  )
}

/* ── SECTIONS ─────────────────────────────────────────── */

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <motion.span style={{ opacity }} className="sc-word">{word} </motion.span>
}

function Statement({ s }: { s: Extract<ShowcaseSection, { type: 'statement' }> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = s.text.split(' ')
  return (
    <section className="sc-section sc-statement">
      <Label>{s.label}</Label>
      <div ref={ref} className="sc-statement-text">
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </div>
    </section>
  )
}

function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const m = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/)
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView || !m) return
    const controls = animate(0, parseFloat(m[2]), { duration: 1.6, ease: EASE, onUpdate: v => setN(v) })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])
  if (!m) return <span ref={ref}>{value}</span>
  const decimals = m[2].includes('.') ? m[2].split('.')[1].length : 0
  return <span ref={ref}>{m[1]}{n.toFixed(decimals)}{m[3]}</span>
}

function Facts({ s }: { s: Extract<ShowcaseSection, { type: 'facts' }> }) {
  return (
    <section className="sc-section sc-facts">
      {s.items.map((f, i) => (
        <FadeUp key={f.label} delay={i * 0.08} className="sc-fact">
          <div className="sc-fact-value"><CountUp value={f.value} /></div>
          <div className="sc-fact-label">{f.label}</div>
        </FadeUp>
      ))}
    </section>
  )
}

function FullBleed({ s }: { s: Extract<ShowcaseSection, { type: 'fullbleed' }> }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const inset = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [14, 0])
  const radius = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [32, 0])
  const clipPath = useMotionTemplate`inset(0% ${inset}% round ${radius}px)`
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(pass, [0, 1], reduce ? [1, 1] : [1.25, 1])
  return (
    <section ref={ref} className="sc-fullbleed">
      <motion.div className="sc-fullbleed-clip" style={{ clipPath }}>
        <motion.div className="sc-fullbleed-img" style={{ scale }}>
          <Image src={s.image.src} alt={s.image.alt} fill sizes="100vw" quality={90} style={{ objectFit: 'cover' }} />
        </motion.div>
      </motion.div>
      {s.image.caption && <FadeUp className="sc-caption">{s.image.caption}</FadeUp>}
    </section>
  )
}

function Split({ s }: { s: Extract<ShowcaseSection, { type: 'split' }> }) {
  return (
    <section className="sc-section sc-split">
      <div className="sc-split-sticky">
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
        {s.body && <FadeUp delay={0.15}><p className="sc-body">{s.body}</p></FadeUp>}
      </div>
      <div className="sc-split-flow">
        {s.phones?.map((p, i) => (
          <FadeUp key={p.src} delay={i * 0.1} className="sc-split-phone">
            <Phone shot={p} />
          </FadeUp>
        ))}
        {s.points?.map((p, i) => (
          <FadeUp key={p} delay={i * 0.06} className="sc-point">
            <span className="sc-point-no">{String(i + 1).padStart(2, '0')}</span>
            <span>{p}</span>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

/** 세로 스크롤 → 가로 이동 */
function Reel({ s }: { s: Extract<ShowcaseSection, { type: 'reel' }> }) {
  const ref = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [dist, setDist] = useState(0)
  useIsoLayoutEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist])
  const smoothX = useSpring(x, { stiffness: 140, damping: 30, mass: 0.4 })

  if (reduce) {
    return (
      <section className="sc-section">
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
        <div className="sc-reel-static">
          {s.screens.map(sc => (
            <figure key={sc.src} className="sc-reel-item"><Phone shot={sc} />{sc.caption && <figcaption>{sc.caption}</figcaption>}</figure>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section ref={ref} className="sc-reel" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sc-reel-sticky">
        <div className="sc-reel-head">
          <Label>{s.label}</Label>
          <RiseTitle text={s.title} />
        </div>
        <motion.div ref={trackRef} className="sc-reel-track" style={{ x: smoothX }}>
          {s.screens.map((sc, i) => (
            <figure key={sc.src} className="sc-reel-item" style={{ marginTop: i % 2 ? 48 : 0 }}>
              <Phone shot={sc} />
              {sc.caption && <figcaption><b>{String(i + 1).padStart(2, '0')}</b> {sc.caption}</figcaption>}
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/** 3D 아이소메트릭 화면 벽 */
function Iso({ s }: { s: Extract<ShowcaseSection, { type: 'iso' }> }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const up = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, -220])
  const down = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-220, 120])
  const cols = [0, 1, 2].map(c => s.screens.filter((_, i) => i % 3 === c))
  return (
    <section ref={ref} className="sc-iso">
      <div className="sc-iso-head">
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
      </div>
      <div className="sc-iso-viewport" aria-hidden>
        <div className="sc-iso-plane">
          {cols.map((col, c) => (
            <motion.div key={c} className="sc-iso-col" style={{ y: c === 1 ? down : up }}>
              {[...col, ...col].map((sc, i) => (
                <div key={i} className="sc-iso-card">
                  <Image src={sc.src} alt="" fill sizes="240px" style={{ objectFit: 'cover', objectPosition: 'top' }} />
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Tape({ s }: { s: Extract<ShowcaseSection, { type: 'tape' }> }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-25%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-25%', '0%'])
  const row = Array.from({ length: 10 }, () => s.text)
  return (
    <section ref={ref} className="sc-tape" aria-hidden>
      <div className="sc-tape-band sc-tape-band--a">
        <motion.div className="sc-tape-row" style={{ x: x1 }}>
          {row.map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
      <div className="sc-tape-band sc-tape-band--b">
        <motion.div className="sc-tape-row" style={{ x: x2 }}>
          {row.map((t, i) => <span key={i}>{t}</span>)}
        </motion.div>
      </div>
    </section>
  )
}

function Orbit({ s }: { s: Extract<ShowcaseSection, { type: 'orbit' }> }) {
  return (
    <section className="sc-section sc-orbit">
      <div>
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
        {s.body && <FadeUp delay={0.15}><p className="sc-body">{s.body}</p></FadeUp>}
      </div>
      <FadeUp className="sc-orbit-stage">
        <div className="sc-orbit-ring sc-orbit-ring--outer" />
        <div className="sc-orbit-ring sc-orbit-ring--inner" />
        <motion.div
          className="sc-orbit-core"
          initial={{ scale: 0.4, rotate: -30 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}
        >
          <Image src={s.logo} alt="" width={140} height={140} />
        </motion.div>
        <div className="sc-orbit-spin">
          {s.items.map((it, i) => {
            const angle = (360 / s.items.length) * i
            return (
              <div key={it} className="sc-orbit-slot" style={{ transform: `rotate(${angle}deg) translateY(calc(var(--sc-orbit-r) * -1))` }}>
                <div className="sc-orbit-chip-wrap" style={{ transform: `rotate(${-angle}deg)` }}>
                  <span className="sc-orbit-chip">{it}</span>
                </div>
              </div>
            )
          })}
        </div>
      </FadeUp>
    </section>
  )
}

function Positioning({ s }: { s: Extract<ShowcaseSection, { type: 'positioning' }> }) {
  const left = s.dots.filter(d => d.side === 'left')
  return (
    <section className="sc-section">
      <Label>{s.label}</Label>
      <RiseTitle text={s.title} />
      <div className="sc-pos">
        <div className="sc-pos-axis">
          <motion.i
            className="sc-pos-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          <span className="sc-pos-end sc-pos-end--l">{s.left}</span>
          <span className="sc-pos-end sc-pos-end--r">{s.right}</span>
          {s.dots.map((d, i) => {
            const target = d.side === 'right' ? 88 : 10 + left.indexOf(d) * 12
            return (
              <motion.div
                key={d.name}
                className={`sc-pos-dot ${d.highlight ? 'is-hl' : ''}`}
                initial={{ left: '50%', opacity: 0, y: -30 }}
                whileInView={{ left: `${target}%`, opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.4 + i * 0.1 }}
              >
                <i />
                <span>{d.name}</span>
              </motion.div>
            )
          })}
        </div>
        <div className="sc-pos-notes">
          {s.notes.map((n, i) => (
            <FadeUp key={n} delay={i * 0.08} className="sc-pos-note">{n}</FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function Funnel({ s }: { s: Extract<ShowcaseSection, { type: 'funnel' }> }) {
  const heights = s.steps.map((_, i) => 100 - i * (62 / Math.max(1, s.steps.length - 1)))
  return (
    <section className="sc-section sc-funnel">
      <div>
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
        <div className="sc-funnel-pains">
          {s.pains.map((p, i) => <FadeUp key={p} delay={i * 0.08} className="sc-chip sc-chip--line">{p}</FadeUp>)}
        </div>
        <div className="sc-funnel-effects">
          {s.effects.map((p, i) => <FadeUp key={p} delay={0.2 + i * 0.08} className="sc-chip sc-chip--accent">{p}</FadeUp>)}
        </div>
      </div>
      <div className="sc-funnel-chart">
        {s.steps.map((st, i) => (
          <div key={st} className="sc-funnel-col">
            <div className="sc-funnel-bar-wrap">
              <motion.div
                className="sc-funnel-bar"
                initial={{ height: '0%' }}
                whileInView={{ height: `${heights[i]}%` }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 1.1, ease: EASE, delay: i * 0.15 }}
              />
              {i === s.steps.length - 1 && (
                <motion.span
                  className="sc-funnel-badge"
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', delay: 0.9 }}
                >
                  {s.badge}
                </motion.span>
              )}
            </div>
            <span className="sc-funnel-label">{st}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Notify({ s }: { s: Extract<ShowcaseSection, { type: 'notify' }> }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-18, 12])
  const rotX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [10, -6])
  return (
    <section className="sc-section sc-notify">
      <div>
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
        <FadeUp delay={0.15}><p className="sc-body">{s.body}</p></FadeUp>
        {s.points && (
          <ul className="sc-list">
            {s.points.map((p, i) => <FadeUp key={p} delay={0.2 + i * 0.06}><li>{p}</li></FadeUp>)}
          </ul>
        )}
      </div>
      <div ref={ref} className="sc-notify-stage">
        <motion.div className="sc-notify-phone" style={{ rotateY: rotY, rotateX: rotX }}>
          <Phone shot={s.phone} />
          <motion.div
            className={`sc-notify-pop ${s.popup.image ? 'has-image' : ''}`}
            initial={{ opacity: 0, y: -60, scale: 0.85, z: 0 }}
            whileInView={{ opacity: 1, y: 0, scale: 1, z: 90 }}
            viewport={{ once: true, margin: '-25% 0px' }}
            transition={{ type: 'spring', stiffness: 160, damping: 16, delay: 0.5 }}
          >
            {s.popup.image ? (
              <Image src={s.popup.image.src} alt={s.popup.image.alt} width={420} height={420} />
            ) : (
              <>
                <span className="sc-notify-app"><i />{s.popup.app}<em>지금</em></span>
                <b>{s.popup.title}</b>
                <span>{s.popup.text}</span>
              </>
            )}
          </motion.div>
          <motion.span
            className="sc-notify-ping"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  )
}

function LongScroll({ s }: { s: Extract<ShowcaseSection, { type: 'longscroll' }> }) {
  const ref = useRef<HTMLElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  // 이미지 끝이 화면 하단에 닿을 때까지만 이동 (px)
  const [shift, setShift] = useState(0)
  const measure = () => {
    if (!screenRef.current || !imgRef.current) return
    setShift(Math.max(0, imgRef.current.offsetHeight - screenRef.current.clientHeight))
  }
  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const y = useTransform(scrollYProgress, [0.05, 0.95], [0, -shift])
  return (
    <section ref={ref} className="sc-long">
      <div className="sc-long-sticky">
        <div className="sc-long-copy">
          <Label>{s.label}</Label>
          <RiseTitle text={s.title} />
          <FadeUp delay={0.15}><p className="sc-body">{s.body}</p></FadeUp>
          {s.points && (
            <ul className="sc-list">
              {s.points.map((p, i) => <FadeUp key={p} delay={0.2 + i * 0.06}><li>{p}</li></FadeUp>)}
            </ul>
          )}
        </div>
        <div className="sc-phone sc-long-phone">
          <div ref={screenRef} className="sc-phone-screen">
            <motion.img ref={imgRef} src={s.screen.src} alt={s.screen.alt} style={{ y }} className="sc-long-img" onLoad={measure} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Flow({ s }: { s: Extract<ShowcaseSection, { type: 'flow' }> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <section className="sc-section sc-flow">
      <div className="sc-flow-head">
        <Label>{s.label}</Label>
        <RiseTitle text={s.title} />
      </div>
      <div ref={ref} className="sc-flow-list">
        <div className="sc-flow-rail"><motion.i style={{ scaleY }} /></div>
        {s.steps.map((st, i) => (
          <FadeUp key={st.tag + st.title} delay={i * 0.05} className="sc-flow-step">
            <span className="sc-flow-dot" />
            <span className="sc-flow-tag">{st.tag}</span>
            <h3>{st.title}</h3>
            <p>{st.desc}</p>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}

function Doc({ img, i, n, progress }: { img: Shot; i: number; n: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion()
  const offset = i - (n - 1) / 2
  const x = useTransform(progress, [0, 1], reduce ? ['0%', '0%'] : ['0%', `${offset * 105}%`])
  const rotate = useTransform(progress, [0, 1], reduce ? [0, 0] : [offset * 6, offset * 2])
  const rotateY = useTransform(progress, [0, 1], reduce ? [0, 0] : [offset * -25, 0])
  return (
    <motion.figure className="sc-doc" style={{ x, rotate, rotateY, zIndex: n - Math.abs(Math.round(offset)) }}>
      <div className="sc-doc-img">
        <Image src={img.src} alt={img.alt} width={900} height={600} sizes="(min-width: 1024px) 30vw, 80vw" />
      </div>
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </motion.figure>
  )
}

function Docs({ s }: { s: Extract<ShowcaseSection, { type: 'docs' }> }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'center 0.55'] })
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 22 })
  return (
    <section className="sc-section sc-docs">
      <Label>{s.label}</Label>
      <RiseTitle text={s.title} />
      <div ref={ref} className="sc-docs-stage project-layout">
        {s.images.map((img, i) => <Doc key={img.src} img={img} i={i} n={s.images.length} progress={progress} />)}
      </div>
      {s.note && <p className="sc-note">{s.note}</p>}
    </section>
  )
}

function Compare({ s }: { s: Extract<ShowcaseSection, { type: 'compare' }> }) {
  return (
    <section className="sc-section">
      <Label>{s.label}</Label>
      <div className="sc-compare">
        <FadeUp className="sc-compare-card"><span>이전</span><p>{s.before}</p></FadeUp>
        <motion.div
          className="sc-compare-arrow"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
          aria-hidden
        />
        <FadeUp delay={0.35} className="sc-compare-card is-after"><span>이후</span><p>{s.after}</p></FadeUp>
      </div>
      <FadeUp delay={0.5}><p className="sc-compare-result">{s.result}</p></FadeUp>
    </section>
  )
}

function Quote({ s }: { s: Extract<ShowcaseSection, { type: 'quote' }> }) {
  return (
    <section className="sc-section sc-quote">
      <motion.span
        className="sc-quote-mark"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 140, damping: 14 }}
        aria-hidden
      >
        “
      </motion.span>
      <RiseTitle text={s.text} className="sc-quote-text" />
      {s.by && <FadeUp delay={0.3} className="sc-quote-by">— {s.by}</FadeUp>}
    </section>
  )
}

function Section({ s }: { s: ShowcaseSection }) {
  switch (s.type) {
    case 'statement': return <Statement s={s} />
    case 'facts': return <Facts s={s} />
    case 'fullbleed': return <FullBleed s={s} />
    case 'split': return <Split s={s} />
    case 'reel': return <Reel s={s} />
    case 'iso': return <Iso s={s} />
    case 'tape': return <Tape s={s} />
    case 'orbit': return <Orbit s={s} />
    case 'positioning': return <Positioning s={s} />
    case 'funnel': return <Funnel s={s} />
    case 'notify': return <Notify s={s} />
    case 'longscroll': return <LongScroll s={s} />
    case 'flow': return <Flow s={s} />
    case 'docs': return <Docs s={s} />
    case 'compare': return <Compare s={s} />
    case 'quote': return <Quote s={s} />
  }
}

export function ShowcaseBody({ data }: { data: Showcase }) {
  return (
    <div className={`sc-body-wrap${data.layout !== 'editorial' ? ' is-dark' : ''}`} style={themeVars(data.theme)}>
      {data.sections.map((s, i) => <Section key={i} s={s} />)}
    </div>
  )
}
