// components/SuccessStoriesSection.tsx
'use client'

interface Testimonial {
  name: string
  summary: string
  quote?: string
}

const testimonials: Testimonial[] = [
  {
    name: 'Sakith J',
    summary: 'Lost 18 lbs and found discipline.',
    quote: 'The trainers at OXYGEN pushed me beyond what I thought was possible. I\'ve not only transformed my body but also my mindset and daily habits.',
  },
  {
    name: 'Chanuka P',
    summary: "I've never enjoyed workouts before",
    quote: 'Cardio sessions are my therapy. It\'s not just about fitness anymore — it\'s fun, energizing, and I look forward to every class.',
  },
  {
    name: 'Kasun R',
    summary: 'I finally feel strong in my own skin.',
    quote: 'OXYGEN gave me the confidence I was missing. Every workout makes me feel more powerful, capable, and ready to take on any challenge.',
  },
  {
    name: 'Malith M',
    summary: 'OXYGEN helped me break plateaus.',
    quote: 'I was stuck for months with no progress. The personalized programs and expert guidance here helped me achieve goals I never thought possible.',
  },
  {
    name: 'Tharindu S',
    summary: 'Gained 12 lbs of pure muscle.',
    quote: 'The strength training program here is exceptional. I\'ve built muscle I never knew I could, and my energy levels are through the roof.',
  },
  {
    name: 'Nethmi W',
    summary: 'From zero to marathon runner.',
    quote: 'I couldn\'t run for 5 minutes when I started. Now I\'ve completed my first marathon. The support and motivation here made all the difference.',
  },
  {
    name: 'Dilshan K',
    summary: 'Transformed my lifestyle completely.',
    quote: 'OXYGEN taught me that fitness is a lifestyle, not a phase. I\'ve changed my eating habits, sleep schedule, and overall approach to health.',
  },
  {
    name: 'Hiruni M',
    summary: 'Found my community and strength.',
    quote: 'The community at OXYGEN is incredible. I made friends, found accountability partners, and discovered strength I didn\'t know I had.',
  },
]
//re_aeC1v9LL_LQd7BTjmfkJSwzP9NmLsDjcJ
export default function SuccessStoriesSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Row */}
        <header className="mb-10 lg:mb-14">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1.3fr] gap-6 lg:gap-16 items-start">
            
            {/* Left - Eyebrow + Heading */}
            <div className="space-y-4">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-gray-500 font-medium">
                REAL PEOPLE. REAL RESULTS.
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
                <span className="block">Success Stories from the</span>
                <span className="font-bold">OXYGEN GYM</span>
              </h2>
            </div>

            {/* Right - Intro Copy */}
            <div className="lg:pt-2">
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                At OXYGEN, transformation is more than physical — it's about mindset, 
                confidence, and lifestyle. Meet a few of our members who turned 
                commitment into results.
              </p>
            </div>
          </div>
        </header>

        {/* Testimonial Cards Strip - Auto-scrolling Container */}
        <div className="relative mt-10 h-[800px] sm:h-[850px] lg:h-[480px] overflow-hidden group">
          
          {/* Scrolling Inner Container */}
          <div className="animate-testimonials-scroll group-hover:[animation-play-state:paused]">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard
                  key={`${testimonial.name}-${index}`}
                  testimonial={testimonial}
                />
              ))}
            </div>
          </div>

          {/* Gradient Fade Overlays (Top & Bottom) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent z-10" />
        </div>
      </div>
    </section>
  )
}

// Individual Testimonial Card Component
function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="relative h-96 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
      
      {/* Decorative Top Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-orange-400 to-orange-500" />
      
      {/* Card Content */}
      <div className="relative h-full flex flex-col p-6 sm:p-7">
        
        {/* Quote Icon */}
        <div className="flex-shrink-0 mb-4">
          <svg 
            className="w-8 h-8 text-orange-500/20" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>

        {/* Quote Text */}
        {testimonial.quote && (
          <blockquote className="flex-grow mb-6">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              {testimonial.quote}
            </p>
          </blockquote>
        )}

        {/* Author Info */}
        <div className="flex-shrink-0">
          <h3 className="text-gray-900 text-lg sm:text-xl font-bold mb-1">
            {testimonial.name}
          </h3>
          <p className="text-gray-600 text-sm sm:text-base font-medium">
            {testimonial.summary}
          </p>
        </div>
      </div>
    </article>
  )
}