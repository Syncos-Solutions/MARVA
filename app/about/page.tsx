import AboutOxygenGymSection from '@/components/AboutOxygenGymSection'
import ContactCtaSection from '@/components/ContactCtaSection'
import Footer from '@/components/Footer'
import  TrainerProfileSection from "@/components/HeadCoachSection"
import Header from '@/components/Navbar'
import VisionMissionSection from '@/components/VisionMissionSection'
import React from 'react'

export default function page() {
  return (
    <div>
      <>
      <Header />
      <div className="mt-[150px]">
      <AboutOxygenGymSection />
      <  TrainerProfileSection />
      <VisionMissionSection />
      
      </div>
      <ContactCtaSection />
             <Footer/>
      </>
    </div>
  )
}

