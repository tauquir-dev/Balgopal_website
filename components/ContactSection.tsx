'use client'

import Image from 'next/image'

export default function ContactSection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 space-y-24">

        {/* CONTACT CARDS */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* PHONE */}
          <div className="group relative rounded-3xl p-6 bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in-up">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
            <div className="relative flex items-center gap-4">
              <Image src="/Call.svg" alt="Phone" width={48} height={48} className="invert" />
              <div>
                <p className="font-bold text-gray-900">Call Us</p>
                <p className="text-sm text-gray-600">+91 9078311796</p>
              </div>
            </div>
          </div>

          {/* EMAIL */}
          <div className="group relative rounded-3xl p-6 bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in-up animate-delay-200">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
            <div className="relative flex items-center gap-4">
              <Image src="/Email.svg" alt="Email" width={48} height={48} className="invert" />
              <div>
                <p className="font-bold text-gray-900">Email Us</p>
                <p className="text-sm text-gray-600 break-all">
                  baalgopalayur1980@gmail.com
                </p>
              </div>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="group relative rounded-3xl p-6 bg-gray-50 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in-up animate-delay-300">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition" />
            <div className="relative flex items-center gap-4">
              <Image src="/Location.svg" alt="Location" width={48} height={48} className="invert" />
              <div>
                <p className="font-bold text-gray-900">Visit Us</p>
                <p className="text-sm text-gray-600">
                  Jagatpur, Cuttack 754021, Odisha
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FORM + MAP */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* CONTACT FORM */}
          <form className="bg-gray-50 rounded-3xl p-8 shadow-md animate-fade-in-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Send Us a Message
            </h2>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <button
                type="submit"
                className="
                  w-full
                  py-3
                  rounded-full
                  bg-blue-600
                  text-white
                  font-semibold
                  hover:bg-blue-700
                  transition
                "
              >
                Send Message
              </button>
            </div>
          </form>

          {/* MAP */}
          <div className="rounded-3xl overflow-hidden shadow-lg animate-fade-in-up animate-delay-200">
            <iframe
              src="https://www.google.com/maps?q=Jagatpur%2C%20Cuttack%20754021%2C%20Odisha&output=embed"
              className="w-full h-[380px] border-0"
              loading="lazy"
            />
          </div>

        </div>

      </div>
    </section>
  )
}
