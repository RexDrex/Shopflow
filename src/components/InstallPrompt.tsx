import { X, Download, Smartphone } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

interface InstallPromptProps {
  onInstall: () => void;
  onDismiss: () => void;
}

export function InstallPrompt({ onInstall, onDismiss }: InstallPromptProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50"
    >
      <div className="bg-card rounded-2xl shadow-xl border border-border p-4">
        <button
          onClick={onDismiss}
          className="absolute top-3 right-3 p-1 rounded-lg hover:bg-secondary text-muted-foreground"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
            <Smartphone className="w-6 h-6 text-primary-foreground" />
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-display font-semibold text-foreground mb-1">
              Install ShopFlow
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              Shop offline, get notifications, and enjoy app-like experience
            </p>

            <div className="flex gap-2">
              <Button onClick={onInstall} size="sm" className="flex-1">
                <Download className="w-4 h-4 mr-1" />
                Install
              </Button>
              <Button onClick={onDismiss} variant="outline" size="sm">
                Later
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
