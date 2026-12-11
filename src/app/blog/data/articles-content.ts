export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  firstImpression?: string
  category: 'Web' | 'Mobile' | 'Design' | 'PM' | 'Data'
  date: string
  readTime: string
  tags: string[]
  featured: boolean
  thumbnail?: string    
  coverImage?: string
  coverUrl?: string
  color?: string        // 상세 상단 배경색 (예: '#B31B1B') — 없으면 기본색
  textColor?: string    // 상단 글자색 (생략 시 배경 밝기로 자동 검정/흰색)
}

export const articles: Article[] = [
  {
    id: '3',
    slug: 'sql-for-pm',
    title: 'PM에게 SQL이 필요한 순간',
    excerpt: 'SQLD를 준비하면서 정리한, PM이 SQL을 알아야 하는 이유와 자주 쓰는 쿼리 다섯 가지, 숫자를 믿기 전에 확인할 것들.',
    category: 'Data',
    date: '2026-12-11',
    readTime: '6분',
    tags: ['SQL', '데이터', 'SQLD', '지표', 'PM'],
    featured: true,
    thumbnail: '/images/articles/sql-for-pm.jpg',
    color: '#007A55',
    textColor: '#FFFFFF',
  },
  {
    id: '2',
    slug: 'what-makes-a-great-pm',
    title: '일 잘하는 PM은 뭐가 다를까?',
    excerpt: '일 잘하는 PM의 조건 다섯 가지를 내 부족한 점과 함께 짚어보고, 앞으로 어떻게 일할지 정리했다.',
    category: 'PM',
    date: '2026-12-11',
    readTime: '8분',
    tags: ['PM', '커뮤니케이션', '문서작성', '우선순위', '성과', '회고'],
    featured: true,
    thumbnail: '/images/articles/what-makes-a-great-pm.jpg',
    color: '#0048FF',
    textColor: '#FFFFFF',
  },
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
    coverImage: '',
    color: '#B31B1B',
  },
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}
export function getAllArticles(): Article[] { return articles }
export function getAllArticleSlugs() { return articles.map(a => ({ slug: a.slug })) }

