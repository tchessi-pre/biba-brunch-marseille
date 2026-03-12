"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

const dishes = [
  {
    name: "Eggs Benedict",
    description: "Oeufs pochés, sauce hollandaise, muffin anglais",
    image: "/images/eggs-benedict.jpg",
    price: "14,90€",
  },
  {
    name: "Avocado Toast",
    description: "Avocat frais, oeuf poché, pain artisanal",
    image: "/images/avocado-toast.jpg",
    price: "12,90€",
  },
  {
    name: "Pancakes",
    description: "Moelleux, fruits frais, sirop d'érable",
    image: "/images/pancakes.jpg",
    price: "11,90€",
  },
  {
    name: "Chicken & Waffle",
    description: "Poulet croustillant, gaufre moelleuse, sirop",
    image: "/images/chicken-waffle.jpg",
    price: "16,90€",
  },
]

export function PopularDishes() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-secondary/50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={cn(
          "text-center max-w-2xl mx-auto transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Nos spécialités
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Les plats les plus populaires
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Découvrez nos créations signatures, préparées avec passion chaque jour.
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dishes.map((dish, index) => (
            <div
              key={dish.name}
              className={cn(
                "group bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500",
                "hover:-translate-y-2",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="aspect-square relative overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="absolute bottom-4 left-4 text-white font-bold text-lg opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  {dish.price}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {dish.name}
                  </h3>
                  <span className="text-primary font-bold group-hover:scale-110 transition-transform duration-300">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-2 text-muted-foreground text-sm">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={cn(
          "mt-12 text-center transition-all duration-700 delay-500",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <Button
            asChild
            size="lg"
            className={cn(
              "rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8",
              "hover:scale-105 transition-all duration-300"
            )}
          >
            <Link href="/menu">
              Voir toute la carte
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
