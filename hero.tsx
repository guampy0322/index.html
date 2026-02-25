"use client"

import { useState } from "react"
import { Search, MapPin, Calendar, Users } from "lucide-react"
import Image from "next/image"

export function Hero() {
  const [destination, setDestination] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState("2")

  const handleSearch = () => {
    const message = `Hola! Quiero cotizar un viaje a ${destination || "un destino"} para ${passengers} persona(s) en la fecha ${date || "por definir"}.`
    const url = `https://wa.me/573242211371?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <section id="inicio" className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-travel.jpg"
          alt="Destino paradisiaco de playa"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/30 to-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <h1 className="mb-4 font-serif text-4xl font-bold leading-tight tracking-tight text-primary-foreground drop-shadow-lg md:text-6xl lg:text-7xl">
          <span className="text-balance">Tu proxima aventura comienza aqui</span>
        </h1>
        <p className="mb-10 max-w-2xl text-lg text-primary-foreground/90 drop-shadow-md md:text-xl">
          Paquetes nacionales e internacionales con vuelos, hotel y todo incluido desde Colombia
        </p>

        {/* Search Box */}
        <div className="w-full max-w-4xl rounded-2xl bg-card p-4 shadow-2xl md:p-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <MapPin className="h-3.5 w-3.5" />
                Destino
              </label>
              <input
                type="text"
                placeholder="Ej: Paris, Cartagena..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Calendar className="h-3.5 w-3.5" />
                Fecha
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Users className="h-3.5 w-3.5" />
                Pasajeros
              </label>
              <input
                type="number"
                min="1"
                value={passengers}
                onChange={(e) => setPassengers(e.target.value)}
                className="rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col justify-end">
              <button
                onClick={handleSearch}
                className="flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-secondary-foreground transition-all hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
              >
                <Search className="h-4 w-4" />
                BUSCAR VIAJE
              </button>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-primary-foreground/80">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-secondary" />
            +5,000 viajeros felices
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-secondary" />
            Pagos seguros
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-secondary" />
            Asesoria 24/7
          </span>
        </div>
      </div>
    </section>
  )
}
