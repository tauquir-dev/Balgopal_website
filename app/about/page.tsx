import CallToAction from '@/components/CallToAction'
import AboutContent from '@/components/AboutContent'

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#192136] to-[#24324a]">
        <div className="absolute inset-0 bg-[url('/Hero_bg_img.png')] bg-cover bg-center opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            About Balgopal AgroVet
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-white/80 animate-fade-in-up animate-delay-200">
            Building trust in animal nutrition through quality, innovation, and
            decades of experience.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <AboutContent />

      {/* CTA */}
      <CallToAction />
    </>
  )
}
