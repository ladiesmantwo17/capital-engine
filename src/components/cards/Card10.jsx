import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card10({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-red-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          10 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-red-accent/70 tracking-widest uppercase mb-2 font-medium">Opportunity Cost</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              이때<br />
              <span className="text-red-accent">돈을 안 굴리면?</span>
            </h2>
          </motion.div>

          {/* Idle machine visual */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-5 mb-5">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs text-text-muted font-medium">10억원 × 10%</div>
              <div className="text-xs font-bold text-red-accent border border-red-accent/30 bg-red-accent/10 rounded-full px-2 py-0.5">멈춤</div>
            </div>

            {/* Idle machine animation */}
            <div className="flex justify-center mb-4">
              <div className="relative">
                <svg viewBox="0 0 100 80" className="w-32 h-24" fill="none">
                  <rect x="20" y="20" width="60" height="40" rx="8" fill="#0c0c18" stroke="rgba(248,113,113,0.3)" strokeWidth="1.5" />
                  {/* Gears - not spinning */}
                  <motion.circle cx="42" cy="40" r="12" fill="#0c0c18" stroke="rgba(106,104,120,0.4)" strokeWidth="1.2"
                    strokeDasharray="3 2"
                    animate={isActive ? { rotate: 0 } : { rotate: 0 }} />
                  <circle cx="42" cy="40" r="4" fill="rgba(106,104,120,0.3)" />
                  <motion.circle cx="62" cy="40" r="10" fill="#0c0c18" stroke="rgba(106,104,120,0.4)" strokeWidth="1.2"
                    strokeDasharray="3 2" />
                  <circle cx="62" cy="40" r="3.5" fill="rgba(106,104,120,0.3)" />
                  {/* X mark */}
                  <motion.g
                    animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
                    <line x1="35" y1="10" x2="45" y2="18" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
                    <line x1="45" y1="10" x2="35" y2="18" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
                  </motion.g>
                  {/* Burning money drops */}
                  <motion.text x="82" y="25" fontSize="10" fill="#f87171" textAnchor="middle"
                    animate={{ y: [0, -8, 0], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity }}>₩</motion.text>
                  <motion.text x="88" y="35" fontSize="8" fill="#f87171" textAnchor="middle"
                    animate={{ y: [0, -8, 0], opacity: [0.8, 0, 0.8] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}>₩</motion.text>
                </svg>
                <motion.div
                  className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-red-accent/15 border border-red-accent/40 flex items-center justify-center"
                  animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                  <span className="text-red-accent text-xs font-bold">!</span>
                </motion.div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-3xl font-black text-text-primary mb-1">연 <span className="text-gold">1억원</span></div>
              <div className="text-xs text-text-muted">자동 성장이 멈춘다</div>
            </div>
          </motion.div>

          {/* Brutal realization */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-2xl border border-red-accent/20 bg-red-accent/5 p-4 mb-4">
            <div className="text-xs text-red-accent/70 font-medium mb-2">현금 보유 = 안전?</div>
            <p className="text-base font-bold text-text-primary leading-snug">
              현금 보유는 <span className="text-red-accent">안전이 아니다</span>
            </p>
            <div className="h-px bg-red-accent/15 my-2" />
            <p className="text-sm text-text-muted leading-relaxed">
              연 1억원 성장 엔진을<br />
              <span className="font-semibold text-red-accent">꺼두는 선택</span>이다
            </p>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-xl p-3">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <div className="text-xs text-text-muted mb-0.5">방치 시 기회비용</div>
                <div className="font-mono text-sm font-bold text-red-accent">10억 × 10% × 1년 = 1억원 소실</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
