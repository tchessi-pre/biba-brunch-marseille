"use client"

import { Star, Quote } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

const reviews = [
  {
    name: "Sophie M.",
    rating: 5,
    text: "Le meilleur brunch de Marseille ! Les pancakes sont divins et l'ambiance est super chaleureuse. On reviendra c'est sûr !",
    date: "Il y a 2 semaines",
  },
  {
    name: "Thomas L.",
    rating: 5,
    text: "Eggs Benedict parfaitement exécutés. Service impeccable et cadre magnifique. Une adresse à ne pas manquer près du Vieux-Port.",
    date: "Il y a 1 mois",
  },
  {
    name: "Amira K.",
    rating: 5,
    text: "Enfin un brunch 100% halal de qualité ! Tout est fait maison et ça se sent. Le chicken & waffle est incroyable.",
    date: "Il y a 3 semaines",
  },
]

export function ReviewsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>()

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-primary/5 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={cn(
          "text-center max-w-2xl mx-auto mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Témoignages
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Ce que nos clients disent
          </h2>
          <div className="mt-4 flex items-center justify-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
            <span className="text-muted-foreground">4.9/5 sur Google</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={cn(
                "bg-card rounded-3xl p-8 shadow-lg relative group",
                "hover:shadow-xl hover:-translate-y-1 transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/20 group-hover:text-primary/40 transition-colors duration-300" />
              
              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={cn(
                      "h-4 w-4 fill-primary text-primary transition-all duration-300",
                      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                    )}
                    style={{ transitionDelay: `${400 + index * 150 + i * 50}ms` }}
                  />
                ))}
              </div>
              
              <p className="text-foreground leading-relaxed mb-6">
                &quot;{review.text}&quot;
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
