
import React from 'react';

const Header: React.FC = () => {
  const navLinks = [
    { name: '축제소개', href: '#about' },
    { name: '프로그램', href: '#programs' },
    { name: '축제공간', href: '#zones' },
    { name: '오시는길', href: '#location' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-3 flex justify-between items-center">
        <a href="#" className="text-xl font-bold text-brand-green tracking-tight">
          금호강 바람소리길 축제
        </a>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-600 hover:text-brand-green transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>
        <button className="md:hidden text-gray-600 hover:text-brand-green">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
