import { motion } from 'framer-motion';
import { features } from '@/data/features';
import GlassCard from '@/components/ui/GlassCard';

const accentText: Record<string, string> = {
  electric: 'text-electric-400',
  violet: 'text-violet-400',
  cyan: 'text-cyan-400',
};

const accentBg: Record<string, string> = {
  electric: 'bg-electric-500/10',
  violet: 'bg-violet-500/10',
  cyan: 'bg-cyan-400/10',
};

export default function Features() {
  return (
    <section id="features" className="relative section-pad py-28">
      <div className="absolute inset-0 bg-grid-faint bg-[size:64px_64px] opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow"
          >
            Why Choose CommerceOS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
          >
            Everything your operation runs on.
          </motion.h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <GlassCard key={feature.title} delay={i * 0.08} glow={feature.accent}>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${accentBg[feature.accent]}`}
                >
                  <Icon className={`h-5 w-5 ${accentText[feature.accent]}`} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
