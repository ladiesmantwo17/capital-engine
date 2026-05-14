import { motion } from 'framer-motion';
import { useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList } from 'recharts';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } } };

const data = [
  { label: '500만원', value: 1, display: '500만', rate: '10%', color: '#4a8fff' },
  { label: '5,000만원', value: 1, display: '5,000만', rate: '10%', color: '#c9a84c' },
  { label: '5억원', value: 1, display: '5억', rate: '10%', color: '#e8c97a' },
];

const reactions = [
  { emoji: '😐', text: '"별거 아닌데?"', sub: '자산 5,000만원 × 10%' },
  { emoji: '🤔', text: '"꽤 큰데?"', sub: '자산 5억원 × 10%' },
  { emoji: '😱', text: '"미쳤네"', sub: '자산 50억원 × 10%' },
];

const CustomLabel = ({ x, y, value, index }) => {
  const d = data[index];
  return (
    <g>
      <text x={x + 20} y={y - 20} fill={d.color} fontSize="13" fontWeight="700" textAnchor="middle" fontFamily="Noto Sans KR">
        {d.display}
      </text>
      <rect x={x + 4} y={y - 14} width="32" height="14" rx="4" fill={d.color} opacity="0.15" />
      <text x={x + 20} y={y - 4} fill={d.color} fontSize="10" fontWeight="700" textAnchor="middle" fontFamily="Noto Sans KR">
        {d.rate}
      </text>
    </g>
  );
};

export default function Card02({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-6 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          02 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <h2 className="text-2xl font-black text-text-primary leading-tight mb-2">
              왜 복리는<br />
              <span className="gold-text">체감되지 않을까?</span>
            </h2>
            <p className="text-base text-text-muted">
              사람은 <span className="text-text-primary font-semibold">퍼센트를 보지 않는다.</span>
            </p>
            <p className="text-base text-text-muted mt-1">절대 증가액만 본다.</p>
          </motion.div>

          {/* Chart */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-5">
            <div className="text-xs text-text-muted mb-3 text-center tracking-wide">같은 10% 수익률, 다른 금액</div>
            <ResponsiveContainer width="100%" height={130}>
              <BarChart data={data} margin={{ top: 40, right: 8, bottom: 0, left: -20 }}>
                <XAxis dataKey="label" tick={{ fill: '#6a6878', fontSize: 10, fontFamily: 'Noto Sans KR' }} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                  <LabelList content={<CustomLabel />} position="top" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Reactions */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-2 mb-5">
            {reactions.map((r, i) => (
              <motion.div key={i} className="flex items-center gap-3 glass-card rounded-xl px-4 py-2.5"
                initial={{ opacity: 0, x: -20 }}
                animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}>
                <span className="text-lg">{r.emoji}</span>
                <div>
                  <div className="text-sm font-bold text-text-primary">{r.text}</div>
                  <div className="text-xs text-text-muted">{r.sub}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Footer insight */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
            <p className="text-sm font-bold text-gold">하지만 수익률은 모두 같을 수 있다.</p>
            <p className="text-xs text-text-muted mt-1">감정이 수익률을 가린다</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
