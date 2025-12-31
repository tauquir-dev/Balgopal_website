'use client'

import Image from 'next/image'
import Link from 'next/link'

const products = [
  {
    title: 'Poultry Feed',
    desc: 'Optimized feed solutions for growth, immunity, and egg production.',
    img: '/product.webp',
    link: '/products/poultry-feed',
  },
  {
    title: 'Cattle Feed',
    desc: 'High-energy nutrition for improved milk yield and animal health.',
    img: '/product.webp',
    link: '/products/cattle-feed',
  },
  {
    title: 'Fish Feed',
    desc: 'Protein-rich feed designed for fast growth and better FCR.',
    img: '/product.webp',
    link: '/products/fish-feed',
  },
  {
    title: 'Customized Feed',
    desc: 'Tailor-made feed formulations based on region and breed.',
    img: '/product.webp',
    link: '/products/custom-feed',
  },
]

export default function ProductShowcase() {
  return (
    <section
      id="products"
      className="py-16 sm:py-20 md:py-24 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-14 animate-fade-in-up">
          Product Categories
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <div
              key={i}
              className="
                group
                bg-white
                rounded-3xl
                shadow-md
                hover:shadow-2xl
                transition-all
                duration-300
                overflow-hidden
                animate-fade-in-up
              "
            >
              {/* IMAGE */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />
              </div>

              {/* CONTENT */}
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {p.title}
                </h3>

                <p className="text-sm text-gray-600 flex-grow">
                  {p.desc}
                </p>

                {/* CTA */}
                <Link
                  href={p.link}
                  className="
                    mt-6
                    inline-flex items-center justify-center gap-2
                    px-5 py-3
                    rounded-full
                    bg-blue-600
                    text-white
                    font-semibold
                    text-sm
                    hover:bg-blue-700
                    transition
                  "
                >
                  View Details
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
