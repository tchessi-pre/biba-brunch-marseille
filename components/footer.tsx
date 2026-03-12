import Link from "next/link"
import { MapPin, Phone, Clock, Instagram } from "lucide-react"

const navigation = [
  { name: "Accueil", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "À propos", href: "/a-propos" },
  { name: "Galerie", href: "/galerie" },
  { name: "Contact", href: "/contact" },
]

const hours = [
  { day: "Lundi", hours: "10h – 16h" },
  { day: "Mardi", hours: "10h – 16h" },
  { day: "Mercredi", hours: "Fermé" },
  { day: "Jeudi", hours: "10h – 16h" },
  { day: "Vendredi", hours: "10h – 16h" },
  { day: "Samedi", hours: "10h – 17h" },
  { day: "Dimanche", hours: "10h – 17h" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-foreground text-background">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-primary/20 blur-[80px]" />
        <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-[90px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-background/15 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-serif text-2xl font-bold tracking-tight"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                B
              </span>
              Biba Brunch
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-background/75">
              Le brunch américain fait maison près du Vieux-Port de Marseille.
              Une expérience culinaire chaleureuse et conviviale.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com/bibabrunch"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/15 bg-background/5 text-background/80 transition-colors hover:bg-background/10 hover:text-background"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-background/75 transition-colors hover:text-background"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Horaires
            </h3>
            <ul className="space-y-2">
              {hours.map((item) => (
                <li key={item.day} className="flex justify-between text-sm">
                  <span className="text-background/75">{item.day}</span>
                  <span className={item.hours === "Fermé" ? "text-background/50" : "text-background"}>
                    {item.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-foreground">
                  <MapPin className="h-5 w-5" />
                </span>
                <a
                  href="https://maps.google.com/?q=4+Bis+Rue+du+Jeune+Anacharsis+13001+Marseille"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-background/80 transition-colors hover:text-primary-foreground"
                >
                  <p>4 Bis Rue du Jeune Anacharsis</p>
                  <p>13001 Marseille, France</p>
                </a>
              </li>
              <li>
                <a
                  href="tel:+33788202512"
                  className="flex items-center gap-3 text-sm text-background/80 transition-colors hover:text-primary-foreground"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-foreground">
                    <Phone className="h-5 w-5" />
                  </span>
                  07 88 20 25 12
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-8">
          <p className="text-center text-sm text-background/55">
            © {new Date().getFullYear()} Biba Brunch Marseille. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
