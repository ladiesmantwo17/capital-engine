import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const examples = [
  { asset: '1억원', rate: '× 10%', result: '= 1,000만원', scale: 1, color: '#6a6878' },
  { asset: '10억원', rate: '× 10%', result: '= 1억원', scale: 2, color: '#c9a84c' },
  { asset: '100억원', rate: '× 10%', result: '= 10억원', scale: 3, color: '#e8c97a' },
];

export default function Card06({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 right-0 w-72 h-72 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          06 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">Core Mechanism</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              자본 엔진의<br />
              <span className="gold-text">작동 방식</span>
            </h2>
          </motion.div>

          {/* Big formula */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-5 mb-6 text-center glow-gold">
            <div className="text-xs text-text-muted mb-3 tracking-wide uppercase">핵심 공식</div>
            <div className="flex items-center justify-center gap-3">
              <div className="text-center">
                <div className="text-xs text-text-muted mb-1">수익</div>
                <div className="text-2xl font-black gold-text">수익</div>
              </div>
              <div className="text-xl text-text-muted font-light">=</div>
              <div className="text-center">
                <div className="text-xs text-text-muted mb-1">자산 규모</div>
                <div className="text-2xl font-black text-text-primary">자산</div>
              </div>
              <div className="text-xl text-text-muted font-light">×</div>
              <div className="text-center">
                <div className="text-xs text-text-muted mb-1">수익률</div>
                <div className="text-2xl font-black text-text-primary">율</div>
              </div>
            </div>
            <div className="mt-3 h-px bg-gold/20" />
            <p className="text-xs text-text-muted mt-2">자산이 클수록, 같은 율의 절대값이 달라진다</p>
          </motion.div>

          {/* Scaling examples */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-2.5 mb-6">
            {examples.map((e, i) => (
              <motion.div key={i}
                className="glass-card rounded-xl px-4 py-3"
                style={{ borderColor: `${e.color}25` }}
                initial={{ opacity: 0, x: -20 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.5 + i * 0.12, duration: 0.4 }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 rounded-full bg-gradient-to-b from-transparent"
                      style={{ height: `${e.scale * 16}px`, backgroundColor: e.color, opacity: 0.8 }} />
                    <div>
                      <span className="font-bold text-text-primary text-base">{e.asset}</span>
                      <span className="text-text-muted text-sm"> {e.rate}</span>
                    </div>
                  </div>
                  <div className="font-black text-base" style={{ color: e.color }}>
                    {e.result}
                  </div>
                </div>
                {/* Scale bar */}
                <motion.div className="mt-2 h-0.5 rounded-full"
                  style={{ backgroundColor: e.color, opacity: 0.3 }}
                  initial={{ width: 0 }}
                  animate={isActive ? { width: `${(i + 1) * 33}%` } : { width: 0 }}
                  transition={{ delay: 0.7 + i * 0.15, duration: 0.6, ease: 'easeOut' }} />
              </motion.div>
            ))}
          </motion.div>

          {/* Key message */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/25 bg-gold/8 px-4 py-3 text-center">
            <p className="text-base font-black gold-text">같은 퍼센트. 다른 세계.</p>
            <p className="text-xs text-text-muted mt-1">자산 규모가 올라갈수록 복리의 세계관이 달라진다</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
