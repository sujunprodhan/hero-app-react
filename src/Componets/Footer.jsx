import { Link } from 'react-router';
import Bannerimage from '../assets/logo.png';
import Gitimage from '../assets/github.png';
import Facebook from '../assets/fb.png';
import linkedin from '../assets/linkedin.png';
import X from '../assets/xx.png';

const Footer = () => {
  return (
    <footer className="bg-[#001931] mt-10">
      <div className="max-w-[1140px] mx-auto px-4 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img className="w-10 h-10" src={Bannerimage} alt="Logo" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-[#814fe8] via-[#9b66ef] to-[#c17cff] bg-clip-text text-transparent">
            Hero.io
          </h1>
        </Link>

        {/* Navigation */}
        <ul className="flex flex-col md:flex-row gap-4 text-gray-700">
          <li>
            <Link to="/" className="hover:text-[#814fe8] text-white transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/apps"
              className="hover:text-[#814fe8]  text-white text-whitetransition-colors"
            >
              Apps
            </Link>
          </li>
          <li>
            <Link to="/installation" className="hover:text-[#814fe8] text-white transition-colors">
              Installation
            </Link>
          </li>
        </ul>

        <div className="gap-3">
          <p className="text-white"> Social Links</p>

          <div className="flex gap-3 mt-3">
           <Link target='_blank' to={'https://x.com/SujunProdh931://x.com/home'}>
            <img src={X} alt="X" className="w-6 h-6 hover:scale-110 transition-transform" />
           </Link>
           <Link target='_blank' to={'https://www.linkedin.com/in/sujun-prodhan-web-development/'}>
           <img src={linkedin} alt="linkedin" className="w-6 h-6 hover:scale-110 transition-transform"
            />
           </Link>
            <Link target='_blank' to={'https://www.facebook.com/sujon.prodhan.146'}>
            <img
              src={Facebook}
              alt="Facebook"
              className="w-6 h-6 hover:scale-110 transition-transform"
            />
            </Link>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm py-3 border-t border-gray-300">
        © 2025 Hero.io. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
