import Image from "next/image"
import { Plane, Clock, Star } from "lucide-react"

interface DestinationCardProps {
  image: string
  title: string
  description: string
  price: string
  badge: string
  duration: string
  rating: number
  includes: string[]
  whatsappMessage: string
}

export function DestinationCard({
  image,
  title,
  description,
  price,
  badge,
  duration,
  rating,
  includes,
  whatsappMessage,
}: DestinationCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
        <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
          <Plane className="h-3 w-3" />
          {badge}
        </span>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-card/90 px-2 py-1 text-xs font-medium text-card-foreground backdrop-blur-sm">
          <Star className="h-3 w-3 fill-secondary text-secondary" />
          {rating.toFixed(1)}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-card-foreground">{title}</h3>
          <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {duration}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>

        {/* Includes */}
        <div className="flex flex-wrap gap-1.5">
          {includes.map((item) => (
            <span
              key={item}
              className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="mt-1 flex items-center justify-between border-t border-border pt-4">
          <div>
            <span className="text-xs text-muted-foreground">Desde</span>
            <span className="block text-xl font-bold text-primary">{price}</span>
          </div>
          <a
            href={`https://wa.me/573242211371?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-primary-foreground transition-all hover:scale-105 hover:brightness-110"
          >
            Cotizar
          </a>
        </div>
      </div>
    </div>
  )
}
