import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProjectVideo from '@/components/ProjectVideo'
import { assetPath } from '@/lib/assetPath'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <div className="pt-12">
      {/* Project info header */}
      <div className="grid grid-cols-2 gap-12 px-8 py-12 max-w-screen-xl mx-auto">
        {/* Left — title + year */}
        <div>
          <h1 className="text-2xl font-medium leading-snug">
            {project.title}{' '}
            <span className="opacity-60">({project.year})</span>
          </h1>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs border border-[#6DFD7B] px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right — description */}
        <div>
          <p className="text-sm leading-relaxed opacity-80 max-w-prose">
            {project.description}
          </p>
        </div>
      </div>

      {/* Videos (if present) then images — full width */}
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

      {/* Back link */}
      <div className="px-8 py-12">
        <Link href="/" className="text-sm opacity-50 hover:opacity-100 transition-opacity underline underline-offset-4">
          ← Back to Work
        </Link>
      </div>
    </div>
  )
}
