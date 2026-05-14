import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } } };

function WorkerSVG() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* Body glow */}
      <circle cx="60" cy="40" r="32" fill="rgba(74,143,255,0.06)" />
      {/* Head */}
      <circle cx="60" cy="32" r="14" fill="#1a1a2e" stroke="#4a8fff" strokeWidth="1.5" />
      {/* Body */}
      <rect x="44" y="50" width="32" height="42" rx="8" fill="#1a1a2e" stroke="#4a8fff" strokeWidth="1.5" />
      {/* Arms */}
      <line x1="44" y1="60" x2="28" y2="80" stroke="#4a8fff" strokeWidth="2" strokeLinecap="round" />
      <line x1="76" y1="60" x2="92" y2="80" stroke="#4a8fff" strokeWidth="2" strokeLinecap="round" />
      {/* Hands working */}
      <circle cx="28" cy="82" r="4" fill="#4a8fff" />
      <circle cx="92" cy="82" r="4" fill="#4a8fff" />
      {/* Legs */}
      <line x1="52" y1="92" x2="44" y2="130" stroke="#4a8fff" strokeWidth="2" strokeLinecap="round" />
      <line x1="68" y1="92" x2="76" y2="130" stroke="#4a8fff" strokeWidth="2" strokeLinecap="round" />
      {/* Sweat drops */}
      <motion.ellipse cx="82" cy="22" rx="3" ry="5" fill="#4a8fff" opacity="0.6"
        animate={{ y: [0, 8, 0], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 0 }}
      />
      <motion.ellipse cx="90" cy="30" rx="2" ry="4" fill="#4a8fff" opacity="0.4"
        animate={{ y: [0, 8, 0], opacity: [0.4, 0, 0.4] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 0.4 }}
      />
      {/* Dollar arrow going up */}
      <motion.g animate={{ y: [0, -12, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}>
        <text x="54" y="152" fontSize="11" fill="#4a8fff" opacity="0.7" textAnchor="middle">₩</text>
        <line x1="60" y1="140" x2="60" y2="148" stroke="#4a8fff" strokeWidth="1.5" strokeDasharray="2,2" />
      </motion.g>
      {/* Label */}
      <text x="60" y="158" fontSize="9" fill="#4a8fff" opacity="0.5" textAnchor="middle" fontFamily="Noto Sans KR">노동 엔진</text>
    </svg>
  );
}

function MachineSVG() {
  return (
    <svg viewBox="0 0 120 160" className="w-full h-full" fill="none">
      {/* Outer glow */}
      <circle cx="60" cy="70" r="44" fill="rgba(201,168,76,0.05)" />
      {/* Outer ring */}
      <motion.circle cx="60" cy="70" r="40" stroke="rgba(201,168,76,0.3)" strokeWidth="1"
        strokeDasharray="8 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '60px 70px' }}
      />
      {/* Inner ring */}
      <motion.circle cx="60" cy="70" r="28" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5"
        strokeDasharray="5 3"
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '60px 70px' }}
      />
      {/* Core */}
      <circle cx="60" cy="70" r="16" fill="#0c0c18" stroke="#c9a84c" strokeWidth="2" />
      <circle cx="60" cy="70" r="6" fill="#c9a84c" />
      {/* Gear teeth */}
      {[0,45,90,135,180,225,270,315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 60 + 28 * Math.cos(rad);
        const y1 = 70 + 28 * Math.sin(rad);
        const x2 = 60 + 36 * Math.cos(rad);
        const y2 = 70 + 36 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(201,168,76,0.6)" strokeWidth="3" strokeLinecap="round" />;
      })}
      {/* Money arrows orbiting */}
      {[0, 120, 240].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = 60 + 40 * Math.cos(rad);
        const y = 70 + 40 * Math.sin(rad);
        return (
          <motion.text key={i} x={x} y={y} fontSize="10" fill="#e8c97a" textAnchor="middle"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.7 }}
          >₩</motion.text>
        );
      })}
      {/* Label */}
      <text x="60" y="128" fontSize="9" fill="#c9a84c" opacity="0.6" textAnchor="middle" fontFamily="Noto Sans KR">자본 엔진</text>
    </svg>
  );
}

export default function Card01({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      {/* Background glow */}
      <div className="absolute inset-0 bg-glow-gold opacity-30 pointer-events-none" />

      <div className="relative z-10 flex flex-col h-full px-6 pt-16 pb-10 max-w-lg mx-auto w-full">
        {/* Card number */}
        <motion.div
          className="text-xs tracking-widest text-gold/40 mb-8 font-medium"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.1 }}
        >01 / 13</motion.div>

        {/* Split visual */}
        <motion.div
          className="flex gap-3 mb-8 flex-1 max-h-48"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="flex-1 glass-card rounded-2xl p-3 flex items-center justify-center">
            <div className="w-20 h-28">
              <WorkerSVG />
            </div>
          </div>
          {/* Divider arrow */}
          <div className="flex items-center">
            <div className="w-8 h-px bg-gradient-to-r from-blue-accent/40 to-gold/40" />
            <motion.div
              className="text-gold text-base"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >→</motion.div>
          </div>
          <div className="flex-1 glass-card rounded-2xl p-3 flex items-center justify-center">
            <div className="w-20 h-28">
              <MachineSVG />
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          className="flex flex-col gap-3"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
            <span className="inline-block text-xs tracking-widest text-gold/60 font-medium mb-2 uppercase">CORE THESIS</span>
            <h1 className="text-3xl font-black leading-tight text-text-primary">
              복리는 시간이 만드는<br />
              <span className="gold-text">마법이 아니다</span>
            </h1>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-1">
            <p className="text-lg font-medium text-text-muted leading-snug">
              어느 순간
              <span className="text-gold font-bold"> 엔진이 바뀌는 </span>
              현상이다
            </p>
          </motion.div>

          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-4">
            <div className="h-px bg-gradient-to-r from-gold/30 via-gold/10 to-transparent mb-4" />
            <p className="text-sm text-text-muted leading-relaxed">
              인간은 노동 소득에 최적화된 뇌를 가지고 있다.<br />
              그래서 자본의 작동 방식을 본능적으로 오해한다.
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 5, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/40" />
          <div className="text-xs text-gold/40 tracking-widest">SCROLL</div>
        </motion.div>
      </div>
    </section>
  );
}
