import { getAllProjects } from './data/projects-content'
import ProjectsListClient from './ProjectsListClient'

export const metadata = { title: 'Work' }

export const revalidate = 0
export const dynamic = 'force-dynamic'

export default function ProjectPage() {
  const allProjects = getAllProjects()
  return <ProjectsListClient allProjects={allProjects} />
}
