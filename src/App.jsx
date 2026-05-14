import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import NavDots from './components/NavDots';
import Calculator from './components/Calculator';
import Card01 from './components/cards/Card01';
import Card02 from './components/cards/Card02';
import Card03 from './components/cards/Card03';
import Card04 from './components/cards/Card04';
import Card05 from './components/cards/Card05';
import Card06 from './components/cards/Card06';
import Card07 from './components/cards/Card07';
import Card08 from './components/cards/Card08';
import Card09 from './components/cards/Card09';
import Card10 from './components/cards/Card10';
import Card11 from './components/cards/Card11';
import Card12 from './components/cards/Card12';
import Card13 from './components/cards/Card13';

const TOTAL_CARDS = 14; // 13 cards + 1 calculator

export default function App() {
  const [activeCard, setActiveCard] = useState(0);
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const isScrollingRef = useRef(false);

  const scrollToCard = useCallback((index) => {
    const card = cardRefs.current[index];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const index = cardRefs.current.indexOf(entry.target);
            if (index !== -1) {
              setActiveCard(index);
            }
          }
        });
      },
      { threshold: 0.5, root: container }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        scrollToCard(Math.min(activeCard + 1, TOTAL_CARDS - 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrollToCard(Math.max(activeCard - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeCard, scrollToCard]);

  const setCardRef = (index) => (el) => {
    cardRefs.current[index] = el;
  };

  const cards = [
    Card01, Card02, Card03, Card04, Card05, Card06, Card07,
    Card08, Card09, Card10, Card11, Card12, Card13
  ];

  return (
    <div className="w-full h-screen overflow-y-scroll scroll-smooth scrollbar-hide"
      style={{ scrollSnapType: 'y mandatory' }}
      ref={containerRef}>

      {/* Progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light z-50"
        style={{ transformOrigin: 'left' }}
        animate={{ scaleX: (activeCard + 1) / TOTAL_CARDS }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />

      {/* Navigation dots */}
      <NavDots
        total={TOTAL_CARDS}
        current={activeCard}
        onDotClick={scrollToCard}
      />

      {/* Card number overlay - top left */}
      <motion.div
        className="fixed top-4 left-5 z-50 text-xs text-gold/30 font-mono tracking-widest pointer-events-none"
        key={activeCard}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}>
        {activeCard < 13 ? `${String(activeCard + 1).padStart(2, '0')} / 13` : 'CALC'}
      </motion.div>

      {/* Cards */}
      {cards.map((CardComponent, i) => (
        <div key={i} ref={setCardRef(i)} style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}>
          <CardComponent isActive={activeCard === i} />
        </div>
      ))}

      {/* Calculator slide */}
      <div ref={setCardRef(13)} style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}>
        <Calculator />
      </div>
    </div>
  );
}
