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
      <div
        className="absolute top-[45%] left-0 right-0 bottom-0 z-10 pointer-events-none"
        style={{ perspective: '1000px', perspectiveOrigin: '50% 0%' }}
      >

        {/* The Beam Plane */}
        <div
          className="absolute top-0 left-[-50%] w-[200%] h-[400%]"
          style={{
            transformOrigin: 'top center',
            transform: 'rotateX(75deg)',
            background: `conic-gradient(
              from 270deg at 50% 0%,
              #05050A 0deg,
              #1e3a8a 45deg,
              #05050A 52deg,
              #3b82f6 58deg,
              #05050A 65deg,
              #6366f1 72deg,
              #05050A 78deg,
              #7c3aed 84deg,
              #05050A 90deg,
              #a855f7 96deg,
              #05050A 102deg,
              #d946ef 108deg,
              #05050A 114deg,
              #ec4899 120deg,
              #05050A 126deg,
              #f97316 135deg,
              #05050A 145deg,
              #05050A 180deg
            )`,
          }}
        />

        {/* Horizon Fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#05050A] via-[#05050A]/80 to-transparent z-20"></div>

        {/* Side Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05050A] via-transparent to-[#05050A] z-20 opacity-70"></div>

      </div>
    </section>
  );
};

export default Hero;