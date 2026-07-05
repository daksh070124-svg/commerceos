import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(100, p + Math.random() * 18);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 350);
        }
        return next;
      });
    }, 140);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-void"
        >
          <div className="relative h-16 w-16">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border-2 border-transparent border-t-electric-500 border-r-violet-500"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-2 rounded-full border-2 border-transparent border-b-cyan-400"
            />
          </div>
          <div className="mt-6 font-mono text-xs tracking-[0.3em] text-muted uppercase">
            Initializing CommerceOS
          </div>
          <div className="mt-3 h-px w-40 bg-white/10 overflow-hidden rounded-full">
            <motion.div
              className="h-full bg-aurora"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
