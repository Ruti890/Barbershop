"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, User, Check, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const barbers = [
  { id: 1, name: "Carlos Mendoza", specialty: "Fade & Diseños" },
  { id: 2, name: "Miguel Torres", specialty: "Corte Clásico" },
  { id: 3, name: "David Ruiz", specialty: "Barba & Tratamientos" },
]

const timeSlots = [
  "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"
]

export function Booking() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedBarber, setSelectedBarber] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [isConfirmed, setIsConfirmed] = useState(false)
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

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDay = firstDay.getDay()

    const days: (Date | null)[] = []
    
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }

  const isDateDisabled = (date: Date) => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today || date.getDay() === 0
  }

  const formatMonth = (date: Date) => {
    return date.toLocaleDateString("es-ES", { month: "long", year: "numeric" })
  }

  const handleConfirm = () => {
    if (selectedBarber && selectedDate && selectedTime) {
      setIsConfirmed(true)
      setTimeout(() => {
        setIsConfirmed(false)
        setSelectedBarber(null)
        setSelectedDate(null)
        setSelectedTime(null)
      }, 3000)
    }
  }

  const days = getDaysInMonth(currentMonth)
  const weekDays = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"]

  return (
    <section
      id="reserva"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card relative overflow-hidden"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm">
            Reservaciones
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-4 mb-6 text-foreground">
            Reserva tu <span className="text-primary">Cita</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Selecciona tu barbero preferido, fecha y horario disponible
          </p>
        </div>

        {/* Confirmation Message */}
        {isConfirmed && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-md w-full bg-card border-primary animate-in zoom-in-95">
              <CardContent className="pt-8 pb-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
                  ¡Cita Confirmada!
                </h3>
                <p className="text-muted-foreground">
                  Te esperamos el{" "}
                  {selectedDate?.toLocaleDateString("es-ES", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}{" "}
                  a las {selectedTime}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Booking Grid */}
        <div
          className={`grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          {/* Barber Selection */}
          <Card className="bg-secondary/30 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif text-foreground">
                <User className="w-5 h-5 text-primary" />
                Elige tu Barbero
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => setSelectedBarber(barber.id)}
                  className={cn(
                    "w-full p-4 rounded-lg border text-left transition-all duration-300",
                    selectedBarber === barber.id
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50 bg-card"
                  )}
                >
                  <p className="font-medium text-foreground">{barber.name}</p>
                  <p className="text-sm text-muted-foreground">{barber.specialty}</p>
                </button>
              ))}
            </CardContent>
          </Card>

          {/* Calendar */}
          <Card className="bg-secondary/30 border-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between font-serif text-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Fecha
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentMonth(
                        new Date(currentMonth.setMonth(currentMonth.getMonth() - 1))
                      )
                    }
                    className="p-1 hover:bg-primary/10 rounded transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <span className="text-sm font-normal capitalize min-w-[120px] text-center text-muted-foreground">
                    {formatMonth(currentMonth)}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentMonth(
                        new Date(currentMonth.setMonth(currentMonth.getMonth() + 1))
                      )
                    }
                    className="p-1 hover:bg-primary/10 rounded transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs text-muted-foreground py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {days.map((day, index) => (
                  <button
                    key={index}
                    disabled={!day || isDateDisabled(day)}
                    onClick={() => day && setSelectedDate(day)}
                    className={cn(
                      "aspect-square p-1 text-sm rounded transition-all duration-200",
                      !day && "invisible",
                      day && isDateDisabled(day) && "text-muted-foreground/30 cursor-not-allowed",
                      day &&
                        !isDateDisabled(day) &&
                        "hover:bg-primary/10 text-foreground cursor-pointer",
                      day &&
                        selectedDate?.toDateString() === day.toDateString() &&
                        "bg-primary text-primary-foreground hover:bg-primary"
                    )}
                  >
                    {day?.getDate()}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Time Selection */}
          <Card className="bg-secondary/30 border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-serif text-foreground">
                <Clock className="w-5 h-5 text-primary" />
                Horario
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={cn(
                      "p-3 rounded-lg border text-sm font-medium transition-all duration-300",
                      selectedTime === time
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/50 text-foreground bg-card"
                    )}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Confirm Button */}
        <div
          className={`text-center mt-10 transition-all duration-1000 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Button
            size="lg"
            onClick={handleConfirm}
            disabled={!selectedBarber || !selectedDate || !selectedTime}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg font-medium tracking-wide transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirmar Cita
          </Button>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
    </section>
  )
}
