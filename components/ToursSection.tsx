'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

type Tour = {
  id: number
  title: string
  price: string
  imageUrl: string
}

const TOURS: Tour[] = [
  {
    id: 1,
    title: 'Desert Journey',
    price: '$49 / per person',
    imageUrl: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80',
  },
  {
    id: 2,
    title: 'Sunset Ride',
    price: '$65 / per person',
    imageUrl: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80',
  },
  {
    id: 3,
    title: 'Scenic Hike Trail',
    price: '$39 / per person',
    imageUrl: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80',
  },
  {
    id: 4,
    title: 'Golden Evening',
    price: '$55 / per person',
    imageUrl: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=800&q=80',
  },
]

export default function ToursSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="w-full bg-white md:pt-[280px] pt-[240px] lg:py-[30px]">
      <div className="mx-auto  ">
        {/* Top Row: Label, Heading, CTA */}
        <div className="mb-8 md:mb-12 lg:mb-16">
          {/* Mobile: Stack everything */}
          <div className="flex flex-col gap-6 md:gap-8">
            {/* Label Pill */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm w-fit">
              <span className="text-sm font-medium text-gray-700">
                Our Tours
              </span>
            </div>

            {/* Desktop: Heading + CTA in row, Mobile: Stack */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 lg:gap-8">
              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-gray-900 leading-[1.1] tracking-tight max-w-2xl">
                Find your perfect
                <br />
                desert experience
              </h2>

              {/* CTA Button */}
              <div className="flex lg:pt-2">
                <button className="group inline-flex items-center gap-2.5 px-5 py-3 md:px-6 md:py-3.5 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                  <span>See All Tours</span>
                  <div className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {TOURS.map((tour, index) => (
            <TourCard
              key={tour.id}
              tour={tour}
              index={index}
              isHovered={hoveredCard === tour.id}
              onHover={() => setHoveredCard(tour.id)}
              onLeave={() => setHoveredCard(null)}
              mounted={mounted}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

type TourCardProps = {
  tour: Tour
  index: number
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
  mounted: boolean
}

function TourCard({ tour, index, isHovered, onHover, onLeave, mounted }: TourCardProps) {
  return (
    <div
      className={`group relative h-[380px] sm:h-[420px] lg:h-[460px] rounded-3xl lg:rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 cursor-pointer ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        transitionDelay: `${index * 100}ms`,
      }}
    >
      {/* Image Layer */}
      <div className="absolute inset-0 transition-all duration-500 ease-out group-hover:blur-sm group-hover:scale-105 group-hover:brightness-75">
        <Image
          src={tour.imageUrl}
          alt={tour.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          quality={85}
          priority={index < 2}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      {/* Content Layer (stays sharp on hover) */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5 lg:p-6">
        {/* Top Right: Arrow Button */}
        <div className="flex justify-end">
          <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full bg-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
            <ArrowUpRight
              className="w-4 h-4 sm:w-5 sm:h-5 text-black"
              strokeWidth={2.5}
            />
          </div>
        </div>

        {/* Bottom Left: Title & Price */}
        <div className="space-y-1.5 sm:space-y-2">
          <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-white tracking-tight drop-shadow-lg">
            {tour.title}
          </h3>
          <p className="text-sm sm:text-base text-white/90 font-medium drop-shadow-md">
            {tour.price}
          </p>
        </div>
      </div>

      {/* Hover State Indicator (optional subtle border) */}
      <div
        className={`absolute inset-0 rounded-3xl lg:rounded-[32px] border-2 transition-all duration-300 pointer-events-none ${
          isHovered ? 'border-white/20' : 'border-white/0'
        }`}
      />
    </div>
  )
}