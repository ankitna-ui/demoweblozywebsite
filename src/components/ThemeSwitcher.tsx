import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, Sun, Moon, Zap, TreePine, Sunset } from 'lucide-react';
import { useState } from 'react';

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes = [
    { id: 'light', name: 'Light', icon: <Sun size={16} />, color: 'bg-white' },
    { id: 'dark', name: 'Dark', icon: <Moon size={16} />, color: 'bg-slate-900' },
    { id: 'midnight', name: 'Midnight', icon: <Zap size={16} />, color: 'bg-indigo-950' },
    { id: 'forest', name: 'Forest', icon: <TreePine size={16} />, color: 'bg-emerald-950' },
    { id: 'sunset', name: 'Sunset', icon: <Sunset size={16} />, color: 'bg-orange-950' },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-16 right-0 bg-bg border border-border shadow-2xl rounded-3xl p-4 min-w-[180px] space-y-2"
          >
            <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-3 px-2">Select Theme</div>
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id as any);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl transition-all ${
                  theme === t.id ? 'bg-brand text-white' : 'hover:bg-bg-alt text-text'
                }`}
              >
                <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${theme === t.id ? 'bg-white/20' : 'bg-bg-alt'}`}>
                  {t.icon}
                </div>
                <span className="font-medium text-sm">{t.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand text-white rounded-full flex items-center justify-center shadow-2xl shadow-brand/40 hover:scale-110 transition-transform active:scale-95"
      >
        <Palette size={24} />
      </button>
    </div>
  );
}
