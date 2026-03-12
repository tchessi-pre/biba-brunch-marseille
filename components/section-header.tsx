import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  eyebrowIcon?: ReactNode
  title: string
  description?: string
  align?: "left" | "center"
  showGlow?: boolean
  showDivider?: boolean
  constrained?: boolean
  isVisible?: boolean
  className?: string
  children?: ReactNode
}

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = "center",
  showGlow = false,
  showDivider = false,
  constrained = true,
  isVisible,
  className,
  children,
}: SectionHeaderProps) {
  const hasRevealState = typeof isVisible === "boolean"

  return (
    <div
      className={cn(
        "relative",
        constrained ? "max-w-2xl mx-auto" : null,
        align === "center" ? "text-center" : "text-left",
        hasRevealState ? "transition-all duration-700" : null,
        hasRevealState ? (isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8") : null,
        className
      )}
    >
      {showGlow && (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-1/2 top-0 h-24 w-72 -translate-x-1/2 -translate-y-1/2 bg-primary/15 blur-3xl",
            align === "left" && "left-0 translate-x-0"
          )}
        />
      )}

      {eyebrow && (
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary border border-primary/20 text-sm font-medium uppercase tracking-wider",
            align === "center" ? "justify-center" : "justify-start"
          )}
        >
          {eyebrowIcon}
          {eyebrow}
        </span>
      )}

      <h2 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight text-balance">
        {title}
      </h2>

      {showDivider && (
        <div className={cn("mt-6 flex", align === "center" ? "justify-center" : "justify-start")}>
          <div className="h-1 w-24 rounded-full bg-linear-to-r from-primary via-accent to-primary" />
        </div>
      )}

      {description && (
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed text-pretty">{description}</p>
      )}

      {children}
    </div>
  )
}
