import ProjectVideo from '@/components/ProjectVideo'
import { projects } from '@/data/projects'

export default function WorkPage() {
  return (
    <>
      {/* <HeroMedia /> — uncomment to show the hero section */}

      {/* Project list — scrolls vertically through all projects */}
      <div>
        {projects.map((project) => (
          <article key={project.id}>
            {/* Info row */}
            <div className="grid grid-cols-2 px-8 pt-24 pb-12">
              {/* Left — title, then tags below */}
              <div className="flex flex-col gap-6">
                <h2 className="text-4xl font-medium leading-tight tracking-tight">
                  {project.title} ({project.year})
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-sm font-medium border border-black px-4 py-1.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right — description, aligned to sit beside the tags */}
              <div className="flex items-end pb-1">
                <p className="text-lg leading-relaxed text-black max-w-prose">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Video (if present) then images — full width, stacked */}
            <div className="flex flex-col">
              {project.video && (
                <ProjectVideo src={project.video} title={project.title} />
              )}
              {project.images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${project.title} — ${i + 1}`}
                  className="w-full object-cover"
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
