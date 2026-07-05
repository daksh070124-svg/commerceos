import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';
import { HiOutlinePlayCircle, HiArrowRight } from 'react-icons/hi2';
import TypingText from '@/components/ui/TypingText';
import MagneticButton from '@/components/ui/MagneticButton';
import StatCounter from '@/components/ui/StatCounter';

const NeuralBrain = lazy(() => import('@/components/three/NeuralBrain'));

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20">
      {/* Ambient background layers */}
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] mask-fade-b opacity-60" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-electric-500/20 blur-[120px]" />
      <div className="absolute top-40 -right-20 h-96 w-96 rounded-full bg-violet-500/20 blur-[120px]" />

      <div className="relative section-pad mx-auto max-w-7xl w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-6"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse-slow" />
            <span className="font-mono text-xs text-muted tracking-wide">
              Now running on CommerceOS Intelligence v2.0
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight"
          >
            The operating system
            <br />
            for{' '}
            <span className="text-gradient">
              <TypingText
                words={['modern commerce.', 'AI-driven ops.', 'real-time growth.']}
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg text-muted max-w-xl"
          >
            CommerceOS unifies analytics, ERP, CRM, and automation into a single
            intelligent platform — so your team spends less time reconciling
            tools and more time making decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              Start Free <HiArrowRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton variant="secondary">
              <HiOutlinePlayCircle className="h-5 w-5" /> Watch Demo
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-14 grid grid-cols-3 gap-6 max-w-md"
          >
            <StatCounter value={12000} suffix="+" label="Teams onboarded" />
            <StatCounter value={99.98} decimals={2} suffix="%" label="Platform uptime" />
            <StatCounter value={3.2} decimals={1} suffix="x" label="Avg. ops efficiency" />
          </motion.div>
        </div>

        {/* Right: 3D neural brain */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[420px] lg:h-[560px] animate-float"
        >
          <Suspense fallback={<div className="h-full w-full" />}>
            <NeuralBrain className="h-full w-full" />
          </Suspense>

          {/* Floating glass cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="absolute top-6 left-0 glass-card px-4 py-3 hidden sm:block"
          >
            <div className="font-mono text-xs text-muted">Revenue today</div>
            <div className="font-mono text-lg font-semibold text-cyan-300">₹4,82,300</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="absolute bottom-10 right-0 glass-card px-4 py-3 hidden sm:block"
          >
            <div className="font-mono text-xs text-muted">Automation runs</div>
            <div className="font-mono text-lg font-semibold text-violet-400">1,204 / day</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
