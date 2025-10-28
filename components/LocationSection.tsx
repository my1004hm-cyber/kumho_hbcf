
import React from 'react';
import { LocationMarkerIcon } from './Icons';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-20 bg-brand-sand">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-4">오시는 길</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            금호강의 시원한 바람이 여러분을 기다립니다.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center mb-4">
              <LocationMarkerIcon className="w-8 h-8 text-brand-green mr-4" />
              <h3 className="text-2xl font-bold text-brand-brown">축제 장소</h3>
            </div>
            <p className="text-xl text-gray-700 mb-6">
              금호강 산격대교 하단 일원 (산격야영장)
            </p>
            <p className="text-gray-600 mb-4">
              대중교통 이용을 권장드리며, 주차 공간이 협소할 수 있으니 양해 부탁드립니다.
            </p>
            <div className="mt-4">
              <a href="https://www.google.com/maps/search/?api=1&query=금호강산격야영장" target="_blank" rel="noopener noreferrer" className="inline-block bg-brand-green text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all">
                지도에서 위치 보기
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 h-64 lg:h-auto">
            <img src="https://picsum.photos/800/600?image=106" alt="Map placeholder" className="w-full h-full object-cover"/>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
