'use client';
import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Button from '@/components/ui/Button';

const SLIDES = [
  {
    id: 0,
    tagline: 'Engineering Excellence',
    headline: 'We Build Software That Drives Business Forward',
    sub: 'From AI-powered platforms to enterprise solutions, we craft technology that creates real-world impact.',
    cta: 'Explore Services',
    href: '#services',
  },
  {
    id: 1,
    tagline: 'Digital Transformation',
    headline: 'Transform Your Business with Intelligent Technology',
    sub: 'Leverage cutting-edge AI, cloud infrastructure, and data analytics to unlock exponential growth.',
    cta: 'Our Approach',
    href: '#about',
  },
  {
    id: 2,
    tagline: 'Trusted Partnership',
    headline: 'Your Strategic Technology Partner for Growth',
    sub: "With 25+ years of expertise, we've helped 100+ enterprises achieve their digital ambitions globally.",
    cta: 'Get in Touch',
    href: '#contact',
  },
];

const TOTAL = SLIDES.length;

export default function HeroScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const index = Math.min(Math.floor(latest * TOTAL), TOTAL - 1);
    setActiveIndex(index);
  });

  return (
    <section ref={containerRef} className="relative" style={{ height: `${TOTAL * 100 + 50}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background gradient */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
            y: backgroundY,
          }}
        />

        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(99,102,241,0.4) 1px, transparent 0)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Glow orbs */}
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full bg-indigo-700/25 blur-[100px] -top-32 -left-32 pointer-events-none"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-purple-700/20 blur-[80px] -bottom-24 -right-24 pointer-events-none"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        />

        {/* Slides */}
        <div className="relative h-full flex items-center justify-center">
          {SLIDES.map((slide, i) => (
            <motion.div
              key={slide.id}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 max-w-5xl mx-auto left-0 right-0"
              initial={false}
              animate={{
                opacity: activeIndex === i ? 1 : 0,
                y: activeIndex === i ? 0 : activeIndex > i ? -40 : 40,
                scale: activeIndex === i ? 1 : 0.97,
              }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as const }}
            >
              <motion.span
                className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
              >
                {slide.tagline}
              </motion.span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
                {slide.headline}
              </h1>
              <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
                {slide.sub}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => document.querySelector(slide.href)?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {slide.cta}
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Contact Us
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          <span className="text-gray-500 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            className="w-px h-8 bg-gradient-to-b from-indigo-500 to-transparent"
            animate={{ scaleY: [1, 0.5, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        </motion.div>

        {/* Side progress dots */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-2.5">
          {SLIDES.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                activeIndex === i ? 'bg-indigo-500 scale-150' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
