import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Zap, RefreshCw } from 'lucide-react';

const EVENTS = [
  "Inventory synced with Shopify",
  "AI classified 42 support tickets",
  "Automated invoice sent to client",
  "Database backup completed",
  "New lead routed to CRM",
  "Server resources optimized",
  "Workflow #829 triggered",
  "Payment verified via Stripe",
];

export default function LiveFeed() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % EVENTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-12 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          className="flex items-center space-x-3 text-brand/60 text-sm font-mono"
        >
          <div className="flex space-x-1">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <RefreshCw size={14} />
            </motion.div>
          </div>
          <span>{EVENTS[index]}</span>
          <CheckCircle2 size={14} className="text-emerald-500" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
