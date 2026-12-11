'use client'

import { useEffect, useState } from 'react'

/* 한국 시간 HH:MM:SS (1초마다) — 서버 렌더 때는 00:00:00 자리만 */
const fmt = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
})

export function useKoreaClock() {
  const [time, setTime] = useState('00:00:00')
  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}
