import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ExternalLink, Maximize2, Monitor, Smartphone, Tablet, Loader2, ChevronRight, Zap, ArrowRight } from 'lucide-react';
import { firebaseService, Demo as DemoType } from '../services/firebaseService';

export default function Demo() {
  const [demos, setDemos] = useState<DemoType[]>([]);
  const [activeDemo, setActiveDemo] = useState<DemoType | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDemos = async () => {
      try {
        const data = await firebaseService.getDemos();
        setDemos(data);
        if (data.length > 0) {
          setActiveDemo(data[0]);
        }
      } catch (error) {
        console.error("Error fetching demos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDemos();
  }, []);

  const getWidth = () => {
    switch (viewMode) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  if (loading) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand" size={48} />
      </div>
    );
  }

  if (!activeDemo) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Zap size={48} className="text-text-muted mx-auto mb-4" />
          <p className="text-text-muted font-medium">No live demos available at the moment.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-4 min-h-screen relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-brand/10 text-brand text-xs font-bold uppercase tracking-widest mb-4 border border-brand/20"
          >
            Live Experience
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-text mb-6 tracking-tighter"
          >
            Interactive <span className="text-brand">Demos</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-text-muted max-w-2xl mx-auto font-medium"
          >
            Experience the power of our automation solutions firsthand. Select a platform below to explore its capabilities.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Sidebar - Demo List */}
          <div className="lg:col-span-3 space-y-4">
            <div className="glass p-6 rounded-[2.5rem] border border-border/50">
              <h3 className="text-xs font-black uppercase tracking-widest text-text-muted mb-6 ml-2">Available Platforms</h3>
              <div className="space-y-3">
                {demos.map((demo) => (
                  <button
                    key={demo.id}
                    onClick={() => setActiveDemo(demo)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between group relative overflow-hidden ${
                      activeDemo.id === demo.id 
                      ? 'bg-brand border-brand shadow-xl shadow-brand/20 text-white' 
                      : 'bg-bg-alt border-border/50 hover:border-brand/50 text-text'
                    }`}
                  >
                    <div className="relative z-10">
                      <div className={`text-[10px] font-black uppercase tracking-widest mb-1 ${activeDemo.id === demo.id ? 'text-white/70' : 'text-brand'}`}>
                        {demo.category}
                      </div>
                      <div className="font-bold tracking-tight">{demo.title}</div>
                    </div>
                    <ChevronRight size={18} className={`relative z-10 transition-transform group-hover:translate-x-1 ${activeDemo.id === demo.id ? 'text-white' : 'text-text-muted'}`} />
                    {activeDemo.id === demo.id && (
                      <motion.div
                        layoutId="activeDemoBg"
                        className="absolute inset-0 bg-brand"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="glass p-8 rounded-[2.5rem] border border-border/50 bg-gradient-to-br from-brand/10 to-transparent">
              <h4 className="text-lg font-bold mb-2">Custom Solution?</h4>
              <p className="text-sm text-text-muted mb-6 font-medium">Need a demo tailored to your specific business needs?</p>
              <button className="w-full py-4 bg-text text-bg rounded-2xl font-bold text-sm hover:bg-text/90 transition-all flex items-center justify-center space-x-2">
                <span>Request Custom Demo</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Main Preview - Iframe */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 bg-bg-alt/50 p-2 rounded-[2rem] border border-border/50">
              <div className="flex items-center space-x-2 px-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs font-black uppercase tracking-widest text-text-muted">Live Preview Mode</span>
              </div>
              
              <div className="flex bg-bg p-1.5 rounded-2xl border border-border/50 shadow-inner">
                {[
                  { id: 'desktop', icon: <Monitor size={18} />, label: 'Desktop' },
                  { id: 'tablet', icon: <Tablet size={18} />, label: 'Tablet' },
                  { id: 'mobile', icon: <Smartphone size={18} />, label: 'Mobile' }
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setViewMode(mode.id as any)}
                    className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl transition-all font-bold text-sm ${viewMode === mode.id ? 'bg-brand text-white shadow-lg shadow-brand/20' : 'text-text-muted hover:text-text hover:bg-bg-alt'}`}
                  >
                    {mode.icon}
                    <span className="hidden sm:inline">{mode.label}</span>
                  </button>
                ))}
              </div>

              <a 
                href={activeDemo.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3 bg-white text-text border border-border/50 rounded-2xl hover:border-brand hover:text-brand transition-all text-sm font-bold shadow-sm"
              >
                <span>Open Live</span>
                <ExternalLink size={16} />
              </a>
            </div>

            <motion.div
              key={activeDemo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative glass rounded-[3rem] overflow-hidden shadow-2xl border border-border/50 flex flex-col h-[750px]"
            >
              {/* Browser Header */}
              <div className="bg-bg-alt/80 backdrop-blur-md px-8 py-4 flex items-center justify-between border-b border-border/50">
                <div className="flex space-x-2.5">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/30 border border-red-500/20" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/30 border border-yellow-500/20" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/30 border border-green-500/20" />
                </div>
                <div className="bg-bg/50 px-6 py-1.5 rounded-full text-[10px] text-text-muted font-mono truncate max-w-md border border-border/50 shadow-inner">
                  {activeDemo.url}
                </div>
                <div className="w-20" /> {/* Spacer */}
              </div>

              {/* Iframe Container */}
              <div className="flex-1 bg-white flex justify-center overflow-hidden relative">
                <iframe
                  src={activeDemo.url}
                  title={activeDemo.title}
                  className="h-full transition-all duration-700 bg-white shadow-2xl"
                  style={{ width: getWidth() }}
                />
                
                {/* Overlay for Tablet/Mobile frames */}
                {viewMode !== 'desktop' && (
                  <div className="absolute inset-0 pointer-events-none border-[12px] border-bg-alt/50 rounded-[3rem] m-4" />
                )}
              </div>
            </motion.div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-8 py-6 glass rounded-[2rem] border border-border/50">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand/10 rounded-xl flex items-center justify-center text-brand">
                  <Maximize2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-text">{activeDemo.title}</h4>
                  <p className="text-xs text-text-muted font-medium">{activeDemo.description}</p>
                </div>
              </div>
              <div className="text-xs font-bold text-text-muted flex items-center space-x-2">
                <span className="w-2 h-2 bg-brand rounded-full animate-ping" />
                <span>Real-time Interaction Enabled</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
