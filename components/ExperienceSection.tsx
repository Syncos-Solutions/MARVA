'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

type ExperienceImage = {
  id: number
  alt: string
  src: string
}

const GALLERY_IMAGES: ExperienceImage[] = [
  {
    id: 1,
    alt: 'Golden sand dunes under blue sky',
    src: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&q=80',
  },
  {
    id: 2,
    alt: 'Desert rock formations pathway',
    src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200&q=80',
  },
  {
    id: 3,
    alt: 'Majestic desert cliffs in warm light',
    src: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1200&q=80',
  },
]

export default function ExperienceSection() {
  const [mounted, setMounted] = useState(false)
  const [hoveredImage, setHoveredImage] = useState<number | null>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="w-full bg-white py-12 md:py-20 lg:mt-[100px] lg:py-20">
      <div className="mx-auto   ">
        {/* Top Section: Label + Heading */}
        <div className="mb-8 md:mb-12 lg:mb-14">
          <div className="flex flex-col md:flex-row md:items-start md:gap-8 lg:gap-12">
            {/* Experience Label Pill */}
            <div className="mb-6 md:mb-0 md:pt-2">
              <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white border border-gray-200 shadow-sm">
                <span className="text-sm font-medium text-gray-700">
                  Experience
                </span>
              </div>
            </div>

            {/* Large Heading */}
            <div className="flex-1 max-w-4xl">
              <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-light text-gray-900 leading-[1.2] tracking-tight">
                With a love for nature and exploration, we create meaningful
                routes that inspire, connect, and stay forever in memory.
              </h2>
            </div>
          </div>
        </div>

        {/* Image Gallery Row */}
        <div className="mb-8 md:mb-10 lg:mb-12">
          {/* Desktop/Tablet: Grid of 3 */}
          <div className="hidden md:grid md:grid-cols-3 gap-4 lg:gap-6">
            {GALLERY_IMAGES.map((image, index) => (
              <GalleryCard
                key={image.id}
                image={image}
                index={index}
                mounted={mounted}
                isHovered={hoveredImage === image.id}
                onHover={() => setHoveredImage(image.id)}
                onLeave={() => setHoveredImage(null)}
              />
            ))}
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden -mx-4 px-4">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4">
              {GALLERY_IMAGES.map((image, index) => (
                <div key={image.id} className="flex-none w-[85vw] snap-center">
                  <GalleryCard
                    image={image}
                    index={index}
                    mounted={mounted}
                    isHovered={hoveredImage === image.id}
                    onHover={() => setHoveredImage(image.id)}
                    onLeave={() => setHoveredImage(null)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section: Description + CTA */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">
          {/* Left: Description Text */}
          <div className="flex-1 max-w-xl">
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              Would you like to explore more routes or customize this trip for
              your group?
            </p>
          </div>

          {/* Right: CTA Button */}
          <div className="flex md:justify-end">
            <button className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
              <span>See Our Gallery</span>
              <div className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

type GalleryCardProps = {
  image: ExperienceImage
  index: number
  mounted: boolean
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

function GalleryCard({
  image,
  index,
  mounted,
  isHovered,
  onHover,
  onLeave,
}: GalleryCardProps) {
  return (
    <div
      className={`group relative h-[220px] md:h-[200px] lg:h-[250px] rounded-3xl lg:rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 cursor-pointer ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {/* Image Layer - Only this blurs on hover */}
      <div className="h-[250px] absolute inset-0 transition-all duration-500 ease-out group-hover:blur-sm group-hover:scale-105 group-hover:brightness-90">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 85vw, 33vw"
          quality={85}
          priority={index === 0}
        />
      </div>

      {/* Optional subtle overlay on hover */}
      <div
        className={`absolute inset-0 bg-black/0 transition-all duration-300 pointer-events-none ${
          isHovered ? 'bg-black/5' : ''
        }`}
      />
    </div>
  )
}