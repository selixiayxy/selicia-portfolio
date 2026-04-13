'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Project } from '@/types'

interface Props {
  project: Project
}

export default function ProjectCard({ project }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <Link
      href={`/work/${project.slug}`}
      className={`relative overflow-hidden block bg-neutral-100 ${project.colSpan} ${project.rowSpan}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Thumbnail image */}
      <div className="w-full h-full min-h-[300px]">
        <img
          src={project.thumbnail}
          alt={project.title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            hovered ? 'scale-105' : 'scale-100'
          }`}
        />
      </div>

      {/* Hover overlay: title + tags */}
      <div
        className={`absolute inset-0 flex flex-col justify-end p-4 bg-black/50 transition-opacity duration-300 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <p className="text-white text-sm font-medium leading-snug">{project.title}</p>
        <div className="flex flex-wrap gap-1 mt-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-white border border-white/60 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
