import { getAllArticles } from './data/articles-content'
import ArticlesListClient from './ArticlesListClient'

export const metadata = { title: 'Blog' }

export default function ArticlePage() {
  return <ArticlesListClient allArticles={getAllArticles()} />
}
