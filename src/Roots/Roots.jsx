import React from 'react';
import Navbar from '../Componets/Navbar';
import Footer from '../Componets/Footer';
import { Outlet } from 'react-router';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Roots = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default Roots;