'use client'

import Image from 'next/image'

const products = [
  {
    title: 'Poultry Feed',
    description:
      'Scientifically formulated poultry feed to enhance growth, immunity, and productivity with balanced nutrition.',
    color: 'bg-blue-200',
    image: '/product.webp',
    reverse: false,
  },
  {
    title: 'Cattle Feed',
    description:
      'High-energy cattle feed developed to improve milk yield, digestion, and overall animal health.',
    color: 'bg-green-200',
    image: '/product.webp',
    reverse: true,
  },
  {
    title: 'Fish Feed',
    description:
      'Nutrient-rich fish feed designed for fast growth, better feed conversion ratio, and water stability.',
    color: 'bg-yellow-200',
    image: '/product.webp',
    reverse: false,
  },
  {
    title: 'Customized Feed',
    description:
      'Tailor-made feed formulations to meet specific nutritional requirements and farming conditions.',
    color: 'bg-red-200',
    image: '/product.webp',
    reverse: true,
  },
]

export default function ProductCategoryEnhanced() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 space-y-24">
        {products.map((item, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
              item.reverse ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* IMAGE BLOCK */}
            <div
              className={`relative h-[220px] sm:h-[280px] md:h-[340px] animate-fade-in-up ${
                item.reverse ? 'md:order-2' : ''
              }`}
            >
              {/* Shape */}
              <div
                className={`absolute inset-y-0 ${
                  item.reverse ? 'right-0' : 'left-0'
                } w-[75%] ${item.color} rounded-l-full ${
                  item.reverse ? 'rounded-l-none rounded-r-full' : ''
                }`}
              />

              {/* Image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[200px] sm:w-[240px] md:w-[280px] h-[200px] sm:h-[240px] md:h-[280px] rounded-xl overflow-hidden shadow-lg bg-gray-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* TEXT BLOCK */}
            <div
              className={`animate-fade-in-up animate-delay-200 ${
                item.reverse ? 'md:order-1' : ''
              }`}
            >
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 mb-4">
                {item.title}
              </h3>

              <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed max-w-lg">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
