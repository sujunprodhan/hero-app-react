import React from 'react';
import { NavLink } from 'react-router';
import Bannerimage from '../assets/logo.png'
import Gitimage from '../assets/github.png'
const Navbar = () => {
  return (
<div className='bg-[#fff] py-2'>
  <div className='max-w-[1140px] mx-auto flex justify-between items-center'>
    <div className='flex items-center gap-3'>
    <img className='w-[50px] h-[50px]' src={Bannerimage}alt="" />
    <h1 className='from-[#814fe8] via-[#814fe8] to-[#9b66ef] text-[2.25rem] font-bold'>Hero.io</h1>
  </div>
  <div className='max-w-[1140px] mx-auto flex gap-10 justify-center items-center'>
  <NavLink to='/'>Home</NavLink>
       <NavLink to='/apps'  className={({ isActive }) => 
            isActive ? "text-blue-500 hover:border-b-2 border-amber-500" : "text-black"
          }>Apps</NavLink>
       <NavLink to='/installation'  className={({ isActive }) => 
            isActive ? "text-blue-500 hover:border-b-2 border-amber-500" : "text-black"
          }>Installation</NavLink>
</div>
<div className='flex bg-linear-to-r from-[#814fe8] to-[#9b66ef] px-3 py-2 rounded-md text-[#fff]'>
  <img src={Gitimage} alt="" />
  <button className='ml-2'>Contribute</button>
</div>
  </div>
</div>
  );
};

export default Navbar;