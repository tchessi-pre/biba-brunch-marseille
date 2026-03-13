import Image from "next/image"
import { Instagram } from "lucide-react"
import { SectionHeader } from "@/components/section-header"

const instagramImages = [
  {
    src: "/images/pancakes-cascade.jpg",
    alt: "Pancakes aux fruits frais",
    href: "https://www.instagram.com/biba_marseille/p/DVf0HTijGkn/",
  },
  { src: "/images/love-toast.jpg", alt: "Toast avec amour", href: "https://www.instagram.com/biba_marseille/p/DVf0HTijGkn/" },
  {
    src: "/images/restaurant-interior.jpg",
    alt: "Intérieur du restaurant",
    href: "https://www.instagram.com/biba_marseille/p/DVQW10uAN_B/",
  },
  { src: "/images/eggs-benedict.jpg", alt: "Eggs Benedict", href: "https://www.instagram.com/biba_marseille/p/DVnh-ByjXq6/" },
  { src: "/images/gauffre-coeur.jpg", alt: "Gaufres belges", href: "https://www.instagram.com/biba_marseille/" },
  { src: "/images/together.jpg", alt: "Ensemble", href: "https://www.instagram.com/biba_marseille/p/DVYFLhFCPun/" },
]

export function InstagramSection() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <SectionHeader
          eyebrow="biba_marseille"
          eyebrowIcon={<Instagram className="h-4 w-4" />}
          title="Suivez-nous sur Instagram"
          description="Partagez vos moments gourmands avec #BibaBrunch"
          showGlow
          showDivider
          className="mb-12"
        />

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {instagramImages.map((image, index) => (
            <a
              key={index}
              href={image.href}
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
