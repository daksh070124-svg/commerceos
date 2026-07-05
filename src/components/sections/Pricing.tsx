import { motion } from 'framer-motion';
import { HiCheck } from 'react-icons/hi2';
import { pricingPlans } from '@/data/pricing';
import MagneticButton from '@/components/ui/MagneticButton';

export default function Pricing() {
  return (
    <section id="pricing" className="relative section-pad py-28">
      <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-2xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow"
          >
            Pricing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
          >
            Simple pricing, room to grow.
          </motion.h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 items-stretch">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? 'glass border-electric-500/40 shadow-glow scale-[1.02]'
                  : 'glass'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-aurora px-3 py-1 text-[10px] font-semibold text-void tracking-wide">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-semibold">{plan.price}</span>
                <span className="text-sm text-muted">{plan.cadence}</span>
              </div>

              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-muted">
                    <HiCheck className="h-4 w-4 mt-0.5 text-cyan-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <MagneticButton
                variant={plan.highlighted ? 'primary' : 'secondary'}
                className="mt-8 w-full"
              >
                {plan.cta}
              </MagneticButton>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
