import React from 'react';
import Navbar from '../Componets/Navbar';
import Footer from '../Componets/Footer';
import { Outlet } from 'react-router';

const Roots = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
    </div>
  );
};

export default Roots;