'use client'

import Image from 'next/image'

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        h-[520px] sm:h-[600px] md:h-[650px]
        overflow-hidden md:overflow-visible
      "
    >
      {/* Background Image (Slow Zoom) */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-zoom-in"
        style={{ backgroundImage: "url('/Hero_bg_img.png')" }}
      />

      {/* Dark Overlay (Fade In) */}
      <div className="absolute inset-0 bg-black/40 animate-fade-in" />

      {/* HERO TAGLINE */}
      <div className="relative z-20 h-full flex items-center justify-center px-4 text-center">
        <div className="max-w-3xl">
          {/* Heading */}
          <h1
            className="
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl
              font-bold
              text-white
              leading-tight
              mb-3
              animate-fade-in-up
            "
          >
            Trusted Manufacturers & Exporters of
            <br className="hidden sm:block" />
            <span className="text-blue-300"> Quality Animal Feed</span>
          </h1>

          {/* Sub text */}
          <p
            className="
              text-sm sm:text-base md:text-lg
              text-white/90
              max-w-xl
              mx-auto
              animate-fade-in-up
              animate-delay-200
            "
          >
            Delivering nutrition, quality, and trust to farmers across India and
            beyond.
          </p>
        </div>
      </div>

      {/* FLOATING CONTACT CARD — DESKTOP ONLY */}
      <div
        className="
          hidden
          md:block
          absolute
          bottom-[-80px]
          left-1/2
          -translate-x-1/2
          w-full
          px-4
          z-30
        "
      >
        <div
          className="
            mx-auto
            max-w-6xl
            bg-white
            rounded-3xl
            shadow-xl
            px-12
            py-10
            animate-fade-in-up
            animate-delay-300
          "
        >
          <div className="grid grid-cols-3 gap-10">
            {/* PHONE */}
            <div className="flex items-center gap-5 animate-slide-in-left animate-delay-400">
              <div className="w-16 h-16 flex items-center justify-center shrink-0">
                <Image src="/Call.svg" alt="Phone" width={64} height={64} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-base leading-tight">
                  +91 9078311796
                </p>
                <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">
                  Phone
                </p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex items-center gap-5 animate-slide-in-left animate-delay-500">
              <div className="w-16 h-16 flex items-center justify-center shrink-0">
                <Image src="/Email.svg" alt="Email" width={64} height={64} />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-base break-all leading-tight">
                  baalgopalayur1980@gmail.com
                </p>
                <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">
                  Email
                </p>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex items-center gap-5 animate-slide-in-left animate-delay-600">
              <div className="w-16 h-16 flex items-center justify-center shrink-0">
                <Image
                  src="/Location.svg"
                  alt="Location"
                  width={64}
                  height={64}
                />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-base leading-tight">
                  Jagatpur, Cuttack 754021, Odisha
                </p>
                <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">
                  Address
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
