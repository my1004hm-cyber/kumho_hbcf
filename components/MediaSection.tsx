
import React from 'react';

const MediaSection: React.FC = () => {
  const photos = [
    "https://picsum.photos/600/400?image=1043",
    "https://picsum.photos/600/400?image=1053",
    "https://picsum.photos/600/400?image=1058",
    "https://picsum.photos/600/400?image=1062",
  ];
  
  return (
    <section id="media" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-brand-green mb-4">미리보는 축제</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            영상과 사진으로 작년 축제의 생생한 현장을 느껴보세요.
          </p>
        </div>
        
        <div className="mb-16">
          <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-2xl">
            <iframe 
              src="https://www.youtube.com/embed/J1GSGTCAGL4" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-center text-brand-brown mb-8">축제 갤러리</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {photos.map((photo, index) => (
              <div key={index} className="group rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={photo} 
                  alt={`Festival Photo ${index + 1}`} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaSection;
