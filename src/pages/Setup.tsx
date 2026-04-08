import { useState } from 'react';
import { motion } from 'motion/react';
import { Database, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { firebaseService } from '../services/firebaseService';

export default function Setup() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSeed = async () => {
    setStatus('loading');
    try {
      await firebaseService.seedData();
      setStatus('success');
      setMessage('Database seeded successfully with Demo and Case Study data!');
    } catch (error: any) {
      console.error(error);
      setStatus('error');
      setMessage(error.message || 'Failed to seed database');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 bg-bg flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-bg-alt p-8 rounded-[2.5rem] border border-border shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-brand/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Database className="text-brand" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-text">Firebase Setup</h1>
          <p className="text-text-muted mt-2">Seed your Realtime Database with initial data.</p>
        </div>

        {status === 'idle' && (
          <button
            onClick={handleSeed}
            className="w-full bg-brand text-white py-4 rounded-2xl font-bold hover:bg-brand-hover transition-all shadow-lg shadow-brand/20 flex items-center justify-center space-x-2"
          >
            <span>Seed Database</span>
          </button>
        )}

        {status === 'loading' && (
          <div className="flex flex-col items-center justify-center py-4">
            <Loader2 className="animate-spin text-brand mb-2" size={32} />
            <p className="text-text-muted">Seeding data...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="text-center">
            <div className="flex items-center justify-center text-emerald-500 mb-4">
              <CheckCircle size={48} />
            </div>
            <p className="text-text font-medium mb-6">{message}</p>
            <button
              onClick={() => setStatus('idle')}
              className="text-brand font-bold hover:underline"
            >
              Seed Again
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center">
            <div className="flex items-center justify-center text-red-500 mb-4">
              <AlertCircle size={48} />
            </div>
            <p className="text-text font-medium mb-6">{message}</p>
            <button
              onClick={() => setStatus('idle')}
              className="bg-brand text-white px-6 py-2 rounded-xl font-bold"
            >
              Try Again
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
