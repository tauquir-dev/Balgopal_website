'use client'

import Image from 'next/image'

const products = [
  {
    title: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s.',
    color: 'bg-blue-300',
    reverse: false,
  },
  {
    title: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s.',
    color: 'bg-green-300',
    reverse: true,
  },
  {
    title: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s.',
    color: 'bg-yellow-200',
    reverse: false,
  },
  {
    title: 'Product Name',
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry’s standard dummy text ever since the 1500s.',
    color: 'bg-red-300',
    reverse: true,
  },
]

export default function ProductCategory() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 space-y-20">
        {products.map((item, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 items-center gap-10 ${
              item.reverse ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* IMAGE BLOCK */}
            <div
              className={`relative h-[200px] sm:h-[260px] md:h-[320px] ${
                item.reverse ? 'md:order-2' : ''
              }`}
            >
              <div
                className={`absolute inset-y-0 ${
                  item.reverse ? 'right-0' : 'left-0'
                } w-[70%] ${item.color} rounded-l-full ${
                  item.reverse ? 'rounded-l-none rounded-r-full' : ''
                }`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[180px] h-[180px] bg-gray-200 rounded-lg" />
              </div>
            </div>

            {/* TEXT BLOCK */}
            <div
              className={`${
                item.reverse ? 'md:order-1 text-left' : 'text-left'
              }`}
            >
              <h3 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
