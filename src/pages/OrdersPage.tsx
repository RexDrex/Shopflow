import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package, Truck, Check, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// Demo orders data
const DEMO_ORDERS = [
  {
    id: 'SF-12345678',
    date: '2024-01-15',
    status: 'delivered',
    total: 289.99,
    items: [
      { name: 'Wireless Headphones', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&q=80', quantity: 1 },
      { name: 'Leather Watch', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80', quantity: 1 },
    ]
  },
  {
    id: 'SF-12345679',
    date: '2024-01-18',
    status: 'shipped',
    total: 159.99,
    items: [
      { name: 'Running Shoes Pro', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80', quantity: 1 },
    ]
  },
  {
    id: 'SF-12345680',
    date: '2024-01-20',
    status: 'processing',
    total: 64.99,
    items: [
      { name: 'Ceramic Pour-Over Set', image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&q=80', quantity: 1 },
    ]
  },
];

const statusConfig = {
  processing: {
    icon: Clock,
    label: 'Processing',
    color: 'text-warning',
    bg: 'bg-warning/10',
  },
  shipped: {
    icon: Truck,
    label: 'Shipped',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  delivered: {
    icon: Check,
    label: 'Delivered',
    color: 'text-success',
    bg: 'bg-success/10',
  },
};

const OrdersPage = () => {
  const navigate = useNavigate();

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
            <h1 className="font-display font-bold text-2xl text-foreground">My Orders</h1>
            <p className="text-sm text-muted-foreground">{DEMO_ORDERS.length} orders</p>
          </div>
        </div>

        {DEMO_ORDERS.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto rounded-full bg-secondary/50 flex items-center justify-center mb-4">
              <Package className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="font-display font-semibold text-xl text-foreground mb-2">
              No orders yet
            </h2>
            <p className="text-muted-foreground mb-6">
              Start shopping to see your orders here
            </p>
            <Button onClick={() => navigate('/')}>Browse Products</Button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {DEMO_ORDERS.map((order, index) => {
              const status = statusConfig[order.status as keyof typeof statusConfig];
              const StatusIcon = status.icon;

              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-card rounded-2xl border border-border overflow-hidden"
                >
                  {/* Order Header */}
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div>
                      <p className="font-mono text-sm text-muted-foreground">
                        Order #{order.id}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(order.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                    <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-full', status.bg)}>
                      <StatusIcon className={cn('w-4 h-4', status.color)} />
                      <span className={cn('text-sm font-medium', status.color)}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-4">
                      {order.items.map((item, i) => (
                        <div
                          key={i}
                          className="w-14 h-14 rounded-lg overflow-hidden bg-secondary/30"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                      <div className="flex-1">
                        <p className="text-sm text-foreground">
                          {order.items.map(i => i.name).join(', ')}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {order.items.reduce((sum, i) => sum + i.quantity, 0)} item(s)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="font-display font-bold text-foreground">
                        ${order.total.toFixed(2)}
                      </span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Track Order
                        </Button>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </AppShell>
  );
};

export default OrdersPage;
