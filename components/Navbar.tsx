'use client'

import { Compass, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between h-16 sm:h-20 mb-4 sm:mb-6 px-4 sm:px-6 lg:px-8 -mx-4 sm:-mx-6 lg:-mx-8 backdrop-blur-xl bg-transparent border border-gray-200/50">
      {/* Left: Brand */}
      <div className="flex items-center gap-2">
        <Compass className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" strokeWidth={2} />
        <span className="text-lg sm:text-xl font-extrabold text-gray-900">Marwa</span>
      </div>

      {/* Center: Location - Hidden on mobile */}
      <div className="hidden md:flex items-center gap-2 text-sm absolute left-1/2 transform -translate-x-1/2">
        <span className="text-gray-500">Based in:</span>
        <span className="text-gray-900 font-dm-sans underline decoration-gray-400 underline-offset-4">
          SRI LANKA
        </span>
      </div>

      {/* Right: Nav Links - Desktop */}
      <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
        {['Tours', 'About', 'Blog', 'Gallery'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-sm font-roboto text-gray-700 hover:text-gray-900 transition-colors hover:underline underline-offset-4 decoration-gray-400"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden p-2 text-gray-700 hover:text-gray-900"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? (
          <X className="w-6 h-6" strokeWidth={2} />
        ) : (
          <Menu className="w-6 h-6" strokeWidth={2} />
        )}
      </button>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 md:hidden backdrop-blur-lg bg-white/90 border border-gray-200/50 rounded-2xl shadow-lg overflow-hidden z-50">
          <div className="flex flex-col p-4 space-y-3">
            {['Tours', 'About', 'Blog', 'Gallery'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors py-2 px-3 hover:bg-gray-100/50 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-200/50 flex items-center justify-center gap-2 text-sm">
              <span className="text-gray-500">Based in:</span>
              <span className="text-gray-900 font-dm-sans underline decoration-gray-400 underline-offset-4">
                SRI LANKA
              </span>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}