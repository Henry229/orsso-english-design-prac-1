import React from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
      <nav className="bg-white rounded-full px-6 py-3 flex items-center justify-between w-full max-w-5xl shadow-lg shadow-purple-500/5 transition-all duration-300">
        
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
            OE
          </div>
          <span className="text-gray-900 font-bold text-lg tracking-tight">Orsso English</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors">기능 소개</a>
          <a href="#faq" className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors">FAQ</a>
          <a href="#testimonials" className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors">수강 후기</a>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full text-sm font-semibold transition-colors shadow-md">
            시작하기
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-800">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white rounded-2xl p-4 shadow-xl flex flex-col gap-4 md:hidden animate-fade-in-down">
          <a href="#features" className="text-gray-700 font-medium p-2 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>기능 소개</a>
          <a href="#faq" className="text-gray-700 font-medium p-2 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>FAQ</a>
          <a href="#testimonials" className="text-gray-700 font-medium p-2 hover:bg-gray-50 rounded-lg" onClick={() => setIsOpen(false)}>수강 후기</a>
          <button className="bg-blue-600 text-white py-3 rounded-xl font-semibold w-full">
            시작하기
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;