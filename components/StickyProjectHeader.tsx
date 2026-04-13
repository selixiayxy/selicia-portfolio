'use client'

import { useEffect, useRef, useState } from 'react'
import { Project } from '@/types'

interface Props {
  project: Project
  zIndex: number
}

export default function StickyProjectHeader({ project, zIndex }: Props) {
  const sentinelRef = useRef<HTMLDivElement>(null)
  const [isStuck, setIsStuck] = useState(false)

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel) return

    // When the sentinel scrolls behind the main header (48px), the sticky header is "stuck"
    const observer = new IntersectionObserver(
      ([entry]) => setIsStuck(!entry.isIntersecting),
      { rootMargin: '-49px 0px 0px 0px', threshold: 0 }
    )
    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* 1px sentinel placed at the natural top of each article */}
      <div ref={sentinelRef} className="h-px" />

      <div
        className="sticky bg-black px-20 flex flex-col transition-all duration-300"
        style={{ top: '48px', zIndex }}
      >
        {/* Title — shrinks when stuck */}
        <h2
          className={`font-medium leading-tight tracking-tight transition-all duration-300 ${
            isStuck ? 'text-xl py-4' : 'text-6xl pt-14 pb-8'
          }`}
        >
          {project.title} ({project.year})
        </h2>

        {/* Tags + description — hidden when stuck */}
        <div
          className={`grid grid-cols-2 items-start overflow-hidden transition-all duration-300 ${
            isStuck ? 'max-h-0 opacity-0 pb-0' : 'max-h-96 opacity-100 pb-10'
          }`}
        >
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
          <p className="text-lg leading-relaxed max-w-prose">
            {project.description}
          </p>
        </div>
      </div>
    </>
  )
}
