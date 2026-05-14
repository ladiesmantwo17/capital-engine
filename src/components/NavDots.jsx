import { motion } from 'framer-motion';

export default function NavDots({ total, current, onDotClick }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2 pointer-events-auto">
      {Array.from({ length: total }).map((_, i) => (
        <motion.button
          key={i}
          onClick={() => onDotClick(i)}
          className="relative flex items-center justify-center"
          style={{ width: 16, height: 16 }}
          aria-label={`Go to card ${i + 1}`}>
          <motion.div
            className="rounded-full bg-gold transition-all duration-300"
            animate={{
              width: i === current ? 6 : 4,
              height: i === current ? 6 : 4,
              opacity: i === current ? 1 : 0.3,
            }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
          {i === current && (
            <motion.div
              className="absolute rounded-full border border-gold/40"
              style={{ width: 12, height: 12 }}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}
