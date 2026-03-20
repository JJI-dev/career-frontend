'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigation = [
    { name: 'HOME',    href: '/' },
    { name: 'ABOUT',   href: '/about' },
    { name: 'PROJECT', href: '/project' },
    { name: 'ARTICLE', href: '/article' },
    { name: 'CONTACT', href: '/contact' },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header
      style={{ letterSpacing: '-0.04em' }}
      className="fixed top-0 left-0 right-0 z-50 w-full"
    >
      {/* Backdrop — only visible when scrolled, no border flash */}
      <div
        className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
        style={{
          background: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          opacity: scrolled ? 1 : 0,
        }}
      />

      <div className="relative flex items-center justify-center h-[68px] px-8 md:px-12 lg:px-16">

        {/* Single pill: Jo yejin | sep | nav items */}
        <div className="hidden md:flex items-center border border-black/12 rounded-full bg-white/60 backdrop-blur-sm"
          style={{ padding: '8px 24px', gap: 0 }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="text-[13px] font-medium text-black hover:opacity-60 transition-opacity pr-40"
            style={{ letterSpacing: '-0.04em' }}
          >
            Jo yejin
          </Link>

          {/* Separator */}
          {/* <div style={{ width: 1, height: 16, background: 'rgba(0,0,0,0.15)', marginRight: 24 }} /> */}

          {/* Nav links with | separators */}
          {navigation.map((item, i) => (
            <div key={item.name} className="flex items-center">
              <Link
                href={item.href}
                className="transition-colors"
                style={{
                  fontSize: '12px',
                  fontWeight: isActive(item.href) ? 700 : 400,
                  letterSpacing: '-0.04em',
                  color: isActive(item.href) ? '#0a0a0a' : '#888',
                }}
              >
                {item.name}
              </Link>
              {i < navigation.length - 1 && (
                <span style={{ margin: '0 16px', color: 'rgba(0,0,0,0.2)', fontSize: '12px' }}>|</span>
              )}
            </div>
          ))}
        </div>

        {/* Mobile: logo left + burger right */}
        <div className="md:hidden flex items-center justify-between w-full">
          <Link href="/" className="text-sm font-medium text-black" style={{ letterSpacing: '-0.04em' }}>
            Jo yejin
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl py-6" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
          <nav className="flex flex-col items-center gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                style={{
                  fontSize: '14px',
                  fontWeight: isActive(item.href) ? 700 : 400,
                  letterSpacing: '-0.04em',
                  color: isActive(item.href) ? '#0a0a0a' : '#888',
                }}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
