
import React from 'react';
import type { ScheduleEvent } from '../types';

const day1Schedule: ScheduleEvent[] = [
  { time: '14:00', title: '생활문화 버스킹 & 체험 부스 오픈', location: '축제장 전역' },
  { time: '16:00', title: '북구프린지 공연', location: '뮤직존' },
  { time: '17:00', title: '어린이 그림 그리기 대회 시상', location: '강멍 놀이터' },
  { time: '18:00', title: '개막식 및 개막콘서트', location: '뮤직존' },
  { time: '20:00', title: '야간 LED 영상쇼', location: '전시존' },
];

const day2Schedule: ScheduleEvent[] = [
  { time: '13:00', title: '레포츠존 체험 시작 (요트, 카약)', location: '레포츠존' },
  { time: '15:00', title: '금호강가요제 본선', location: '뮤직존' },
  { time: '17:00', title: '생활문화동아리 공연', location: '푸드존' },
  { time: '19:00', title: '폐막콘서트', location: '뮤직존' },
  { time: '21:00', title: '축제 종료', location: '축제장 전역' },
];

const ScheduleCard: React.FC<{ day: string; date: string; events: ScheduleEvent[] }> = ({ day, date, events }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold text-brand-green mb-1">{day}</h3>
      <p className="text-gray-500 mb-6">{date}</p>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="flex items-start">
            <div className="w-20 text-right mr-4">
              <span className="font-bold text-brand-brown">{event.time}</span>
            </div>
            <div className="flex-1 border-l-2 border-brand-blue pl-4">
              <p className="font-semibold">{event.title}</p>
              <p className="text-sm text-gray-500">{event.location}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


const ScheduleSection: React.FC = () => {
  return (
    <section id="schedule" className="py-20 bg-brand-sand">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-4">축제 시간표</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            놓치고 싶지 않은 순간들, 축제 일정을 미리 확인하고 계획해보세요.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <ScheduleCard day="DAY 1" date="2025. 9. 27 (토)" events={day1Schedule} />
          <ScheduleCard day="DAY 2" date="2025. 9. 28 (일)" events={day2Schedule} />
        </div>
      </div>
    </section>
  );
};

export default ScheduleSection;
