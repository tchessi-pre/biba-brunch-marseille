import Image from "next/image"
import { Instagram } from "lucide-react"

const instagramImages = [
  { src: "/images/pancakes.jpg", alt: "Pancakes aux fruits frais" },
  { src: "/images/avocado-toast.jpg", alt: "Avocado Toast" },
  { src: "/images/restaurant-interior.jpg", alt: "Intérieur du restaurant" },
  { src: "/images/eggs-benedict.jpg", alt: "Eggs Benedict" },
  { src: "/images/waffles.jpg", alt: "Gaufres belges" },
  { src: "/images/terrace.jpg", alt: "Terrasse du restaurant" },
]

export function InstagramSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider flex items-center justify-center gap-2">
            <Instagram className="h-4 w-4" />
            @bibabrunch
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Suivez-nous sur Instagram
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Partagez vos moments gourmands avec #BibaBrunch
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {instagramImages.map((image, index) => (
            <a
              key={index}
              href="https://instagram.com/bibabrunch"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
