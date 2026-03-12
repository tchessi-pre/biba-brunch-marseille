import { Metadata } from "next"
import Image from "next/image"
import { Heart, Leaf, Users, Award, Sparkles } from "lucide-react"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "À Propos | Biba Brunch Marseille",
  description: "Découvrez l'histoire de Biba Brunch, créé par Mélanie et Patrice Moraldo. Un restaurant inspiré par leur grand-mère Biba et les cafés d'Amsterdam.",
}

const values = [
  {
    icon: Heart,
    title: "Fait Maison",
    description: "Chaque plat est préparé avec amour dans notre cuisine, à partir de recettes originales.",
  },
  {
    icon: Leaf,
    title: "Produits Frais",
    description: "Nous sélectionnons des ingrédients frais et de qualité auprès de producteurs locaux.",
  },
  {
    icon: Users,
    title: "Convivialité",
    description: "Un espace chaleureux où se retrouver en famille ou entre amis pour des moments précieux.",
  },
  {
    icon: Award,
    title: "100% Halal",
    description: "Notre carte est entièrement halal, sans compromis sur le goût et la qualité.",
  },
]

export default function AboutPage() {
  return (
    <div>
      <PageHero
        badge="Notre Histoire"
        badgeIcon={<Sparkles className="h-4 w-4" />}
        title="À Propos de Biba"
        subtitle="Une histoire de famille, de passion et de gourmandise"
        image="/images/founders.jpg"
        imageAlt="Mélanie et Patrice Moraldo, fondateurs de Biba Brunch"
        height="medium"
        overlay="gradient"
      />

      {/* Story Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/founders.jpg"
                  alt="Mélanie et Patrice Moraldo, fondateurs de Biba Brunch"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-3xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary rounded-3xl -z-10" />
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                L&apos;histoire de Biba Brunch
              </h2>
              
              <div className="mt-6 space-y-6 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Biba Brunch est né de la passion de <strong className="text-foreground">Mélanie et Patrice Moraldo</strong> 
                  pour la cuisine généreuse et les moments de partage. Installés à Marseille, 
                  ils ont voulu créer un lieu où l&apos;on se sent comme à la maison.
                </p>
                
                <p>
                  Le nom &quot;Biba&quot; est un hommage tendre à leur grand-mère bien-aimée, 
                  dont les recettes et l&apos;hospitalité ont toujours été une source d&apos;inspiration. 
                  Elle leur a transmis le goût des bonnes choses et l&apos;importance de 
                  rassembler les gens autour d&apos;une table.
                </p>
                
                <p>
                  L&apos;ambiance de Biba Brunch s&apos;inspire des cafés d&apos;Amsterdam, avec ses 
                  couleurs pastel, ses plantes vertes et sa lumière naturelle. Un décor 
                  instagrammable où chaque détail a été pensé pour votre confort.
                </p>
                
                <p>
                  Située à deux pas du Vieux-Port, notre adresse est devenue le rendez-vous 
                  incontournable des amateurs de brunch à l&apos;américaine. Venez découvrir 
                  notre cuisine fait maison, 100% halal, préparée chaque jour avec amour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Nos Valeurs
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-foreground">
              Ce qui nous anime
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-card rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amsterdam Inspiration */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                Notre Inspiration
              </span>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                L&apos;esprit des cafés d&apos;Amsterdam
              </h2>
              
              <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                Lors d&apos;un voyage à Amsterdam, Mélanie et Patrice sont tombés amoureux 
                de l&apos;atmosphère unique des cafés hollandais. Ces espaces lumineux, 
                décorés avec goût, où l&apos;on prend le temps de savourer chaque instant.
              </p>
              
              <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                Ils ont voulu recréer cette ambiance à Marseille, en y ajoutant la 
                générosité et la chaleur méditerranéenne. Le résultat ? Un lieu unique 
                où design scandinave et hospitalité du Sud se rencontrent.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-serif font-bold text-primary">2019</p>
                  <p className="text-sm text-muted-foreground mt-1">Ouverture</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-serif font-bold text-primary">5000+</p>
                  <p className="text-sm text-muted-foreground mt-1">Clients heureux</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-serif font-bold text-primary">4.9</p>
                  <p className="text-sm text-muted-foreground mt-1">Note Google</p>
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/restaurant-interior.jpg"
                    alt="Intérieur du restaurant"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/pancakes.jpg"
                    alt="Nos pancakes"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/avocado-toast.jpg"
                    alt="Avocado Toast"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="aspect-[3/4] relative rounded-2xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/terrace.jpg"
                    alt="Notre terrasse"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
