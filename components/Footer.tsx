
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-brown text-brand-sand">
      <div className="container mx-auto px-6 py-8 text-center">
        <p className="font-semibold text-lg mb-2">(재)행복북구문화재단</p>
        <p className="text-sm">
          주최/주관: 행복북구문화재단
        </p>
        <p className="text-xs text-brand-blue mt-4">
          &copy; {new Date().getFullYear()} Geumho River Wind Sound Trail Festival. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
