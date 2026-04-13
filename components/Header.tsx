'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Work', href: '/' },
  { label: 'Zine', href: '/zine' },
  { label: 'Archive', href: '/archive' },
]

export default function Header() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3 bg-[#D58CFF]">
      <Link href="/" className="text-[#aaff00] font-semibold text-lg tracking-tight leading-none">
        Selicia Yao
      </Link>
      <nav className="flex items-center gap-8">
        {navLinks.map(({ label, href }) => {
          const isActive =
            href === '/'
              ? pathname === '/' || pathname.startsWith('/work')
              : pathname.startsWith(href)
          return (
            <Link
              key={label}
              href={href}
              className={`text-[#aaff00] text-sm tracking-wide transition-opacity hover:opacity-70 ${
                isActive ? 'underline underline-offset-4' : ''
              }`}
            >
              {label}
            </Link>
          )
        })}
      </nav>
    </header>
  )
}
