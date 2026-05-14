import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Legend, Dot
} from 'recharts';
import { generateCompoundData } from '../../utils/finance';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const { data, switchYear } = generateCompoundData({
  annualInvestment: 5000,
  rate: 0.10,
  years: 13,
});

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl p-2.5 text-xs border border-gold/20">
      <div className="font-bold text-text-primary mb-1.5">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-text-muted">{p.name}:</span>
          <span className="font-bold" style={{ color: p.color }}>{p.value?.toLocaleString()}만원</span>
        </div>
      ))}
    </div>
  );
};

const CrossDot = (props) => {
  const { cx, cy, payload } = props;
  if (payload.year === switchYear) {
    return (
      <g>
        <circle cx={cx} cy={cy} r={8} fill="rgba(232,201,122,0.15)" />
        <circle cx={cx} cy={cy} r={4} fill="#e8c97a" />
      </g>
    );
  }
  return <Dot {...props} />;
};

export default function Card08({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-gold/6 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-8 max-w-lg mx-auto w-full">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-5 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          08 / 13
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={isActive ? "visible" : "hidden"}>
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-4">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">The Inflection Point</p>
            <h2 className="text-2xl font-black leading-tight">
              <span className="gold-text">전환점</span>
            </h2>
          </motion.div>

          {/* Big highlight */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 glow-gold mb-4 text-center">
            <div className="text-xs text-text-muted mb-1">엔진 교체 시점 (기본 조건)</div>
            <div className="text-4xl font-black gold-text">약 {switchYear}년차</div>
            <div className="text-xs text-text-muted mt-1">연투자 5,000만 · 수익률 10% 기준</div>
          </motion.div>

          {/* Crossing chart */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-text-muted">연도별 투자 vs 자본수익</div>
              <div className="flex gap-2 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-px bg-blue-accent" />
                  <span className="text-text-muted">내 투자</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-px bg-gold" />
                  <span className="text-text-muted">자본수익</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <LineChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(106,104,120,0.12)" />
                <XAxis dataKey="label" tick={{ fill: '#6a6878', fontSize: 9, fontFamily: 'Noto Sans KR' }}
                  axisLine={false} tickLine={false} interval={2} />
                <YAxis tick={{ fill: '#6a6878', fontSize: 9 }} axisLine={false} tickLine={false}
                  tickFormatter={v => v >= 10000 ? `${v/10000}억` : `${v}만`} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine x={`${switchYear}년`} stroke="rgba(232,201,122,0.4)"
                  strokeDasharray="4 3" strokeWidth={1.5}
                  label={{ value: '교체', fill: '#e8c97a', fontSize: 10, position: 'insideTopLeft' }} />
                <Line type="monotone" dataKey="노동투자" stroke="#4a8fff" strokeWidth={2}
                  dot={false} isAnimationActive={isActive} animationDuration={1500} />
                <Line type="monotone" dataKey="자본수익" stroke="#c9a84c" strokeWidth={2.5}
                  dot={<CrossDot />} isAnimationActive={isActive} animationDuration={1500} animationBegin={200} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3">
            <p className="text-sm font-bold text-text-primary text-center">
              돈이 내가 넣는 돈보다
              <span className="gold-text"> 더 많이 버는 순간</span>
            </p>
            <p className="text-xs text-text-muted text-center mt-1">여기서 엔진이 교체된다</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
