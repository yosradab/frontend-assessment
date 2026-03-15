import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import particlesSvg from '../assets/particles.svg';
import lightRaysSvg from '../assets/light-rays.svg';
import heroVisualPng from '../assets/envato-labs-image-edit - 2026-02-07T234340.467 1.png';


const Hero = () => {
  const [isLight, setIsLight] = React.useState(document.body.classList.contains('light-mode'));
  const containerRef = React.useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  React.useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setIsLight(document.body.classList.contains('light-mode'));
        }
      });
    });
    observer.observe(document.body, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full min-h-[900px] md:min-h-[1050px] overflow-hidden" style={{ backgroundColor: 'var(--bg-color)' }}>
      <div 
        className="absolute top-[0px] left-1/2 pointer-events-none"
        style={{ width: '1440px', minHeight: '1050px', transform: 'translateX(-50%)' }}
      >
        {/* Overall dynamic glow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 30%, var(--primary-glow) 0%, transparent 60%)',
            opacity: bgOpacity
          }}
        />

        {/* Particles Background */}
        <motion.div 
          className="absolute inset-0 theme-filter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
          style={{
            background: `url(${particlesSvg})`,
            backgroundSize: 'cover',
            filter: isLight ? 'none' : 'grayscale(0.5) contrast(1.2)',
          }}
        />

        {/* Light Rays */}
        <motion.div 
          className="absolute inset-0 pointer-events-none theme-filter"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: isLight ? 0.3 : 0.6, scale: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          style={{
            background: `url(${lightRaysSvg})`,
            backgroundSize: 'cover',
          }}
        />

        {/* Bottom Fade Overlay — dynamic */}
        <div 
          className="absolute inset-x-0 bottom-0 pointer-events-none"
          style={{ 
            height: '250px', 
            background: 'linear-gradient(180deg, transparent 0%, var(--bg-color) 100%)',
            zIndex: 5
          }}
        />

        {/* Hero Content Container (Flex Layout) */}
        <motion.div 
          style={{ y: titleY, opacity: titleOpacity, scale: titleScale }}
          className="relative z-10 flex flex-col items-center justify-start w-full h-full pt-[140px] md:pt-[160px] pointer-events-auto px-4 max-w-[1200px] mx-auto"
        >
          
          {/* AI Dev Lab Label */}
          <div 
            className="relative flex justify-center items-center mb-[32px] md:mb-[40px] px-6 py-2 rounded-lg" 
            style={{ 
              background: 'var(--nav-bg)', 
              border: '1px solid var(--nav-border)', 
              boxShadow: 'inset 0px 0px 10px var(--nav-border)', 
              borderRadius: '8px' 
            }}
          >
            <span className="font-poppins font-light text-[14px] md:text-[16px] text-center" style={{ color: 'var(--sub-text)' }}>AI Dev Lab</span>
          </div>

          {/* Recreated Text Headline */}
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-poppins text-center mb-[24px] md:mb-[32px] w-full max-w-[1000px] text-[32px] sm:text-[48px] md:text-[64px] lg:text-[72px] leading-[1.1] font-normal tracking-tight hero-title"
          >
            <span style={{ color: '#ffffff' }}>
              {isLight ? 'Every idea starts in the shadows' : 'Every idea starts in the light'}
            </span><br/>
            <span style={{ color: '#ffffff', opacity: 0.5 }}>
              {isLight ? 'We bring it to light.' : 'We build it right.'}
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-dmsans font-normal text-center max-w-[90vw] md:max-w-[900px] mb-[40px] px-4 text-[14px] sm:text-[16px] md:text-[18px] leading-[1.6]" 
            style={{ color: 'var(--sub-text)' }}
          >
            XYZ is an AI Dev Lab helping founders turn ideas into real, scalable products, with clarity, not chaos.{' '}
            <br className="hidden md:block"/>
            Build. Fix. Scale. Gain traction, guided by systems, AI, and elite operators.
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6 mb-[40px] md:mb-[60px]">
            <button className="flex justify-center items-center cursor-pointer transition-all hover:scale-105 active:scale-95 w-[200px] h-[50px] md:w-[155px] md:h-[48px]" style={{ background: isLight ? '#ffffff' : 'var(--cta-bg)', borderRadius: '4px', border: 'none' }}>
              <span className="font-poppins font-semibold text-[15px]" style={{ color: isLight ? '#000000' : 'var(--cta-text)' }}>Get In Touch</span>
            </button>
            <button className="flex justify-center items-center cursor-pointer transition-all hover:scale-105 active:scale-95 w-[200px] h-[50px] md:w-[155px] md:h-[48px]" style={{ background: 'transparent', border: '1px solid #ffffff', borderRadius: '4px', opacity: 0.6 }}>
              <span className="font-poppins font-normal text-[15px]" style={{ color: '#ffffff' }}>Learn More</span>
            </button>
          </div>

          {/* Hero Visual */}
          <motion.div 
            style={{ y: visualY }}
            className="relative pointer-events-auto flex justify-center mt-[-20px] md:mt-[-40px]"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
             <img src={heroVisualPng} alt="Hero Visual" className="w-[450px] h-[300px] md:w-[650px] md:h-[433px] object-contain theme-filter" style={{ filter: isLight ? 'grayscale(1) brightness(1.2)' : 'drop-shadow(0 0 20px rgba(70, 111, 255, 0.4))' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default Hero;
