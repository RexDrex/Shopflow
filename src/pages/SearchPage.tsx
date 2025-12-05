import { AppShell } from '@/components/AppShell';
import { ProductCard } from '@/components/ProductCard';
import { CategoryFilter } from '@/components/CategoryFilter';
import { useProductStore } from '@/store/productStore';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useState } from 'react';

const SearchPage = () => {
  const { searchQuery, setSearchQuery } = useProductStore();
  const getFilteredProducts = useProductStore((state) => state.getFilteredProducts);
  const products = getFilteredProducts();
  const [showFilters, setShowFilters] = useState(true);

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-display font-bold text-2xl text-foreground">
              Browse Products
            </h1>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="What are you looking for?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-12 rounded-2xl bg-secondary/50 border border-border text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-background transition-all"
              autoFocus
            />
            {searchQuery && (
              <Button
                variant="icon"
                size="icon-sm"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setSearchQuery('')}
              >
                <X className="w-4 h-4" />
              </Button>
            )}
          </div>
        </motion.div>

        {/* Category Filter */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <CategoryFilter />
          </motion.div>
        )}

        {/* Search Results */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium text-foreground">
              {searchQuery ? `Results for "${searchQuery}"` : 'All Products'}
            </h2>
            <span className="text-sm text-muted-foreground">
              {products.length} found
            </span>
          </div>

          {products.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl text-foreground mb-2">
                No results found
              </h3>
              <p className="text-muted-foreground mb-4">
                Try different keywords or browse categories
              </p>
              <Button onClick={() => setSearchQuery('')}>
                Clear Search
              </Button>
            </motion.div>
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

export default SearchPage;
