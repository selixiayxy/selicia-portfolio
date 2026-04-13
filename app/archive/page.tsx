import { archiveItems } from '@/data/archive'
import { assetPath } from '@/lib/assetPath'

export default function ArchivePage() {
  return (
    <div className="pt-12">
      <div className="grid grid-cols-6 auto-rows-[300px]" style={{ gap: '0.2em' }}>
        {archiveItems.map((item) => (
          <div
            key={item.id}
            className={`overflow-hidden ${item.colSpan} ${item.rowSpan}`}
          >
            <img
              src={assetPath(item.src)}
              alt={item.alt}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
