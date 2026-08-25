import React, { useEffect } from 'react';
import { motion } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      id="splash-screen"
      className="fixed inset-0 bg-[#002045] text-white flex flex-col items-center justify-center relative overflow-hidden font-['Inter',sans-serif] z-50 select-none"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#1a365d] blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#d6e3ff] blur-[120px] opacity-30" />
      </div>

      {/* Main Brand Container */}
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center z-10 w-full px-6 text-center"
      >
        {/* Shield Logo Visual Icon */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mb-6 relative"
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#eff4ff] flex items-center justify-center shadow-2xl relative overflow-hidden">
            {/* SVG Shield with pulse trace */}
            <div className="w-16 h-16 relative flex items-center justify-center">
              <svg
                viewBox="0 0 100 110"
                className="w-14 h-14 fill-[#002045]"
              >
                <path d="M50 0 C70 0, 95 10, 95 25 C95 65, 75 95, 50 110 C25 95, 5 65, 5 25 C5 10, 30 0, 50 0 Z" />
                {/* Pulse wave overlay in white */}
                <path
                  d="M10 55 L35 55 L45 35 L55 75 L65 45 L73 55 L90 55"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>

        {/* Typography */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="flex flex-col items-center"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-2">
            CrimeLog SA
          </h1>
          <p className="text-base sm:text-lg text-[#adc7f7] font-normal tracking-wide opacity-95 max-w-xs">
            Report. Track. Stay Safe.
          </p>
        </motion.div>
      </motion.main>

      {/* Bottom Loading Area */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute bottom-12 sm:bottom-16 left-0 right-0 flex flex-col items-center"
      >
        <div className="flex gap-2 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#adc7f7] animate-bounce [animation-delay:-0.32s]" />
          <span className="w-2 h-2 rounded-full bg-[#adc7f7] animate-bounce [animation-delay:-0.16s]" />
          <span className="w-2 h-2 rounded-full bg-[#adc7f7] animate-bounce" />
        </div>
        <p className="text-xs text-[#adc7f7] opacity-70 tracking-wider">
          Initializing secure connection...
        </p>
      </motion.div>
    </div>
  );
};
