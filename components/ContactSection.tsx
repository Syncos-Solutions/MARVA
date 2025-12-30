'use client'

import React, { FormEvent, useState } from 'react'

// Location data interface
interface LocationInfo {
  id: number
  name: string
  addressLines: string[]
  phone: string
  email: string
  mapEmbedUrl: string
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    contactTime: 'Anytime',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for contacting us! We will get back to you soon.',
        })
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          contactTime: 'Anytime',
          message: '',
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        })
      }
    } catch (error) {
      console.error('Submit error:', error)
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  // Locations data for maps
  const locations: LocationInfo[] = [
    {
      id: 1,
      name: 'Oxygen Gym Matara',
      addressLines: [
        '181/1 Akuressa Road, Hiththatiya',
        'Matara, Southern Province, Sri Lanka'
      ],
      phone: '+94 76 969 3351',
      email: 'Info@oxygengymmatara.com',
      mapEmbedUrl: 'https://www.google.com/maps?q=Oxygen+Gym+Matara&hl=en&output=embed'
    },
    {
      id: 2,
      name: 'Polo Fitness Center Matara',
      addressLines: [
        'WGXV+VC9, Railway Station Road',
        'Matara 81000, Southern Province, Sri Lanka'
      ],
      phone: '+94 71 212 6969',
      email: 'info@pologym.com',
      mapEmbedUrl: 'https://www.google.com/maps?q=Polo+Fitness+Center+Matara&hl=en&output=embed'
    }
  ]

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* EXISTING CONTACT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          
          {/* LEFT COLUMN - Text & Contact Info */}
          <div className="max-w-xl">
            
            {/* Neon Pill Badge */}
            <div className="mb-6">
              <span className="inline-flex items-center rounded-full bg-[#D7FF00] px-4 py-1.5 text-xs sm:text-sm font-medium text-gray-900 uppercase tracking-wide shadow-sm">
                CONTACT US
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              <span className="block">We're Here to</span>
              <span className="block">Help You Move</span>
              <span className="block">Better.</span>
            </h2>

            {/* Intro Paragraph */}
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Have questions about memberships, classes, or facilities? Our team is ready 
              to assist you! Get in touch and start your fitness journey with us today.
            </p>

            {/* Main Office Info */}
            <div className="mt-8 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Main Office</h3>
              
              <div className="space-y-1">
                <p className="font-semibold text-gray-900">Polo Gym Matara</p>
                <p className="text-sm sm:text-base text-gray-600">
                  WGXV+VC9, Railway Station Rd, Matara
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm sm:text-base text-gray-600">
                  <span className="font-semibold text-gray-900">Phone:</span>
                  <span className="ml-1">+94 71 212 6969</span>
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">New Branch</h3>
              
              <div className="space-y-1">
                <p className="font-semibold text-gray-900">Oxygen Gym Matara</p>
                <p className="text-sm sm:text-base text-gray-600">
                  181/1 Akuressa Road, Hiththatiya, Matara, Sri Lanka
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-sm sm:text-base text-gray-600">
                  <span className="font-semibold text-gray-900">Phone:</span>
                  <span className="ml-1">+94 76 969 3351</span>
                </p>
                <p className="text-sm sm:text-base text-gray-600">
                  <span className="font-semibold text-gray-900">Email:</span>
                  <a 
                    href="mailto:Info@oxygengymmatara.com" 
                    className="ml-1 text-gray-600 hover:text-black hover:underline transition-colors"
                  >
                    Info@oxygengymmatara.com
                  </a>
                </p>
              </div>
            </div>

            {/* Customer Service Hours */}
            <div className="mt-8 space-y-2">
              <h3 className="text-lg font-semibold text-gray-900">Customer Service Hours</h3>
              <p className="text-sm sm:text-base text-gray-600">
                Monday – Friday: 5:30 AM – 10:00 PM
              </p>
              <p className="text-sm sm:text-base text-gray-600">
                Saturday – Sunday: 06:00 AM – 6:00 PM
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN - Contact Form Card */}
          <div className="bg-gray-100 rounded-sm p-6 sm:p-8 shadow-lg">
            
            {/* Form Heading */}
            <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">
              Get in Touch
            </h3>

            {/* Success/Error Message */}
            {submitStatus.type && (
              <div
                className={`mb-6 rounded-md p-4 ${
                  submitStatus.type === 'success'
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <p
                  className={`text-sm ${
                    submitStatus.type === 'success'
                      ? 'text-green-800'
                      : 'text-red-800'
                  }`}
                >
                  {submitStatus.message}
                </p>
              </div>
            )}

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Name Field */}
              <div>
                <label 
                  htmlFor="name" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="your name"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 sm:py-3 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your email"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 sm:py-3 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Phone Field */}
              <div>
                <label 
                  htmlFor="phone" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="your number "
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 sm:py-3 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Contact Time Preferences */}
              <div>
                <label 
                  htmlFor="contactTime" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Contact Time Preferences
                </label>
                <select
                  id="contactTime"
                  name="contactTime"
                  value={formData.contactTime}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 sm:py-3 text-sm sm:text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow appearance-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E")`,
                    backgroundPosition: 'right 0.5rem center',
                    backgroundRepeat: 'no-repeat',
                    backgroundSize: '1.5em 1.5em',
                    paddingRight: '2.5rem',
                  }}
                >
                  <option value="Anytime">Anytime</option>
                  <option value="Morning">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon">Afternoon (12 PM - 5 PM)</option>
                  <option value="Evening">Evening (5 PM - 8 PM)</option>
                </select>
              </div>

              {/* Message Field */}
              <div>
                <label 
                  htmlFor="message" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 sm:py-3 text-sm sm:text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-shadow resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-sm bg-black py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white uppercase tracking-wide transition-colors hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* IMPROVED LOCATIONS MAP SECTION */}
        <div className="mt-20 sm:mt-24 lg:mt-28">
          
          {/* Section Header */}
          <div className="mb-10 sm:mb-12 lg:mb-14">
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full bg-[#D7FF00] px-4 py-1.5 text-xs sm:text-sm font-medium text-gray-900 uppercase tracking-wide shadow-sm">
                Our Locations
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Visit Us Today
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
              Oxygen Gym Matara is the newest branch of Polo Gym Matara. Visit either location 
              to experience world-class fitness facilities, expert trainers, and a supportive community.
            </p>
          </div>

          {/* Location Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {locations.map((location, index) => (
              <div 
                key={location.id} 
                className="group relative flex flex-col rounded-sm border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-gray-300 hover:shadow-xl overflow-hidden"
              >
                {/* New Branch Badge (only for first location) */}
                {index === 0 && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center rounded-sm bg-[#FF6A2A] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
                      🆕 New Branch
                    </span>
                  </div>
                )}

                {/* Map Container */}
                <div className="relative h-72 sm:h-80 lg:h-96 w-full overflow-hidden bg-gray-100">
                  <iframe
                    src={location.mapEmbedUrl}
                    className="absolute inset-0 h-full w-full border-0 transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${location.name}`}
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}