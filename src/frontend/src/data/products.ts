export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  tags: string[];
}

export const products: Product[] = [
  {
    id: 'silk-blouse-ivory',
    name: 'Silk Blouse in Ivory',
    price: 285,
    image: '/assets/generated/ineis-elevio-product-01.dim_800x1000.png',
    description:
      'A timeless silk blouse crafted from the finest mulberry silk. Features a relaxed fit with elegant draping and mother-of-pearl buttons. Perfect for both professional and evening wear.',
    category: 'Tops',
    tags: ['silk', 'blouse', 'elegant', 'versatile'],
  },
  {
    id: 'wool-trousers-charcoal',
    name: 'Tailored Wool Trousers',
    price: 340,
    image: '/assets/generated/ineis-elevio-product-02.dim_800x1000.png',
    description:
      'Impeccably tailored trousers in premium Italian wool. High-waisted design with a flattering wide leg silhouette. Features side pockets and a concealed zip closure.',
    category: 'Bottoms',
    tags: ['wool', 'trousers', 'tailored', 'classic'],
  },
  {
    id: 'cashmere-sweater-sand',
    name: 'Cashmere Sweater in Sand',
    price: 425,
    image: '/assets/generated/ineis-elevio-product-03.dim_800x1000.png',
    description:
      'Luxuriously soft cashmere sweater with a relaxed crew neck. Knitted from 100% Mongolian cashmere for exceptional warmth and comfort. A wardrobe essential for cooler seasons.',
    category: 'Knitwear',
    tags: ['cashmere', 'sweater', 'luxury', 'comfort'],
  },
  {
    id: 'linen-dress-natural',
    name: 'Linen Midi Dress',
    price: 310,
    image: '/assets/generated/ineis-elevio-product-04.dim_800x1000.png',
    description:
      'Effortlessly elegant midi dress in breathable European linen. Features a relaxed A-line silhouette, side pockets, and adjustable tie waist. Perfect for warm weather styling.',
    category: 'Dresses',
    tags: ['linen', 'dress', 'midi', 'summer'],
  },
  {
    id: 'leather-jacket-black',
    name: 'Leather Jacket',
    price: 895,
    image: '/assets/generated/ineis-elevio-product-05.dim_800x1000.png',
    description:
      'Contemporary leather jacket crafted from supple Italian lambskin. Features a minimalist design with asymmetric zip closure and subtle hardware. A modern classic that transcends seasons.',
    category: 'Outerwear',
    tags: ['leather', 'jacket', 'contemporary', 'investment'],
  },
  {
    id: 'cotton-shirt-white',
    name: 'Cotton Poplin Shirt',
    price: 195,
    image: '/assets/generated/ineis-elevio-product-06.dim_800x1000.png',
    description:
      'Crisp cotton poplin shirt with a refined collar and French cuffs. Cut for a relaxed yet polished fit. An essential foundation piece for any wardrobe.',
    category: 'Tops',
    tags: ['cotton', 'shirt', 'classic', 'essential'],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
