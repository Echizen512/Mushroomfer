"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Instagram, Heart, Palette, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { FloatingParticles } from "@/components/floating-particles"
import { Services } from "@/components/services"

export default function ArtistPortfolio() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])

  const artworks = [
    { id: 1, title: "Obra 1", category: "Acuarela", image: "/placeholder.svg?height=400&width=300&text=Artwork+1" },
    { id: 2, title: "Obra 2", category: "Digital", image: "/placeholder.svg?height=400&width=300&text=Artwork+2" },
    { id: 3, title: "Obra 3", category: "Óleo", image: "/placeholder.svg?height=400&width=300&text=Artwork+3" },
    { id: 4, title: "Obra 4", category: "Mixta", image: "/placeholder.svg?height=400&width=300&text=Artwork+4" },
    { id: 5, title: "Obra 5", category: "Acuarela", image: "/placeholder.svg?height=400&width=300&text=Artwork+5" },
    { id: 6, title: "Obra 6", category: "Digital", image: "/placeholder.svg?height=400&width=300&text=Artwork+6" },
  ]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const setCanvasSize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    setCanvasSize()
    window.addEventListener("resize", setCanvasSize)

    const colors = [
      "rgba(255, 182, 193, 0.3)",
      "rgba(173, 216, 230, 0.3)",
      "rgba(221, 160, 221, 0.3)",
      "rgba(255, 218, 185, 0.3)",
      "rgba(152, 251, 152, 0.3)",
    ]

    interface Drop {
      x: number
      y: number
      radius: number
      color: string
      vx: number
      vy: number
      life: number
      maxLife: number
    }

    const drops: Drop[] = []

    const createDrop = () => {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 50 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 0,
        maxLife: Math.random() * 200 + 100,
      })
    }

    let animationFrameId: number

    const animate = () => {
      ctx.fillStyle = "rgba(255, 255, 255, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      if (Math.random() < 0.02 && drops.length < 15) createDrop()

      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i]
        drop.life++
        drop.x += drop.vx
        drop.y += drop.vy

        const alpha = Math.sin((drop.life / drop.maxLife) * Math.PI)
        const currentRadius = drop.radius * (1 + Math.sin(drop.life * 0.02) * 0.3)

        const gradient = ctx.createRadialGradient(
          drop.x,
          drop.y,
          0,
          drop.x,
          drop.y,
          currentRadius
        )

        gradient.addColorStop(0, drop.color.replace("0.3", (alpha * 0.4).toFixed(2)))
        gradient.addColorStop(0.7, drop.color.replace("0.3", (alpha * 0.2).toFixed(2)))
        gradient.addColorStop(1, drop.color.replace("0.3", "0"))

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(drop.x, drop.y, currentRadius, 0, Math.PI * 2)
        ctx.fill()

        if (drop.life >= drop.maxLife) {
          drops.splice(i, 1)
        }
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    for (let i = 0; i < 8; i++) createDrop()
    animate()

    return () => {
      window.removeEventListener("resize", setCanvasSize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Canvas de fondo animado */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ background: "linear-gradient(135deg, #ffeef8 0%, #f0f8ff 50%, #fff5ee 100%)" }}
      />

      {/* Partículas flotantes */}
      <FloatingParticles />

      {/* Contenido principal */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.section className="min-h-screen flex items-center justify-center px-4" style={{ y }}>
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            {/* Perfil del artista */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center space-y-6"
            >
              <motion.div whileHover={{ scale: 1.05, rotate: 5 }} className="relative inline-block">
                <motion.div
                  animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                  transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute inset-0 bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full blur-lg opacity-70"
                />
                <Image
                  src="/foto.jpg?height=200&width=200&text=Profile"
                  alt="Perfil del artista"
                  width={200}
                  height={200}
                  className="relative rounded-full border-4 border-white shadow-2xl"
                />
              </motion.div>

              <div className="space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-red-700 to-pink-500 bg-clip-text text-transparent"
                >
                  Mushroomfer
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  className="text-lg text-gray-700 max-w-md mx-auto leading-relaxed"
                >
                  Artista Digital de Multi-Fandom
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    onClick={() => window.open("https://instagram.com", "_blank")}
                  >
                    <Instagram className="mr-2 h-5 w-5" />
                    Instagram
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Elemento decorativo animado */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative"
            >
              <div className="relative">
                <motion.div
                  animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    rotate: { duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" },
                    scale: { duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 rounded-full opacity-20 blur-xl"
                />
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                  <div className="grid grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.2, rotate: 15 }}
                        animate={{
                          y: [0, -10, 0],
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          y: { duration: 2 + i * 0.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                          rotate: { duration: 3 + i * 0.3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" },
                        }}
                        className="aspect-square bg-gradient-to-br from-red-700 to-pink-500 rounded-2xl flex items-center justify-center"
                      >
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>


        {/* Sección de Galería */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-5xl font-bold bg-gradient-to-r from-red-700 to-pink-500 bg-clip-text text-transparent mb-6">
                Mi Portafolio
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Una colección de mis trabajos más representativos
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {artworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 50, rotate: -5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{
                    y: -15,
                    rotate: 2,
                    scale: 1.02,
                  }}
                  className="group"
                >
                  <Card className="overflow-hidden bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 border-0">
                    <div className="relative overflow-hidden">
                      <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.5 }}>
                        <Image
                          src={artwork.image || "/placeholder.svg"}
                          alt={artwork.title}
                          width={300}
                          height={400}
                          className="w-full h-80 object-cover"
                        />
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileHover={{ opacity: 1 }}
                        className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end justify-center pb-4"
                      >
                      </motion.div>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        whileHover={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2"
                      >
                        <Heart className="h-5 w-5 text-pink-500" />
                      </motion.div>
                    </div>
                    <motion.div className="p-6" whileHover={{ backgroundColor: "rgba(255, 255, 255, 0.95)" }}>
                      <div className="flex items-center justify-between mb-2">
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className="text-sm font-medium text-pink-500 bg-red-100 px-3 py-1 rounded-full"
                        >
                          {artwork.category}
                        </motion.span>
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                        >
                          <Sparkles className="h-4 w-4 text-yellow-500" />
                        </motion.div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{artwork.title}</h3>
                      <p className="text-gray-600 text-sm">Descripción de la obra artística</p>
                    </motion.div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Servicios */}
        <Services />


        {/* Footer artístico */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="py-16 px-4 text-center bg-gradient-to-br from-pink-200 to-pink-50"
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 6,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
              }}
              className="inline-block mb-8"
            >
              <div className="bg-gradient-to-r from-red-700 to-pink-500 p-4 rounded-full">
                <Palette className="h-12 w-12 text-white" />
              </div>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl font-bold bg-gradient-to-r from-red-700 to-pink-500 bg-clip-text text-transparent mb-4"
            >
              ¿Listo para crear algo único?
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 mb-8 text-lg"
            >
              Contacta conmigo para dar vida a tus ideas
            </motion.p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Instagram className="mr-2 h-5 w-5" />
                Instagram
              </Button>
            </motion.div>
          </div>
        </motion.footer>
      </div>
    </div>
  )
}
