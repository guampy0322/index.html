import { Plane, Hotel, Shield, Headphones, CreditCard, Map } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Tiquetes Aereos",
    description: "Vuelos nacionales e internacionales con las mejores aerolineas y tarifas competitivas.",
  },
  {
    icon: Hotel,
    title: "Hoteles & Resorts",
    description: "Alojamiento de calidad desde economico hasta 5 estrellas en los mejores destinos.",
  },
  {
    icon: Shield,
    title: "Seguro de Viaje",
    description: "Proteccion completa para ti y tu familia durante todo el viaje. Asistencia medica incluida.",
  },
  {
    icon: Headphones,
    title: "Asesoria 24/7",
    description: "Nuestro equipo de expertos te acompania antes, durante y despues de tu viaje.",
  },
  {
    icon: CreditCard,
    title: "Planes de Pago",
    description: "Financia tu viaje con cuotas accesibles. Aceptamos todas las tarjetas y transferencias.",
  },
  {
    icon: Map,
    title: "Tours Personalizados",
    description: "Disenamos el viaje perfecto segun tus gustos, presupuesto y fechas preferidas.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="bg-background px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-accent/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
            Todo lo que necesitas
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Nuestros Servicios</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Nos encargamos de cada detalle para que tu solo te preocupes por disfrutar el viaje.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-card-foreground">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
