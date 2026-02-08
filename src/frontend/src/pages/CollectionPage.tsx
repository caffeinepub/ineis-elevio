import { products } from '../data/products';
import ProductCard from '../components/products/ProductCard';

export default function CollectionPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl mb-4">Our Collection</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our carefully curated selection of contemporary fashion pieces, each designed
          with timeless elegance in mind
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
