import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const years = [
  { year: '1년차', myInvest: 5000, capitalEarns: 500, ratio: 10 },
  { year: '3년차', myInvest: 5000, capitalEarns: 1655, ratio: 33 },
  { year: '5년차', myInvest: 5000, capitalEarns: 3053, ratio: 61 },
  { year: '7년차', myInvest: 5000, capitalEarns: 4744, ratio: 95 },
];

export default function Card07({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gold/4 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          07 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-5">
            <p className="text-xs text-blue-accent/70 tracking-widest uppercase mb-2 font-medium">Early Phase</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight mb-2">
              초기엔<br />
              <span className="text-blue-accent">내가 엔진이다</span>
            </h2>
            <div className="flex gap-3 flex-wrap">
              <span className="text-xs bg-blue-accent/10 border border-blue-accent/20 text-blue-accent rounded-full px-2.5 py-1 font-medium">연봉 1억</span>
              <span className="text-xs bg-gold/10 border border-gold/20 text-gold rounded-full px-2.5 py-1 font-medium">연 투자 5,000만원</span>
              <span className="text-xs bg-green-accent/10 border border-green-accent/20 text-green-accent rounded-full px-2.5 py-1 font-medium">수익률 10%</span>
            </div>
          </motion.div>

          {/* Year comparison rows */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-2.5 mb-5">
            {years.map((y, i) => (
              <motion.div key={i} className="glass-card rounded-xl p-3"
                initial={{ opacity: 0, y: 16 }}
                animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-text-muted">{y.year}</span>
                  <span className="text-xs text-gold/60">자본 기여도 {y.ratio}%</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-blue-accent/70 mb-1">내 투자</div>
                    <div className="text-sm font-bold text-blue-accent">{y.myInvest.toLocaleString()}만원</div>
                    <motion.div className="mt-1 h-1 rounded-full bg-blue-accent/30"
                      initial={{ width: 0 }}
                      animate={isActive ? { width: '100%' } : { width: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }} />
                  </div>
                  <div>
                    <div className="text-xs text-gold/70 mb-1">돈이 버는 돈</div>
                    <div className="text-sm font-bold text-gold">{y.capitalEarns.toLocaleString()}만원</div>
                    <motion.div className="mt-1 h-1 rounded-full bg-gold/50"
                      initial={{ width: 0 }}
                      animate={isActive ? { width: `${y.ratio}%` } : { width: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Visual: human powering machine */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-xl p-4 flex items-center gap-4">
            <svg viewBox="0 0 60 40" className="w-16 h-10 shrink-0" fill="none">
              <circle cx="10" cy="12" r="5" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.2" />
              <rect x="6" y="18" width="8" height="14" rx="2" fill="#1a1a30" stroke="#4a8fff" strokeWidth="1.2" />
              <line x1="6" y1="22" x2="2" y2="28" stroke="#4a8fff" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="14" y1="22" x2="20" y2="24" stroke="#4a8fff" strokeWidth="1.5" strokeLinecap="round" />
              <motion.rect x="22" y="16" width="18" height="12" rx="3" fill="#0c0c18" stroke="#c9a84c" strokeWidth="1.2"
                animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} />
              <motion.circle cx="31" cy="22" r="3" fill="#c9a84c"
                animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.5, repeat: Infinity }} />
              <line x1="40" y1="20" x2="58" y2="20" stroke="#c9a84c" strokeWidth="1.2" strokeDasharray="2,2" />
              <motion.text x="50" y="30" fontSize="7" fill="#c9a84c" textAnchor="middle"
                animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.5, repeat: Infinity }}>₩</motion.text>
            </svg>
            <div>
              <div className="text-xs font-bold text-blue-accent mb-0.5">초기 단계</div>
              <div className="text-xs text-text-muted leading-relaxed">인간(노동)이 주 에너지원</div>
              <div className="text-xs text-text-muted">자본은 아직 보조적 역할</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
