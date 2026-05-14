import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, Area, AreaChart, ComposedChart
} from 'recharts';
import { generateCompoundData, formatKoreanNumber } from '../utils/finance';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#0e0e17', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12, padding: '10px 14px' }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: '#f0ede6', marginBottom: 8, fontFamily: 'Noto Sans KR' }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: p.color }} />
          <span style={{ fontSize: 11, color: '#6a6878', fontFamily: 'Noto Sans KR' }}>{p.name}:</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: p.color, fontFamily: 'Noto Sans KR' }}>
            {p.value?.toLocaleString()}만원
          </span>
        </div>
      ))}
    </div>
  );
};

function InputField({ label, value, onChange, suffix = '만원', min = 0, max, step = 100 }) {
  return (
    <div>
      <label className="text-xs text-text-muted font-medium mb-1.5 block">{label}</label>
      <div className="flex items-center glass-card rounded-xl px-3 py-2.5 gap-2">
        <input
          type="number"
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="flex-1 bg-transparent text-text-primary font-bold text-sm outline-none min-w-0"
          style={{ fontFamily: 'Noto Sans KR' }}
        />
        <span className="text-xs text-text-muted shrink-0">{suffix}</span>
      </div>
    </div>
  );
}

export default function Calculator() {
  const [annualInvestment, setAnnualInvestment] = useState(5000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(20);

  const { data, switchYear } = useMemo(() =>
    generateCompoundData({
      annualInvestment,
      rate: rate / 100,
      years,
    }),
    [annualInvestment, rate, years]
  );

  const finalCapital = data[data.length - 1]?.누적자산 ?? 0;
  const finalGains = data[data.length - 1]?.자본수익 ?? 0;

  return (
    <section className="card-section bg-app-bg" style={{ height: 'auto', minHeight: '100svh' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-gold/4 blur-3xl" />
      </div>

      <div className="relative z-10 flex flex-col px-6 pt-14 pb-16 max-w-lg mx-auto w-full">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, margin: '-15%' }}>

          {/* Header */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mb-6">
            <p className="text-xs text-gold/70 tracking-widest uppercase mb-2 font-medium">Interactive Calculator</p>
            <h2 className="text-2xl font-black text-text-primary leading-tight mb-1">
              엔진 전환 계산기
            </h2>
            <p className="text-sm text-text-muted">
              <span className="gold-text-sm font-semibold">언제 엔진이 교체되는가?</span>
            </p>
          </motion.div>

          {/* Inputs */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="space-y-3 mb-5">
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="연간 투자액"
                value={annualInvestment}
                onChange={setAnnualInvestment}
                suffix="만원"
                step={500}
                min={100}
              />
              <InputField
                label="기대 수익률"
                value={rate}
                onChange={setRate}
                suffix="%"
                step={1}
                min={1}
                max={30}
              />
            </div>
            <InputField
              label="투자 기간"
              value={years}
              onChange={setYears}
              suffix="년"
              step={1}
              min={5}
              max={40}
            />
          </motion.div>

          {/* Result highlight */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className={`rounded-2xl p-4 mb-5 text-center ${
              switchYear
                ? 'border border-gold/30 bg-gold/8 glow-gold'
                : 'border border-text-dim/30 bg-card-bg'
            }`}>
            {switchYear ? (
              <>
                <div className="text-xs text-text-muted mb-1">엔진 교체 시점</div>
                <div className="text-4xl font-black gold-text">{switchYear}년차</div>
                <div className="text-sm text-text-muted mt-1">
                  자본수익 {data[switchYear - 1]?.자본수익?.toLocaleString()}만원이
                  연투자 {annualInvestment.toLocaleString()}만원을 초과
                </div>
              </>
            ) : (
              <>
                <div className="text-xs text-text-muted mb-1">분석 결과</div>
                <div className="text-lg font-bold text-text-muted">
                  {years}년 내 전환점 미도달
                </div>
                <div className="text-xs text-text-muted mt-1">
                  기간을 늘리거나 수익률을 높여보세요
                </div>
              </>
            )}
          </motion.div>

          {/* Chart */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-4 mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-text-muted">투자 vs 자본수익 비교</span>
              <div className="flex gap-3 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-0.5 bg-blue-accent" />
                  <span className="text-text-muted">연투자</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-0.5 bg-gold" />
                  <span className="text-text-muted">자본수익</span>
                </div>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -10 }}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#c9a84c" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(106,104,120,0.12)" />
                <XAxis dataKey="label" tick={{ fill: '#6a6878', fontSize: 9, fontFamily: 'Noto Sans KR' }}
                  axisLine={false} tickLine={false}
                  interval={Math.floor(years / 8)} />
                <YAxis tick={{ fill: '#6a6878', fontSize: 9, fontFamily: 'Noto Sans KR' }}
                  axisLine={false} tickLine={false}
                  tickFormatter={v => v >= 10000 ? `${(v/10000).toFixed(1)}억` : `${v}만`}
                  width={36} />
                <Tooltip content={<CustomTooltip />} />
                {switchYear && (
                  <ReferenceLine x={`${switchYear}년`}
                    stroke="rgba(232,201,122,0.4)" strokeDasharray="4 3" strokeWidth={1.5}
                    label={{ value: '전환', fill: '#e8c97a', fontSize: 9, position: 'insideTopLeft' }} />
                )}
                <Area type="monotone" dataKey="자본수익" fill="url(#goldGrad)" stroke="#c9a84c"
                  strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="노동투자" stroke="#4a8fff" strokeWidth={2}
                  dot={false} strokeDasharray="5 3" />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Summary stats */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
            className="grid grid-cols-2 gap-3 mb-5">
            <div className="glass-card rounded-xl p-3 text-center">
              <div className="text-xs text-text-muted mb-1">{years}년후 누적자산</div>
              <div className="text-lg font-black text-text-primary">
                {finalCapital >= 10000
                  ? `${(finalCapital / 10000).toFixed(1)}억`
                  : `${finalCapital.toLocaleString()}만`}
              </div>
            </div>
            <div className="glass-card rounded-xl p-3 text-center">
              <div className="text-xs text-text-muted mb-1">{years}년차 연간수익</div>
              <div className="text-lg font-black text-gold">
                {finalGains >= 10000
                  ? `${(finalGains / 10000).toFixed(1)}억`
                  : `${finalGains.toLocaleString()}만`}
              </div>
            </div>
          </motion.div>

          {/* Daily breakdown */}
          {finalGains > 0 && (
            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}
              className="rounded-xl border border-gold/20 bg-gold/5 px-4 py-3 text-center">
              <p className="text-xs text-text-muted mb-0.5">
                {years}년차 자본의 하루 수익
              </p>
              <p className="text-base font-black gold-text">
                약 {Math.round(finalGains / 365).toLocaleString()}만원 / 일
              </p>
              <p className="text-xs text-text-muted mt-1">이 시점의 1일 노동 vs 1일 자본배치 결정의 가치</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
