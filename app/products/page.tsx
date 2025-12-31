import CallToAction from '@/components/CallToAction'
import ProductShowcase from '@/components/ProductGrid'

export default function ProductsPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#192136] to-[#24324a]">
        <div className="absolute inset-0 bg-[url('/Hero_bg_img.png')] bg-cover bg-center opacity-20" />

        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
              Our Product Portfolio
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-white/80 animate-fade-in-up animate-delay-200">
              Advanced animal nutrition solutions engineered to deliver better
              health, productivity, and performance.
            </p>

            <div className="mt-8 animate-fade-in-up animate-delay-300">
              <a
                href="#products"
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
              >
                Explore Products
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductShowcase />

      {/* GLOBAL CTA */}
      <CallToAction />
    </>
  )
}
