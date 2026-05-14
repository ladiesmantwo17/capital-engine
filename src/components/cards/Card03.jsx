import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const linearData = Array.from({ length: 8 }, (_, i) => ({
  x: i + 1,
  노동소득: (i + 1) * 100,
}));

const defaults = [
  { icon: '⏱', text: '더 일하면 더 번다' },
  { icon: '📐', text: '시간 = 돈' },
  { icon: '↗', text: '수입은 선형적으로 증가한다' },
];

export default function Card03({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 right-0 w-48 h-48 rounded-full bg-blue-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          03 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-blue-accent/70 tracking-widest uppercase mb-2 font-medium">Default OS</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight mb-3">
              인간의<br />
              <span className="text-blue-accent">기본 사고방식</span>
            </h2>
            <p className="text-base text-text-muted">
              우리는 <span className="text-text-primary font-semibold">노동의 세계에 최적화</span>되어 있다.
            </p>
          </motion.div>

          {/* Default OS items */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-2.5 mb-6">
            {defaults.map((d, i) => (
              <motion.div key={i}
                className="flex items-center gap-3 glass-card rounded-xl px-4 py-3"
                initial={{ opacity: 0, x: -24 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.4 }}>
                <span className="text-xl">{d.icon}</span>
                <span className="text-sm font-medium text-text-primary">{d.text}</span>
                <div className="ml-auto w-2 h-2 rounded-full bg-blue-accent/50" />
              </motion.div>
            ))}
          </motion.div>

          {/* Linear chart */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-text-muted font-medium">노동 소득 모델</span>
              <span className="text-xs font-bold text-blue-accent px-2 py-0.5 rounded-full border border-blue-accent/30 bg-blue-accent/10">LINEAR</span>
            </div>
            <ResponsiveContainer width="100%" height={100}>
              <LineChart data={linearData} margin={{ top: 5, right: 10, bottom: 5, left: -30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(106,104,120,0.15)" />
                <XAxis dataKey="x" tick={{ fill: '#6a6878', fontSize: 9 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6a6878', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Line type="linear" dataKey="노동소득" stroke="#4a8fff" strokeWidth={2.5}
                  dot={false} strokeDasharray={isActive ? undefined : '0'}
                  isAnimationActive={isActive} animationDuration={1200} animationEasing="ease-out" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-blue-accent/20 bg-blue-accent/5 px-4 py-3 text-center">
            <p className="text-sm font-mono font-bold text-blue-accent">우리의 default OS = linear</p>
            <p className="text-xs text-text-muted mt-1">이 OS가 복리를 오해하게 만든다</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
