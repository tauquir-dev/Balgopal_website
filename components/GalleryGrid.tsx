'use client'

import Image from 'next/image'

const galleryImages = [
  { src: '/ourstory.webp', title: 'Manufacturing Unit' },
  { src: '/ourstory.webp', title: 'Quality Control' },
  { src: '/ourstory.webp', title: 'Packaging Process' },
  { src: '/ourstory.webp', title: 'Poultry Feed Production' },
  { src: '/ourstory.webp', title: 'Warehouse Facility' },
  { src: '/ourstory.webp', title: 'Export Packaging' },
  { src: '/ourstory.webp', title: 'Research & Development' },
  { src: '/ourstory.webp', title: 'Farm Testing' },
]

export default function GalleryGrid() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-14 animate-fade-in-up">
          Moments from Our Journey
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                animate-fade-in-up
              "
            >
              {/* Image */}
              <div className="relative h-56 sm:h-64 md:h-72">
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition" />

              {/* Caption */}
              <div
                className="
                  absolute bottom-0 left-0 right-0
                  p-4
                  translate-y-full
                  group-hover:translate-y-0
                  transition-transform
                  duration-300
                "
              >
                <p className="text-white font-semibold text-sm">
                  {img.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
