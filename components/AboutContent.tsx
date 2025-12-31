'use client'

import Image from 'next/image'

export default function AboutContent() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 space-y-32">

        {/* WHO WE ARE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who We Are
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
              Balgopal AgroVet is a trusted manufacturer and exporter of
              high-quality animal feed products. With decades of experience, we
              are committed to improving animal health and farm productivity
              through scientifically formulated nutrition.
            </p>
          </div>

          <div className="relative h-[240px] sm:h-[300px] md:h-[380px] rounded-3xl overflow-hidden shadow-lg animate-fade-in-up animate-delay-200 group">
            <Image
              src="/about-img.jpg"
              alt="About Balgopal AgroVet"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
          </div>
        </div>

        {/* VISION & MISSION */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* VISION */}
          <div
            className="
              relative
              rounded-3xl
              p-8
              text-white
              bg-gradient-to-br from-blue-600 to-blue-800
              shadow-lg
              transition-all
              duration-500
              hover:-translate-y-2
              hover:shadow-2xl
              animate-fade-in-up
            "
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-white/10 to-transparent opacity-0 hover:opacity-100 transition" />
            <h3 className="relative text-xl sm:text-2xl font-bold mb-3">
              Our Vision
            </h3>
            <p className="relative text-sm sm:text-base text-white/90 leading-relaxed">
              To become a globally trusted brand in animal nutrition by
              delivering innovative, sustainable, and high-quality feed
              solutions that empower farmers and improve animal well-being.
            </p>
          </div>

          {/* MISSION */}
          <div
            className="
              relative
              rounded-3xl
              p-8
              bg-gray-50
              shadow-sm
              border border-gray-100
              transition-all
              duration-500
              hover:-translate-y-2
              hover:shadow-xl
              animate-fade-in-up
              animate-delay-200
            "
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 hover:opacity-100 transition" />
            <h3 className="relative text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Our Mission
            </h3>
            <p className="relative text-sm sm:text-base text-gray-600 leading-relaxed">
              Our mission is to consistently produce safe, nutritious, and
              performance-driven animal feed through scientific research,
              quality-controlled processes, and a deep commitment to customer
              satisfaction.
            </p>
          </div>
        </div>

        {/* OUR JOURNEY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[240px] sm:h-[300px] md:h-[380px] rounded-3xl overflow-hidden shadow-lg animate-fade-in-up group">
            <Image
              src="/ourstory.webp"
              alt="Our Journey"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-700/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
          </div>

          <div className="animate-fade-in-up animate-delay-200">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed mb-4">
              Founded with a vision to serve farmers with reliable nutrition,
              Balgopal AgroVet has evolved into a respected name in the animal
              feed industry.
            </p>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
              Our growth is driven by innovation, modern manufacturing
              practices, and long-term relationships built on trust.
            </p>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-16 animate-fade-in-up">
            Why Choose Us
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Quality Assured', desc: 'Strict quality checks at every stage.' },
              { title: 'Industry Experience', desc: 'Decades of nutrition expertise.' },
              { title: 'Modern Infrastructure', desc: 'Advanced manufacturing facilities.' },
              { title: 'Customer Trust', desc: 'Trusted by farmers across regions.' },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  group
                  bg-white
                  rounded-2xl
                  p-6
                  shadow-sm
                  border border-gray-100
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:shadow-xl
                  animate-fade-in-up
                "
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <h3 className="relative font-bold text-lg text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="relative text-sm text-gray-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
