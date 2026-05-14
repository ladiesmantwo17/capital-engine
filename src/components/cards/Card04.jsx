import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

function LaborEngine() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-2xl bg-blue-accent/10 border border-blue-accent/30 flex items-center justify-center">
        <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
          <circle cx="20" cy="12" r="7" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.5" />
          <rect x="12" y="22" width="16" height="14" rx="4" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.5" />
          <line x1="12" y1="28" x2="6" y2="34" stroke="#4a8fff" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="28" y1="28" x2="34" y2="34" stroke="#4a8fff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="text-center">
        <div className="text-sm font-black text-blue-accent mb-1.5">노동 엔진</div>
        <div className="flex items-center gap-1.5 justify-center mb-1">
          <span className="text-xs text-text-muted">더 일한다</span>
          <span className="text-xs text-blue-accent">→</span>
          <span className="text-xs text-text-primary font-semibold">더 번다</span>
        </div>
        <div className="h-px w-20 bg-blue-accent/20 mx-auto my-1.5" />
        <div className="text-xs text-text-muted">입력 ∝ 출력</div>
        <div className="text-xs text-text-muted mt-0.5">선형적 비례</div>
      </div>
      {/* Simple linear flow */}
      <div className="flex items-center gap-1">
        {[1,2,3,4,5].map(i => (
          <motion.div key={i} className="w-4 h-1 rounded-full bg-blue-accent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.15 }} />
        ))}
      </div>
    </div>
  );
}

function CapitalEngine() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center">
        <motion.svg viewBox="0 0 40 40" className="w-9 h-9" fill="none"
          animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}>
          <circle cx="20" cy="20" r="12" fill="#1a1a10" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="4 2" />
          <circle cx="20" cy="20" r="6" fill="#0c0c08" stroke="#c9a84c" strokeWidth="1.5" />
          <circle cx="20" cy="20" r="2.5" fill="#c9a84c" />
          {[0,60,120,180,240,300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 20 + 12 * Math.cos(rad);
            const y1 = 20 + 12 * Math.sin(rad);
            const x2 = 20 + 16 * Math.cos(rad);
            const y2 = 20 + 16 * Math.sin(rad);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round" />;
          })}
        </motion.svg>
      </div>
      <div className="text-center">
        <div className="text-sm font-black text-gold mb-1.5">자본 엔진</div>
        <div className="flex items-center gap-1.5 justify-center mb-1">
          <span className="text-xs text-text-muted">더 큰 자산</span>
          <span className="text-xs text-gold">→</span>
          <span className="text-xs text-text-primary font-semibold">더 번다</span>
        </div>
        <div className="h-px w-20 bg-gold/20 mx-auto my-1.5" />
        <div className="text-xs text-text-muted">자산 ∝ 수익</div>
        <div className="text-xs text-text-muted mt-0.5">지수적 복리</div>
      </div>
      {/* Exponential flow */}
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i => (
          <motion.div key={i} className="rounded-full bg-gold"
            style={{ width: `${i * 4}px`, height: '4px' }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.12 }} />
        ))}
      </div>
    </div>
  );
}

export default function Card04({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gold/3 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          04 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-8">
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              세상에는 두 종류의<br />
              <span className="gold-text">엔진이 있다</span>
            </h2>
          </motion.div>

          {/* Two engine comparison */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-3 mb-6">
            <div className="glass-card rounded-2xl p-4 border-blue-accent/20 flex flex-col">
              <LaborEngine />
            </div>
            <div className="glass-card rounded-2xl p-4 border-gold/20 glow-gold flex flex-col">
              <CapitalEngine />
            </div>
          </motion.div>

          {/* VS divider is replaced by subtle connector */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-blue-accent/20" />
            <span className="text-xs font-bold text-text-muted tracking-widest">VS</span>
            <div className="flex-1 h-px bg-gold/20" />
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
            <p className="text-sm font-semibold text-text-primary">우리는 <span className="text-blue-accent">첫 번째 엔진</span>에 익숙하다</p>
            <p className="text-xs text-text-muted mt-1">두 번째 엔진의 논리는 반직관적이다</p>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="mt-4 grid grid-cols-2 gap-2">
            <div className="text-center">
              <div className="text-xs text-text-muted mb-1">노동 엔진 공식</div>
              <div className="font-mono text-xs font-bold text-blue-accent bg-blue-accent/10 rounded-lg px-2 py-1.5">
                소득 = 시간 × 단가
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-text-muted mb-1">자본 엔진 공식</div>
              <div className="font-mono text-xs font-bold text-gold bg-gold/10 rounded-lg px-2 py-1.5">
                수익 = 자산 × 율
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
