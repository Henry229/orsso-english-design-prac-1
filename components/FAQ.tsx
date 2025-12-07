import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800">
      <button
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-medium text-gray-200">{question}</span>
        <span className={`text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown size={20} />
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-40 opacity-100 pb-6' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-400 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "올쏘는 어떤 서비스인가요?",
      answer: "올쏘는 AI 기술을 활용하여 영작, 단어 암기, 말하기 연습을 통합적으로 제공하는 영어 학습 플랫폼입니다. 개인 맞춤형 피드백을 통해 효율적인 학습을 돕습니다."
    },
    {
      question: "영작 연습은 어떻게 진행되나요?",
      answer: "제시된 한국어 문장을 영어로 번역하여 입력하면, AI가 즉시 문법적 오류를 수정하고 더 자연스러운 표현을 제안합니다."
    },
    {
      question: "플래시카드 학습 방식이 궁금해요.",
      answer: "에빙하우스의 망각 곡선 이론을 적용하여, 사용자가 잊어버릴 시점에 맞춰 단어를 다시 복습할 수 있도록 알림과 학습 스케줄을 제공합니다."
    },
    {
      question: "말하기 연습에서는 무엇을 배울 수 있나요?",
      answer: "원어민의 음성을 듣고 따라 말하면, AI가 억양, 강세, 발음을 분석하여 점수와 개선점을 알려줍니다."
    },
    {
      question: "무료로 이용할 수 있나요?",
      answer: "기본적인 기능은 무료로 제공되며, 심화 학습과 무제한 AI 피드백을 원하시면 프리미엄 멤버십을 구독하실 수 있습니다."
    },
    {
      question: "모바일에서도 사용할 수 있나요?",
      answer: "네, 올쏘는 반응형 웹 디자인을 적용하여 PC, 태블릿, 모바일 등 모든 기기에서 최적화된 학습 환경을 제공합니다."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-dark-800/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-yellow-400 font-bold tracking-wider text-sm uppercase">FAQ</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">자주 묻는 질문</h2>
        </div>
        
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;