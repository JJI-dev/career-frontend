import { getArticle, getAllArticleIds } from '../data/articles-content'
import ArticleDetailClient from './ArticleDetailClient'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return getAllArticleIds()
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function ArticleDetailPage({ params }: Props) {
  const { id } = await params
  const article = getArticle(id)
  if (!article) notFound()
  return <ArticleDetailClient articleId={id} />
}
