"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#192136] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-20 pb-10">
        {/* TOP GRID */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12"
        >
          {/* BRAND */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 relative bg-white rounded-full p-2">
                <Image
                  src="/Bg_Logo.png"
                  alt="Balgopal AgroVet Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-2xl font-bold tracking-wide">
                Balgopal AgroVet
              </h3>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed max-w-md">
              Balgopal AgroVet is a trusted manufacturer and exporter of
              high-quality animal feed solutions, committed to quality,
              consistency, and long-term partnerships.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-lg font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {["Home", "Products", "Gallery", "About", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      href={`#${item.toLowerCase()}`}
                      className="text-blue-200 hover:text-white transition relative after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-white hover:after:w-full after:transition-all"
                    >
                      {item}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-lg font-semibold mb-5">Our Services</h4>
            <ul className="space-y-3 text-sm text-blue-200">
              <li>Animal Feed Manufacturing</li>
              <li>Domestic & International Supply</li>
              <li>Private Labeling</li>
              <li>Customized Feed Formulation</li>
            </ul>
          </div>

          {/* MAP */}
          <div>
            <h4 className="text-lg font-semibold mb-5">Our Location</h4>
            <div className="rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <iframe
                src="https://www.google.com/maps?q=Jagatpur,%20Cuttack,%20Odisha&output=embed"
                loading="lazy"
                className="w-full h-44 border-0"
              />
            </div>
          </div>
        </motion.div>

        {/* CONTACT STRIP */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 bg-white/5 rounded-2xl p-6 backdrop-blur-sm">
          {/* PHONE */}
          <div className="flex items-center gap-3">
            <Image
              src="/Call.svg"
              alt="Phone"
              width={22}
              height={22}
              className="invert brightness-0"
            />
            <span className="text-sm text-blue-200">
              <span className="text-white font-medium">+91 9078311796</span>
            </span>
          </div>

          {/* EMAIL */}
          <div className="flex items-center gap-3">
            <Image
              src="/Email.svg"
              alt="Email"
              width={22}
              height={22}
              className="invert brightness-0"
            />
            <span className="text-sm text-blue-200">
              <span className="text-white font-medium">
                baalgopalayur1980@gmail.com
              </span>
            </span>
          </div>

          {/* LOCATION */}
          <div className="flex items-center gap-3">
            <Image
              src="/Location.svg"
              alt="Location"
              width={22}
              height={22}
              className="invert brightness-0"
            />
            <span className="text-sm text-blue-200">
              <span className="text-white font-medium">
                Jagatpur, Cuttack, Odisha
              </span>
            </span>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-sm text-blue-300">
          © {new Date().getFullYear()} Balgopal AgroVet. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
