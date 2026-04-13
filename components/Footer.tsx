export default function Footer() {
  return (
    <footer className="bg-black text-[#6DFD7B] ] mx-8 mb-8 mt-24 px-16 py-20 flex flex-col gap-12">

      {/* Top row — name left, roles right */}
      <div className="flex items-end justify-between">
        <h2 className="text-[10rem] font-bold leading-none tracking-tight">
          Selicia Yao
        </h2>
        <div className="text-right text-2xl font-semibold leading-relaxed pb-4">
          <p>Digital Designer</p>
          <p>Creative Technologist</p>
          <p>Multimedia Artist</p>
        </div>
      </div>

      {/* Bio */}
      <div className="text-base leading-relaxed max-w-5xl flex flex-col gap-3">
        <p>My multidisciplinary practice spans moving image, fiction writing, VR games, and interactive installations, exploring the intersections of art, technology, and embodied experience.</p>
        <p>With a background in Computational Arts, she investigates the porous boundaries between virtuality and reality, examining how bodies—especially female and post-human forms—interact with systems of power, mythology, and code.</p>
      </div>

      {/* Links */}
      <div className="flex items-center gap-16 text-sm text-[#D58CFF]">
        <span>
          Email:{' '}
          <a
            href="mailto:seliciayxy@gmail.com"
            className="hover:underline underline-offset-4 transition-all"
          >
            seliciayxy@gmail.com
          </a>
        </span>
        <a
          href="https://vimeo.com/user118801167"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4 transition-all"
        >
          Vimeo
        </a>
        <a
          href="https://www.instagram.com/seliciakuyuu"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline underline-offset-4 transition-all"
        >
          Instagram
        </a>
      </div>

    </footer>
  )
}
