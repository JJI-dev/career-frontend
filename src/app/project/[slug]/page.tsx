import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getProjectBySlug, getAllProjectSlugs } from '../data/projects-content'
import ProjectDetailClient from './ProjectDetailClient'
import { notFound } from 'next/navigation'
import './project-content.css'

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

  return {
    title: project.title,
    description: project.excerpt,
    alternates: { canonical: `/project/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.excerpt,
      url: `/project/${project.slug}`,
      images: project.coverImage ? [project.coverImage] : undefined,
    },
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  
  if (!project) notFound()

  const filePath = path.join(process.cwd(), 'content/projects', `project-${project.id}.mdx`)
  let mdxContent = ''

  try {
    const file = fs.readFileSync(filePath, 'utf8')
    const { content } = matter(file)
    mdxContent = content
  } catch (e) {
    mdxContent = '## 콘텐츠를 준비 중입니다.'
  }

  // ✨ Tailwind 환경이므로 기본 태그는 globals.css의 .content-prose가 알아서 처리합니다.
  // 여기서는 모달 작동을 위해 img 태그에만 클래스를 주입합니다.
  const components = {
    img: (props: any) => (
      <img 
        {...props} 
        className="zoomable-img cursor-zoom-in w-full rounded-lg my-8" 
        alt={props.alt || 'Project image'}
      />
    )
  }

  return (
    <ProjectDetailClient project={project}>
      <MDXRemote source={mdxContent} components={components} />
    </ProjectDetailClient>
  )
}
