import React from 'react';
import Logo from '../assets/logo.png';

const Loader = ({ text = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center  bg-white/50 z-50">
      <img src={Logo} alt="Logo" className="w-20 h-20 mb-5 animate-bounce" />
      <div className="loader border-t-4 border-blue-500 rounded-full w-12 h-12 animate-spin"></div>
      <p className="mt-3 text-lg font-semibold">{text}</p>
    </div>
  );
};

export default Loader;
