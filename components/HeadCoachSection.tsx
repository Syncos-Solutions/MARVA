'use client';

import React from 'react';
import Image from 'next/image';

export default function TrainerProfileSection() {
  return (
    <section 
      className="w-full bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="trainer-name"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,0.9fr)] gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN - Trainer Image */}
          <div className="relative h-80 sm:h-[420px] lg:h-[760px] w-full rounded-sm  overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1470"
              alt="Jordan Malik - HIIT & Fat Loss Expert in training session"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 33vw"
              priority
            />
          </div>

          {/* MIDDLE COLUMN - Name, Role, Bio */}
          <div>
            {/* Trainer Name */}
            <h2 
              id="trainer-name"
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-gray-900"
            >
              Dhammika Jayawardene
            </h2>

            {/* Divider Line + Role */}
            <div className="mt-2 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-300" />
              <span className="text-xs sm:text-sm uppercase tracking-[0.18em] text-gray-500">
                BODY BUILDING , Fat Loss & FITNESS Expert
              </span>
            </div>

            {/* Subheading */}
            <h3 className="mt-6 text-lg sm:text-xl font-semibold text-gray-900">
            Strength, discipline, and results-driven coaching for every athlete.
            </h3>

{/* Bio Paragraphs */}
            <div className="mt-4 space-y-3 text-sm sm:text-base text-gray-600 leading-relaxed">
            <p>
                Dhammika Jayawardene is the head coach of Oxygen Gym Matara and Pologym Matara,
                bringing over a decade of experience in strength training, physique development,
                and performance conditioning. Known for his disciplined coaching style and 
                results-focused approach, Dhammika has guided countless athletes and beginners 
                toward building strong, lean, and confident bodies.
            </p>

            <p>
                His training programs blend science-backed techniques with practical athletic 
                conditioning, ensuring every session is structured, challenging, and aligned 
                with each client’s personal goals. Whether it's fat loss, muscle gain, or 
                overall functional fitness, Dhammika’s hands-on coaching and precise 
                instruction help members stay motivated and consistently progress.
            </p>

            <p>
                Dhammika’s passion for fitness goes beyond physical training—he places strong 
                emphasis on discipline, mindset, and long-term sustainability. Whether you're 
                stepping into the gym for the first time or pushing toward advanced strength 
                goals, he is dedicated to helping you transform with confidence and purpose.
            </p>
            

            </div>
          </div>

          {/* RIGHT COLUMN - Contact & Social */}
          <div className="space-y-8 lg:mt-[350px]">
            
            {/* Contact Info Block */}
            <div className="space-y-3">
              <h3 className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-gray-500 uppercase">
                Let's Create Something Amazing
              </h3>
              <div className="space-y-2">
                <p>
                  <a 
                    href="mailto:info@oxygengymmatara.com"
                    className="text-sm sm:text-base text-gray-800 hover:text-black hover:underline transition-colors"
                  >
                    info@oxygengymmatara.com
                  </a>
                </p>
                <p>
                  <a 
                    href="tel:+15552468102"
                    className="text-sm sm:text-base text-gray-800 hover:text-black transition-colors"
                  >
                    +94 71 212 6969
                  </a>
                </p>
              </div>
            </div>

            {/* Social Links Block */}
            <div className="space-y-3">
              <h3 className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-gray-500 uppercase">
                Follow Me
              </h3>
              <div className="flex gap-3">
                
                {/* Facebook */}
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
                  aria-label="Follow on Facebook"
                >
                  <svg 
                    className="h-5 w-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
                  aria-label="Follow on Instagram"
                >
                  <svg 
                    className="h-5 w-5" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}