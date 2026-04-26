export interface Project {
  id: string
  slug: string
  title: string
  description: string
  excerpt: string
  category: 'Product' | 'Web' | 'App' | 'Design'
  client?: string
  year: string
  duration: string
  team: string[]
  tags: string[]
  // images: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  thumbnail?: string   
  coverImage?: string   
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'smileme-emoji-creation-platform',
    title: 'SmileMe (이모티콘 제작 플랫폼)',
    description: '다날엔터테인먼트와의 협업으로 진행된 이모티콘 제작 및 판매 플랫폼',
    excerpt: '뷰티카메라 SDK와 AI 감정분석 기술을 활용한 차별화된 UX 구현, 사용자 전환율 22.1% 향상 및 클라이언트 MOU 체결 성공.',
    category: 'Product',
    client: '(주)다날엔터테인먼트',
    year: '2022 ~ 2024',
    duration: '12개월',
    team: ['Project Manager', 'iOS Developer', 'Android Developer', 'Backend Developer'],
    tags: ['Mobile', 'Admin', 'AI', 'UX', 'Jira', 'Figma'],
    featured: true,
    thumbnail: '/images/project/thumbnail_1.png',
    coverImage: '/images/project/cover_1.png',

  },
  {
    id: '2',
    slug: 'remaker-luxury-repair-marketplace',
    title: 'Remaker (명품 리폼/수선 중개 플랫폼)',
    description: '프리미엄 중고 명품 리폼 서비스와 전문 마스터를 연결하는 모바일 플랫폼',
    excerpt: '카카오 알림톡 API 연동을 통한 실시간 알림 시스템 구축, 사용자 재의뢰율 12.3% 향상.',
    category: 'App',
    client: '(주) 브릭메이트',
    year: '2023',
    duration: '8개월',
    team: ['Project Manager', 'iOS Developer', 'Android Developer'],
    tags: ['Mobile', 'Admin', 'Fintech', 'React Native', 'Kakao API'],
    // images: [],
    featured: true,
    thumbnail: '/images/project/thumbnail_2.png',
    coverImage: '/images/project/cover_2.png',
  },
  {
    id: '3',
    slug: 'mildang365-blood-sugar-management-platform',
    title: '밀당365 (혈당 관리 플랫폼)',
    description: '당뇨병 환자를 위한 혈당 관리 및 건강 정보 제공 모바일 앱',
    excerpt: '이벤트 참여율 6%에서 48%로 대폭 개선, Google Analytics 기반 MAU 1천 명 이상 달성.',
    category: 'App',
    client: '(주) 브릭메이트',
    year: '2023.02 ~ 2023.12',
    duration: '8개월',
    team: ['Project Manager', 'iOS Developer', 'Backend Developer'],
    tags: ['Mobile', 'Admin', 'Healthcare', 'Google Analytics', 'UX'],
    featured: false,
    thumbnail: '/images/project/thumbnail_3.png',
    coverImage: '/images/project/cover_3.png',
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}
export function getAllProjects(): Project[] { return projects }
export function getFeaturedProjects(): Project[] { return projects.filter(p => p.featured) }
export function getAllProjectSlugs() { return projects.map(p => ({ slug: p.slug })) }

export async function getProjectContent(id: string): Promise<string> {
  try {
    const res = await fetch(`/content/projects/project-${id}.md`)
    if (!res.ok) return ''
    return res.text()
  } catch { return '' }
}
