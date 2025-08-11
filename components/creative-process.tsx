"use client"

import { motion } from "framer-motion"
import { Lightbulb, Palette, Brush, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"

const processSteps = [
  {
    icon: Lightbulb,
    title: "Inspiración",
    description: "Cada obra nace de una chispa creativa única",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: Palette,
    title: "Conceptualización",
    description: "Desarrollo de ideas y paletas de colores",
    color: "from-pink-400 to-purple-500",
  },
  {
    icon: Brush,
    title: "Creación",
    description: "El momento mágico donde todo cobra vida",
    color: "from-blue-400 to-cyan-500",
  },
  {
    icon: Sparkles,
    title: "Finalización",
    description: "Los últimos detalles que hacen la diferencia",
    color: "from-green-400 to-emerald-500",
  },
]

export function CreativeProcess() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-6">
            Mi Proceso Creativo
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada obra es un viaje único que sigue estos pasos fundamentales
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group"
            >
              <Card className="p-8 text-center bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 border-0 h-full">
                <motion.div
                  className={`inline-flex p-4 rounded-full bg-gradient-to-r ${step.color} mb-6`}
                >
                  <step.icon className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
