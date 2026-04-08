import { motion } from 'motion/react';

export default function AutomationVisual() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden opacity-20 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        {/* Animated Lines */}
        {[...Array(10)].map((_, i) => (
          <motion.path
            key={i}
            d={`M ${Math.random() * 1000} ${Math.random() * 1000} Q ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000}`}
            stroke="currentColor"
            strokeWidth="1"
            fill="none"
            className="text-brand"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0],
              opacity: [0, 1, 0],
              d: [
                `M ${Math.random() * 1000} ${Math.random() * 1000} Q ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000}`,
                `M ${Math.random() * 1000} ${Math.random() * 1000} Q ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000}`,
                `M ${Math.random() * 1000} ${Math.random() * 1000} Q ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000} ${Math.random() * 1000}`,
              ]
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        ))}

        {/* Floating Nodes */}
        {[...Array(15)].map((_, i) => (
          <motion.circle
            key={`node-${i}`}
            r={Math.random() * 4 + 2}
            className="fill-brand"
            initial={{ 
              x: Math.random() * 1000, 
              y: Math.random() * 1000,
              opacity: 0 
            }}
            animate={{ 
              x: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
              y: [Math.random() * 1000, Math.random() * 1000, Math.random() * 1000],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </svg>
    </div>
  );
}
