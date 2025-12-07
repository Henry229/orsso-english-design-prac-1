import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-gray-800 py-12 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
               <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-[10px]">
                OE
              </div>
              <span className="text-white font-bold text-lg">Orsso English</span>
            </div>
            <p className="text-gray-500">AI와 함께하는 스마트한 영어 학습</p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">서비스</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">영작 연습</a></li>
              <li><a href="#" className="hover:text-white transition-colors">플래시카드</a></li>
              <li><a href="#" className="hover:text-white transition-colors">말하기 연습</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">고객지원</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">자주 묻는 질문</a></li>
              <li><a href="#" className="hover:text-white transition-colors">문의하기</a></li>
              <li><a href="#" className="hover:text-white transition-colors">공지사항</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">정책</h4>
            <ul className="space-y-2 text-gray-500">
              <li><a href="#" className="hover:text-white transition-colors">이용약관</a></li>
              <li><a href="#" className="hover:text-white transition-colors">개인정보처리방침</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-600 gap-4">
          <p>&copy; 2025 Orsso English. All rights reserved.</p>
          <a href="mailto:support@orsso.com" className="hover:text-white transition-colors">support@orsso.com</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;