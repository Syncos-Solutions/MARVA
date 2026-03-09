'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Camera,
  MapPin,
  Mountain,
  Sun,
  Shield,
  Truck,
  Route,
} from 'lucide-react'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80',
  'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1920&q=80',
  'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1920&q=80',
  'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?w=1920&q=80',
  'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?w=1920&q=80',
]

const FEATURE_ICONS = [
  { icon: Camera, label: 'Photo' },
  { icon: Mountain, label: 'Landscape' },
  { icon: Sun, label: 'Weather' },
  { icon: MapPin, label: 'Location' },
]

const PILL_FEATURES = [
  { icon: Shield, label: 'Private Trips' },
  { icon: Truck, label: 'Transport Included' },
  { icon: Route, label: 'Custom Route' },
]

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className=" h-[60vh] min-h-[500px] sm:h-[70vh] sm:min-h-[600px] lg:h-[75vh] lg:min-h-[700px] xl:min-h-[830px] rounded-[22px] lg:rounded-[40px] overflow-hidden">
      {/* Image Slider with AnimatePresence */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{
            duration: 1.2,
            ease: [0.43, 0.13, 0.23, 0.96],
          }}
          className="absolute inset-0"
        >
          <Image
            src={HERO_IMAGES[currentIndex]}
            alt="Desert landscape"
            fill
            priority
            quality={90}
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-10 lg:p-16">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8 lg:gap-12">
          {/* Left Column: Heading & Feature Icons */}
          <div className="flex-1 max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-dm-sans text-white leading-[1.1] tracking-tight mb-3 sm:mb-4">
              Explore the Best
              <br />
              Natural Places
            </h1>

            <p className="text-white/90 text-sm sm:text-base mb-4 sm:mb-6 font-roboto">
              20+ Scenic Spots Included
            </p>

            {/* Glassmorphism Icon Pill */}
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
              {FEATURE_ICONS.map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Description & Pills */}
          <div className="flex-1 max-w-md">
            <p className="text-white/95 text-sm sm:text-base leading-relaxed font-roboto mb-4 sm:mb-6">
              We organize scenic tours, photo stops, and guided routes to the
              most beautiful natural spots, with clear schedules, and simple
              booking.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {PILL_FEATURES.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-roboto hover:bg-white/20 hover:scale-[1.02] transition-all cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/40 hover:bg-white/60 w-2'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}