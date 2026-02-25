import { DestinationCard } from "./destination-card"

const nationalDestinations = [
  {
    image: "/images/san-andres.jpg",
    title: "San Andres Islas",
    description: "El mar de los 7 colores. El destino #1 en busquedas este anio. Playas paradisiacas y deportes acuaticos.",
    price: "$1.890.000",
    badge: "Vuelos Incluidos",
    duration: "4D / 3N",
    rating: 4.9,
    includes: ["Vuelos", "Hotel", "Alimentacion", "Tour bahia"],
    whatsappMessage: "Hola! Me interesa el paquete a San Andres Islas. Quiero mas informacion.",
  },
  {
    image: "/images/cartagena.jpg",
    title: "Cartagena Magica",
    description: "Historia colonial y playas de arena blanca en Baru. City tour amurallado y pasadia en islas del Rosario.",
    price: "$1.250.000",
    badge: "Mas Vendido",
    duration: "4D / 3N",
    rating: 4.8,
    includes: ["Traslados", "City tour", "Pasadia isla", "Desayunos"],
    whatsappMessage: "Hola! Me interesa el paquete a Cartagena. Quiero mas informacion.",
  },
  {
    image: "/images/eje-cafetero.jpg",
    title: "Eje Cafetero",
    description: "Paisajes verdes y la palma de cera mas alta del mundo. Salento, Valle del Cocora y fincas cafeteras.",
    price: "$980.000",
    badge: "Naturaleza",
    duration: "3D / 2N",
    rating: 4.7,
    includes: ["Fincas cafeteras", "Cocora", "Transporte", "Tiquetes"],
    whatsappMessage: "Hola! Me interesa el paquete al Eje Cafetero. Quiero mas informacion.",
  },
  {
    image: "/images/guajira.jpg",
    title: "La Guajira",
    description: "Aventura exotica entre desierto y mar Caribe. Cabo de la Vela y la cultura Wayuu en su esplendor.",
    price: "$1.450.000",
    badge: "Aventura",
    duration: "5D / 4N",
    rating: 4.6,
    includes: ["4x4", "Rancheria Wayuu", "Alimentacion", "Guia"],
    whatsappMessage: "Hola! Me interesa el paquete a La Guajira. Quiero mas informacion.",
  },
  {
    image: "/images/amazonas.jpg",
    title: "Amazonas (Leticia)",
    description: "Conexion total con la naturaleza y culturas indigenas. Isla de los Micos y delfines rosados.",
    price: "$2.100.000",
    badge: "Experiencia Unica",
    duration: "5D / 4N",
    rating: 4.8,
    includes: ["Vuelos", "Selva", "Isla Micos", "Delfines"],
    whatsappMessage: "Hola! Me interesa el paquete al Amazonas. Quiero mas informacion.",
  },
]

export function NationalPackages() {
  return (
    <section id="nacionales" className="bg-background px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-secondary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
            Lo mejor de Colombia
          </span>
          <h2 className="mb-4 font-serif text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            <span className="text-balance">Paquetes Nacionales</span>
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Descubre los destinos mas impresionantes de Colombia con paquetes todo incluido, vuelos y la mejor asesoria personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nationalDestinations.map((dest) => (
            <DestinationCard key={dest.title} {...dest} />
          ))}
        </div>
      </div>
    </section>
  )
}
