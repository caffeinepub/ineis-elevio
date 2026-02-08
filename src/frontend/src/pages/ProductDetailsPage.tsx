import { useParams, useNavigate } from '@tanstack/react-router';
import { getProductById } from '../data/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetailsPage() {
  const { productId } = useParams({ from: '/products/$productId' });
  const navigate = useNavigate();
  const product = getProductById(productId);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The product you're looking for doesn't exist.
        </p>
        <Button onClick={() => navigate({ to: '/collection' })}>Back to Collection</Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Button
        variant="ghost"
        className="mb-8 -ml-4"
        onClick={() => navigate({ to: '/collection' })}
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Collection
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="aspect-[4/5] overflow-hidden bg-secondary/20">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <Badge variant="secondary" className="mb-4 uppercase tracking-wider">
              {product.category}
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl mb-4">{product.name}</h1>
            <p className="text-3xl font-medium mb-6">${product.price}</p>
          </div>

          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4">
            {product.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="capitalize">
                {tag}
              </Badge>
            ))}
          </div>

          <div className="pt-6 space-y-4">
            <Button size="lg" className="w-full uppercase tracking-widest" disabled>
              Coming Soon
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Online shopping will be available soon
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
