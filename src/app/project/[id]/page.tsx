import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getProject, getAllProjectIds } from '../data/projects-content'
import ProjectDetailClient from './ProjectDetailClient'
import { notFound } from 'next/navigation'
import './project-content.css'

export function generateStaticParams() {
  return getAllProjectIds()
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProject(id)
  
  if (!project) notFound()

  const filePath = path.join(process.cwd(), 'content/projects', `project-${id}.mdx`)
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