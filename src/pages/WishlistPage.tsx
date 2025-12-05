import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { useProductStore } from '@/store/productStore';
import { useCartStore } from '@/store/cartStore';
import { ArrowLeft, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const WishlistPage = () => {
  const navigate = useNavigate();
  const products = useProductStore((state) => state.products);
  const addItem = useCartStore((state) => state.addItem);
  
  // Demo wishlist - using first 4 products
  const [wishlistIds, setWishlistIds] = useState<string[]>(['1', '2', '5', '6']);
  const wishlistItems = products.filter(p => wishlistIds.includes(p.id));

  const removeFromWishlist = (id: string) => {
    setWishlistIds(prev => prev.filter(i => i !== id));
    toast.success('Removed from wishlist');
  };

  const addToCart = (product: typeof products[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground">Wishlist</h1>
            <p className="text-sm text-muted-foreground">{wishlistItems.length} items saved</p>
          </div>
        </div>

        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary/50 flex items-center justify-center mb-4">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="font-display font-semibold text-xl text-foreground mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-muted-foreground mb-6">
              Save items you love to your wishlist
            </p>
            <Button onClick={() => navigate('/')}>Browse Products</Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {wishlistItems.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-2xl border border-border p-4"
                >
                  <div className="flex gap-4">
                    <button 
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="w-24 h-24 rounded-xl overflow-hidden bg-secondary/30 flex-shrink-0"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0">
                      <button 
                        onClick={() => navigate(`/product/${product.id}`)}
                        className="text-left"
                      >
                        <p className="text-xs text-muted-foreground uppercase tracking-wide">
                          {product.category}
                        </p>
                        <h3 className="font-medium text-foreground line-clamp-2">
                          {product.name}
                        </h3>
                      </button>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="font-display font-bold text-foreground">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button
                          size="sm"
                          onClick={() => addToCart(product)}
                          className="flex-1"
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Add to Cart
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => removeFromWishlist(product.id)}
                          className="text-destructive border-destructive/20 hover:bg-destructive/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default WishlistPage;
