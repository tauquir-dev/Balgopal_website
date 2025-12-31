'use client'

import Image from 'next/image'

export default function AboutUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* TEXT */}
          <div>
            <p className="text-xs sm:text-sm font-semibold text-blue-700 uppercase mb-2">
              About Us
            </p>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Manufacturers And Exporters
            </h2>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
              ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
              aliquip ex ea commodo consequat.
            </p>
          </div>

          {/* IMAGE */}
          <div className="relative group">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/about-img.jpg"
                alt="Feeding chickens"
                width={800}
                height={500}
                className="w-full h-[240px] sm:h-[300px] md:h-[400px] object-cover"
              />
            </div>

            {/* FLOATING BADGE – RESPONSIVE FIX */}
            <div
              className="
                absolute
                top-3 right-3
                sm:top-6 sm:right-6
                md:top-8 md:right-8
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
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>

                <div>
                  <div className="text-[10px] sm:text-xs text-gray-500 font-medium">
                    Quality
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-gray-900">
                    Certified
                  </div>
                </div>
              </div>
            </div>
            {/* END BADGE */}
          </div>
        </div>
      </div>
    </section>
  )
}
