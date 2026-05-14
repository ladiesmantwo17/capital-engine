import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

function ClockSVG({ isActive }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
      {/* Clock face */}
      <circle cx="60" cy="60" r="48" fill="#0c0c18" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="3" fill="#c9a84c" />
      {/* Hour markers */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = i % 3 === 0 ? 38 : 41;
        const r2 = 44;
        return (
          <line key={i}
            x1={60 + r1 * Math.cos(rad - Math.PI/2)} y1={60 + r1 * Math.sin(rad - Math.PI/2)}
            x2={60 + r2 * Math.cos(rad - Math.PI/2)} y2={60 + r2 * Math.sin(rad - Math.PI/2)}
            stroke={i % 3 === 0 ? "rgba(201,168,76,0.6)" : "rgba(106,104,120,0.3)"}
            strokeWidth={i % 3 === 0 ? 2 : 1} strokeLinecap="round" />
        );
      })}
      {/* Clock hands — use transformTemplate for correct SVG pivot at (60,60) */}
      <motion.line x1="60" y1="60" x2="60" y2="26"
        stroke="#c9a84c" strokeWidth="2.5" strokeLinecap="round"
        animate={isActive ? { rotate: 360 } : { rotate: 0 }}
        transition={isActive
          ? { duration: 10, repeat: Infinity, ease: 'linear', repeatType: 'loop' }
          : { duration: 0.4 }}
        transformTemplate={({ rotate = 0 }) => `rotate(${rotate}, 60, 60)`} />
      <motion.line x1="60" y1="60" x2="60" y2="32"
        stroke="#e8c97a" strokeWidth="1.8" strokeLinecap="round"
        animate={isActive ? { rotate: [120, 480] } : { rotate: 120 }}
        transition={isActive
          ? { duration: 60, repeat: Infinity, ease: 'linear', repeatType: 'loop' }
          : { duration: 0 }}
        transformTemplate={({ rotate = 120 }) => `rotate(${rotate}, 60, 60)`} />
      {/* Split crack — no strokeDasharray here; pathLength manages it internally */}
      <motion.path d="M60 12 Q58 60 50 108" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5"
        initial={{ pathLength: 0 }} animate={isActive ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ delay: 0.8, duration: 1 }} />
    </svg>
  );
}

export default function Card12({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-60 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-5 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          12 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-5">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">Time Economics</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight">
              시간의 경제학이<br />
              <span className="gold-text">바뀐다</span>
            </h2>
          </motion.div>

          {/* Clock + split visual */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="flex items-center gap-4 mb-5">
            <div className="w-24 h-24 shrink-0">
              <ClockSVG isActive={isActive} />
            </div>
            <div className="flex-1">
              <div className="text-sm text-text-muted leading-relaxed mb-2">
                인간의 시간은 <span className="text-text-primary font-semibold">유한</span>하다.
              </div>
              <div className="text-sm text-text-muted leading-relaxed">
                그래서 어느 순간,<br />
                <span className="text-gold font-semibold">무엇에 시간을 쓰는지</span>가<br />
                더 중요해진다.
              </div>
            </div>
          </motion.div>

          {/* Key metric */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 glow-gold mb-4 text-center">
            <div className="text-xs text-text-muted mb-2">10억원 × 10% / 365일</div>
            <div className="text-3xl font-black gold-text">≈ 하루 27만원</div>
            <div className="text-xs text-text-muted mt-1">자본이 자동으로 벌어들이는 금액</div>
          </motion.div>

          {/* Decision tree */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="space-y-2.5 mb-4">
            <div className="text-xs text-text-muted text-center font-medium">이 시점에서 선택</div>
            <div className="grid grid-cols-2 gap-2">
              <motion.div className="glass-card rounded-xl p-3 border-blue-accent/15"
                initial={{ opacity: 0, y: 12 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.7 }}>
                <div className="w-6 h-6 rounded-lg bg-blue-accent/10 border border-blue-accent/20 flex items-center justify-center mb-2">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                    <circle cx="8" cy="5" r="3" stroke="#4a8fff" strokeWidth="1.2" />
                    <path d="M5 9h6v5H5z" stroke="#4a8fff" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-blue-accent mb-1">노동 시간</div>
                <div className="text-xs text-text-muted">선형 수입</div>
                <div className="text-xs text-text-muted">시간 ∝ 돈</div>
              </motion.div>
              <motion.div className="glass-card rounded-xl p-3 border-gold/25 glow-gold"
                initial={{ opacity: 0, y: 12 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ delay: 0.85 }}>
                <div className="w-6 h-6 rounded-lg bg-gold/10 border border-gold/25 flex items-center justify-center mb-2">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                    <circle cx="8" cy="8" r="6" stroke="#c9a84c" strokeWidth="1.2" strokeDasharray="2 1.5" />
                    <circle cx="8" cy="8" r="2" fill="#c9a84c" />
                  </svg>
                </div>
                <div className="text-xs font-bold text-gold mb-1">자본 배치</div>
                <div className="text-xs text-text-muted">지수 수익</div>
                <div className="text-xs text-text-muted">결정 ∝ 부</div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
            <p className="text-xs text-text-muted leading-relaxed">
              자본이 커질수록, <span className="text-gold font-bold">시간 배분 자체가<br />자본 배치 결정</span>이 된다
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
