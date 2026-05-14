import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card11({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 left-0 w-64 h-64 rounded-full bg-gold/4 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          11 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">Paradigm Shift</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              노동의<br />
              <span className="gold-text">의미가 바뀐다</span>
            </h2>
          </motion.div>

          {/* Before / After comparison */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="grid grid-cols-2 gap-3 mb-5">
            <div className="glass-card rounded-2xl p-4">
              <div className="text-xs text-blue-accent/70 font-bold mb-3 tracking-widest uppercase">BEFORE</div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-blue-accent/10 border border-blue-accent/20 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
                    <circle cx="10" cy="6" r="4" stroke="#4a8fff" strokeWidth="1.2" />
                    <path d="M6 12h8v6H6z" stroke="#4a8fff" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-blue-accent">노동</div>
              </div>
              <div className="text-xs font-bold text-text-primary mb-1">성장 수단</div>
              <div className="text-xs text-text-muted leading-relaxed">노동이 자산을<br />만들어내는 시기</div>
              <div className="mt-2 h-0.5 w-full bg-blue-accent/20 rounded-full" />
              <div className="mt-1.5 text-xs text-text-muted font-mono">노동 → 자산 ↑</div>
            </div>
            <div className="glass-card rounded-2xl p-4 border-gold/20">
              <div className="text-xs text-gold/70 font-bold mb-3 tracking-widest uppercase">AFTER</div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
                  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none">
                    <circle cx="10" cy="6" r="4" stroke="#c9a84c" strokeWidth="1.2" />
                    <path d="M6 12h8v6H6z" stroke="#6a6878" strokeWidth="1.2" strokeLinejoin="round" strokeDasharray="2,2" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-gold">노동</div>
              </div>
              <div className="text-xs font-bold text-gold mb-1">비효율 보전 장치</div>
              <div className="text-xs text-text-muted leading-relaxed">자본 손실을<br />메꾸는 수단</div>
              <div className="mt-2 h-0.5 w-full bg-gold/20 rounded-full" />
              <div className="mt-1.5 text-xs text-text-muted font-mono">자산 → 자산 ↑</div>
            </div>
          </motion.div>

          {/* Leaking system visual */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-5">
            <div className="text-xs text-text-muted mb-3 text-center">전환 이후 노동의 경제적 위치</div>
            <div className="relative flex items-center gap-2">
              {/* Capital tank */}
              <div className="flex-1 rounded-xl border border-gold/30 bg-gold/5 p-2 text-center">
                <div className="text-xs text-gold font-bold mb-1">자본 성장</div>
                <div className="text-lg font-black text-gold">+3억</div>
                <div className="text-xs text-text-muted">연간 가능</div>
              </div>
              {/* Leak */}
              <div className="flex flex-col items-center">
                <motion.div className="text-red-accent text-xs font-bold"
                  animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  ↓ 누수
                </motion.div>
                <div className="text-xs text-text-muted">미배치</div>
              </div>
              {/* Labor patch */}
              <div className="flex-1 rounded-xl border border-blue-accent/20 bg-blue-accent/5 p-2 text-center">
                <div className="text-xs text-blue-accent font-bold mb-1">노동 수입</div>
                <div className="text-lg font-black text-blue-accent">+1억</div>
                <div className="text-xs text-text-muted">일부 보전</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
            <p className="text-sm text-text-muted leading-relaxed">
              3억 성장 기회를 놓치고
              <span className="text-gold font-bold"> 1억 노동</span>으로<br />일부 메꾸는 상태
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
