import TypingText from './TypingText';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-32 md:pt-40 overflow-hidden bg-[#05050A]">
      
      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">
        
        {/* Gradient Text Badge */}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-pink-500 to-orange-500 font-bold tracking-wide text-lg md:text-xl mb-8">
          영어 회화 플랫폼
        </span>
        
        {/* Main Headline */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[1.1]">
          <TypingText text="놀랍도록 쉬운 영어" speed={120} delay={200} />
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
        
        {/* Grain/Noise Overlay for texture */}
        <div className="absolute inset-0 opacity-20 mix-blend-overlay z-20" 
             style={{ 
               backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
             }} 
        />

        {/* Image Graphic */}
        <div className="absolute inset-0 z-0 flex items-center justify-center">
            <img 
                src="/hero_beams.png" 
                alt="Hero Background" 
                className="w-full h-full object-cover object-bottom opacity-100"
            />
        </div>

        {/* Soft glow overlay - Center bloom */}
        <div
          className="absolute left-1/2 top-[50%] w-[120vw] h-[60vh] -translate-x-1/2 mix-blend-screen"
          style={{
            background: 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />

        {/* Bottom fade to blend with page & HIDE WATERMARK */}
        {/* The watermark is in the bottom right corner within the black area. 
            This robust gradient ensures the bottom is solid black. */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#05050A] via-[#05050A] to-transparent z-10"></div>

        {/* Side vignettes for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05050A] via-transparent to-[#05050A] opacity-90 z-10"></div>

      </div>
    </section>
  );
};

export default Hero;
