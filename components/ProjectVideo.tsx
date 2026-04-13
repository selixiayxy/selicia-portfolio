interface Props {
  src: string        // local path OR full YouTube / youtu.be URL
  title?: string
}

function getEmbedUrl(url: string): string | null {
  // YouTube — matches watch?v=, youtu.be/, or /embed/
  const ytPatterns = [
    /youtube\.com\/watch\?v=([^&]+)/,
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
  ]
  for (const pattern of ytPatterns) {
    const match = url.match(pattern)
    if (match) return `https://www.youtube.com/embed/${match[1]}?rel=0`
  }

  // Vimeo — matches vimeo.com/VIDEO_ID or player.vimeo.com/video/VIDEO_ID
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`

  return null
}

export default function ProjectVideo({ src, title = 'Project video' }: Props) {
  const embedUrl = getEmbedUrl(src)

  if (embedUrl) {
    return (
      <div className="w-full aspect-video">
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    )
  }

  // Local video file (mp4, webm, etc.)
  return (
    <div className="w-full aspect-video bg-black">
      <video
        className="w-full h-full object-cover"
        controls
        playsInline
        preload="metadata"
      >
        <source src={src} type={src.endsWith('.webm') ? 'video/webm' : 'video/mp4'} />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}
