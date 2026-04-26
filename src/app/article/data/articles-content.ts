export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  category: 'Web' | 'Mobile' | 'Design'
  date: string
  readTime: string
  tags: string[]
  featured: boolean
  thumbnail?: string    
  coverImage?: string
}

export const articles: Article[] = [
  {
    id: '1',
    slug: 'importance-of-user-research-in-ux-design',
    title: 'UX 디자인에서 사용자 리서치의 중요성',
    excerpt: '좋은 디자인의 출발점은 사용자를 이해하는 것입니다. 사용자 리서치를 통해 진짜 문제를 찾고 해결하는 방법에 대해 이야기합니다.',
    category: 'Design',
    date: '2025-12-12',
    readTime: '5분',
    tags: ['UI', 'UI UX'],
    featured: true,
    thumbnail: '', 
    coverImage: ''
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}
export function getAllArticles(): Article[] { return articles }
export function getAllArticleSlugs() { return articles.map(a => ({ slug: a.slug })) }

export async function getArticleContent(id: string): Promise<string> {
  try {
    const res = await fetch(`/content/articles/article-${id}.html`)
    if (!res.ok) return ''
    return res.text()
  } catch { return '' }
}
