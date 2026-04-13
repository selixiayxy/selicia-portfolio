// ─── Toggle hero between video and image ───────────────────────────────────
// Set USE_VIDEO to true  → plays /public/video/hero.mp4
// Set USE_VIDEO to false → shows /public/images/hero.jpg
import { assetPath } from '@/lib/assetPath'

const USE_VIDEO = false
// ───────────────────────────────────────────────────────────────────────────

export default function HeroMedia() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {USE_VIDEO ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={assetPath('/video/hero.mp4')} type="video/mp4" />
          {/* Fallback image if video fails to load */}
          <img
            src={assetPath('/images/hero.png')}
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </video>
      ) : (
        <img
          src={assetPath('/images/hero.png')}
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Optional overlay — remove or adjust as needed */}
      <div className="absolute inset-0 bg-black/10" />
    </div>
  )
}
