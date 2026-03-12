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
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
              Biba Brunch
            </Link>
            <p className="mt-4 text-primary-foreground/80 text-sm leading-relaxed">
              Le brunch américain fait maison près du Vieux-Port de Marseille. 
              Une expérience culinaire chaleureuse et conviviale.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://instagram.com/bibabrunch"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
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
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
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
                  <span className="text-primary-foreground/80">{item.day}</span>
                  <span className={item.hours === "Fermé" ? "text-primary-foreground/60" : ""}>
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
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div className="text-sm">
                  <p>4 Bis Rue du Jeune Anacharsis</p>
                  <p>13001 Marseille, France</p>
                </div>
              </li>
              <li>
                <a
                  href="tel:+33788202512"
                  className="flex items-center gap-3 text-sm hover:text-primary-foreground/80 transition-colors"
                >
                  <Phone className="h-5 w-5 flex-shrink-0" />
                  07 88 20 25 12
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <p className="text-center text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Biba Brunch Marseille. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
