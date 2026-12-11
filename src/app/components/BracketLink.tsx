/*
  [ 글자 → ] 링크 — 메인 비주얼의 [ + - ] 괄호와 같은 말투
  마우스를 올리면 괄호가 양옆으로 벌어지고, 글자는 한 줄 위로 굴러 바뀌며, 화살표가 앞으로 나감
*/
import Link from 'next/link'

export default function BracketLink({ href, children, tone = 'dark', external }: {
  href: string; children: string; tone?: 'dark' | 'light'; external?: boolean
}) {
  const inner = (
    <>
      <span className="cr-bl-b" aria-hidden>[</span>
      <span className="cr-bl-t" data-t={children}><span>{children}</span></span>
      <span className="cr-bl-a" aria-hidden>→</span>
      <span className="cr-bl-b" aria-hidden>]</span>
    </>
  )
  const cls = `cr-bl${tone === 'light' ? ' is-light' : ''}`
  return external
    ? <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{inner}</a>
    : <Link href={href} className={cls}>{inner}</Link>
}
