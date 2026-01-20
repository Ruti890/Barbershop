"use client"

import { useEffect, useRef, useState } from "react"
import { Scissors, Award, Users } from "lucide-react"

export function About() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const values = [
    {
      icon: Scissors,
      title: "Precisión",
      description: "Cada corte es una obra de arte, ejecutado con técnica impecable",
    },
    {
      icon: Award,
      title: "Excelencia",
      description: "Comprometidos con los más altos estándares de calidad",
    },
    {
      icon: Users,
      title: "Comunidad",
      description: "Un espacio donde los caballeros se sienten como en casa",
    },
  ]

  return (
    <section
      id="nosotros"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="/images/team.jpg"
                alt="Equipo de Black Crown Barber"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            {/* Decorative frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm">
              Sobre Nosotros
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-foreground">
              Una Tradición de
              <span className="text-primary"> Excelencia</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Desde 2015, Black Crown Barber ha sido el destino preferido para
              caballeros que buscan más que un simple corte de cabello. Somos
              artesanos del estilo, dedicados a realzar la confianza y personalidad
              de cada cliente que cruza nuestras puertas.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Nuestro equipo de barberos expertos combina técnicas clásicas con
              tendencias contemporáneas, creando looks únicos que reflejan tu
              individualidad.
            </p>

            {/* Values */}
            <div className="grid sm:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`text-center p-4 rounded-lg bg-secondary/50 transition-all duration-500 hover:bg-secondary ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${400 + index * 150}ms` }}
                >
                  <value.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
    </section>
  )
}
