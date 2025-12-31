'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' }, 
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed top-3 sm:top-4 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <div
          className={`rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition ${
            scrolled ? 'bg-white shadow-lg' : 'bg-white/10 backdrop-blur-md'
          }`}
        >
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 relative bg-white rounded-full p-1">
              <Image
                src="/Bg_Logo.png"
                alt="Balgopal AgroVet"
                fill
                className="object-contain"
              />
            </div>
            <span
              className={`font-bold text-base sm:text-lg ${
                scrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              Balgopal AgroVet
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-8">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                className={`group relative font-medium transition ${
                  scrolled
                    ? 'text-gray-700 hover:text-blue-700'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}

                {/* UNDERLINE */}
                <span
                  className={`absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left ${
                    scrolled ? 'bg-blue-700' : 'bg-white'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className={`md:hidden text-xl ${
              scrolled ? 'text-gray-900' : 'text-white'
            }`}
          >
            ☰
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="md:hidden mt-3 rounded-2xl bg-white p-5 shadow-lg">
            {navLinks.map(link => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-gray-700 font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
