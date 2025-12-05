import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import {
  User,
  Package,
  Heart,
  MapPin,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  ChevronRight,
  Download,
  Wifi,
  WifiOff,
  Settings,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const AccountPage = () => {
  const navigate = useNavigate();
  const { isOnline } = useNetworkStatus();
  const { canInstall, isInstalled, installPrompt } = usePWAInstall();

  const menuItems = [
    { icon: Package, label: 'My Orders', href: '/orders', badge: '3' },
    { icon: Heart, label: 'Wishlist', href: '/wishlist' },
    { icon: MapPin, label: 'Addresses', href: '/addresses', disabled: true },
    { icon: CreditCard, label: 'Payment Methods', href: '/payments', disabled: true },
    { icon: Bell, label: 'Notifications', href: '/settings' },
    { icon: Settings, label: 'Settings', href: '/settings' },
    { icon: HelpCircle, label: 'Help Center', href: '/help', disabled: true },
  ];

  const handleMenuClick = (item: typeof menuItems[0]) => {
    if (item.disabled) {
      toast.info('This feature is coming soon!');
    } else {
      navigate(item.href);
    }
  };

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-6 border border-border"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h1 className="font-display font-bold text-xl text-foreground">
                Guest User
              </h1>
              <p className="text-sm text-muted-foreground">
                Sign in for personalized experience
              </p>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <Button 
              className="flex-1"
              onClick={() => toast.info('Authentication coming soon!')}
            >
              Sign In
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => toast.info('Authentication coming soon!')}
            >
              Create Account
            </Button>
          </div>
        </motion.div>

        {/* Network Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-4 border border-border"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isOnline ? (
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-success" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-warning/10 flex items-center justify-center">
                  <WifiOff className="w-5 h-5 text-warning" />
                </div>
              )}
              <div>
                <p className="font-medium text-foreground">
                  {isOnline ? 'Connected' : 'Offline Mode'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {isOnline
                    ? 'All features available'
                    : 'Cart & browsing available offline'}
                </p>
              </div>
            </div>
            <span
              className={isOnline ? 'online-badge' : 'offline-badge'}
            >
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
        </motion.div>

        {/* Install PWA */}
        {(canInstall || !isInstalled) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-gradient-to-br from-primary to-accent rounded-2xl p-5"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <Download className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-primary-foreground">
                  {isInstalled ? 'App Installed!' : 'Install ShopFlow'}
                </h3>
                <p className="text-sm text-primary-foreground/80">
                  {isInstalled
                    ? 'Enjoy the full app experience'
                    : 'Get app-like experience & offline access'}
                </p>
              </div>
              {canInstall && (
                <Button
                  onClick={installPrompt}
                  variant="secondary"
                  className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                >
                  Install
                </Button>
              )}
            </div>
          </motion.div>
        )}

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl border border-border overflow-hidden"
        >
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleMenuClick(item)}
              className="w-full flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors border-b border-border last:border-b-0"
            >
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <item.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <span className="flex-1 text-left font-medium text-foreground">
                {item.label}
              </span>
              {item.badge && (
                <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                  {item.badge}
                </span>
              )}
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Button 
            variant="outline" 
            className="w-full text-destructive border-destructive/20 hover:bg-destructive/10"
            onClick={() => toast.info('Sign out - coming soon!')}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </AppShell>
  );
};

export default AccountPage;
