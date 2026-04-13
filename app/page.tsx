import ProjectVideo from '@/components/ProjectVideo'
import Footer from '@/components/Footer'
import { projects } from '@/data/projects'
import { assetPath } from '@/lib/assetPath'

export default function WorkPage() {
  return (
    <div className="pt-12">
      {/* <HeroMedia /> — uncomment to show the hero section */}

      {projects.map((project) => (
        <article key={project.id}>
          {/* Text block */}
          <div className="px-20 pt-14 pb-10 flex flex-col gap-8">
            <h2 className="text-6xl font-medium leading-tight tracking-tight">
              {project.title} ({project.year})
            </h2>
            <div className="grid grid-cols-2 items-start">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-sm font-medium border border-[#6DFD7B] px-4 py-1.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm underline underline-offset-4 hover:opacity-70 transition-opacity w-fit"
                  >
                    {project.link}
                  </a>
                )}
              </div>
              <p className="text-lg leading-relaxed max-w-prose">
                {project.description}
              </p>
            </div>
          </div>

          {/* Media */}
          <div className="flex flex-col">
            {project.videos?.map((src, i) => (
              <ProjectVideo key={i} src={src} title={project.title} />
            ))}
            {project.images.map((src, i) => (
              <img
                key={i}
                src={assetPath(src)}
                alt={`${project.title} — ${i + 1}`}
                className="w-full object-cover"
              />
            ))}
          </div>
        </article>
      ))}
      <Footer />
    </div>
  )
}
