import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

export function HeroBanner() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary to-accent p-6 md:p-10"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/30 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            New Collection Available
          </div>
          <h1 className="font-display font-bold text-3xl md:text-5xl text-white mb-4 leading-tight">
            Discover Premium <br className="hidden md:block" />Products
          </h1>
          <p className="text-white/80 text-lg mb-6 max-w-md">
            Shop the latest trends with exclusive deals. Free shipping on orders over $100.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <Link to="/search">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 shadow-lg">
                Shop Now
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/deals">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10">
                View Deals
              </Button>
            </Link>
          </div>
        </div>
        <div className="relative w-48 h-48 md:w-64 md:h-64">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-2xl" />
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
            alt="Featured product"
            className="relative w-full h-full object-cover rounded-full border-4 border-white/30 shadow-2xl"
          />
          <div className="absolute -bottom-2 -right-2 px-3 py-1.5 bg-white rounded-full shadow-lg">
            <span className="text-sm font-bold text-primary">30% OFF</span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
