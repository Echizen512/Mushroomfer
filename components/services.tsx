"use client"

import { motion } from "framer-motion"

const imageSources = [
  "/oc.jpg",
  "/chibi.jpg",
  "/sticker.jpg",
  "/services.jpg",
]

export function Services() {
  return (
    <section className="relative py-20 px-4">
      {/* Canvas de fondo */}
      <canvas
        id="backgroundCanvas"
        className="absolute top-0 left-0 w-full h-full -z-10"
      />

      {/* Contenido principal */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
        {imageSources.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -8 }}
            className="overflow-hidden rounded-lg shadow-xl bg-white h-[400px]"
          >
            <div className="p-2 w-full h-full">
              <img
                src={src}
                alt={`Imagen ${index + 1}`}
                className="w-full h-full object-fill"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
