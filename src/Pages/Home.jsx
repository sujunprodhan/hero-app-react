import React, { useState, useEffect } from 'react';
import Bannerpng from '../assets/hero.png';
import Playstore from '../assets/playstore.png';
import Appstore from '../assets/appstore.png';
import useApps from '../Hook/useApps';
import AppsCard from './AppsCard';
import { Link } from 'react-router';
import Loader from '../Componets/Loader';

const Home = () => {
  const { apps } = useApps();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader text="Loading Home Page..." />;

  return (
    <div>
      {/* Hero Section */}
      <div className="md:p-10 p-5 max-w-[1140px] mx-auto">
        <h1 className="md:text-6xl text-3xl font-bold text-center mb-5">
          We Build <br />
          <span className="text-[#814fe8]">Productive</span> Apps
        </h1>
        <p className="text-center mb-5 md:px-30 px-5">
          At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and
          more exciting.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-10">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-100 transition"
          >
            <img src={Playstore} alt="PlayStore" className="w-6 h-6" />
            <span className="ml-2 font-semibold">PlayStore</span>
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center border border-gray-300 rounded-md px-5 py-2 hover:bg-gray-100 transition"
          >
            <img src={Appstore} alt="AppStore" className="w-6 h-6" />
            <span className="ml-2 font-semibold">AppStore</span>
          </a>
        </div>

        {/* Hero Banner */}
        <img className="max-w-xl w-full mx-auto" src={Bannerpng} alt="Banner" />
      </div>

      {/* Trusted Section */}
      <div className="bg-gradient-to-r from-[#6933e4] to-[#9a5ef1] md:-mt-10 -mt-5">
        <div className="max-w-[1140px] mx-auto text-center md:p-5 py-5 mt-5">
          <h1 className="text-white md:text-4xl text-xl font-bold">
            Trusted by Millions, Built for You
          </h1>

          {/* Review Cards */}
          <div className="max-w-[1140px] mx-auto grid md:grid-cols-3 grid-cols-1 gap-6 mt-10 text-center">
            <div className="bg-opacity-10 rounded-md p-5 space-y-2">
              <p className="text-[#bdbdbd]">Total Downloads</p>
              <p className="text-6xl text-white font-bold">29.6M</p>
              <p className="text-[#bdbdbd]">21% more than last month</p>
            </div>
            <div className="bg-opacity-10 rounded-md p-5 space-y-2">
              <p className="text-[#bdbdbd]">Total Reviews</p>
              <p className="text-6xl text-white font-bold">906K</p>
              <p className="text-[#bdbdbd]">46% more than last month</p>
            </div>
            <div className="bg-opacity-10 rounded-md p-5 space-y-2">
              <p className="text-[#bdbdbd]">Active Apps</p>
              <p className="text-6xl text-white font-bold">132+</p>
              <p className="text-[#bdbdbd]">31 more will Launch</p>
            </div>
          </div>
        </div>
      </div>

      {/* Apps Section */}
      {
        loading ? <Loader text="Loading Home Page..." /> : <div>
        <div className="text-center mt-10 space-y-5">
          <h1 className="text-5xl font-bold">Trending Apps</h1>
          <p>Explore All Trending Apps on the Market developed by us</p>
        </div>
        <div className="min-h-[calc(100vh-285px)] max-w-6xl mx-auto grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 p-3 gap-5 mt-10">
          {Array.isArray(apps) &&
            apps.slice(0, 8).map((app) => (
              <div key={app.id}>
                <AppsCard apps={app} />
              </div>
            ))}
        </div>
        <Link to={'/apps'}>
          <button className="flex justify-center items-center mx-auto mt-5 bg-gradient-to-r from-[#6933e4] to-[#9a5ef1] px-5 py-2 rounded-md text-white md:text-2xl text-xl hover:opacity-90 transition">
            Show All Apps
          </button>
        </Link>
      </div>
      }
      
    </div>
  );
};

export default Home;
