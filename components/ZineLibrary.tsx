'use client'

import { useState } from 'react'
import { Zine } from '@/types'

interface Props {
  zines: Zine[]
}

export default function ZineLibrary({ zines }: Props) {
  const [activeId, setActiveId] = useState(zines[0]?.id ?? '')
  const activeZine = zines.find((z) => z.id === activeId)

  return (
    <div className="flex h-[calc(100vh-48px)] mt-12">
      {/* Left panel — zine list */}
      <aside className="w-72 shrink-0 px-8 py-10 flex flex-col gap-2 border-r border-neutral-200">
        <h2 className="text-sm font-medium text-neutral-400 mb-6 uppercase tracking-widest">
          Selicia's ZINE Library
        </h2>
        <ul className="flex flex-col gap-1">
          {zines.map((zine) => (
            <li key={zine.id}>
              <button
                onClick={() => setActiveId(zine.id)}
                className={`text-left text-base transition-colors ${
                  activeId === zine.id
                    ? 'underline underline-offset-4 text-black'
                    : 'text-neutral-500 hover:text-black'
                }`}
              >
                {zine.title}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Right panel — selected zine images */}
      <main className="flex-1 overflow-y-auto px-8 py-10">
        {activeZine && (
          <div className="flex flex-col gap-8">
            {activeZine.images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${activeZine.title} — image ${i + 1}`}
                className="w-full max-w-4xl object-cover"
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
