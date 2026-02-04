import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="text-center space-y-2">
      <p className="text-sm text-slate-400">
        &copy; {new Date().getFullYear()} İzmir Büyükşehir Belediyesi
      </p>
      <p className="text-xs text-slate-600">
        Toplu Ulaşım Hizmetleri Şube Müdürlüğü
      </p>
    </footer>
  );
};

export default Footer;