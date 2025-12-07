import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 overflow-hidden bg-[#05050A]">
      
      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">
        
        {/* Gradient Bar */}
        <div className="w-32 h-8 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 mb-8 rounded-sm blur-[2px]"></div>
        
        {/* Main Headline */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
          놀랍도록 쉬운 영어
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
          올쏘는 누구나 쉽게 영어를 배우고, 빠르게 실력을 향상시킬 수 있도록 <br className="hidden md:block"/>
          설계된 AI 영어 학습 파트너입니다.
        </p>

        {/* CTA Button */}
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(37,99,235,0.4)] flex items-center gap-2 mb-12">
          지금 시작하기 
          <span className="text-lg">→</span>
        </button>
      </div>

      {/* The EternaCloud-style Floor Beams */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

        {/* Radial beams using conic gradient - 2D approach */}
        <div
          className="absolute left-1/2 top-[55%] w-[200vw] h-[200vh] -translate-x-1/2"
          style={{
            background: `conic-gradient(
              from 180deg at 50% 0%,
              transparent 0deg,
              #1e3a8a 20deg,
              transparent 25deg,
              transparent 30deg,
              #3b82f6 35deg,
              transparent 40deg,
              transparent 50deg,
              #6366f1 55deg,
              transparent 60deg,
              transparent 70deg,
              #7c3aed 75deg,
              transparent 80deg,
              transparent 85deg,
              #a855f7 90deg,
              transparent 95deg,
              transparent 100deg,
              #d946ef 105deg,
              transparent 110deg,
              transparent 120deg,
              #ec4899 125deg,
              transparent 130deg,
              transparent 140deg,
              #f97316 145deg,
              transparent 150deg,
              transparent 160deg,
              #ea580c 165deg,
              transparent 170deg,
              transparent 180deg
            )`,
            opacity: 0.7,
          }}
        />

        {/* Soft glow overlay */}
        <div
          className="absolute left-1/2 top-[60%] w-[100vw] h-[60vh] -translate-x-1/2"
          style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          }}
        />

        {/* Bottom fade to blend with page */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#05050A] to-transparent"></div>

        {/* Side vignettes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05050A] via-transparent to-[#05050A] opacity-50"></div>

      </div>
    </section>
  );
};

export default Hero;
