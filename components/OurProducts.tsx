'use client'

import { useEffect, useRef, useState } from 'react'

const products = [
  {
    name: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s',
  },
  {
    name: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s',
  },
  {
    name: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s',
  },
  {
    name: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s',
  },
]

export default function OurProducts() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0')
            setVisibleCards((prev) => {
              if (!prev.includes(index)) {
                return [...prev, index]
              }
              return prev
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = sectionRef.current?.querySelectorAll('[data-index]')
    cards?.forEach((card) => observer.observe(card))

    return () => {
      cards?.forEach((card) => observer.unobserve(card))
    }
  }, [])

  return (
    <section ref={sectionRef} id="products" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="mb-12 md:mb-16 text-center">
          <div className="inline-block mb-4">
            <span className="text-sm font-semibold text-blue-700 uppercase tracking-wider bg-blue-50 px-4 py-2 rounded-full">
              Our Offerings
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Our <span className="text-blue-700">Products</span>
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="w-12 h-0.5 bg-blue-700"></div>
            <div className="w-2 h-2 bg-blue-700 rounded-full"></div>
            <div className="w-12 h-0.5 bg-blue-700"></div>
          </div>
        </div>
        <div className="relative">
          {/* Scrollable container */}
          <div className="overflow-x-auto scrollbar-hide pb-4 -mx-4 px-4">
            <div className="flex gap-6 md:gap-8 min-w-max md:min-w-0 md:grid md:grid-cols-2 lg:grid-cols-4">
              {products.map((product, index) => (
                <div
                  key={index}
                  data-index={index}
                  className={`group bg-white rounded-3xl p-6 md:p-8 shadow-md hover:shadow-2xl border border-gray-100 hover:border-blue-200 flex flex-col flex-shrink-0 w-[85vw] md:w-auto transition-all duration-500 transform hover:-translate-y-2 relative overflow-hidden ${
                    visibleCards.includes(index)
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-8 scale-95'
                  }`}
                  style={{
                    transitionDelay: visibleCards.includes(index) ? `${index * 100}ms` : '0ms',
                  }}
                >
                  {/* Hover background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50/0 to-transparent group-hover:from-blue-50/30 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
                  
                  <div className="relative z-10">
                    {/* Gray Circle Placeholder with animation */}
                    <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full mx-auto mb-6 flex items-center justify-center shadow-inner group-hover:scale-110 group-hover:shadow-lg transition-all duration-500 relative overflow-hidden">
                      {/* Animated shimmer effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      
                      {/* Optional icon or pattern */}
                      <div className="w-12 h-12 bg-gray-400/30 rounded-full group-hover:bg-blue-200/30 transition-colors duration-500" />
                    </div>
                    
                    {/* Product Name */}
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 text-center group-hover:text-blue-700 transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-600 text-center leading-relaxed flex-grow group-hover:text-gray-700 transition-colors duration-300">
                      {product.description}
                    </p>
                    
                    {/* Decorative bottom border on hover */}
                    <div className="mt-6 pt-4 border-t border-transparent group-hover:border-blue-200 transition-colors duration-300">
                      <div className="text-center">
                        <span className="text-blue-700 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 inline-flex items-center gap-1">
                          Learn More
                          <svg
                            className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-bl-full opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="mt-6 flex items-center justify-center gap-2 md:hidden">
            <div className="text-xs text-gray-500">Swipe to see more</div>
            <svg
              className="w-4 h-4 text-gray-400 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

