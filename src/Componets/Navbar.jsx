import { Link, NavLink } from 'react-router';
import Bannerimage from '../assets/logo.png';
import Gitimage from '../assets/github.png';
import { HiOutlineHome } from 'react-icons/hi';
import { FaAppStore } from 'react-icons/fa';
import { MdInstallDesktop } from 'react-icons/md';

const Navbar = () => {
  const activeClass = ({ isActive }) =>
    isActive
      ? 'text-[#814fe8] border-b-2 border-[#814fe8] pb-1'
      : 'text-gray-700 hover:text-[#814fe8]';

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-10">
      {/* Mobile Navbar */}
      <div className="flex w-full lg:hidden justify-between items-center py-3">
        {/* Dropdoun */}
        <div className="dropdown">
          <div tabIndex={0} className="btn btn-ghost">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            <li>
              <NavLink to="/" className={activeClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/apps" className={activeClass}>
                Apps
              </NavLink>
            </li>
            <li>
              <NavLink to="/installation" className={activeClass}>
                Installation
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Logo Centered */}
        <Link to="/" className="flex items-center gap-3 mx-auto">
          <img className="w-10 h-10" src={Bannerimage} alt="Logo" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#814fe8] via-[#9b66ef] to-[#c17cff] bg-clip-text text-transparent">
            Hero.io
          </h1>
        </Link>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden lg:flex w-full justify-between items-center py-3">
        {/* Left*/}
        <Link to="/" className="flex items-center gap-3">
          <img className="w-12 h-12" src={Bannerimage} alt="Logo" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-[#814fe8] via-[#9b66ef] to-[#c17cff] bg-clip-text text-transparent">
            Hero.io
          </h1>
        </Link>

        {/* Center - Menu */}
        <ul className=" menu-horizontal px-1 flex gap-5">
          <li>
            <NavLink to="/" className={activeClass}>
              <span className="flex gap-2 items-center">
                {' '}
                <HiOutlineHome /> Home
              </span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/apps" className={activeClass}>
              <span className="flex gap-2 items-center">
                <FaAppStore />
                Apps
              </span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/installation" className={activeClass}>
              <span className="flex gap-2 items-center"><MdInstallDesktop />
              Installation</span>
            </NavLink>
          </li>
        </ul>

        {/* Right - Contribute Button (Desktop Only) */}
        <a
          href="https://github.com/your-github-username"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:flex bg-linear-to-r from-[#814fe8] to-[#9b66ef] px-3 py-2 rounded-md text-white items-center gap-2"
        >
          <img src={Gitimage} alt="GitHub" className="w-5 h-5" />
          <span>Contribute</span>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
