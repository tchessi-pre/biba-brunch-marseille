"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "À propos", href: "/a-propos" },
  { name: "Galerie", href: "/galerie" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 20)
      
      // Calculate scroll progress for the progress bar
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0
      setScrollProgress(progress)
    }
    
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          isScrolled
            ? "bg-background/80 backdrop-blur-xl shadow-lg shadow-primary/5 py-2"
            : "bg-gradient-to-b from-background/60 to-transparent py-4"
        )}
      >
        {/* Progress bar */}
        <div 
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link 
              href="/" 
              className="group flex items-center gap-3 relative"
            >
              <div className={cn(
                "flex items-center justify-center w-10 h-10 rounded-xl bg-primary text-primary-foreground font-serif font-bold text-lg transition-all duration-300",
                "group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg group-hover:shadow-primary/30"
              )}>
                B
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "font-serif text-xl font-bold tracking-tight transition-all duration-300",
                  isScrolled ? "text-foreground" : "text-foreground"
                )}>
                  Biba Brunch
                </span>
                <span className={cn(
                  "text-[10px] uppercase tracking-[0.2em] transition-all duration-300",
                  isScrolled ? "text-muted-foreground" : "text-muted-foreground"
                )}>
                  Marseille
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full",
                      isActive 
                        ? "text-primary" 
                        : "text-foreground/70 hover:text-foreground hover:bg-primary/5"
                    )}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                    )}
                  </Link>
                )
              })}
            </div>

            {/* CTA Buttons - Desktop */}
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <Button
                asChild
                variant="ghost"
                size="sm"
                className="rounded-full text-foreground/70 hover:text-foreground hover:bg-primary/5"
              >
                <a 
                  href="https://maps.google.com/?q=5+Rue+Saint-Saëns+13001+Marseille" 
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" />
                  Itinéraire
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                className={cn(
                  "rounded-full px-5 transition-all duration-300",
                  "bg-primary hover:bg-primary/90 text-primary-foreground",
                  "shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30",
                  "hover:scale-105"
                )}
              >
                <a href="tel:+33788202512">
                  <Phone className="mr-2 h-4 w-4" />
                  Réserver
                </a>
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className={cn(
                "lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300",
                isOpen 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-primary/10 text-foreground hover:bg-primary/20"
              )}
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
            >
              <span className="sr-only">
                {isOpen ? "Fermer le menu" : "Ouvrir le menu"}
              </span>
              <div className="relative w-5 h-5">
                <span className={cn(
                  "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                  isOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"
                )} />
                <span className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 w-5 h-0.5 bg-current transition-all duration-300",
                  isOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
                )} />
                <span className={cn(
                  "absolute left-0 w-5 h-0.5 bg-current transition-all duration-300",
                  isOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"
                )} />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          isOpen ? "visible" : "invisible"
        )}
      >
        {/* Backdrop */}
        <div 
          className={cn(
            "absolute inset-0 bg-foreground/20 backdrop-blur-sm transition-opacity duration-500",
            isOpen ? "opacity-100" : "opacity-0"
          )}
          onClick={() => setIsOpen(false)}
        />
        
        {/* Menu Panel */}
        <div 
          className={cn(
            "absolute top-0 right-0 h-full w-full max-w-sm bg-background shadow-2xl transition-transform duration-500 ease-out",
            isOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col h-full pt-24 pb-8 px-6">
            {/* Navigation Links */}
            <nav className="flex-1 space-y-2">
              {navigation.map((item, index) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-4 px-4 py-4 rounded-2xl text-lg font-medium transition-all duration-300",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-foreground/70 hover:bg-muted hover:text-foreground",
                      isOpen && "animate-fade-in-up"
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => setIsOpen(false)}
                  >
                    <span className={cn(
                      "w-2 h-2 rounded-full transition-all duration-300",
                      isActive ? "bg-primary scale-100" : "bg-muted-foreground/30 scale-75"
                    )} />
                    {item.name}
                  </Link>
                )
              })}
            </nav>

            {/* Mobile CTA Buttons */}
            <div className="space-y-3 pt-6 border-t border-border">
              <Button
                asChild
                variant="outline"
                className="w-full rounded-2xl h-14 text-base"
              >
                <a 
                  href="https://maps.google.com/?q=5+Rue+Saint-Saëns+13001+Marseille" 
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-5 w-5" />
                  Voir l{"'"}itinéraire
                </a>
              </Button>
              <Button
                asChild
                className="w-full rounded-2xl h-14 text-base bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20"
              >
                <a href="tel:+33788202512">
                  <Phone className="mr-2 h-5 w-5" />
                  Appeler pour réserver
                </a>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="pt-6 text-center text-sm text-muted-foreground">
              <p>5 Rue Saint-Saëns, 13001 Marseille</p>
              <p className="mt-1">Ouvert du Mercredi au Dimanche</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
