'use client'

/* Work · Blog 상단 바 오른쪽 검색 — 돋보기를 누르면 입력칸이 왼쪽으로 펼쳐짐, 다시 누르면 지우고 닫힘 */
import { useRef, useState } from 'react'
import SearchIcon from './SearchIcon'

export default function ListSearch({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const toggle = () => {
    if (open) { onChange(''); setOpen(false) }
    else { setOpen(true); window.setTimeout(() => inputRef.current?.focus(), 60) }
  }
  return (
    <div className={`cr-search${open ? ' is-open' : ''}`}>
      <input ref={inputRef} className="cr-search-input" type="search" value={value} placeholder={placeholder}
        onChange={e => onChange(e.target.value)} onKeyDown={e => { if (e.key === 'Escape') toggle() }}
        tabIndex={open ? 0 : -1} aria-hidden={!open} aria-label="검색어" />
      <button type="button" className="cr-search-btn" onClick={toggle} aria-label={open ? '검색 닫기' : '검색'} aria-expanded={open}>
        <SearchIcon />
      </button>
    </div>
  )
}
