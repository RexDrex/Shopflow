import { AppShell } from '@/components/AppShell';
import { ProductCard } from '@/components/ProductCard';
import { useProductStore } from '@/store/productStore';
import { useCountdown } from '@/hooks/useCountdown';
import { Tag, Clock, Zap, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const DealsPage = () => {
  const products = useProductStore((state) => state.products);
  const saleProducts = products.filter((p) => p.badge === 'sale' || p.originalPrice);
  const countdown = useCountdown(24);

  const formatNumber = (n: number) => n.toString().padStart(2, '0');

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6 space-y-8">
        {/* Deals Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-destructive via-destructive to-destructive/80 p-6 md:p-10"
        >
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-300 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold">
                <Flame className="w-4 h-4 animate-pulse" />
                Flash Sale
              </div>
            </div>
            
            <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-3">
              Today's Hot Deals
            </h1>
            <p className="text-white/80 max-w-md mb-6 text-lg">
              Limited time offers on selected items. Grab them before they're gone!
            </p>

            {/* Countdown Timer */}
            <div className="inline-flex items-center gap-4 bg-black/20 backdrop-blur-sm rounded-2xl p-4">
              <Clock className="w-6 h-6 text-white" />
              <div className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <span className="font-mono font-bold text-3xl md:text-4xl text-white">
                    {formatNumber(countdown.hours)}
                  </span>
                  <span className="text-xs text-white/60 uppercase tracking-wider">Hours</span>
                </div>
                <span className="text-3xl text-white/60 font-light">:</span>
                <div className="flex flex-col items-center">
                  <span className="font-mono font-bold text-3xl md:text-4xl text-white">
                    {formatNumber(countdown.minutes)}
                  </span>
                  <span className="text-xs text-white/60 uppercase tracking-wider">Min</span>
                </div>
                <span className="text-3xl text-white/60 font-light">:</span>
                <div className="flex flex-col items-center">
                  <span className="font-mono font-bold text-3xl md:text-4xl text-white">
                    {formatNumber(countdown.seconds)}
                  </span>
                  <span className="text-xs text-white/60 uppercase tracking-wider">Sec</span>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Deal Stats */}
        <section className="grid grid-cols-3 gap-4">
          {[
            { icon: Tag, label: 'Active Deals', value: saleProducts.length.toString() },
            { icon: Zap, label: 'Avg. Discount', value: '30%' },
            { icon: Clock, label: 'Hours Left', value: countdown.hours.toString() },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-4 text-center border border-border shadow-sm"
            >
              <div className="w-10 h-10 mx-auto rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="font-display font-bold text-2xl text-foreground">
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </section>

        {/* Sale Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-xl text-foreground">
              On Sale Now
            </h2>
            <span className="text-sm text-muted-foreground">
              {saleProducts.length} deals
            </span>
          </div>

          {saleProducts.length === 0 ? (
            <div className="text-center py-12">
              <Tag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No deals available right now.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {saleProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
};

export default DealsPage;
