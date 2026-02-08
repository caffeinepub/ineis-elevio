export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-4xl md:text-5xl mb-8 text-center">About Ineis Elevio</h1>

        <div className="space-y-12">
          <section>
            <div
              className="aspect-[16/9] mb-8 bg-cover bg-center"
              style={{
                backgroundImage: 'url(/assets/generated/ineis-elevio-pattern.dim_1200x800.png)',
              }}
            />
          </section>

          <section className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl mb-4">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Ineis Elevio was founded on the belief that true elegance lies in simplicity and
              quality. We create contemporary fashion that transcends fleeting trends, focusing
              instead on timeless design and exceptional craftsmanship.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Each piece in our collection is carefully considered, from the selection of premium
              materials to the final stitch. We work with skilled artisans and sustainable
              suppliers to ensure that every garment meets our exacting standards.
            </p>
          </section>

          <section className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We believe in creating a wardrobe of essentials—pieces that work effortlessly
              together and stand the test of time. Our designs celebrate understated elegance,
              allowing the wearer's individuality to shine through.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Quality over quantity is at the heart of everything we do. We're committed to
              sustainable practices and ethical production, ensuring that our beautiful garments
              are created with respect for both people and planet.
            </p>
          </section>

          <section className="prose prose-lg max-w-none">
            <h2 className="font-serif text-3xl mb-4">Craftsmanship</h2>
            <p className="text-muted-foreground leading-relaxed">
              From Italian wool and silk to Mongolian cashmere and European linen, we source only
              the finest materials. Our commitment to quality extends to every detail—from the
              drape of a fabric to the placement of a seam. Each garment is designed to be
              cherished and worn for years to come.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
