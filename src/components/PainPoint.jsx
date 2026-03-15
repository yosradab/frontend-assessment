import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import beamLineSvg from '../assets/beam-line.svg';

const lines = [
  { text: 'We understand your pain..', highlight: false },
  { text: 'Ideas often collapse', suffix: ' between vision and execution.', highlight: true },
  { text: 'Fast MVPs break. SaaS bends under growth.', highlight: false },
  { text: 'Too many tools. AI stacked on fragile systems.', highlight: false },
  { text: "Reality doesn't care how fast you built. It only rewards what's built to last.", highlight: false },
];

const PainPointLine = ({ line, index, scrollYProgress }) => {
  const lineStart = 0.2 + index * 0.12;
  const lineEnd = lineStart + 0.15;
  const activePoint = (lineStart + lineEnd) / 2;

  const opacity = useTransform(scrollYProgress, [lineStart, activePoint, lineEnd], [0.3, 1, 0.3]);
  const blurAmt = useTransform(scrollYProgress, [lineStart, activePoint], [10, 0]);
  const scale = useTransform(scrollYProgress, [lineStart, activePoint, lineEnd], [0.95, 1, 0.95]);
  const textColor = useTransform(
    scrollYProgress, 
    [lineStart, activePoint, lineEnd], 
    ['rgba(255,255,255,0.4)', 'rgba(255,255,255,1)', 'rgba(255,255,255,0.4)']
  );
  const glowOpacity = useTransform(scrollYProgress, [lineStart, activePoint, lineEnd], [0, 1, 0]);
  const blurValue = useTransform(blurAmt, (v) => `blur(${v}px)`);
  const textShadowValue = useTransform(glowOpacity, (v) => `0 0 ${v * 30}px var(--primary-glow)`);

  return (
    <motion.div
      style={{ 
        opacity, 
        scale,
        filter: blurValue,
        color: textColor
      }}
      className="mb-6 md:mb-10 relative"
    >
      {line.highlight ? (
        <span className="font-poppins text-2xl md:text-5xl font-light leading-tight">
          <motion.span
            className="font-semibold"
            style={{
              textShadow: textShadowValue,
            }}
          >
            {line.text}
          </motion.span>
          {line.suffix && (
            <span className="opacity-70">{line.suffix}</span>
          )}
        </span>
      ) : (
        <p
          className={`font-poppins leading-tight ${
            index === 0
              ? 'text-xl md:text-3xl font-medium mb-2'
              : 'text-lg md:text-3xl font-light'
          }`}
        >
          {line.text}
        </p>
      )}
    </motion.div>
  );
};

const PainPoint = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-transparent overflow-hidden flex items-center justify-center pt-24 pb-48"
    >
      {/* ── Beam Line Background ── */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <motion.img 
          src={beamLineSvg} 
          alt="" 
          className="w-[120%] h-auto opacity-40 scale-110 translate-y-[-10%] theme-filter"
          style={{ 
            opacity: useTransform(scrollYProgress, [0.1, 0.4, 0.7, 0.9], [0, 0.6, 0.6, 0]),
            x: useTransform(scrollYProgress, [0.1, 0.9], ['-15%', '15%']),
            scale: useTransform(scrollYProgress, [0.1, 0.5], [1.1, 1]),
          }}
        />
      </div>

      {/* ── Text Content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-[1000px] mx-auto text-center">
        {lines.map((line, i) => (
          <PainPointLine key={i} line={line} index={i} scrollYProgress={scrollYProgress} />
        ))}

        {/* Centre glow blob behind text */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, var(--primary-glow) 0%, transparent 60%)',
            filter: 'blur(40px)',
            opacity: 0.2
          }}
        />
      </div>
    </section>
  );
};

export default PainPoint;
