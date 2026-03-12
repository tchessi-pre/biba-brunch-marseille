import { Metadata } from "next"
import { MapPin, Phone, Clock, Navigation, Instagram, Mail, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Contact | Biba Brunch Marseille",
  description: "Venez nous rendre visite au 4 Bis Rue du Jeune Anacharsis, 13001 Marseille. Ouvert du lundi au dimanche (sauf mercredi). Appelez-nous au 07 88 20 25 12.",
}

const hours = [
  { day: "Lundi", hours: "10h – 16h", open: true },
  { day: "Mardi", hours: "10h – 16h", open: true },
  { day: "Mercredi", hours: "Fermé", open: false },
  { day: "Jeudi", hours: "10h – 16h", open: true },
  { day: "Vendredi", hours: "10h – 16h", open: true },
  { day: "Samedi", hours: "10h – 17h", open: true },
  { day: "Dimanche", hours: "10h – 17h", open: true },
]

export default function ContactPage() {
  // Get current day (0 = Sunday, 1 = Monday, etc.)
  const today = new Date().getDay()
  // Convert to our array index (0 = Monday)
  const todayIndex = today === 0 ? 6 : today - 1

  return (
    <div>
      <PageHero
        badge="Nous Contacter"
        badgeIcon={<Mail className="h-4 w-4" />}
        title="Venez nous voir"
        subtitle="À deux pas du Vieux-Port, nous vous accueillons dans un cadre chaleureux"
        image="/images/terrace.jpg"
        imageAlt="Terrasse Biba Brunch Marseille"
        height="medium"
        overlay="gradient"
      />

      {/* Contact Info Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Address Card */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-6">
                <MapPin className="h-7 w-7" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Adresse
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                4 Bis Rue du Jeune Anacharsis<br />
                13001 Marseille<br />
                France
              </p>
              <Button
                asChild
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25"
              >
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=4+Bis+Rue+du+Jeune+Anacharsis+13001+Marseille"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="mr-2 h-4 w-4" />
                  Obtenir l&apos;itinéraire
                </a>
              </Button>
            </div>

            {/* Phone Card */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-6">
                <Phone className="h-7 w-7" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Téléphone
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-2">
                Appelez-nous pour toute question ou réservation de groupe.
              </p>
              <a
                href="tel:+33788202512"
                className="inline-flex text-2xl font-semibold text-foreground mb-6 transition-colors hover:text-primary"
              >
                07 88 20 25 12
              </a>
              <Button
                asChild
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25"
              >
                <a href="tel:+33788202512">
                  <Phone className="mr-2 h-4 w-4" />
                  Appeler maintenant
                </a>
              </Button>
            </div>

            {/* Social Card */}
            <div className="bg-card rounded-3xl p-8 shadow-lg border border-border/60">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/15 mb-6">
                <Instagram className="h-7 w-7" />
              </div>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Réseaux sociaux
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Suivez-nous sur Instagram pour découvrir nos dernières créations et actualités.
              </p>
              <Button
                asChild
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground w-full shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/25"
              >
                <a
                  href="https://instagram.com/bibabrunch"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="mr-2 h-4 w-4" />
                  @bibabrunch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hours Section */}
      <section className="py-20 bg-secondary/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                Horaires d&apos;ouverture
              </h2>
            </div>

            <div className="space-y-3 max-w-md mx-auto">
              {hours.map((item, index) => (
                <div
                  key={item.day}
                  className={`flex items-center justify-between p-4 rounded-xl transition-colors ${index === todayIndex
                    ? "bg-primary/10 border-2 border-primary"
                    : "bg-muted/50"
                    }`}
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
                  <span className={item.open ? "text-foreground" : "text-muted-foreground"}>
                    {item.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Nous trouver
            </h2>
            <p className="mt-2 text-muted-foreground">
              À proximité du Vieux-Port de Marseille
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2903.8876543210123!2d5.3757!3d43.2965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12c9c0c0c0c0c0c0%3A0x0!2s4%20Bis%20Rue%20du%20Jeune%20Anacharsis%2C%2013001%20Marseille!5e0!3m2!1sfr!2sfr!4v1234567890123!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation Biba Brunch Marseille"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            On vous attend avec impatience !
          </h2>
          <p className="mt-4 text-primary-foreground/80">
            Réservation recommandée pour les groupes de 6 personnes et plus.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8"
            >
              <a href="tel:+33788202512">
                <Phone className="mr-2 h-5 w-5" />
                07 88 20 25 12
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group rounded-full border-primary-foreground/50 bg-primary-foreground/5 text-primary-foreground hover:bg-primary-foreground/15 hover:border-primary-foreground/70 px-8"
            >
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=4+Bis+Rue+du+Jeune+Anacharsis+13001+Marseille"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation className="mr-2 h-5 w-5" />
                Y aller
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
