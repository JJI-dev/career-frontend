import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { ComponentProps } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getProjectBySlug, getAllProjectSlugs } from '../data/projects-content'
import ProjectDetailClient from './ProjectDetailClient'
import { getShowcase } from '../showcase/showcase-data'
import { notFound } from 'next/navigation'
import './project-content.css'

export const revalidate = 0
export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return getAllProjectSlugs()
}

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}

  const title = project.title
  const description = project.firstImpression ?? project.excerpt
  const image = project.coverUrl ?? project.coverImage

  return {
    title,
    description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description,
      url: `/work/${project.slug}`,
      images: image ? [image] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  
  if (!project) notFound()

  // 쇼케이스(비주얼 · 모션)가 있는 프로젝트는 MDX 대신 쇼케이스로 렌더링
  const showcase = getShowcase(project.slug)
  if (showcase) {
    return (
      <ProjectDetailClient project={project} showcase={showcase} />
    )
  }

  let mdxContent = ''

  try {
    const contentDir = path.join(process.cwd(), 'content/work')
    const candidates = [
      `${project.slug}.mdx`,
      `${project.id}.mdx`,
      `project-${project.id}.mdx`,
    ]
    const filePath = candidates
      .map(name => path.join(contentDir, name))
      .find(candidate => fs.existsSync(candidate))

    if (!filePath) throw new Error('MDX content file not found')

    const file = fs.readFileSync(filePath, 'utf8')
    const { content } = matter(file)
    mdxContent = content
  } catch {
    mdxContent = '## 콘텐츠를 준비 중입니다.'
  }

  // ✨ Tailwind 환경이므로 기본 태그는 globals.css의 .content-prose가 알아서 처리합니다.
  // 여기서는 모달 작동을 위해 img 태그에만 클래스를 주입합니다.
  const components = {
    img: (props: ComponentProps<'img'>) => (
      <Image 
        src={typeof props.src === 'string' && props.src ? props.src : '/images/title.png'}
        className="zoomable-img cursor-zoom-in w-full rounded-lg my-8" 
        alt={props.alt || 'Project image'}
        width={1600}
        height={900}
        unoptimized
      />
    )
  }

  return (
    <ProjectDetailClient project={project}>
      <MDXRemote source={mdxContent} components={components} />
    </ProjectDetailClient>
  )
}
