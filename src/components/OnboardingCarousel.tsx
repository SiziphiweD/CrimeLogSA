import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ClipboardList, ShieldCheck, Activity, SearchCheck } from 'lucide-react';

interface OnboardingCarouselProps {
  onFinish: () => void;
}

interface Slide {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  circleBg: string;
  glowColor: string;
  iconColor: string;
}

export const OnboardingCarousel: React.FC<OnboardingCarouselProps> = ({ onFinish }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      id: 0,
      title: 'Report Incidents',
      description:
        'Log fraud, scams, and theft in minutes with our secure reporting system.',
      icon: <ClipboardList className="w-20 h-20 text-[#002045]" strokeWidth={1.5} />,
      circleBg: 'bg-[#dce9ff]',
      glowColor: 'bg-[#002045]',
      iconColor: 'text-[#002045]',
    },
    {
      id: 1,
      title: 'Secure Evidence',
      description:
        'Safely store receipts, screenshots, and documents in your encrypted vault.',
      icon: <ShieldCheck className="w-20 h-20 text-[#006b5f]" strokeWidth={1.5} />,
      circleBg: 'bg-[#dce9ff]',
      glowColor: 'bg-[#006b5f]',
      iconColor: 'text-[#006b5f]',
    },
    {
      id: 2,
      title: 'Track Your Case',
      description:
        'Stay updated with real-time status notifications and investigator notes.',
      icon: <Activity className="w-20 h-20 text-[#002045]" strokeWidth={1.5} />,
      circleBg: 'bg-[#dce9ff]',
      glowColor: 'bg-[#002045]',
      iconColor: 'text-[#002045]',
    },
    {
      id: 3,
      title: 'Check for Scams',
      description:
        'Verify phone numbers and bank accounts against our database before you pay.',
      icon: <SearchCheck className="w-20 h-20 text-[#006b5f]" strokeWidth={1.5} />,
      circleBg: 'bg-[#dce9ff]',
      glowColor: 'bg-[#006b5f]',
      iconColor: 'text-[#006b5f]',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      onFinish();
    }
  };

  const isLast = currentSlide === slides.length - 1;

  return (
    <div
      id="onboarding-screen"
      className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col justify-between items-center relative overflow-hidden px-5 py-8 sm:py-10 max-w-md mx-auto"
    >
      {/* Ambient background blurs */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#002045] opacity-[0.03] blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#006b5f] opacity-[0.02] blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <header className="w-full flex justify-between items-center z-20 pt-2">
        <span className="text-xl font-bold text-[#002045] tracking-tight">
          CrimeLog SA
        </span>
        {!isLast ? (
          <button
            id="skipBtn"
            onClick={onFinish}
            className="text-xs font-semibold text-[#43474e] hover:text-[#002045] px-3.5 py-1.5 rounded-full hover:bg-[#dce9ff] transition-all"
          >
            Skip
          </button>
        ) : (
          <div className="w-12" />
        )}
      </header>

      {/* Slide Content with smooth transition */}
      <main className="w-full flex-1 flex flex-col items-center justify-center my-auto py-6 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center text-center w-full"
          >
            {/* Visual Icon Illustration Card */}
            <div className="w-[260px] h-[260px] sm:w-[280px] sm:h-[280px] bg-[#dce9ff] rounded-full flex items-center justify-center mb-8 relative shadow-sm">
              <div
                className={`absolute inset-0 ${slides[currentSlide].glowColor} opacity-5 rounded-full blur-xl`}
              />
              <div className="relative z-10 transition-transform duration-300 transform scale-105">
                {slides[currentSlide].icon}
              </div>
            </div>

            {/* Typography */}
            <div className="max-w-[320px]">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0b1c30] mb-3 tracking-tight">
                {slides[currentSlide].title}
              </h2>
              <p className="text-base text-[#43474e] leading-relaxed">
                {slides[currentSlide].description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Controls */}
      <footer className="w-full flex flex-col items-center gap-6 mt-auto z-20 pb-4">
        {/* Indicators */}
        <div className="flex items-center gap-2" id="indicators">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? 'w-6 bg-[#002045]'
                  : 'w-2 bg-[#c4c6cf] hover:bg-[#74777f]'
              }`}
            />
          ))}
        </div>

        {/* Next / Get Started Action Button */}
        <button
          id="nextBtn"
          onClick={handleNext}
          className="w-full h-12 bg-[#002045] hover:bg-[#1a365d] text-white text-sm font-semibold rounded-full shadow-[0_4px_12px_rgba(0,32,69,0.15)] flex items-center justify-center gap-2 active:scale-98 transition-all"
        >
          <span>{isLast ? 'Get Started' : 'Next'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
};
