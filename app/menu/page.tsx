import { Metadata } from "next"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { UtensilsCrossed } from "lucide-react"

export const metadata: Metadata = {
  title: "Menu | Biba Brunch Marseille",
  description: "Découvrez notre carte : Eggs Benedict, Avocado Toast, Pancakes, Chicken & Waffle, et bien plus. Brunch américain fait maison 100% halal.",
}

const menuCategories = [
  {
    name: "Brunch Salé",
    description: "Nos plats généreux pour un brunch complet",
    items: [
      {
        name: "Eggs Benedict",
        description: "Oeufs pochés, sauce hollandaise maison, muffin anglais toasté, servi avec salade fraîche",
        price: "14,90€",
        image: "/images/eggs-benedict.jpg",
      },
      {
        name: "Avocado Toast",
        description: "Pain artisanal toasté, avocat frais écrasé, oeuf poché, tomates cerises, graines de sésame",
        price: "12,90€",
        image: "/images/avocado-toast.jpg",
      },
      {
        name: "Chicken & Waffle",
        description: "Poulet pané croustillant sur gaufre moelleuse, sirop d'érable et miel",
        price: "16,90€",
        image: "/images/chicken-waffle.jpg",
      },
    ],
  },
  {
    name: "Brunch Sucré",
    description: "Nos douceurs pour les gourmands",
    items: [
      {
        name: "Pancakes",
        description: "Pancakes moelleux, fruits frais de saison, sirop d'érable, chantilly maison",
        price: "11,90€",
        image: "/images/pancakes.jpg",
      },
      {
        name: "Gaufres Croustillantes",
        description: "Gaufres belges dorées, fruits rouges, chocolat fondu, sucre glace",
        price: "12,90€",
        image: "/images/waffles.jpg",
      },
      {
        name: "Pain Perdu Maison",
        description: "Brioche dorée, fruits frais, sirop d'érable, cannelle",
        price: "11,90€",
        image: "/images/french-toast.jpg",
      },
      {
        name: "Cookie XL",
        description: "Cookie géant aux pépites de chocolat, coeur fondant, servi tiède",
        price: "5,90€",
        image: "/images/cookie-xl.jpg",
      },
    ],
  },
]

export default function MenuPage() {
  return (
    <div>
      <PageHero
        badge="Notre Carte"
        badgeIcon={<UtensilsCrossed className="h-4 w-4" />}
        title="Le Menu"
        subtitle="Tous nos plats sont préparés avec des ingrédients frais et de qualité. Notre carte est 100% halal."
        image="/images/hero-brunch.jpg"
        imageAlt="Table de brunch Biba Brunch Marseille"
        height="medium"
        overlay="gradient"
      />

      {/* Menu Sections */}
      {menuCategories.map((category, categoryIndex) => (
        <section
          key={category.name}
          className={`py-20 ${categoryIndex % 2 === 0 ? "bg-background" : "bg-secondary/30"}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Category Header */}
            <div className="text-center mb-16">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                {category.name}
              </h2>
              <p className="mt-2 text-muted-foreground">{category.description}</p>
            </div>

            {/* Menu Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="group bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row"
                >
                  <div className="relative w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, 192px"
                    />
                  </div>
                  <div className="p-6 flex flex-col justify-center">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-xl font-semibold text-foreground">
                        {item.name}
                      </h3>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Note Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-medium">
            Tous nos plats sont préparés sur place avec des produits frais.
            Notre carte est 100% halal.
          </p>
          <p className="mt-4 text-primary-foreground/80">
            Allergies ou intolérances ? N&apos;hésitez pas à nous en informer.
          </p>
        </div>
      </section>
    </div>
  )
}
