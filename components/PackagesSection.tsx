'use client';

import React from 'react';
import Link from 'next/link';

interface PackageOption {
  duration: string;
  price: number;
}

interface PackageGroup {
  id: number;
  name: string;
  description: string;
  options: PackageOption[];
}

const packageGroups: PackageGroup[] = [
  {
    id: 1,
    name: 'One Person Packages',
    description: 'Individual membership options for your fitness journey.',
    options: [
      { duration: 'One Month', price: 6000 },
      { duration: 'Three Month', price: 15000 },
      { duration: 'Six Month', price: 26000 },
      { duration: 'One Year', price: 48000 },
    ],
  },
  {
    id: 2,
    name: 'Couple Packages',
    description: 'Train together and save with our couple memberships.',
    options: [
      { duration: 'One Month', price: 10000 },
      { duration: 'Three Month', price: 27000 },
      { duration: 'Six Month', price: 48000 },
      { duration: 'One Year', price: 80000 },
    ],
  },
];

const additionalOptions = [
  {
    id: 3,
    name: 'Admission Fee',
    description: 'One-time registration fee for new members.',
    price: 1000,
    note: 'One-time payment',
  },
  {
    id: 4,
    name: 'Day Payment',
    description: 'Pay per visit - perfect for occasional workouts.',
    price: 1000,
    note: 'Per day',
  },
];

export default function PackagesSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {/* Heading */}
        <div className="mb-10 sm:mb-12 lg:mb-14">
          <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Choose Your Perfect Plan
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg lg:text-xl">
            Flexible membership packages designed to fit your fitness goals and lifestyle.
          </p>
        </div>

        {/* Main Package Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {packageGroups.map((group) => (
            <div
              key={group.id}
              className="relative flex flex-col rounded-sm border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-300 hover:shadow-md sm:p-7"
            >
              {/* Package Group Name */}
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                {group.name}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                {group.description}
              </p>

              {/* Divider */}
              <div className="mt-6 border-b border-gray-100"></div>

              {/* Options Label */}
              <div className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-gray-900">
                Available Plans:
              </div>

              {/* Options List */}
              <ul className="mt-4 flex-1 space-y-3">
                {group.options.map((option, index) => (
                  <li key={index} className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {/* Check Icon */}
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                        ✓
                      </span>
                      {/* Duration Text */}
                      <span className="text-sm leading-relaxed text-gray-700 font-medium">
                        {option.duration}
                      </span>
                    </div>
                    {/* Price */}
                    <span className="text-sm font-bold text-gray-900 whitespace-nowrap">
                      {option.price.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="mt-8 w-full rounded-sm bg-[#FF6A2A] py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#ff5910] hover:shadow-lg sm:text-base"
              >
                Contact Us →
              </Link>
            </div>
          ))}
        </div>

        {/* Additional Options */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
          {additionalOptions.map((option) => (
            <div
              key={option.id}
              className="relative flex flex-col rounded-sm border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-300 hover:shadow-md sm:p-7"
            >
              {/* Option Name */}
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                {option.name}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                {option.description}
              </p>

              {/* Price */}
              <div className="mt-6 border-b border-gray-100 pb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900 sm:text-5xl">
                    {option.price.toLocaleString()}
                  </span>
                  <span className="ml-2 text-base text-gray-500 sm:text-lg">
                    {option.note}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="mt-8 w-full rounded-sm bg-[#FF6A2A] py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#ff5910] hover:shadow-lg sm:text-base"
              >
                Contact Us →
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom Notice */}
        <div className="mt-10 text-center sm:mt-12">
          {/* <p className="mt-2 text-sm text-gray-500">
            Have questions about our packages? <a href="/contact" className="font-semibold text-[#FF6A2A] underline hover:text-[#ff5910]">Contact us</a> for personalized assistance.
          </p> */}
        </div>
      </div>
    </section>
  );
}