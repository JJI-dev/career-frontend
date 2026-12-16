import fs from 'fs/promises'
import path from 'path'
import Link from 'next/link'
import matter from 'gray-matter'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm' // 표(| a | b |) 등 GFM 문법
import { notFound } from 'next/navigation'
import { PostDetail } from '@jji/ui'
import { articles, getArticleBySlug, getAllArticleSlugs } from '../data/articles-content'
import DarkTop from '../../components/DarkTop'

export function generateStaticParams() {
  return getAllArticleSlugs()
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) return {}

  const title = article.title
  const description = article.firstImpression ?? article.excerpt
  const image = article.coverUrl || article.coverImage || article.thumbnail || undefined

  return {
    title,
    description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      title,
      description,
      url: `/blog/${article.slug}`,
      type: 'article',
      images: image ? [image] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

/** @jji/ui PostDetail 형태로 변환 (썸네일: coverImage → thumbnail 순) */
const toPost = (a: (typeof articles)[number]) => ({
  id: a.id,
  slug: a.slug,
  title: a.title,
  category: a.category,
  date: a.date,
  thumbnail: a.coverImage || a.thumbnail || undefined,
  tags: a.tags,
  color: a.color,
  textColor: a.textColor,
})

/** #hex 휘도 (0~1) — 형식이 아니면 undefined */
function luminance(color?: string) {
  const m = color?.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i)
  if (!m) return undefined
  const hex = m[1].length === 3 ? m[1].split('').map(c => c + c).join('') : m[1]
  const [r, g, b] = [0, 2, 4].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** 커버 위 헤더를 흰 글자로 할지 — 커버 글자색이 밝으면(직접 지정) 또는 배경이 아주 어두우면(@jji/ui 자동 기준 < 0.06) */
function coverIsDark(a: (typeof articles)[number]) {
  const fg = luminance(a.textColor)
  if (fg !== undefined) return fg > 0.5
  const bg = luminance(a.color)
  return bg !== undefined && bg < 0.06
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  let content = ''
  try {
    const file = await fs.readFile(path.join(process.cwd(), 'content/blog', `${article.slug}.mdx`), 'utf8')
    content = matter(file).content.trim()
  } catch {
    // 파일 없음 → 안내 화면
  }

  if (!content) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '70vh', textAlign: 'center', padding: '0 24px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '12px' }}>앗! 아직 파일이 없어요.</h2>
        <p style={{ color: '#888', fontSize: '15px', lineHeight: 1.6, marginBottom: '32px' }}>
          열심히 작성 중이거나 경로가 잘못된 것 같아요.<br />
          <code style={{ fontSize: '12px', background: '#f5f5f5', padding: '4px 8px', borderRadius: '6px', marginTop: '12px', display: 'inline-block', color: '#666' }}>
            content/blog/{article.slug}.mdx
          </code>
        </p>
        <Link href="/blog" style={{ display: 'inline-block', padding: '12px 24px', background: '#0a0a0a', color: '#fff', borderRadius: '100px', fontSize: '14px', fontWeight: 600 }}>
          목록으로 돌아가기
        </Link>
      </div>
    )
  }

  return (
    <>
      {/* 커버가 헤더 뒤까지 올라감(globals.css) — 어두운 커버면 헤더 글자를 흰색으로 */}
      <DarkTop on={coverIsDark(article)} />
      {/* 공통 상세 컴포넌트 (@jji/ui) — ne/mo Blog, space Log/Life와 동일 */}
      <PostDetail
        post={toPost(article)}
        posts={articles.map(toPost)}
        basePath="/blog"
        hero="cover"
        showDate={false}
        labels={{ toc: '목차' }}
        backLink={{ href: '/blog', label: '← 목록으로' }}
      >
        <MDXRemote source={content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      </PostDetail>
    </>
  )
}
