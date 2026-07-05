import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';

const pillars = [
  {
    title: 'Built for operators',
    body: 'Every screen in CommerceOS is designed around the decisions operators actually make daily, not vanity metrics.',
  },
  {
    title: 'One data layer',
    body: 'Analytics, inventory, orders, and customer data live in a single warehouse — no sync jobs, no drift.',
  },
  {
    title: 'AI that acts, not just reports',
    body: 'CommerceOS doesn\u2019t just show you a chart — it proposes and executes the next action, with your approval.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative section-pad py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow"
          >
            About CommerceOS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
          >
            One platform, replacing the eleven tabs you have open right now.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 text-muted text-lg"
          >
            CommerceOS is an AI-powered business operating system built for
            teams running commerce at scale — combining dashboards, ERP, CRM,
            workflow automation, and cloud infrastructure into one coherent
            product, so operational knowledge doesn\u2019t live in ten different
            logins.
          </motion.p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <GlassCard key={pillar.title} delay={i * 0.1} glow="electric">
              <div className="font-mono text-xs text-electric-400 mb-3">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{pillar.body}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
