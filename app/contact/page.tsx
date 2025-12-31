import ContactSection from '@/components/ContactSection'

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#192136] to-[#24324a]">
        <div className="absolute inset-0 bg-[url('/Hero_bg_img.png')] bg-cover bg-center opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            Contact Us
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-white/80 animate-fade-in-up animate-delay-200">
            We’re here to help. Reach out to us for product enquiries, support,
            or business opportunities.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <ContactSection />
    </>
  )
}
