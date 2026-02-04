import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ServiceCard from './components/ServiceCard';
import { Car, BusFront } from 'lucide-react';
import { NavigationItem } from './types';

const navigationItems: NavigationItem[] = [
  {
    id: 'taxi',
    title: 'Taksi Yönetim Sistemi',
    description: '', // Description removed for simplicity
    url: 'https://semihenser.github.io/taxi_management_v2/',
    icon: Car,
    color: 'bg-amber-500',
    bgImage: '' 
  },
  {
    id: 'minibus',
    title: 'Minibüs Yönetim Sistemi',
    description: '', // Description removed for simplicity
    url: 'https://semihenser.github.io/minibus/',
    icon: BusFront,
    color: 'bg-blue-600',
    bgImage: ''
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1596316685816-791739fb9928?q=80&w=2070&auto=format&fit=crop')", // Izmir-like sea/city vibes
        }}
      >
        <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-center space-y-12 animate-fade-in-up">
        <Header 
          title="İzmir Büyükşehir Belediyesi" 
          subtitle="Toplu Ulaşım Hizmetleri Şube Müdürlüğü" 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          {navigationItems.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default App;