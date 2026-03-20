import { getProject, getAllProjectIds } from '../data/projects-content'
import ProjectDetailClient from './ProjectDetailClient'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return getAllProjectIds()
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params
  const project = getProject(id)
  if (!project) notFound()

  return <ProjectDetailClient projectId={id} />
}
