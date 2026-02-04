import React from 'react';
import { Building2 } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="text-center text-white space-y-4">
      <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl mb-2">
         <Building2 size={48} className="text-white" />
      </div>
      
      <div className="space-y-1">
        <h1 className="text-lg sm:text-xl font-medium tracking-wider uppercase opacity-90">
          {title}
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight">
          {subtitle}
        </h2>
      </div>
      
      <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mt-6"></div>
    </div>
  );
};

export default Header;