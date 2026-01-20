"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Scissors, CircleDot, Sparkles, Crown } from "lucide-react"

const services = [
  {
    icon: Scissors,
    title: "Corte Clásico",
    description: "Técnicas tradicionales perfeccionadas para un look atemporal y elegante",
    price: "$25",
    duration: "30 min",
  },
  {
    icon: CircleDot,
    title: "Fade",
    description: "Degradados precisos y modernos que marcan tendencia en estilo urbano",
    price: "$30",
    duration: "45 min",
  },
  {
    icon: Sparkles,
    title: "Barba",
    description: "Perfilado y afeitado profesional con navaja para una barba impecable",
    price: "$20",
    duration: "25 min",
  },
  {
    icon: Crown,
    title: "Corte + Barba",
    description: "La experiencia completa: corte de cabello y servicio de barba premium",
    price: "$40",
    duration: "60 min",
  },
  {
    icon: Sparkles,
    title: "Tratamiento Premium",
    description: "Mascarillas, tratamientos capilares y cuidado facial de lujo",
    price: "$55",
    duration: "75 min",
  },
]

export function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="servicios"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Nuestros Servicios
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-foreground">
            Servicios <span className="text-primary">Premium</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Cada servicio es una experiencia diseñada para realzar tu estilo único
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Card
              key={service.title}
              className={`group bg-card border-border hover:border-primary/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.15)] hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="font-serif text-xl text-card-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-2xl font-bold text-primary">
                    {service.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {service.duration}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
    </section>
  )
}
