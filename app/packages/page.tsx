
import ContactCtaSection from '@/components/ContactCtaSection'
import Footer from '@/components/Footer'
import PackagesSection from '@/components/PackagesSection'

import Header from '@/components/Navbar'

import React from 'react'

export default function page() {
  return (
    <div>
      <>
      <Header />
      <div className="mt-[150px]">
        <PackagesSection />
      
      </div>
      <ContactCtaSection />
             <Footer/>
      </>
    </div>
  )
}

