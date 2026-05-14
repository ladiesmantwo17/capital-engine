import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const thoughts = [
  {
    amount: '500만원 벌었네?',
    reaction: '별거 아니네',
    color: '#6a6878',
    realContext: '자산 5,000만원 보유 시',
    real: '10% = 역대급 수익률',
  },
  {
    amount: '1,000만원?',
    reaction: '그냥 월급 몇 달치네',
    color: '#9a98a8',
    realContext: '자산 1억원 보유 시',
    real: '10% = 동일한 수익률',
  },
];

export default function Card05({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-64 h-64 rounded-full bg-red-accent/4 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          05 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-red-accent/70 tracking-widest uppercase mb-2 font-medium">Mental Model Error</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight mb-3">
              그래서<br />
              <span className="text-red-accent">투자를 오해한다</span>
            </h2>
            <p className="text-base text-text-muted leading-relaxed">
              자본 엔진을 <span className="text-text-primary font-semibold">노동 엔진처럼</span> 해석한다.
            </p>
          </motion.div>

          {/* Thought bubbles */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-3 mb-6">
            {thoughts.map((t, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ delay: 0.4 + i * 0.2, duration: 0.5 }}>
                <div className="glass-card rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div>
                      <div className="text-sm text-text-muted mb-0.5">{t.realContext}</div>
                      <div className="text-lg font-black text-text-primary">{t.amount}</div>
                    </div>
                    <div className="shrink-0 bg-red-accent/10 border border-red-accent/20 rounded-xl px-3 py-1.5 text-right">
                      <div className="text-xs text-red-accent/70">반응</div>
                      <div className="text-sm font-bold text-red-accent">"{t.reaction}"</div>
                    </div>
                  </div>
                  <div className="h-px bg-gold/10 mb-2.5" />
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-accent" />
                    <span className="text-xs text-green-accent font-semibold">실제: {t.real}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Core problem visualization */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-4">
            <div className="text-xs text-text-muted mb-3 text-center">오류의 구조</div>
            <div className="flex items-center justify-between">
              <div className="text-center">
                <div className="text-xs text-text-muted mb-1">실제 기준</div>
                <div className="text-sm font-bold text-gold bg-gold/10 rounded-lg px-2 py-1">수익률 %</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-16 h-px bg-red-accent/40" />
                <div className="text-xs text-red-accent">오해</div>
              </div>
              <div className="text-center">
                <div className="text-xs text-text-muted mb-1">사람이 보는 것</div>
                <div className="text-sm font-bold text-red-accent bg-red-accent/10 rounded-lg px-2 py-1">절대 금액</div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
            <p className="text-sm font-bold text-gold">하지만 자본은 linear하지 않다</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
