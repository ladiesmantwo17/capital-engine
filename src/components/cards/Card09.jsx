import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card09({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-64 h-64 rounded-full bg-gold/6 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          09 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">Engine Swap</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              이제<br />
              <span className="gold-text">내가 엔진이 아니다</span>
            </h2>
          </motion.div>

          {/* Before/After visual */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-3 mb-6">
            {/* Before */}
            <div className="glass-card rounded-2xl p-4">
              <div className="text-xs font-bold text-blue-accent/70 mb-2 tracking-widest uppercase">BEFORE · 전환 전</div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-blue-accent/10 border border-blue-accent/30 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                      <circle cx="12" cy="7" r="4" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.5" />
                      <path d="M8 14h8v4H8z" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div className="text-xs text-text-primary font-semibold">노동</div>
                </div>
                <motion.div className="text-gold text-lg"
                  animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.div>
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <div className="text-xs text-text-primary font-semibold">자산 성장</div>
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center">
                    <motion.svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"
                      animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
                      <circle cx="12" cy="12" r="8" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="3 2" />
                      <circle cx="12" cy="12" r="3" fill="#c9a84c" />
                    </motion.svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrow */}
            <motion.div className="flex justify-center"
              animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}>
              <div className="flex flex-col items-center gap-0.5">
                <div className="w-px h-4 bg-gold/40" />
                <div className="text-gold text-xs">교체됨</div>
                <div className="w-px h-4 bg-gold/40" />
              </div>
            </motion.div>

            {/* After */}
            <div className="glass-card rounded-2xl p-4 glow-gold border-gold/25">
              <div className="text-xs font-bold text-gold/70 mb-2 tracking-widest uppercase">AFTER · 전환 후</div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-10 h-10 rounded-xl bg-gold/15 border border-gold/40 flex items-center justify-center">
                    <motion.svg viewBox="0 0 24 24" className="w-5 h-5" fill="none"
                      animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
                      <circle cx="12" cy="12" r="8" stroke="#c9a84c" strokeWidth="1.5" strokeDasharray="3 2" />
                      <circle cx="12" cy="12" r="3" fill="#c9a84c" />
                    </motion.svg>
                  </div>
                  <div className="text-xs text-gold font-bold">자산</div>
                </div>
                <motion.div className="text-gold text-lg"
                  animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>→</motion.div>
                <div className="flex items-center gap-2 flex-1 justify-end">
                  <div className="text-xs text-gold font-bold">자산 성장</div>
                  <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-xs font-bold text-gold">∞</div>
                </div>
              </div>
              <div className="h-px bg-gold/15 mb-2" />
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-accent/10 border border-blue-accent/20 flex items-center justify-center">
                  <svg viewBox="0 0 16 16" className="w-3 h-3" fill="none">
                    <circle cx="8" cy="5" r="3" stroke="#4a8fff" strokeWidth="1.2" />
                    <path d="M5 9h6v4H5z" stroke="#4a8fff" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="text-xs text-blue-accent/70">노동 = 보조 연료</div>
              </div>
            </div>
          </motion.div>

          {/* Big statement */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/8 to-transparent px-5 py-4 text-center">
            <p className="text-xl font-black gold-text leading-snug">돈이 돈을 버는 단계</p>
            <p className="text-xs text-text-muted mt-2">자본이 스스로 성장하는 자율 엔진 상태</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
