'use client'

import { useState } from 'react'
import Image from 'next/image'
import {
  ArrowUpRight,
  MapPin,
  Shield,
  Clock,
  Star,
} from 'lucide-react'

type Testimonial = {
  id: number
  name: string
  role: string
  quote: string
  avatarUrl: string
  rating: number
}

type Stat = {
  icon: React.ReactNode
  text: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Sunset Canyon Tour • Feb 2025',
    quote:
      'An unforgettable journey through breathtaking landscapes. The guides were knowledgeable and made us feel safe throughout.',
    avatarUrl: 'https://i.pravatar.cc/150?img=1',
    rating: 5,
  },
  {
    id: 2,
    name: 'James T.',
    role: 'Desert Sky Tour • Jan 2025',
    quote:
      'Five stars isn\'t enough! The attention to detail and the stunning locations exceeded all our expectations.',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
  },
  {
    id: 3,
    name: 'Layla K.',
    role: 'Golden Dunes Experience • Mar 2025',
    quote:
      'Professional, organized, and absolutely magical. We saw places we never knew existed. Highly recommend!',
    avatarUrl: 'https://i.pravatar.cc/150?img=5',
    rating: 5,
  },
  {
    id: 4,
    name: 'Omar R.',
    role: 'Ancient Trails Tour • Dec 2024',
    quote:
      'The perfect blend of adventure and relaxation. Our guide shared amazing stories and local insights.',
    avatarUrl: 'https://i.pravatar.cc/150?img=13',
    rating: 5,
  },
  {
    id: 5,
    name: 'Emma L.',
    role: 'Rock Valley Journey • Feb 2025',
    quote:
      'Worth every penny. The scenery was stunning and the experience was seamlessly organized from start to finish.',
    avatarUrl: 'https://i.pravatar.cc/150?img=9',
    rating: 5,
  },
]

const STATS: Stat[] = [
  {
    icon: <MapPin className="w-4 h-4" strokeWidth={2} />,
    text: '56+ guided tours delivered',
  },
  {
    icon: <Shield className="w-4 h-4" strokeWidth={2} />,
    text: '100% safe routes with certified local guides',
  },
  {
    icon: <Clock className="w-4 h-4" strokeWidth={2} />,
    text: '5+ years of desert experience',
  },
]

export default function TestimonialSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS]

  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20">
      <div className="mx-auto  ">
        {/* Top: Label + Heading */}
        <div className="mb-8 md:mb-10 lg:mb-12">
          {/* Label Pill */}
          <div className="inline-flex items-center px-5 py-2.5 rounded-full bg-white border border-gray-200 shadow-sm mb-5">
            <span className="text-sm font-medium text-gray-700">
              Testimonials
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-light text-gray-900 leading-[1.2] tracking-tight max-w-3xl">
            What travelers say about our tours
          </h2>
        </div>

        {/* Main 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {/* Left: Stats Card - Order 2 on mobile, 1 on desktop */}
          <div className="md:col-span-4 order-2 md:order-1">
            <StatsCard />
          </div>

          {/* Center: Hero Testimonial Image - Order 1 on mobile, 2 on desktop */}
          <div className="md:col-span-5 order-1 md:order-2">
            <HeroTestimonialCard />
          </div>

          {/* Right: Auto-scrolling Testimonials - Order 3 on both */}
          <div className="md:col-span-3 order-3">
            <ScrollingTestimonials
              testimonials={duplicatedTestimonials}
              hoveredCard={hoveredCard}
              setHoveredCard={setHoveredCard}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// Stats Card Component
function StatsCard() {
  return (
    <div className="h-full bg-white rounded-3xl lg:rounded-[28px] border border-gray-200 shadow-lg p-5 lg:p-6 flex flex-col min-h-[400px] md:min-h-[420px]">
      {/* Rating */}
      <div className="mb-5">
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-4xl lg:text-5xl font-light text-gray-900">
            4.9
          </span>
          <span className="text-xl text-gray-500">/5</span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          Based on 280+ verified traveler reviews
        </p>
      </div>

      {/* Stats List */}
      <div className="flex-1 space-y-3 mb-6">
        {STATS.map((stat, index) => (
          <div key={index} className="flex items-start gap-2.5">
            <div className="w-4 h-4 flex items-center justify-center text-gray-700 mt-0.5 flex-shrink-0">
              {stat.icon}
            </div>
            <p className="text-xs lg:text-sm text-gray-700 leading-relaxed">
              {stat.text}
            </p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="pt-5 border-t border-gray-200 mt-auto">
        <p className="text-xs text-gray-600 mb-0.5">
          Ready to plan your own journey?
        </p>
        <p className="text-xs font-medium text-gray-900 mb-3">
          Let's get started!
        </p>

        <button className="group w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full bg-black text-white text-xs font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
          <span>Plan your trip</span>
          <div className="w-4 h-4 flex items-center justify-center rounded-full bg-white/20 group-hover:bg-white/30 transition-colors">
            <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />
          </div>
        </button>
      </div>
    </div>
  )
}

// Hero Testimonial Card Component
function HeroTestimonialCard() {
  return (
    <div className="group relative h-[350px] md:h-[420px] rounded-3xl lg:rounded-[28px] overflow-hidden shadow-xl">
      {/* Image Layer with Hover Animation */}
      <div className="absolute inset-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:brightness-95">
        <Image
          src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1200&q=85"
          alt="Desert traveler enjoying the view"
          fill
          className="object-cover animate-subtle-zoom"
          sizes="(max-width: 768px) 100vw, 42vw"
          quality={85}
          priority
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

      {/* Quote Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 lg:p-6">
        <blockquote className="space-y-2">
          <p className="text-base md:text-lg lg:text-xl font-light text-white leading-relaxed drop-shadow-lg">
            "We expected sand and silence — we found peace, stars, and people
            who love what they do."
          </p>
          <footer className="text-xs md:text-sm text-white/90 font-medium drop-shadow-md">
            — Amir, Desert Sky tour, March 2025
          </footer>
        </blockquote>
      </div>
    </div>
  )
}

// Scrolling Testimonials Component
type ScrollingTestimonialsProps = {
  testimonials: Testimonial[]
  hoveredCard: number | null
  setHoveredCard: (id: number | null) => void
}

function ScrollingTestimonials({
  testimonials,
  hoveredCard,
  setHoveredCard,
}: ScrollingTestimonialsProps) {
  return (
    <div className="relative h-[350px] md:h-[420px] overflow-hidden rounded-2xl">
      {/* Gradient fade at top and bottom */}
      <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

      {/* Scrolling Container */}
      <div className="animate-scroll space-y-3">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={`${testimonial.id}-${index}`}
            testimonial={testimonial}
            isHovered={hoveredCard === testimonial.id}
            onHover={() => setHoveredCard(testimonial.id)}
            onLeave={() => setHoveredCard(null)}
          />
        ))}
      </div>
    </div>
  )
}

// Individual Testimonial Card
type TestimonialCardProps = {
  testimonial: Testimonial
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
}

function TestimonialCard({
  testimonial,
  isHovered,
  onHover,
  onLeave,
}: TestimonialCardProps) {
  return (
    <div
      className={`bg-neutral-50 rounded-xl lg:rounded-2xl p-4 shadow-md transition-all duration-300 cursor-default ${
        isHovered ? '-translate-y-1 shadow-lg' : ''
      }`}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
    >
      {/* Header: Avatar + Name */}
      <div className="flex items-center gap-2.5 mb-2.5">
        <div className="relative w-9 h-9 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={testimonial.avatarUrl}
            alt={testimonial.name}
            fill
            className="object-cover"
            sizes="36px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-xs text-gray-900 truncate">
            {testimonial.name}
          </p>
          <p className="text-[10px] text-gray-500 truncate leading-tight">
            {testimonial.role}
          </p>
        </div>
      </div>

      {/* Rating Stars */}
      <div className="flex items-center gap-0.5 mb-2.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < testimonial.rating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-300 text-gray-300'
            }`}
            strokeWidth={0}
          />
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-xs text-gray-700 leading-relaxed line-clamp-3">
        "{testimonial.quote}"
      </blockquote>
    </div>
  )
}