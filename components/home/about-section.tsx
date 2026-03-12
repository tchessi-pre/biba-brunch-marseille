"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className={cn(
            "relative transition-all duration-1000",
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
          )}>
            <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl group">
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Intérieur chaleureux du restaurant Biba Brunch"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative elements */}
            <div className={cn(
              "absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-3xl -z-10 transition-all duration-1000 delay-300",
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
            )} />
            <div className={cn(
              "absolute -top-6 -left-6 w-24 h-24 bg-secondary rounded-3xl -z-10 transition-all duration-1000 delay-500",
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
            )} />
          </div>

          {/* Content */}
          <div className={cn(
            "transition-all duration-1000 delay-200",
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
          )}>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Bienvenue chez nous
            </span>
            
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Un brunch fait maison, avec amour
            </h2>
            
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Chez Biba Brunch, nous vous proposons une expérience culinaire unique 
              inspirée des meilleurs brunchs américains. Chaque plat est préparé 
              avec des ingrédients frais et de qualité, dans une ambiance 
              chaleureuse inspirée des cafés d&apos;Amsterdam.
            </p>
            
            <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
              Créé par Mélanie et Patrice Moraldo, Biba Brunch tire son nom de 
              leur grand-mère bien-aimée, surnommée &quot;Biba&quot;. Un lieu de partage 
              où tradition familiale et modernité se rencontrent.
            </p>

            <div className={cn(
              "mt-8 flex flex-wrap gap-8 transition-all duration-1000 delay-400",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}>
              {[
                { value: "100%", label: "Halal" },
                { value: "Fait", label: "Maison" },
                { value: "Frais", label: "Chaque jour" },
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className={cn(
                    "transition-all duration-700",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  )}
                  style={{ transitionDelay: `${500 + index * 100}ms` }}
                >
                  <p className="text-4xl font-serif font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            <Button
              asChild
              className={cn(
                "mt-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6",
                "hover:scale-105 transition-all duration-300",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
              style={{ transitionDelay: "700ms" }}
            >
              <Link href="/a-propos">
                En savoir plus
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
