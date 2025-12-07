import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "김수진",
      role: "대학생",
      text: "영작 연습 기능이 정말 좋아요! AI가 바로 피드백을 주니까 혼자서도 효과적으로 공부할 수 있어요.",
      color: "bg-green-500"
    },
    {
      name: "이준호",
      role: "직장인",
      text: "플래시카드로 단어 외우는 게 이렇게 재밌을 줄 몰랐어요. 간격 반복 덕분에 오래 기억에 남아요.",
      color: "bg-blue-500"
    },
    {
      name: "박민지",
      role: "프리랜서",
      text: "처음엔 반신반의했는데, 한 달 만에 영어 말하기 자신감이 확 늘었어요. 발음 분석 기능이 특히 좋아요.",
      color: "bg-purple-500"
    },
    {
      name: "최영수",
      role: "마케터",
      text: "출퇴근 시간에 핸드폰으로 틈틈이 공부해요. 어디서든 할 수 있어서 꾸준히 하게 되네요.",
      color: "bg-yellow-500"
    },
    {
      name: "정하늘",
      role: "워킹맘",
      text: "학원 다닐 시간이 없어서 고민이었는데, 올쏘 덕분에 집에서 편하게 영어 공부하고 있어요.",
      color: "bg-pink-500"
    },
    {
      name: "강동원",
      role: "취업준비생",
      text: "토익 스피킹 준비하면서 사용 중인데, 실전처럼 연습할 수 있어서 시험 볼 때 덜 긴장돼요.",
      color: "bg-indigo-500"
    }
  ];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
        {/* Background blobs for visual interest */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900/10 blur-[100px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mb-16">
          <span className="text-green-400 font-bold tracking-wider text-sm uppercase">수강생 후기</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 leading-tight">
            학습자들의<br />생생한 후기
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white/[0.03] border border-white/5 p-6 rounded-2xl hover:bg-white/[0.05] transition-colors">
              <p className="text-lg text-gray-300 italic mb-6">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${review.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {review.name[0]}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{review.name}</h4>
                  <span className="text-gray-500 text-xs">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;