import { WifiOff } from 'lucide-react';
import { motion } from 'framer-motion';

export function OfflineBanner() {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="bg-warning/10 border-b border-warning/20 overflow-hidden"
    >
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-center gap-2">
          <WifiOff className="w-4 h-4 text-warning" />
          <p className="text-sm text-warning font-medium">
            You're offline. Your cart is saved and will sync when you're back online.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
