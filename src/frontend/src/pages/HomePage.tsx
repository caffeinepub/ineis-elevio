import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';
import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';

export default function HomePage() {
  const navigate = useNavigate();
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/generated/ineis-elevio-hero.dim_1600x600.png)',
          }}
        >
          <div className="absolute inset-0 bg-background/40" />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h2 className="font-serif text-5xl md:text-7xl mb-6 tracking-wide">
            Contemporary Elegance
          </h2>
          <p className="text-lg md:text-xl mb-8 text-foreground/80 max-w-2xl mx-auto">
            Discover timeless pieces crafted with exceptional attention to detail and quality
          </p>
          <Button
            size="lg"
            className="uppercase tracking-widest px-8 py-6 text-sm"
            onClick={() => navigate({ to: '/collection' })}
          >
            Explore Collection
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h3 className="font-serif text-3xl md:text-4xl mb-4">Featured Pieces</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Carefully curated selections from our latest collection
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="uppercase tracking-widest px-8"
            onClick={() => navigate({ to: '/collection' })}
          >
            View All
          </Button>
        </div>
      </section>

      {/* Brand Story Preview */}
      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/ineis-elevio-pattern.dim_1200x800.png)',
        }}
      >
        <div className="absolute inset-0 bg-background/85" />
        <div className="relative container mx-auto px-4 text-center max-w-3xl">
          <h3 className="font-serif text-3xl md:text-4xl mb-6">Our Philosophy</h3>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            At Ineis Elevio, we believe in the power of understated elegance. Each piece is
            thoughtfully designed to transcend trends, offering timeless style that celebrates
            individuality and craftsmanship.
          </p>
          <Button
            variant="outline"
            size="lg"
            className="uppercase tracking-widest px-8"
            onClick={() => navigate({ to: '/about' })}
          >
            Learn More
          </Button>
        </div>
      </section>
    </div>
  );
}
