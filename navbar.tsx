"use client"

import { useState } from "react"
import { Plane, Menu, X } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Plane className="h-7 w-7 text-secondary" />
          <span className="text-xl font-extrabold tracking-tight">
            Mundo<span className="text-secondary">Viajes</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          <Link href="#inicio" className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
            Inicio
          </Link>
          <Link href="#nacionales" className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
            Colombia
          </Link>
          <Link href="#internacionales" className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
            Internacional
          </Link>
          <Link href="#servicios" className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
            Servicios
          </Link>
          <a
            href="https://wa.me/573242211371?text=Hola!%20Vengo%20de%20la%20web%20y%20quiero%20cotizar%20un%20viaje"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground transition-transform hover:scale-105"
          >
            Cotizar Ahora
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-primary-foreground md:hidden"
          aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-primary-foreground/10 bg-primary px-6 pb-6 md:hidden">
          <div className="flex flex-col gap-4 pt-4">
            <Link href="#inicio" onClick={() => setIsOpen(false)} className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
              Inicio
            </Link>
            <Link href="#nacionales" onClick={() => setIsOpen(false)} className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
              Colombia
            </Link>
            <Link href="#internacionales" onClick={() => setIsOpen(false)} className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
              Internacional
            </Link>
            <Link href="#servicios" onClick={() => setIsOpen(false)} className="text-sm font-medium text-primary-foreground/90 transition-colors hover:text-secondary">
              Servicios
            </Link>
            <a
              href="https://wa.me/573242211371?text=Hola!%20Vengo%20de%20la%20web%20y%20quiero%20cotizar%20un%20viaje"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-secondary px-5 py-2.5 text-center text-sm font-bold text-secondary-foreground transition-transform hover:scale-105"
            >
              Cotizar Ahora
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
