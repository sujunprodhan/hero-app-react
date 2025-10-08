import React from 'react';
import Bannerpng from '../assets/hero.png';
import Playstore from '../assets/playstore.png';
import Appstore from '../assets/appstore.png';
import useApps from '../Hook/useApps';
import AppsCard from './AppsCard';

const Home = () => {
  const { apps } = useApps();
  
  // const featureApps = apps.slice(0, 6);

  return (
    <div>
      <div className="md:p-10 p-5 max-w-[1140px] mx-auto">
        <div>
          <h1 className="md:text-6xl text-3xl font-bold text-center mb-5">
            We Build <br />
            <span className="text-[#814fe8]">Productive</span> Apps
          </h1>
          <p className="text-center mb-5 md:px-30 px-15">
            {' '}
            At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter,
            and more exciting.Our goal is to turn your ideas into digital experiences that truly
            make an impact.
          </p>
        </div>
        <div className="flex items-center justify-center gap-10 mb-10">
          <div className="flex items-center border-1 border-gray-300 rounded-md px-5 py-1">
            <img src={Playstore} alt="" />
            <h1 className="ml-2">PlayStore</h1>
          </div>
          <div className="flex items-center border-1 border-gray-300 rounded-md px-5 py-1">
            <img src={Appstore} alt="" />
            <h1 className="ml-2">AppStore</h1>
          </div>
        </div>
        <img className="max-w-xl w-full mx-auto" src={Bannerpng} alt="" />
      </div>
      {/* review banner */}
      <div className="bg-linear-to-r/srgb from-[#6933e4] to-[#9a5ef1] md:-mt-10 -mt-5">
        <div className="max-w-[1140px] mx-auto text-center">
          <div className="md:p-5 py-10">
            <h1 className="text-[#fff] md:text-4xl text-xl font-bold">
              Trusted by Millions, Built for You
            </h1>
          </div>
        </div>
        {/* review */}
        <div>
          <div className="max-w-[1140px] mx-auto grid md:grid-cols-3 grid-rows-1 md:space-y-6 space-y-6 text-center p-5">
            <div className="text-[#bdbdbd] space-y-2">
              <p>Total Downloads</p>
              <p className="text-6xl text-[#fff] font-bold">29.6M</p>
              <p>21% more than last month</p>
            </div>
            <div className="text-[#bdbdbd] space-y-2">
              <p>Total Downloads</p>
              <p className="text-6xl text-[#fff] font-bold">29.6M</p>
              <p>21% more than last month</p>
            </div>
            <div className="text-[#bdbdbd] space-y-2">
              <p>Total Downloads</p>
              <p className="text-6xl text-[#fff] font-bold">29.6M</p>
              <p>21% more than last month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Apps Card */}
     <div>
      <div className='text-center mt-10 space-y-5'>
            <h1 className='text-5xl font-bold'>Trending Apps</h1>
          <p>Explore All Trending Apps on the Market developed by us</p>
        </div>
       <div className="min-h-[calc(100vh-285px)] max-w-6xl mx-auto grid md:grid-cols-4 grid-cols-1 p-3 gap-5 mt-10">
        {Array.isArray(apps) && apps.map(app => (
  <AppsCard key={app.id} apps={app} />
))}
      </div>
     </div>
    </div>
  );
};

export default Home;
