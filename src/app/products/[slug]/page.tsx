import Image from 'next/image';
import { products } from '@/lib/products';
import { notFound } from 'next/navigation';
import { Star, Truck } from 'lucide-react';
import ProductCard from '@/components/product-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils';


type ProductPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.slug === params.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg shadow-lg">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Add gallery thumbnails here if needed */}
        </div>
        <div>
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="text-4xl font-bold font-headline mt-2">{product.name}</h1>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.round(product.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-muted-foreground">{product.reviews} reviews</span>
          </div>
          <p className="text-4xl font-bold text-primary mt-6">{formatCurrency(product.price)}</p>
          <p className="text-muted-foreground mt-4 text-lg">{product.description}</p>
          
          <Separator className="my-8" />

          <p className="text-sm text-muted-foreground">Use a página principal para comprar.</p>

          <div className="mt-8 border rounded-lg p-4 flex items-center gap-4 bg-muted/50">
            <Truck className="w-6 h-6 text-primary"/>
            <div>
                <p className="font-semibold">Free Shipping</p>
                <p className="text-sm text-muted-foreground">Get it by tomorrow if you order within the next 4 hours.</p>
            </div>
          </div>
        </div>
      </div>
      
      <section className="my-16">
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
