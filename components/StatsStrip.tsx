// components/StatsStrip.tsx
'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  value: string
  description: string
}

const stats: Stat[] = [
  {
    value: '98%',
    description: 'of members feel stronger and more energized in the first 2 months.',
  },
  {
    value: '100%',
    description: 'Trained professional coaches for guidance & support.',
  },
  {
    value: '150+',
    description: 'Exercices — HIIT, Strength, Yoga, Mobility, and more.',
  },
]

// Counter animation hook
function useCountAnimation(
  endValue: number,
  duration: number = 2000,
  isInView: boolean = false
) {
  const [count, setCount] = useState(0)
  const rafRef = useRef<number>()

  useEffect(() => {
    if (!isInView) {
      setCount(0)
      return
    }

    let startTime: number | null = null

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime

      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const currentCount = Math.floor(easeOut * endValue)

      setCount(currentCount)

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setCount(endValue)
      }
    }

    rafRef.current = requestAnimationFrame(animate)

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [endValue, duration, isInView])

  return count
}

// Individual stat card with counter
function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const [isInView, setIsInView] = useState(false)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Parse the numeric value and suffix from the stat value
  const parseValue = (value: string) => {
    const numericMatch = value.match(/\d+/)
    const number = numericMatch ? parseInt(numericMatch[0], 10) : 0
    const suffix = value.replace(/\d+/g, '')
    return { number, suffix }
  }

  const { number, suffix } = parseValue(stat.value)
  const animatedCount = useCountAnimation(number, 2000, isInView && hasAnimated)

  // Intersection Observer to detect when component is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsInView(true)
          setHasAnimated(true)
        }
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -10% 0px',
      }
    )

    const currentRef = ref.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [hasAnimated])

  return (
    <div ref={ref} className="relative">
      {/* Mobile divider (horizontal) */}
      {index !== 0 && (
        <div className="md:hidden h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent mb-8" />
      )}

      {/* Desktop divider (vertical) */}
      {index !== 0 && (
        <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-16 lg:h-20 w-px bg-gray-200" />
      )}

      <div className="text-center md:text-left md:px-6 lg:px-10">
        <div className="space-y-2.5 md:space-y-3">
          <div className="text-4xl sm:text-5xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 tracking-tight tabular-nums">
            {animatedCount}
            {suffix}
          </div>
          <p className="text-sm sm:text-base md:text-sm lg:text-base text-gray-600 leading-relaxed mx-auto md:mx-0 max-w-sm md:max-w-none">
            {stat.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function StatsStrip() {
  return (
    <section className="w-full bg-white py-12 sm:py-16 md:py-18 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}