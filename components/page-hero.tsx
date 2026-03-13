"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface PageHeroProps {
  badge?: string
  badgeIcon?: ReactNode
  title: string
  subtitle?: string
  image?: string
  imageAlt?: string
  height?: "small" | "medium" | "large"
  overlay?: "light" | "dark" | "gradient"
  children?: ReactNode
}

export function PageHero({
  badge,
  badgeIcon,
  title,
  subtitle,
  image,
  imageAlt = "Hero background",
  height = "medium",
  overlay = "gradient",
  children,
}: PageHeroProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [objectPosition, setObjectPosition] = useState({ x: 50, y: 50 })
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const rafRef = useRef<number | null>(null)
  const pendingMousePositionRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsLoaded(true))
    return () => cancelAnimationFrame(id)
  }, [])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setPrefersReducedMotion(mediaQuery.matches)
    update()
    mediaQuery.addEventListener("change", update)
    return () => mediaQuery.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const pick = () => {
      const maxDelta = 18
      const x = 50 + (Math.random() * 2 - 1) * maxDelta
      const y = 50 + (Math.random() * 2 - 1) * maxDelta
      setObjectPosition({ x: Math.round(x), y: Math.round(y) })
    }

    pick()
    const id = window.setInterval(pick, 7000)
    return () => window.clearInterval(id)
  }, [prefersReducedMotion])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    pendingMousePositionRef.current = { x, y }

    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      setMousePosition(pendingMousePositionRef.current)
    })
  }

  const heightClasses = {
    small: "min-h-[40vh] py-24",
    medium: "min-h-[50vh] py-32",
    large: "min-h-[70vh] py-40",
  }

  const overlayClasses = {
    light: "bg-background/60 backdrop-blur-sm",
    dark: "bg-foreground/50",
    gradient: "bg-linear-to-b from-foreground/40 via-foreground/30 to-foreground/60",
  }

  return (
    <section
      className={cn(
        "relative flex items-center justify-center overflow-hidden pt-20",
        heightClasses[height]
      )}
      onMouseMove={handleMouseMove}
    >
      {/* Background */}
      {image ? (
        <>
          <div className="absolute inset-0 z-0">
            <div className={cn("absolute inset-0", prefersReducedMotion ? null : "animate-hero-orbit")}>
              <div className="absolute inset-0">
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  className={cn(
                    "object-cover will-change-transform transition-transform duration-1000",
                    isLoaded ? "opacity-100" : "opacity-0"
                  )}
                  priority
                  sizes="100vw"
                  style={{
                    transform: `scale(${isLoaded ? 1.05 : 1.15}) translate(${(prefersReducedMotion ? 0 : mousePosition.x) * -10}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * -10}px)`,
                    objectPosition: `${objectPosition.x}% ${objectPosition.y}%`,
                    transition: prefersReducedMotion
                      ? "transform 1000ms"
                      : "transform 1000ms, object-position 2500ms ease",
                  }}
                />
              </div>
            </div>
            <div className={cn("absolute inset-0", overlayClasses[overlay])} />
          </div>

          {/* Animated decorative elements */}
          <div className="absolute inset-0 z-1 overflow-hidden pointer-events-none">
            <div
              className={cn(
                "absolute top-1/4 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl transition-all duration-1000 delay-200",
                isLoaded ? "opacity-50 scale-100" : "opacity-0 scale-50"
              )}
              style={{
                transform: `translate(${(prefersReducedMotion ? 0 : mousePosition.x) * 30}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * 30}px)`,
              }}
            />
            <div
              className={cn(
                "absolute bottom-1/4 left-1/4 w-56 h-56 bg-accent/20 rounded-full blur-3xl transition-all duration-1000 delay-400",
                isLoaded ? "opacity-50 scale-100" : "opacity-0 scale-50"
              )}
              style={{
                transform: `translate(${(prefersReducedMotion ? 0 : mousePosition.x) * -20}px, ${(prefersReducedMotion ? 0 : mousePosition.y) * -20}px)`,
              }}
            />
          </div>

          {/* Content for image heroes */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            {badge && (
              <span
                className={cn(
                  "inline-flex items-center gap-2 px-5 py-2.5 mb-6 text-sm font-medium bg-primary/90 text-primary-foreground rounded-full shadow-lg shadow-primary/20 transition-all duration-700",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {badgeIcon}
                {badge}
              </span>
            )}

            <h1
              className={cn(
                "font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight text-balance transition-all duration-700 delay-150",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={cn(
                  "mt-6 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed text-pretty transition-all duration-700 delay-300",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {subtitle}
              </p>
            )}

            {children && (
              <div
                className={cn(
                  "mt-10 transition-all duration-700 delay-500",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {children}
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* Decorative background for non-image heroes */}
          <div className="absolute inset-0 z-0 bg-linear-to-br from-primary/5 via-background to-secondary/30">
            {/* Animated shapes */}
            <div
              className={cn(
                "absolute top-10 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl transition-all duration-1000",
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}
              style={{
                transform: `translate(${mousePosition.x * 40}px, ${mousePosition.y * 40}px)`,
              }}
            />
            <div
              className={cn(
                "absolute bottom-10 left-10 w-80 h-80 bg-secondary/50 rounded-full blur-3xl transition-all duration-1000 delay-200",
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}
              style={{
                transform: `translate(${mousePosition.x * -30}px, ${mousePosition.y * -30}px)`,
              }}
            />
            <div
              className={cn(
                "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl transition-all duration-1000 delay-400",
                isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-50"
              )}
            />

            {/* Decorative grid pattern */}
            <div
              className="absolute inset-0 text-foreground opacity-[0.03]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>

          {/* Floating decorative elements */}
          <div className="absolute inset-0 z-1 overflow-hidden pointer-events-none">
            <div
              className={cn(
                "absolute top-20 left-[15%] w-3 h-3 bg-primary/40 rounded-full transition-all duration-1000 delay-300",
                isLoaded ? "opacity-100" : "opacity-0"
              )}
              style={{
                animation: prefersReducedMotion ? "none" : "float 6s ease-in-out infinite",
              }}
            />
            <div
              className={cn(
                "absolute top-32 right-[20%] w-2 h-2 bg-accent/50 rounded-full transition-all duration-1000 delay-500",
                isLoaded ? "opacity-100" : "opacity-0"
              )}
              style={{
                animation: prefersReducedMotion ? "none" : "float 8s ease-in-out infinite reverse",
              }}
            />
            <div
              className={cn(
                "absolute bottom-32 left-[25%] w-4 h-4 bg-primary/30 rounded-full transition-all duration-1000 delay-700",
                isLoaded ? "opacity-100" : "opacity-0"
              )}
              style={{
                animation: prefersReducedMotion ? "none" : "float 7s ease-in-out infinite",
              }}
            />
            <div
              className={cn(
                "absolute bottom-20 right-[15%] w-2 h-2 bg-secondary/60 rounded-full transition-all duration-1000 delay-400",
                isLoaded ? "opacity-100" : "opacity-0"
              )}
              style={{
                animation: prefersReducedMotion ? "none" : "float 5s ease-in-out infinite reverse",
              }}
            />
          </div>

          {/* Content for non-image heroes */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
            {badge && (
              <span
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20 transition-all duration-700",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {badgeIcon}
                {badge}
              </span>
            )}

            <h1
              className={cn(
                "font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance transition-all duration-700 delay-150",
                isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              {title}
            </h1>

            {subtitle && (
              <p
                className={cn(
                  "mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty transition-all duration-700 delay-300",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {subtitle}
              </p>
            )}

            {children && (
              <div
                className={cn(
                  "mt-10 transition-all duration-700 delay-500",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                {children}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  )
}
