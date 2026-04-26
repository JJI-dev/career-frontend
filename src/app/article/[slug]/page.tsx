import type { Metadata } from 'next'
import { getArticleBySlug, getAllArticleSlugs } from '../data/articles-content'
import ArticleDetailClient from './ArticleDetailClient'
import { notFound } from 'next/navigation'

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

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/article/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/article/${article.slug}`,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()
  return <ArticleDetailClient articleSlug={slug} />
}
