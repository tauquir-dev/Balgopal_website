'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function OurStory() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden"
    >
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-10 -translate-y-1/2 -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-10 translate-y-1/2 translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          
          {/* IMAGE */}
          <div
            className={`relative order-2 md:order-1 transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative group">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10" />
                <Image
                  src="/ourstory.webp"
                  alt="About Balgopal AgroVet"
                  width={800}
                  height={800}
                  className="w-full h-[220px] sm:h-[300px] md:h-[400px] object-cover rounded-2xl"
                />
              </div>

              {/* Decorative blocks (desktop only) */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blue-600 rounded-2xl opacity-10 rotate-12 hidden md:block group-hover:opacity-20 transition-opacity duration-500" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-400 rounded-full opacity-10 -rotate-12 hidden md:block group-hover:opacity-20 transition-opacity duration-500" />

              {/* FLOATING BADGE – RESPONSIVE FIX */}
              <div
                className="
                  absolute
                  top-3 left-3
                  sm:top-6 sm:left-6
                  md:top-8 md:left-8
                  bg-white/95
                  backdrop-blur-sm
                  rounded-xl md:rounded-2xl
                  shadow-xl
                  p-2 sm:p-3 md:p-4
                  transition-transform
                  duration-300
                  md:group-hover:scale-110
                "
              >
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-blue-100 rounded-lg md:rounded-xl flex items-center justify-center">
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-blue-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-gray-500 font-medium">
                      Since
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-gray-900">
                      1980
                    </div>
                  </div>
                </div>
              </div>
              {/* END BADGE */}
            </div>
          </div>

          {/* TEXT */}
          <div
            className={`order-1 md:order-2 transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
            style={{ transitionDelay: isVisible ? '200ms' : '0ms' }}
          >
            <div className="inline-block mb-4">
              <span className="text-xs sm:text-sm font-semibold text-blue-700 uppercase tracking-wider bg-blue-50 px-4 py-2 rounded-full">
                Our Story
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Manufacturers And <span className="text-blue-700">Exporters</span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur.
            </p>

            {/* POINTS */}
            <div className="space-y-4">
              {['Premium quality products', 'Global export network', 'Trusted by thousands'].map(
                (item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <svg
                        className="w-4 h-4 text-blue-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700 font-medium text-sm sm:text-base">
                      {item}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
