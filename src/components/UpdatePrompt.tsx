import { RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

interface UpdatePromptProps {
  onUpdate: () => void;
}

export function UpdatePrompt({ onUpdate }: UpdatePromptProps) {
  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-20 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-auto md:max-w-md z-50"
    >
      <div className="bg-primary text-primary-foreground rounded-xl shadow-lg p-4">
        <div className="flex items-center gap-4">
          <RefreshCw className="w-5 h-5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium">
              A new version is available!
            </p>
          </div>
          <Button
            onClick={onUpdate}
            variant="secondary"
            size="sm"
            className="flex-shrink-0"
          >
            Update
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
