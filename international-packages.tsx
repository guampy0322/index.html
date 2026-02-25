import { DestinationCard } from "./destination-card"

const internationalDestinations = [
  {
    image: "/images/madrid.jpg",
    title: "Madrid, Espania",
    description: "Designado 'Mejor Destino Europeo 2026'. Puerta de entrada a Europa con el Museo del Prado y la Gran Via.",
    price: "$5.800.000",
    badge: "Especial 2026",
    duration: "7D / 6N",
    rating: 4.9,
    includes: ["Tiquetes directos", "Hotel centrico", "Museo Prado", "Seguro"],
    whatsappMessage: "Hola! Me interesa el paquete a Madrid, Espania. Quiero mas informacion.",
  },
  {
    image: "/images/punta-cana.jpg",
    title: "Punta Cana",
    description: "El rey del Todo Incluido para familias y parejas. Resort 5 estrellas con barra libre y deportes acuaticos.",
    price: "$4.200.000",
    badge: "Todo Incluido",
    duration: "5D / 4N",
    rating: 4.8,
    includes: ["Vuelos", "Resort 5*", "Barra libre", "Deportes"],
    whatsappMessage: "Hola! Me interesa el paquete a Punta Cana. Quiero mas informacion.",
  },
  {
    image: "/images/rio.jpg",
    title: "Rio de Janeiro",
    description: "El destino con mayor crecimiento de busqueda (+124%). Cristo Redentor, Pan de Azucar y Copacabana.",
    price: "$4.900.000",
    badge: "Tendencia 2026",
    duration: "6D / 5N",
    rating: 4.7,
    includes: ["Tiquetes", "Hotel Copacabana", "Cristo", "Pan Azucar"],
    whatsappMessage: "Hola! Me interesa el paquete a Rio de Janeiro. Quiero mas informacion.",
  },
  {
    image: "/images/dubai.jpg",
    title: "Dubai & Turquia",
    description: "El paquete de lujo y cultura mas deseado. Crucero por el Bosforo y tour por el Burj Khalifa.",
    price: "$9.500.000",
    badge: "Lujo",
    duration: "10D / 9N",
    rating: 4.9,
    includes: ["Vuelos intl", "Hoteles lujo", "Crucero", "Burj Khalifa"],
    whatsappMessage: "Hola! Me interesa el paquete a Dubai y Turquia. Quiero mas informacion.",
  },
  {
    image: "/images/cancun.jpg",
    title: "Mexico & Cancun",
    description: "Cultura azteca y fiesta en el Caribe. Piramides de Teotihuacan y playas de la Zona Hotelera.",
    price: "$3.800.000",
    badge: "Mas Popular",
    duration: "6D / 5N",
    rating: 4.8,
    includes: ["Vuelos", "Piramides", "Hotel Zona Hotelera", "Traslados"],
    whatsappMessage: "Hola! Me interesa el paquete a Mexico y Cancun. Quiero mas informacion.",
  },
]

export function InternationalPackages() {
  return (
    <section id="internacionales" className="bg-muted px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
            Tendencias 2026
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Paquetes Internacionales</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Viaja desde Colombia al mundo con los mejores precios. Tiquetes aereos, hoteles de primera y asistencia completa.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {internationalDestinations.map((dest) => (
            <DestinationCard key={dest.title} {...dest} />
          ))}
        </div>
      </div>
    </section>
  )
}
