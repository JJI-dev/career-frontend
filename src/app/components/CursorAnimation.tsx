'use client'

import { useEffect } from 'react'

export default function CursorAnimation() {
  useEffect(() => {
    const isMobile = window.matchMedia('(pointer: coarse)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isMobile) return
    if (prefersReducedMotion) return

    document.documentElement.style.cursor = 'none'

    const cursor = document.createElement('div')
    cursor.className = 'cursor-effect is-hidden'
    cursor.setAttribute('aria-hidden', 'true')
    document.body.appendChild(cursor)

    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0
    let targetScale = 1
    let currentScale = 1
    let raf = 0
    let isFirstMove = true

    const isInteractive = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return false
      return Boolean(target.closest('a, button, [role="button"], input, textarea, select, label, .cursor-pointer, .zoomable-img'))
    }

    const moveCursor = (x: number, y: number) => {
      mouseX = x
      mouseY = y
      if (isFirstMove) {
        cursorX = mouseX
        cursorY = mouseY
        isFirstMove = false
      }
      cursor.classList.remove('is-hidden')
    }

    const onPointerMove = (e: PointerEvent) => {
      moveCursor(e.clientX, e.clientY)
    }

    const onMouseMove = (e: MouseEvent) => {
      moveCursor(e.clientX, e.clientY)
    }

    const onTouchStart = () => {
      cursor.classList.add('is-hidden')
    }

    const onVisibilityChange = () => {
      if (document.hidden) cursor.classList.add('is-hidden')
    }

    const onWindowBlur = () => {
      cursor.classList.add('is-hidden')
    }

    const onWindowFocus = () => {
      if (!isFirstMove) cursor.classList.remove('is-hidden')
    }

    const onMouseLeaveWindow = (e: MouseEvent) => {
      if (!e.relatedTarget) cursor.classList.add('is-hidden')
    }

    const onMouseEnterWindow = () => {
      if (!isFirstMove) cursor.classList.remove('is-hidden')
    }

    const onPointerOver = (e: PointerEvent) => {
      targetScale = isInteractive(e.target) ? 1.45 : 1
    }
    const onPointerDown = () => {
      targetScale = 0.9
      cursor.classList.add('is-pressed')
    }
    const onPointerUp = (e: PointerEvent) => {
      cursor.classList.remove('is-pressed')
      targetScale = isInteractive(e.target) ? 1.45 : 1
    }

    const animate = () => {
      // Keep one steady RAF loop so cursor never stalls between events.
      cursorX += (mouseX - cursorX) * 0.38
      cursorY += (mouseY - cursorY) * 0.38
      currentScale += (targetScale - currentScale) * 0.32
      cursor.style.transform = `translate3d(${cursorX - 9}px, ${cursorY - 9}px, 0) scale(${currentScale})`
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('pointerover', onPointerOver, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerup', onPointerUp, { passive: true })
    document.addEventListener('touchstart', onTouchStart, { passive: true })
    document.addEventListener('visibilitychange', onVisibilityChange)
    window.addEventListener('blur', onWindowBlur)
    window.addEventListener('focus', onWindowFocus)
    window.addEventListener('mouseout', onMouseLeaveWindow)
    window.addEventListener('mouseover', onMouseEnterWindow)
    raf = requestAnimationFrame(animate)

    return () => {
      document.documentElement.style.cursor = ''
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('touchstart', onTouchStart)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.removeEventListener('blur', onWindowBlur)
      window.removeEventListener('focus', onWindowFocus)
      window.removeEventListener('mouseout', onMouseLeaveWindow)
      window.removeEventListener('mouseover', onMouseEnterWindow)
      cancelAnimationFrame(raf)
      cursor.parentNode?.removeChild(cursor)
    }
  }, [])

  return null
}
