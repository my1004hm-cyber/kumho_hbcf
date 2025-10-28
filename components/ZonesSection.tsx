
import React from 'react';
import type { FestivalZone } from '../types';
import { TicketIcon, MusicNoteIcon, SparklesIcon, HeartIcon, UtensilsIcon, PlayIcon } from './Icons';

const zones: FestivalZone[] = [
  { name: '웰컴존', description: '축제의 시작, 다양한 안내와 이벤트가 여러분을 맞이합니다.', icon: TicketIcon },
  { name: '뮤직존', description: '메인 무대에서 펼쳐지는 화려한 공연과 음악을 즐겨보세요.', icon: MusicNoteIcon },
  { name: '힙존', description: '젊음과 열정이 가득한 트렌디한 문화 공간입니다.', icon: SparklesIcon },
  { name: '힐링존', description: '자연 속에서 즐기는 여유로운 휴식과 힐링의 시간.', icon: HeartIcon },
  { name: '푸드존', description: '착한 가격의 맛있는 음식과 생활문화 공연이 함께합니다.', icon: UtensilsIcon },
  { name: '레포츠존', description: '금호강 위에서 즐기는 다이나믹한 수상 레포츠 체험.', icon: PlayIcon },
];

const ZonesSection: React.FC = () => {
  return (
    <section id="zones" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-4">6개의 테마 공간</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            축제장은 6개의 테마별 공간으로 구성되어, 취향에 따라 다채롭게 즐길 수 있습니다.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {zones.map((zone, index) => (
            <div key={index} className="group flex flex-col items-center text-center p-4 rounded-lg hover:bg-brand-sand transition-colors duration-300">
              <div className="flex items-center justify-center h-20 w-20 rounded-full bg-brand-light group-hover:bg-white border-2 border-brand-blue mb-4 transition-all duration-300 transform group-hover:scale-110">
                <zone.icon className="h-10 w-10 text-brand-green" />
              </div>
              <h3 className="text-lg font-bold text-brand-brown">{zone.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{zone.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ZonesSection;
