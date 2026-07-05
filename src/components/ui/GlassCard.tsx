import { HTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

type NativeDivProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragStart' | 'onDragEnd'
>;

interface GlassCardProps extends NativeDivProps {
  children: ReactNode;
  glow?: 'electric' | 'violet' | 'cyan' | 'none';
  delay?: number;
}

const glowMap: Record<string, string> = {
  electric: 'hover:shadow-glow hover:border-electric-500/30',
  violet: 'hover:shadow-glow-violet hover:border-violet-500/30',
  cyan: 'hover:shadow-[0_0_40px_-8px_rgba(76,243,255,0.45)] hover:border-cyan-400/30',
  none: '',
};

export default function GlassCard({
  children,
  glow = 'electric',
  delay = 0,
  className = '',
  ...rest
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-card p-6 transition-all duration-500 ${glowMap[glow]} ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
