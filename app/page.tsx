import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import ToursSection from '@/components/ToursSection'
import ExperienceSection from '@/components/ExperienceSection'
import TestimonialSection from '@/components/TestimonialSection'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <Navbar />
        <Hero />
        <ToursSection/>
        <ExperienceSection />
         <TestimonialSection />
      </div>
    </main>
  )
}