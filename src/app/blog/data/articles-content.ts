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
    id: '5',
    slug: 'native-cross-hybrid-app',
    title: '네이티브 · 크로스플랫폼 · 하이브리드 앱 차이 한눈에 비교',
    excerpt: '면접에서 반대로 말했던 네이티브와 크로스플랫폼. 세 가지 앱 개발 방식의 차이와 선택 기준, 기획자가 확인해야 할 것들을 정리했다.',
    category: 'PM',
    date: '2026-12-17',
    readTime: '6분',
    tags: ['앱', '네이티브', '크로스플랫폼', '하이브리드', '웹뷰', 'PM'],
    featured: true,
    thumbnail: '/images/articles/native-cross-hybrid-app.jpg',
    color: '#3D2BBF',
    textColor: '#FFFFFF',
  },
  { id: '4', slug: 'ai-prompt-planning', title: 'AI 프롬프트는 어떻게 써야할까? - 기획편', excerpt: '프롬프트를 잘 쓰기 위한 기본 원칙을 정리합니다.', category: 'PM', date: '2026-11-20', readTime: '3분', tags: ['AI', '프롬프트'], featured: false, thumbnail: '', color: '#B31B1B' },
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
]

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(a => a.slug === slug)
}
export function getAllArticles(): Article[] { return articles }
export function getAllArticleSlugs() { return articles.map(a => ({ slug: a.slug })) }

