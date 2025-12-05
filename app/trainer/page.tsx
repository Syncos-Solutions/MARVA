
import ContactCtaSection from '@/components/ContactCtaSection'
import Footer from '@/components/Footer'
import  TrainerProfileSection from "@/components/HeadCoachSection"
import Header from '@/components/Navbar'

import React from 'react'

export default function page() {
  return (
    <div>
      <>
      <Header />
      <div className="mt-[150px]">
      
      <  TrainerProfileSection />
      
      
      </div>
      <ContactCtaSection />
             <Footer/>
      </>
    </div>
  )
}

