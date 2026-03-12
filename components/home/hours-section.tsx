"use client"

import { Clock, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

const hours = [
  { day: "Lundi", hours: "Fermé", open: false },
  { day: "Mardi", hours: "Fermé", open: false },
  { day: "Mercredi", hours: "10h – 16h", open: true },
  { day: "Jeudi", hours: "10h – 16h", open: true },
  { day: "Vendredi", hours: "10h – 16h", open: true },
  { day: "Samedi", hours: "10h – 17h", open: true },
  { day: "Dimanche", hours: "10h – 17h", open: true },
]

export function HoursSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>()
  
  // Get current day (0 = Sunday, 1 = Monday, etc.)
  const today = new Date().getDay()
  // Convert to our array index (0 = Monday)
  const todayIndex = today === 0 ? 6 : today - 1

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-background overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "bg-card rounded-3xl p-8 md:p-12 shadow-xl transition-all duration-1000",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        )}>
          {/* Header */}
          <div className="text-center mb-10">
            <div className={cn(
              "inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4 transition-all duration-700 delay-200",
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
            )}>
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h2 className={cn(
              "font-serif text-3xl sm:text-4xl font-bold text-foreground transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Horaires d&apos;ouverture
            </h2>
            <p className={cn(
              "mt-2 text-muted-foreground transition-all duration-700 delay-400",
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Venez nous rendre visite près du Vieux-Port
            </p>
          </div>

          {/* Hours Grid */}
          <div className="space-y-3 max-w-md mx-auto">
            {hours.map((item, index) => (
              <div
                key={item.day}
                className={cn(
                  "flex items-center justify-between p-4 rounded-xl transition-all duration-500",
                  index === todayIndex
                    ? "bg-primary/10 border-2 border-primary"
                    : "bg-muted/50 hover:bg-muted/80",
                  isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                )}
                style={{ transitionDelay: `${400 + index * 75}ms` }}
              >
                <div className="flex items-center gap-3">
                  {index === todayIndex && (
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  )}
                  <span className={`font-medium ${index === todayIndex ? "text-primary" : "text-foreground"}`}>
                    {item.day}
                  </span>
                  {index === todayIndex && (
                    <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      Aujourd&apos;hui
                    </span>
                  )}
                </div>
                <span className={item.open ? "text-foreground font-medium" : "text-muted-foreground"}>
                  {item.hours}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className={cn(
            "mt-10 text-center transition-all duration-700 delay-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <Button
              asChild
              size="lg"
              className={cn(
                "rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8",
                "hover:scale-105 transition-all duration-300",
                "shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
              )}
            >
              <a href="tel:+33788202512">
                <Phone className="mr-2 h-5 w-5" />
                Appelez-nous : 07 88 20 25 12
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
