import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className='overflow-x-hidden min-h-screen text-white bg-dark-900 selection:bg-purple-500/30'>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <FAQ />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;
