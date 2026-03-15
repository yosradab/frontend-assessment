import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import lightBeamSvg from '../assets/Light Beam.svg';
import frameBgSvg from '../assets/Frame 1000005931.svg';
import beamLineSvg from '../assets/Beam Line.svg';
import particlesSvg from '../assets/particles.svg';
import processTitlePng from '../assets/Every idea starts in the light\u2028We build it right..png';

const steps = [
  {
    number: '01',
    title: 'Fit',
    highlight: 'Check',
    description:
      "We review what exists and tell you the truth. If we're not a good fit, we'll tell you. We don't take unclear visions or empty projects. This protects both sides.",
    side: 'right',
  },
  {
    number: '02',
    title: 'Choose',
    highlight: 'Engagement',
    description:
      'If you know exactly what you want built, we define the scope, lock timeline and price, and deliver to a clear outcome — even if we underestimate. If you need ongoing execution, we assemble a fractional team.',
    side: 'left',
  },
  {
    number: '03',
    title: 'Build with',
    highlight: 'Visibility',
    description:
      "Work runs in a steady rhythm. Every week, you see what was done, what's next, and what's blocked. Bi-weekly calls keep progress aligned. You always know who's working, on what, and why — no black boxes, no blind trust.",
    side: 'right',
  },
  {
    number: '04',
    title: 'Guarantees &',
    highlight: 'Accountability',
    description:
      "If we underestimate, we finish the work. If a team member isn't the right fit, we replace them. You own the code from day one, and you can exit anytime with everything in hand — it's built into the system.",
    side: 'left',
  },
  {
    number: '05',
    title: 'Scale or',
    highlight: 'Exit Cleanly',
    description:
      'Continue, scale the team, or stop — no pressure, no dependency, no cleanup phase. If the foundations are solid, scaling becomes optional, not forced.',
    side: 'right',
  },
];

const StepCard = ({ step, index, spring }) => {
  const start = 0.05 + index * 0.14;
  const end = start + 0.16;

  const opacity = useTransform(spring, [start, end], [0, 1]);
  const xFrom = step.side === 'left' ? -30 : 30;
  const x = useTransform(spring, [start, end], [xFrom, 0]);
  const scale = useTransform(spring, [start, end], [0.95, 1]);
  const blurAmt = useTransform(spring, [start, end], [10, 0]);
  const blurValue = useTransform(blurAmt, (v) => `blur(${v}px)`);

  const isLeft = step.side === 'left';

  return (
    <div
      className={`relative z-20 pt-[15px] md:pt-[15px] w-full flex flex-col md:flex-row ${isLeft ? 'items-center md:items-center' : 'items-center md:items-center'}`}
      style={{ 
        marginBottom: index < steps.length - 1 ? '60px' : '0px',
        minHeight: '100px',
      }}
    >
      <div className={`w-full md:w-1/2 flex ${isLeft ? 'md:justify-end md:pr-16 lg:pr-20' : 'md:ml-auto md:justify-start md:pl-16 lg:pl-20'} justify-center px-4`}>
        {/* Text card */}
        <motion.div
          style={{ opacity, x, scale, filter: blurValue }}
          className="w-full max-w-[400px] text-center md:text-left"
        >
          <p className="font-poppins text-lg md:text-2xl font-medium mb-2 md:mb-4 leading-tight tracking-wide flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span style={{ color: 'var(--sub-text)', fontWeight: 600 }}>{step.number}</span>
            <span style={{ color: 'var(--text-color)' }}>
              {step.title} <span style={{ color: 'var(--beam-color)', textShadow: '0 0 15px var(--primary-glow)' }}>{step.highlight}</span>
            </span>
          </p>
          <p className="font-dmsans text-sm md:text-base leading-relaxed font-normal" style={{ color: 'var(--sub-text)', opacity: 0.8 }}>
            {step.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const HowItWorks = () => {
  const containerRef = useRef(null);
  const [isLight, setIsLight] = React.useState(document.body.classList.contains('light-mode'));

  React.useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLight(document.body.classList.contains('light-mode'));
    });
    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end end'],
  });

  const spring = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  // Beam grows from 0 → 100% height
  const beamHeight = useTransform(spring, [0, 0.95], ['0%', '100%']);
  // CTA appears near the end
  const ctaOpacity = useTransform(spring, [0.82, 0.99], [0, 1]);
  const ctaScale = useTransform(spring, [0.82, 0.99], [0.85, 1]);

  return (
    <section
      ref={containerRef}
      className="relative w-full overflow-hidden"
      style={{ paddingTop: '5rem', paddingBottom: '8rem', backgroundColor: 'var(--bg-color)' }}
    >
      {/* Background patterns */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          background: `url(${beamLineSvg})`,
          backgroundSize: '300px',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* ── Section Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 flex flex-col items-center mb-10 md:mb-14 px-4"
      >
        <div 
          className="inline-flex items-center justify-center px-6 py-2 rounded-lg mb-8 relative"
          style={{
            background: 'var(--nav-bg)',
            boxShadow: 'inset 0px 2px 0px var(--nav-border)',
            border: '1px solid var(--nav-border)',
          }}
        >
          <span className="font-poppins text-sm font-normal tracking-wide" style={{ color: 'var(--sub-text)' }}>How it works</span>
        </div>

        <div className="w-full max-w-[600px] mb-8">
          <img src={processTitlePng} alt="Every idea starts in the light, We build it right" className="w-full h-auto object-contain" />
        </div>

        <p className="font-dmsans text-base md:text-lg text-center font-light px-4" style={{ color: 'var(--sub-text)' }}>
          This is exactly how working with XYZ works
        </p>
      </motion.div>

      {/* ── Fixed Position Elements (Centered relative to section) ── */}
      
      {/* ── The Master Light Beam ── */}
      <div className="absolute left-1/2 -translate-x-1/2 top-[320px] md:top-[380px] z-10 w-[120px] md:w-[240px] bottom-[220px] md:bottom-[250px]">
        <motion.div 
          className="w-full relative origin-top h-full"
          style={{ height: beamHeight }}
        >
            {/* Particles rendered as an image behind the beam */}
            <img 
              src={particlesSvg} 
              alt="" 
              className="absolute inset-0 w-full h-full object-fill pointer-events-none theme-filter"
              style={{ opacity: 0.5 }}
            />
            <img 
              src={lightBeamSvg} 
              alt="" 
              className="w-full h-full object-fill theme-filter"
            />
            {/* Dynamic Glow Dot */}
            <motion.div 
              animate={{ 
                scale: [1, 1.25, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
              style={{ 
                background: isLight ? '#ffffff' : 'var(--beam-color)',
                boxShadow: isLight ? '0 0 25px 8px rgba(255,255,255,0.45)' : '0 0 30px 10px var(--primary-glow)',
                zIndex: 10
              }}
            />
        </motion.div>
      </div>

      {/* ── Get in Touch CTA ── */}
      <motion.div
        style={{ 
          opacity: ctaOpacity, 
          scale: ctaScale,
          left: '50%',
          x: '-50%'
        }}
        className="absolute bottom-[160px] md:bottom-[180px] z-[100] flex flex-col items-center pointer-events-auto"
      >
        {/* Main radial glow behind button */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: '400px',
            height: '300px',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(ellipse at center, var(--primary-glow) 0%, transparent 70%)',
            filter: 'blur(30px)',
            opacity: 0.6
          }}
        />

        {/* Intense horizontal flare (Cyan/White Neon) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none z-50 flex flex-col items-center justify-center">
           <div className="absolute w-[150px] md:w-[220px] h-[3px] rounded-full blur-[1px]" style={{ background: 'var(--flare-color)', boxShadow: `0 0 10px 2px var(--flare-color)` }} />
           <div className="absolute w-[250px] md:w-[450px] h-[6px] rounded-full blur-[6px]" style={{ background: `linear-gradient(90deg, transparent, var(--flare-color), transparent)` }} />
           <div className="absolute w-[100px] md:w-[150px] h-[60px] md:h-[100px] rounded-[50%] blur-[20px]" style={{ background: 'var(--primary-glow)' }} />
        </div>

        <button
          className="relative flex items-center justify-center font-poppins font-medium transition-all hover:scale-[1.02] active:scale-95 cursor-pointer z-[110] overflow-hidden w-[240px] md:w-[320px] h-[64px] md:h-[75px]"
          style={{ 
            backgroundImage: isLight ? 'linear-gradient(rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.1) 100%)' : 'linear-gradient(rgba(70, 111, 255, 0.4) 0%, rgba(70, 111, 255, 0.1) 100%)', 
            color: 'var(--text-color)',
            boxShadow: isLight ? '0 4px 20px rgba(255, 255, 255, 0.05)' : '0 4px 20px rgba(0, 0, 0, 0.2)',
            border: isLight ? '1.06667px solid rgba(255,255,255,0.2)' : '1.06667px solid #466fff66',
            borderRadius: '12px',
            backdropFilter: 'blur(12px)',
            fontSize: '22px',
            fontWeight: '500',
            lineHeight: '33px'
          }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px]" style={{ background: isLight ? 'linear-gradient(90deg, transparent, #ffffff, transparent)' : 'linear-gradient(90deg, transparent, #466FFF, transparent)' }}></div>
          Get in Touch
        </button>
      </motion.div>

      {/* ── Timeline Container ── */}
      <div className="relative w-full max-w-[1000px] mx-auto px-4 pb-[150px] md:pb-[180px]">
        {/* Top glow flare */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-[-40px] pointer-events-none z-10"
          style={{
            width: '150px',
            height: '120px',
            background: 'radial-gradient(ellipse at center, var(--primary-glow) 0%, transparent 70%)',
            filter: 'blur(15px)',
          }}
        />

        {/* Steps */}
        {steps.map((step, i) => (
          <StepCard key={i} step={step} index={i} spring={spring} />
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
