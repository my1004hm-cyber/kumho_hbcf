
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ProgramSection from './components/ProgramSection';
import ZonesSection from './components/ZonesSection';
import MediaSection from './components/MediaSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';
import ScheduleSection from './components/ScheduleSection';

const App: React.FC = () => {
  return (
    <div className="bg-brand-light font-sans text-brand-brown">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ProgramSection />
        <ZonesSection />
        <ScheduleSection />
        <MediaSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
