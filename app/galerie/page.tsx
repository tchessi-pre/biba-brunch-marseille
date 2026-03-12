"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Instagram, Camera } from "lucide-react"
import { cn } from "@/lib/utils"
import { PageHero } from "@/components/page-hero"

const galleryImages = [
  { src: "/images/hero-brunch.jpg", alt: "Table de brunch complète", category: "plats" },
  { src: "/images/restaurant-interior.jpg", alt: "Intérieur du restaurant", category: "restaurant" },
  { src: "/images/pancakes.jpg", alt: "Pancakes aux fruits frais", category: "plats" },
  { src: "/images/eggs-benedict.jpg", alt: "Eggs Benedict", category: "plats" },
  { src: "/images/terrace.jpg", alt: "Terrasse du restaurant", category: "restaurant" },
  { src: "/images/avocado-toast.jpg", alt: "Avocado Toast", category: "plats" },
  { src: "/images/gallery-1.jpg", alt: "Brunch entre amis", category: "plats" },
  { src: "/images/gallery-2.jpg", alt: "Coin cosy du restaurant", category: "restaurant" },
  { src: "/images/chicken-waffle.jpg", alt: "Chicken & Waffle", category: "plats" },
  { src: "/images/waffles.jpg", alt: "Gaufres belges", category: "plats" },
  { src: "/images/gallery-3.jpg", alt: "Açaí Bowl", category: "plats" },
  { src: "/images/gallery-4.jpg", alt: "Latte Art", category: "plats" },
  { src: "/images/french-toast.jpg", alt: "Pain perdu maison", category: "plats" },
  { src: "/images/cookie-xl.jpg", alt: "Cookie XL", category: "plats" },
  { src: "/images/founders.jpg", alt: "Nos fondateurs", category: "restaurant" },
]

const categories = [
  { id: "all", name: "Tout" },
  { id: "plats", name: "Nos Plats" },
  { id: "restaurant", name: "Le Restaurant" },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const filteredImages =
    activeCategory === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <div>
      <PageHero
        badge="@bibabrunch"
        badgeIcon={<Instagram className="h-4 w-4" />}
        title="Notre Galerie"
        subtitle="Plongez dans l'univers de Biba Brunch à travers nos photos"
        image="/images/gallery-1.jpg"
        imageAlt="Galerie photo Biba Brunch"
        height="medium"
        overlay="gradient"
      />

      {/* Filter Tabs */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image.src)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl aspect-square cursor-pointer",
                  index % 5 === 0 && "md:col-span-2 md:row-span-2"
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes={
                    index % 5 === 0
                      ? "(max-width: 768px) 100vw, 50vw"
                      : "(max-width: 768px) 50vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-medium">{image.alt}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Instagram className="h-12 w-12 mx-auto mb-4" />
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Suivez-nous sur Instagram
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Partagez vos moments gourmands avec #BibaBrunch
          </p>
          <a
            href="https://instagram.com/bibabrunch"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 px-8 py-3 bg-primary-foreground text-primary rounded-full font-medium hover:bg-primary-foreground/90 transition-colors"
          >
            <Instagram className="h-5 w-5" />
            @bibabrunch
          </a>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 p-2 rounded-full bg-background/10 hover:bg-background/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="h-6 w-6 text-white" />
            <span className="sr-only">Fermer</span>
          </button>
          <div className="relative max-w-5xl w-full aspect-[4/3]">
            <Image
              src={selectedImage}
              alt="Image agrandie"
              fill
              className="object-contain"
              sizes="100vw"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  )
}
