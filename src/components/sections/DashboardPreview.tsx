import { motion } from 'framer-motion';

const barHeights = [38, 62, 48, 80, 56, 92, 70, 84, 60, 96];
const kpis = [
  { label: 'Gross Revenue', value: '₹1.24Cr', delta: '+18.2%', positive: true },
  { label: 'Active Orders', value: '3,482', delta: '+6.4%', positive: true },
  { label: 'Churn Rate', value: '1.8%', delta: '-0.4%', positive: true },
  { label: 'Fulfillment SLA', value: '98.6%', delta: '+1.1%', positive: true },
];

const rows = [
  { id: '#CO-8841', customer: 'Aarav Retail Co.', status: 'Fulfilled', amount: '₹48,200' },
  { id: '#CO-8840', customer: 'Northline Traders', status: 'Processing', amount: '₹12,900' },
  { id: '#CO-8839', customer: 'Vertex Mart', status: 'Fulfilled', amount: '₹76,050' },
  { id: '#CO-8838', customer: 'Bluepeak Foods', status: 'Delayed', amount: '₹9,400' },
];

const statusColor: Record<string, string> = {
  Fulfilled: 'text-cyan-300 bg-cyan-400/10',
  Processing: 'text-electric-400 bg-electric-500/10',
  Delayed: 'text-violet-400 bg-violet-500/10',
};

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="relative section-pad py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="eyebrow"
          >
            Dashboard Preview
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight"
          >
            A command center for your entire operation.
          </motion.h2>
          <p className="mt-4 text-muted">
            Sample data shown for demonstration purposes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-4 md:p-8"
        >
          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="rounded-xl border border-line bg-white/[0.02] p-4"
              >
                <div className="text-xs text-muted">{kpi.label}</div>
                <div className="mt-1.5 font-mono text-xl font-semibold">{kpi.value}</div>
                <div className={`mt-1 text-xs ${kpi.positive ? 'text-cyan-400' : 'text-violet-400'}`}>
                  {kpi.delta} this month
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Chart */}
            <div className="lg:col-span-3 rounded-xl border border-line bg-white/[0.02] p-6">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-medium">Revenue trend</span>
                <span className="font-mono text-xs text-muted">Last 10 weeks</span>
              </div>
              <div className="flex items-end gap-2 h-40">
                {barHeights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-electric-600/40 via-electric-500 to-cyan-300"
                  />
                ))}
              </div>
            </div>

            {/* Orders table */}
            <div className="lg:col-span-2 rounded-xl border border-line bg-white/[0.02] p-6">
              <div className="text-sm font-medium mb-4">Recent orders</div>
              <div className="space-y-3">
                {rows.map((row, i) => (
                  <motion.div
                    key={row.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex items-center justify-between text-sm"
                  >
                    <div>
                      <div className="font-mono text-xs text-muted">{row.id}</div>
                      <div className="text-ink">{row.customer}</div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${statusColor[row.status]}`}
                      >
                        {row.status}
                      </div>
                      <div className="mt-1 font-mono text-xs text-muted">{row.amount}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
