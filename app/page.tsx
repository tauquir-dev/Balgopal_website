import Header from '@/components/Header'
import Hero from '@/components/Hero'
import AboutUs from '@/components/AboutUs'
import WhatWeDo from '@/components/WhatWeDo'
import OurProducts from '@/components/OurProducts'
import OurStory from '@/components/OurStory'
import Testimonials from '@/components/Testimonials'
import CallToAction from '@/components/CallToAction'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <AboutUs />
      <WhatWeDo />
      <OurProducts />
      <OurStory />
      <Testimonials />
      <CallToAction />
      <Footer />
    </main>
  )
}

