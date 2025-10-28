
import React from 'react';
import { MapPinIcon, CalendarDaysIcon } from './Icons';

const Hero: React.FC = () => {
  return (
    <section 
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-white" 
      style={{ backgroundImage: "url('https://picsum.photos/1920/1080?image=1018')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center animate-fade-in-up p-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
          금호강 바람소리길 축제
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl mb-8 font-light" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
          걷고, 듣고, 즐기는 가을 힐링 여행!
        </p>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 md:p-6 inline-flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
          <div className="flex items-center">
            <CalendarDaysIcon className="w-6 h-6 mr-3 text-brand-sand"/>
            <span className="font-semibold text-lg">2025. 9. 27(토) - 9. 28(일)</span>
          </div>
          <div className="flex items-center">
            <MapPinIcon className="w-6 h-6 mr-3 text-brand-sand"/>
            <span className="font-semibold text-lg">금호강 산격대교 하단 (산격야영장)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
