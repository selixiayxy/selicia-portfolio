import { Project } from '@/types'
import ProjectCard from './ProjectCard'

interface Props {
  projects: Project[]
}

export default function WorkGrid({ projects }: Props) {
  return (
    <section className="grid grid-cols-4 auto-rows-[350px]">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  )
}
