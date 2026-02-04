import React from 'react';
import { ArrowRight, LucideIcon } from 'lucide-react';
import { NavigationItem } from '../types';

interface ServiceCardProps {
  item: NavigationItem;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ item }) => {
  const Icon = item.icon;

  return (
    <a 
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-white/20 cursor-pointer overflow-hidden"
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.color} group-hover:w-2 transition-all`}></div>
      
      <div className={`flex-shrink-0 p-4 rounded-xl ${item.color} text-white shadow-lg group-hover:shadow-${item.color}/50 transition-shadow`}>
        <Icon size={32} />
      </div>
      
      <div className="ml-6 flex-grow">
        <h3 className="text-xl font-bold text-white group-hover:text-blue-100 transition-colors">
          {item.title}
        </h3>
        <p className="text-sm text-gray-400 mt-1 group-hover:text-gray-300">
          Sisteme gitmek için tıklayınız
        </p>
      </div>

      <div className="ml-4 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
        <ArrowRight className="text-white w-6 h-6" />
      </div>
    </a>
  );
};

export default ServiceCard;