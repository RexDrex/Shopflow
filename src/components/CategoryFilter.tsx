import { useProductStore } from '@/store/productStore';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function CategoryFilter() {
  const { categories, selectedCategory, setSelectedCategory } = useProductStore();

  return (
    <div className="relative">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 md:flex-wrap">
        {categories.map((category) => {
          const isActive = 
            (category === 'All' && !selectedCategory) || 
            selectedCategory === category;

          return (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'relative px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                isActive
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground bg-secondary/50 hover:bg-secondary'
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="categoryIndicator"
                  className="absolute inset-0 bg-primary rounded-full"
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
