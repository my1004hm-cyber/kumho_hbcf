
import React, { useState } from 'react';
import {
  MusicNoteIcon,
  StarIcon,
  PuzzlePieceIcon,
  PaintBrushIcon,
  SunIcon,
  PlayIcon,
  CameraIcon,
  SparklesIcon,
} from './Icons';
import type { Performance, Activity } from '../types';

const performances: Performance[] = [
  {
    category: '개막콘서트',
    title: '별빛 아래 울려퍼지는 선율',
    artists: ['소프라노 강혜정', '바리톤 고성현', '조째즈', '양지은'],
    icon: StarIcon,
  },
  {
    category: '폐막콘서트',
    title: '열정과 에너지의 피날레',
    artists: ['뮤지', '크라잉넛'],
    icon: SparklesIcon,
  },
  {
    category: '경연 및 공연',
    title: '우리들의 무대',
    artists: ['금호강가요제', '북구프린지 공연', '생활문화 버스킹'],
    icon: MusicNoteIcon,
  },
];

const activities: Activity[] = [
  {
    title: '특화 놀이터',
    description: '편백나무, 모래, 그린 놀이터 등 아이들을 위한 자연 친화적 놀이 공간입니다.',
    icon: PuzzlePieceIcon,
  },
  {
    title: '강멍 놀이터',
    description: '강멍당, 강변 도서관에서 여유를 즐기고 어린이 그림 그리기 대회에 참여해보세요.',
    icon: PaintBrushIcon,
  },
  {
    title: '레포츠존',
    description: '요트 승선, RC 요트, 카약, 제트보드 등 짜릿한 수상 레포츠를 체험할 수 있습니다.',
    icon: PlayIcon,
  },
  {
    title: '야외 사진 & 영상전',
    description: "광복 80년·북구 80년 기념 전시 '사통팔달로 通(통)하다'를 감상해보세요.",
    icon: CameraIcon,
  },
];

const ProgramSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'performances' | 'activities'>('performances');

  return (
    <section id="programs" className="py-20 bg-brand-sand">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-4">주요 프로그램</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            음악과 함께, 다채로운 체험과 함께! 잊지 못할 추억을 만들어보세요.
          </p>
        </div>

        <div className="flex justify-center mb-8 border-b-2 border-brand-blue">
          <button
            onClick={() => setActiveTab('performances')}
            className={`px-6 py-3 text-lg font-semibold transition-all duration-300 ${
              activeTab === 'performances'
                ? 'text-brand-green border-b-4 border-brand-green'
                : 'text-gray-500'
            }`}
          >
            공연 정보
          </button>
          <button
            onClick={() => setActiveTab('activities')}
            className={`px-6 py-3 text-lg font-semibold transition-all duration-300 ${
              activeTab === 'activities'
                ? 'text-brand-green border-b-4 border-brand-green'
                : 'text-gray-500'
            }`}
          >
            체험 프로그램
          </button>
        </div>

        <div>
          {activeTab === 'performances' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in-up">
              {performances.map((perf, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <perf.icon className="h-8 w-8 text-brand-green mr-4" />
                      <div>
                        <p className="text-sm font-semibold text-brand-green">{perf.category}</p>
                        <h3 className="text-xl font-bold text-brand-brown">{perf.title}</h3>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {perf.artists.map((artist, i) => (
                        <li key={i} className="flex items-center text-gray-600">
                           <SunIcon className="w-4 h-4 mr-2 text-yellow-500"/>
                           {artist}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'activities' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fade-in-up">
              {activities.map((act, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center transform hover:-translate-y-2 transition-transform duration-300">
                  <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-blue mx-auto mb-4">
                     <act.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-brand-brown mb-2">{act.title}</h3>
                  <p className="text-gray-500 text-sm">{act.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProgramSection;

