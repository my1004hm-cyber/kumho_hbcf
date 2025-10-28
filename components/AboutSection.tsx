
import React from 'react';
import { LeafIcon, UserGroupIcon, HeartIcon } from './Icons';

const features = [
  {
    icon: LeafIcon,
    title: '친환경 축제',
    description: '다회용기 사용, 폐현수막 재활용 등을 실천하며 자연과 함께하는 지속 가능한 축제를 지향합니다.',
  },
  {
    icon: UserGroupIcon,
    title: '주민참여형 축제',
    description: '지역 23개 동 주민들과 생활문화동아리가 주체가 되어 함께 만들고 즐기는 화합의 장입니다.',
  },
  {
    icon: HeartIcon,
    title: '힐링 가득 축제',
    description: '금호강의 아름다운 자연 속에서 쉼과 여유를 즐길 수 있도록 힐링존을 대폭 확대했습니다.',
  },
];

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-brand-green mb-4">
          금호강 바람소리길 축제는...
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 mb-12">
          대구 북구를 대표하는 종합 문화 축제로, 금호강의 자연을 배경으로 지역성과 대중성을 결합하여 모두가 함께 즐기는 축제입니다.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 bg-brand-light">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-blue mx-auto mb-6">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-brand-brown mb-3">{feature.title}</h3>
              <p className="text-gray-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
