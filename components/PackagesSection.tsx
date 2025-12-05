'use client';

import React from 'react';
import Link from 'next/link';


interface Plan {
  id: number;
  name: string;
  description: string;
  price: number;
  billingPeriod: string;
  features: string[];
  popular?: boolean;
}

const plans: Plan[] = [
  {
    id: 1,
    name: 'Basic Plan',
    description: 'Great starting point for beginners building healthy habits.',
    price: 35,
    billingPeriod: '/month',
    features: [
      'Gym access during peak hours',
      '2 group classes per month',
      'Locker access',
      'Fitness assessment',
    ],
  },
  {
    id: 2,
    name: 'Standard Plan',
    description: 'Perfect for members who want steady progress with flexible access.',
    price: 55,
    billingPeriod: '/month',
    popular: true,
    features: [
      'Full gym access during staffed hours',
      '4 group classes per month',
      'Flexible class scheduling',
      'Locker & shower access',
      'Monthly progress tracking',
    ],
  },
  {
    id: 3,
    name: 'Premium Plan',
    description: 'Ideal for dedicated members seeking full access and extra perks.',
    price: 130,
    billingPeriod: '/month',
    popular: true,
    features: [
      '24/7 gym access',
      'Unlimited group classes',
      'Complimentary guest pass (1 per month)',
      'Priority booking for all classes',
      'Personal training discount (20% off)',
      'Nutrition consultation (quarterly)',
    ],
  },
  {
    id: 4,
    name: 'Elite Plan',
    description: 'Ultimate package for serious athletes with personalized support.',
    price: 180,
    billingPeriod: '/month',
    features: [
      '24/7 VIP gym access',
      'Unlimited group & specialty classes',
      '2 complimentary guest passes per month',
      '4 personal training sessions per month',
      'Customized meal plan & nutrition coaching',
      'Body composition analysis (monthly)',
      'Exclusive member events & workshops',
    ],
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
            Flexible membership options designed to fit your fitness goals and lifestyle.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="relative flex flex-col rounded-sm border border-gray-200 bg-white p-6 shadow-sm transition hover:border-gray-300 hover:shadow-md sm:p-7"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3 left-6">
                  <span className="inline-flex rounded-sm bg-[#FF6A2A] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
                    Popular
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                {plan.name}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                {plan.description}
              </p>

              {/* Price */}
              <div className="mt-6 border-b border-gray-100 pb-6">
                <div className="flex items-baseline">
                  <span className="text-4xl font-bold text-gray-900 sm:text-5xl">
                    ${plan.price}
                  </span>
                  <span className="ml-2 text-base text-gray-500 sm:text-lg">
                    {plan.billingPeriod}
                  </span>
                </div>
              </div>

              {/* Includes Label */}
              <div className="mt-6 text-xs font-bold uppercase tracking-[0.15em] text-gray-900">
                What's Included:
              </div>

              {/* Features List */}
              <ul className="mt-4 flex-1 space-y-3">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    {/* Check Icon */}
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-lime-400 text-xs font-bold text-black">
                      ✓
                    </span>
                    {/* Feature Text */}
                    <span className="text-sm leading-relaxed text-gray-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button  className="mt-8 w-full rounded-sm bg-[#FF6A2A] py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#ff5910] hover:shadow-lg sm:text-base">
                <Link href="/contact" >Contact Us → </Link>
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Notice */}
        <div className="mt-10 text-center sm:mt-12">
          {/* <p className="text-sm text-gray-600 sm:text-base">
            All plans include a <span className="font-semibold text-gray-900">7-day free trial</span>. 
            No credit card required. Cancel anytime.
          </p> */}
          <p className="mt-2 text-sm text-gray-500">
            Need a custom plan? <a href="/contact" className="font-semibold text-[#FF6A2A] underline hover:text-[#ff5910]">Contact us</a> for corporate or family packages.
          </p>
        </div>
      </div>
    </section>
  );
}