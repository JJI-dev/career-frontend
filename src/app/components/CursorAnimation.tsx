'use client'

import { useEffect } from 'react'

export default function CursorAnimation() {
  useEffect(() => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    if (isMobile) return

    // Hide the native cursor on desktop
    document.documentElement.style.cursor = 'none'

    const cursor = document.createElement('div')
    cursor.className = 'cursor-effect'
    document.body.appendChild(cursor)

    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0
    let raf: number

    const moveCursor = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY }

    const animate = () => {
      cursorX += (mouseX - cursorX) * 0.12
      cursorY += (mouseY - cursorY) * 0.12
      cursor.style.left = cursorX - 9 + 'px'
      cursor.style.top  = cursorY - 9 + 'px'
      raf = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', moveCursor, { passive: true })
    raf = requestAnimationFrame(animate)

    const enter = () => { cursor.style.transform = 'scale(1.8)'; cursor.style.opacity = '0.4' }
    const leave = () => { cursor.style.transform = 'scale(1)';   cursor.style.opacity = '1' }

    const addListeners = () => {
      document.querySelectorAll('a, button').forEach(el => {
        el.addEventListener('mouseenter', enter)
        el.addEventListener('mouseleave', leave)
      })
    }
    addListeners()

    return () => {
      document.documentElement.style.cursor = ''
      document.removeEventListener('mousemove', moveCursor)
      cancelAnimationFrame(raf)
      cursor.parentNode?.removeChild(cursor)
    }
  }, [])

  return null
}
