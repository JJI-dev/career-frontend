export interface Article {
  id: string
  title: string
  excerpt: string
  category: 'Web' | 'Mobile' | 'Design'
  date: string
  readTime: string
  tags: string[]
  featured: boolean
}

export const articles: Article[] = [
  {
    id: '1',
    title: 'UX 디자인에서 사용자 리서치의 중요성',
    excerpt: '좋은 디자인의 출발점은 사용자를 이해하는 것입니다. 사용자 리서치를 통해 진짜 문제를 찾고 해결하는 방법에 대해 이야기합니다.',
    category: 'Design',
    date: '2025-12-12',
    readTime: '5분',
    tags: ['UI', 'UI UX'],
    featured: true,
  },
  {
    id: '2',
    title: 'React와 TypeScript로 컴포넌트 설계하기',
    excerpt: '재사용 가능하고 유지보수하기 쉬운 React 컴포넌트를 TypeScript와 함께 설계하는 모범 사례를 소개합니다.',
    category: 'Web',
    date: '2025-11-20',
    readTime: '8분',
    tags: ['React', 'TypeScript'],
    featured: true,
  },
  {
    id: '3',
    title: '자유도와 안정성을 동시에 잡는 방법: 샐러드게임 DSL',
    excerpt: '게임 기획자와 개발자 사이의 간극을 줄이는 DSL 설계 경험을 공유합니다.',
    category: 'Mobile',
    date: '2025-10-05',
    readTime: '6분',
    tags: ['Mobile', 'DSL', '#추천'],
    featured: false,
  },
]

export function getArticle(id: string): Article | undefined {
  return articles.find(a => a.id === id)
}
export function getAllArticles(): Article[] { return articles }
export function getAllArticleIds() { return articles.map(a => ({ id: a.id })) }

export async function getArticleContent(id: string): Promise<string> {
  try {
    const res = await fetch(`/content/articles/article-${id}.html`)
    if (!res.ok) return ''
    return res.text()
  } catch { return '' }
}
