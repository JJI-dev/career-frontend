import { getAllArticles } from './data/articles-content'
import ArticlesListClient from './ArticlesListClient'

export default function ArticlePage() {
  return <ArticlesListClient allArticles={getAllArticles()} />
}
