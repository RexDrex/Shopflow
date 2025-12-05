import { AppShell } from '@/components/AppShell';
import { HeroBanner } from '@/components/HeroBanner';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ProductCard } from '@/components/ProductCard';
import { useProductStore } from '@/store/productStore';

const Index = () => {
  const getFilteredProducts = useProductStore((state) => state.getFilteredProducts);
  const products = getFilteredProducts();

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Hero Banner */}
        <HeroBanner />

        {/* Category Filter */}
        <section>
          <h2 className="font-display font-semibold text-lg text-foreground mb-4">
            Browse Categories
          </h2>
          <CategoryFilter />
        </section>

        {/* Products Grid */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">
              Featured Products
            </h2>
            <span className="text-sm text-muted-foreground">
              {products.length} products
            </span>
          </div>

          {products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No products found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
};

export default Index;
