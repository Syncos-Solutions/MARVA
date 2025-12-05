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
  const countRef = useRef(0)
  const startTimeRef = useRef<number | null>(null)

  useEffect(() => {
    if (!isInView) {
      setCount(0)
      countRef.current = 0
      startTimeRef.current = null
      return
    }

    const animate = (currentTime: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = currentTime
      }

      const elapsed = currentTime - startTimeRef.current
      const progress = Math.min(elapsed / duration, 1)

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      const currentCount = Math.floor(easeOut * endValue)

      countRef.current = currentCount
      setCount(currentCount)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setCount(endValue)
      }
    }

    requestAnimationFrame(animate)
  }, [endValue, duration, isInView])

  return count
}

// Individual stat card with counter
function StatCard({ stat }: { stat: Stat }) {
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
  const animatedCount = useCountAnimation(number, 2000, isInView)

  // Intersection Observer to detect when component is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsInView(true)
          setHasAnimated(true)
          // Unobserve after triggering to prevent re-animation
          if (ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      {
        threshold: 0.3, // Trigger when 30% of the component is visible
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [hasAnimated])

  return (
    <div
      ref={ref}
      className="pt-8 first:pt-0 md:pt-0 md:px-8 lg:px-12 first:md:pl-0 last:md:pr-0"
    >
      <div className="space-y-2 md:space-y-3">
        <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
          {animatedCount}
          {suffix}
        </div>
        <p className="text-sm md:text-base text-gray-600 leading-relaxed">
          {stat.description}
        </p>
      </div>
    </div>
  )
}

export default function StatsStrip() {
  return (
    <section className="w-full bg-white py-12 md:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}