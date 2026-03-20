import { getAllProjects } from './data/projects-content'
import ProjectsListClient from './ProjectsListClient'

export default function ProjectPage() {
  const allProjects = getAllProjects()
  return <ProjectsListClient allProjects={allProjects} />
}
