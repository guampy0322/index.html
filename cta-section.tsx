import { MessageCircle, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary px-6 py-20 lg:px-8">
      {/* Decorative Elements */}
      <div className="absolute left-0 top-0 h-full w-full opacity-10">
        <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-secondary" />
        <div className="absolute -bottom-10 -right-10 h-80 w-80 rounded-full bg-accent" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <h2 className="mb-4 font-serif text-3xl font-bold text-primary-foreground md:text-4xl lg:text-5xl">
          <span className="text-balance">{"Listo para tu proxima aventura?"}</span>
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80">
          Contactanos por WhatsApp y recibe una cotizacion personalizada en minutos. Nuestros asesores estan listos para ayudarte.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://wa.me/573242211371?text=Hola!%20Quiero%20cotizar%20un%20paquete%20turistico%20personalizado."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl bg-[#25d366] px-8 py-4 text-base font-bold text-[#fff] shadow-lg transition-all hover:scale-105 hover:shadow-xl"
          >
            <MessageCircle className="h-5 w-5" />
            Escribenos por WhatsApp
          </a>
          <a
            href="tel:+573242211371"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-primary-foreground/30 px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:border-primary-foreground/60 hover:bg-primary-foreground/10"
          >
            Llamar ahora
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-8 text-sm text-primary-foreground/60">
          +57 324 221 1371 | Atencion de lunes a sabado 8am - 8pm
        </p>
      </div>
    </section>
  )
}
