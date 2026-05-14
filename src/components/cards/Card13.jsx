import { motion } from 'framer-motion';

const lines = [
  { text: '복리는', delay: 0.3, size: 'text-2xl', color: 'text-text-muted', weight: 'font-medium' },
  { text: '돈이 커지는 현상이 아니다', delay: 0.7, size: 'text-xl', color: 'text-text-primary', weight: 'font-black' },
  { text: '——', delay: 1.2, size: 'text-xl', color: 'text-gold/40', weight: 'font-light' },
  { text: '엔진이', delay: 1.6, size: 'text-2xl', color: 'text-text-muted', weight: 'font-medium' },
  { text: '노동에서 자본으로', delay: 2.0, size: 'text-2xl', color: 'gold', weight: 'font-black' },
  { text: '교체되는 현상이다', delay: 2.4, size: 'text-xl', color: 'text-text-primary', weight: 'font-black' },
];

export default function Card13({ isActive }) {
  return (
    <section className="card-section bg-app-bg overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)' }}
          animate={isActive ? { scale: [0.8, 1.2, 1], opacity: [0, 1, 0.8] } : { scale: 0.8, opacity: 0 }}
          transition={{ delay: 0.3, duration: 2, ease: 'easeOut' }} />
        {/* Particle effect */}
        {isActive && Array.from({ length: 12 }).map((_, i) => (
          <motion.div key={i}
            className="absolute w-1 h-1 rounded-full bg-gold"
            style={{
              left: `${20 + (i * 5.5)}%`,
              top: `${30 + (i % 5) * 10}%`,
            }}
            animate={{ y: [-20, -60], opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
            transition={{ delay: 2 + i * 0.15, duration: 2, repeat: Infinity, repeatDelay: 3 }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col h-full px-6 pt-14 pb-10 max-w-lg mx-auto w-full justify-center">
        <motion.div className="text-xs tracking-widest text-gold/40 mb-10 font-medium text-center"
          initial={{ opacity: 0 }} animate={isActive ? { opacity: 1 } : { opacity: 0 }}>
          13 / 13 · FINALE
        </motion.div>

        {/* Cinematic title reveal */}
        <div className="text-center mb-12 space-y-2">
          {lines.map((line, i) => (
            <motion.div key={i}
              className={`${line.size} ${line.weight} leading-snug ${line.color !== 'gold' ? line.color : ''}`}
              style={line.color === 'gold' ? {
                background: 'linear-gradient(135deg, #e8c97a 0%, #c9a84c 60%, #a07c2a 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              } : {}}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={isActive ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 20, filter: 'blur(8px)' }}
              transition={{ delay: line.delay, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
              {line.text}
            </motion.div>
          ))}
        </div>

        {/* Final closing */}
        <motion.div className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 3.2, duration: 1, ease: 'easeOut' }}>
          <div className="h-px w-16 bg-gold/30 mx-auto mb-5" />
          <p className="text-base text-text-muted leading-relaxed font-medium">
            그리고 그 순간,
          </p>
          <motion.p className="text-lg font-bold text-text-primary leading-snug mt-1"
            initial={{ opacity: 0 }}
            animate={isActive ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 3.8, duration: 1 }}>
            시간의 가격도 바뀐다.
          </motion.p>
        </motion.div>

        {/* Completion indicator */}
        <motion.div className="mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={isActive ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 4.5, duration: 0.8 }}>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px flex-1 max-w-12 bg-gold/20" />
            <div className="text-xs text-gold/50 tracking-widest font-medium">END</div>
            <div className="h-px flex-1 max-w-12 bg-gold/20" />
          </div>
          <p className="text-xs text-text-muted/50 mt-3">
            아래로 스크롤하여 엔진 전환 계산기 확인
          </p>
          <motion.div className="mt-2 flex justify-center"
            animate={{ y: [0, 5, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}>
            <div className="w-px h-6 bg-gradient-to-b from-transparent to-gold/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
