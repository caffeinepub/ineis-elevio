import { Card, CardContent } from '@/components/ui/card';
import { useNavigate } from '@tanstack/react-router';
import { Product } from '../../data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();

  return (
    <Card
      className="group cursor-pointer overflow-hidden border-0 shadow-none hover:shadow-elegant transition-shadow duration-300"
      onClick={() => navigate({ to: `/products/${product.id}` })}
    >
      <CardContent className="p-0">
        <div className="aspect-[4/5] overflow-hidden bg-secondary/20">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6 space-y-2">
          <h3 className="font-serif text-lg">{product.name}</h3>
          <p className="text-sm text-muted-foreground uppercase tracking-wider">
            {product.category}
          </p>
          <p className="text-base font-medium">${product.price}</p>
        </div>
      </CardContent>
    </Card>
  );
}
