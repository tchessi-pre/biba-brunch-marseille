import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation } from "lucide-react"

export function MapSection() {
  return (
    <section className="py-20 lg:py-32 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Localisation
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Où nous trouver
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            À deux pas du Vieux-Port de Marseille
          </p>
        </div>

        {/* Map and Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Address Card */}
          <div className="lg:col-span-1 bg-card rounded-3xl p-8 shadow-lg flex flex-col justify-center">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Adresse
                </h3>
                <p className="text-muted-foreground">
                  4 Bis Rue du Jeune Anacharsis<br />
                  13001 Marseille<br />
                  France
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button
                asChild
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=4+Bis+Rue+du+Jeune+Anacharsis+13001+Marseille"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation className="mr-2 h-4 w-4" />
                  Itinéraire
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                className="rounded-full border-primary text-primary hover:bg-primary/10"
              >
                <Link href="/contact">
                  Plus d&apos;informations
                </Link>
              </Button>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg h-80 lg:h-auto min-h-[400px]">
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
      </div>
    </section>
  )
}
