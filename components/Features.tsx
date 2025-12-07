import React from 'react';
import { ArrowRight } from 'lucide-react';

interface FeatureCardProps {
  badge: string;
  title: string;
  subTitle: string;
  description: string;
  isActive?: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ badge, title, subTitle, description, isActive }) => {
  return (
    <div 
      className={`relative h-full flex flex-col justify-between p-8 rounded-[2rem] border transition-all duration-500 group overflow-hidden
        ${isActive 
          ? 'bg-[#13131F] border-purple-500/30 shadow-[0_0_50px_-10px_rgba(168,85,247,0.15)]' 
          : 'bg-[#0A0A0F] border-white/5 hover:bg-[#13131F] hover:border-white/10'
        }
      `}
    >
      {/* Active Card Gradient Glow */}
      {isActive && (
        <>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-blue-500/5 pointer-events-none"></div>
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 blur-[60px] rounded-full"></div>
        </>
      )}

      {/* Top Section: Badge */}
      <div className="relative z-10 mb-20">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-gray-300 backdrop-blur-sm">
          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${isActive ? 'bg-purple-400' : 'bg-gray-500'}`}></span>
          {badge}
        </span>
      </div>

      {/* Bottom Section: Content */}
      <div className="relative z-10">
        <h4 className="text-gray-400 text-sm font-medium mb-2 tracking-wide uppercase">{subTitle}</h4>
        <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-[90%]">
          {description}
        </p>
        
        {isActive ? (
          <button className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 transition-all flex items-center justify-center gap-2">
            자세히 보기
          </button>
        ) : (
          <div className="h-12 flex items-center text-sm font-medium text-gray-500 group-hover:text-white transition-colors cursor-pointer">
             자세히 보기 <ArrowRight className="ml-2 w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </div>
        )}
      </div>
    </div>
  );
};

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-[#05050A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            AI와 함께하는<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">스마트한 영어 학습</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl">
            당신의 영어 실력을 완성하는 3가지 핵심 기능으로 매일 성장하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <FeatureCard 
            badge="Writing"
            subTitle="From Idea to Solution"
            title="영작 연습"
            description="한국어를 보고 영어로 작성해보세요. AI가 실시간으로 문법과 표현을 교정해드립니다."
          />
          
          <FeatureCard 
            badge="Memory"
            subTitle="From Concept to Completion"
            title="플래시카드"
            description="나만의 단어장을 만들고 과학적인 복습 주기에 맞춰 효율적으로 암기할 수 있습니다."
            isActive={true}
          />
          
          <FeatureCard 
            badge="Speaking"
            subTitle="From Request to Delivery"
            title="말하기 연습"
            description="발음과 억양을 정밀하게 분석하여 피드백을 제공합니다. 실전 회화 준비를 완벽하게."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;