// components/GymGallerySection.tsx
'use client'

import React, { useState } from 'react'
import Image from 'next/image'

interface GalleryImage {
  id: number
  src: string
  alt: string
  span: 'single' | 'wide' | 'tall' | 'large'
}

interface GalleryVideo {
  id: number
  src: string
  poster: string
  title: string
  duration: string
  category: string
  featured?: boolean
}

// Note: Add 'images.unsplash.com' and 'images.pexels.com' to next.config.js remotePatterns
const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/a.jpeg',
    alt: '',
    span: 'large',
  },
  {
    id: 2,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/f.jpeg',
    alt: '',
    span: 'tall',
  },
  {
    id: 3,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/112.jpg',
    alt: '',
    span: 'single',
  },
  {
    id: 4,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/113.jpg',
    alt: '',
    span: 'single',
  },
  {
    id: 5,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/d.jpeg',
    alt: '',
    span: 'wide',
  },
  {
    id: 6,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/17.jpg',
    alt: '',
    span: 'single',
  },
  {
    id: 7,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/c.jpeg',
    alt: '',
    span: 'tall',
  },
]

const galleryVideos: GalleryVideo[] = [
  {
    id: 1,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/video1.mp4',
    poster: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/photo-1534438327276-14e5300c3a48.avif',
    title: 'Full Body Strength Training ',
    duration: '',
    category: 'Strength Training',
    featured: true,
  },
  {
    id: 2,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/video2.mp4',
    poster: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/blog4.avif',
    title: 'High Intensity Interval Training',
    duration: '',
    category: 'HIIT',
  },
  {
    id: 3,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/video3.mp4',
    poster: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/blog1.avif',
    title: 'Mobility & Flexibility Flow',
    duration: '',
    category: 'Mobility',
  },
  {
    id: 4,
    src: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/video4.mp4',
    poster: 'https://weyyixxjec8dwci9.public.blob.vercel-storage.com/blog7.avif',
    title: 'Community Training',
    duration: '',
    category: 'Strength Training',
  },
]

export default function GymGallerySection() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null)

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* IMAGE GALLERY SECTION */}
        <div>
          {/* Top Text Row */}
          <div className="mb-8 lg:mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-6 lg:gap-16 items-end">
              
              {/* Left - Label & Heading */}
              <div>
                <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
                  <div className="h-px w-8 sm:w-12 bg-[#FF6A2A]"></div>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold">
                    GYM GALLERY
                  </p>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                  Where Strength
                  <span className="block mt-1">Meets Style</span>
                </h2>
              </div>

              {/* Right - Description */}
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                  Explore our world-class facilities designed to inspire your fitness journey.
                </p>
              </div>
            </div>
          </div>

          {/* Bento Grid Layout - Responsive */}
          <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 auto-rows-[140px] sm:auto-rows-[180px] lg:auto-rows-[200px]">
            
            {/* Image 1 - Large Feature (ID: 1) */}
            <div className="col-span-4 row-span-2 md:col-span-4 md:row-span-2 lg:col-span-6 lg:row-span-2 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[0].src}
                alt={galleryImages[0].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-120"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-4 sm:p-5 lg:p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-sm sm:text-base font-medium">{galleryImages[0].alt}</p>
              </div>
            </div>

            {/* Image 2 - Tall (ID: 2) */}
            <div className="col-span-2 row-span-2 md:col-span-2 md:row-span-2 lg:col-span-3 lg:row-span-2 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[1].src}
                alt={galleryImages[1].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-3 sm:p-4 lg:p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-xs sm:text-sm font-medium">{galleryImages[1].alt}</p>
              </div>
            </div>

            {/* Image 3 - Single (ID: 3) */}
            <div className="col-span-2 row-span-1 md:col-span-2 md:row-span-1 lg:col-span-3 lg:row-span-1 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[2].src}
                alt={galleryImages[2].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-3 sm:p-4 lg:p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-xs sm:text-sm font-medium">{galleryImages[2].alt}</p>
              </div>
            </div>

            {/* Image 4 - Single (ID: 4) */}
            <div className="col-span-2 row-span-1 md:col-span-2 md:row-span-1 lg:col-span-3 lg:row-span-1 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[3].src}
                alt={galleryImages[3].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-3 sm:p-4 lg:p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-xs sm:text-sm font-medium">{galleryImages[3].alt}</p>
              </div>
            </div>

            {/* Image 5 - Wide (ID: 5) */}
            <div className="col-span-4 row-span-1 md:col-span-4 md:row-span-1 lg:col-span-6 lg:row-span-1 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[4].src}
                alt={galleryImages[4].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-4 sm:p-5 lg:p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-sm sm:text-base font-medium">{galleryImages[4].alt}</p>
              </div>
            </div>

            {/* Image 6 - Single (ID: 6) */}
            <div className="col-span-2 row-span-1 md:col-span-2 md:row-span-1 lg:col-span-3 lg:row-span-1 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[5].src}
                alt={galleryImages[5].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-3 sm:p-4 lg:p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-xs sm:text-sm font-medium">{galleryImages[5].alt}</p>
              </div>
            </div>

            {/* Image 7 - Tall (ID: 7) */}
            <div className="col-span-2 row-span-1 md:col-span-2 md:row-span-1 lg:col-span-3 lg:row-span-1 group relative overflow-hidden rounded-sm lg:rounded-md shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer">
              <Image
                src={galleryImages[6].src}
                alt={galleryImages[6].alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 25vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex items-end p-3 sm:p-4 lg:p-5 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                <p className="text-white text-xs sm:text-sm font-medium">{galleryImages[6].alt}</p>
              </div>
            </div>

          </div>
        </div>

        {/* VIDEO GALLERY SECTION - FEATURED LAYOUT */}
        <div className="mt-16 sm:mt-20 lg:mt-24">
          
          {/* Video Section Header */}
          <div className="mb-8 sm:mb-10 lg:mb-14 text-center">
            <div className="inline-flex items-center gap-2 mb-3 sm:mb-4">
              <div className="h-px w-8 sm:w-12 bg-[#FF6A2A]"></div>
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gray-500 font-semibold">
                VIDEO LIBRARY
              </p>
              <div className="h-px w-8 sm:w-12 bg-[#FF6A2A]"></div>
            </div>
            
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">
              Experience OXYGEN in Action
            </h3>
            
            <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto px-4">
              From intense training sessions to community wellness events see what makes our gym family special.
            </p>
          </div>

          {/* Featured Video Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            
            {/* Large Featured Video (Left) */}
            {galleryVideos.filter(v => v.featured).map((video) => (
              <div
                key={video.id}
                className="lg:col-span-2 group relative overflow-hidden rounded-2xl lg:rounded-3xl shadow-xl lg:shadow-2xl bg-black transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
              >
                {/* Video Container */}
                <div className="relative aspect-video lg:aspect-[16/10]">
                  {activeVideo === video.id ? (
                    <video
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      poster={video.poster}
                      aria-label={video.title}
                    >
                      <source src={video.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    <>
                      <Image
                        src={video.poster}
                        alt={video.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 66vw"
                      />
                      
                      {/* Play Button Overlay */}
                      <button
                        onClick={() => setActiveVideo(video.id)}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors"
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF6A2A] group-hover:text-white">
                          <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 ml-0.5 sm:ml-1" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </button>
                    </>
                  )}
                </div>

                {/* Video Info Overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 sm:p-6 lg:p-8">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <span className="inline-flex items-center px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#FF6A2A] text-white text-[10px] sm:text-xs font-semibold uppercase tracking-wide">
                      {video.category}
                    </span>
                    <span className="text-white/80 text-xs sm:text-sm font-medium">
                      {video.duration}
                    </span>
                  </div>
                  <h4 className="text-white text-base sm:text-xl lg:text-2xl xl:text-3xl font-bold leading-tight">
                    {video.title}
                  </h4>
                </div>
              </div>
            ))}

            {/* Smaller Videos (Right Column) */}
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              {galleryVideos.filter(v => !v.featured).map((video) => (
                <div
                  key={video.id}
                  className="group relative overflow-hidden rounded-xl lg:rounded-2xl shadow-lg bg-black transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
                >
                  {/* Video Container */}
                  <div className="relative aspect-video">
                    {activeVideo === video.id ? (
                      <video
                        className="w-full h-full object-cover"
                        controls
                        autoPlay
                        poster={video.poster}
                        aria-label={video.title}
                      >
                        <source src={video.src} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                    ) : (
                      <>
                        <Image
                          src={video.poster}
                          alt={video.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        
                        {/* Play Button Overlay */}
                        <button
                          onClick={() => setActiveVideo(video.id)}
                          className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors"
                        >
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[#FF6A2A] group-hover:text-white">
                            <svg className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </button>
                      </>
                    )}
                  </div>

                  {/* Video Info Overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded bg-white/20 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium uppercase tracking-wide">
                        {video.category}
                      </span>
                      <span className="text-white/90 text-[10px] sm:text-xs font-medium">
                        {video.duration}
                      </span>
                    </div>
                    <h5 className="text-white text-xs sm:text-sm lg:text-base font-semibold leading-tight line-clamp-2">
                      {video.title}
                    </h5>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}