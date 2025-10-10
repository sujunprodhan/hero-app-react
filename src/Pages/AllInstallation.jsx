import React from 'react';
import Downlads from '../assets/icon-downloads.png';
import Star from '../assets/icon-ratings.png';
import { getIteam, removeItem } from '../Utilities/Localstorage';
import { toast } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';

const AllInstallation = ({ app, setInstallData }) => {
  const { image, title, downloads, ratingAvg } = app;

  const unInstallApp = () => {
    removeItem(app);
    const data = getIteam();
    const filterData = data.filter((rem) => rem.id !== app.id);
    setInstallData([...filterData]);

    // Toast message
    toast.error(`${title} has been uninstalled!`, {
      position: 'top-center',
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
    });
  };

  return (
    <div className="border border-gray-300 p-4 sm:p-5 rounded-md flex flex-col md:flex-row justify-between items-center max-w-[1140px] mx-auto gap-4 sm:gap-5">
      
      {/* Apps info */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-5 w-full md:w-auto">
        <img
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-[75px] md:h-[75px] rounded-xl object-cover"
          src={image}
          alt={title}
        />
        <div className="flex flex-col items-center md:items-start space-y-2 sm:space-y-3 w-full md:w-auto">
          <h1 className="text-lg sm:text-xl md:text-xl font-semibold text-center md:text-left truncate">{title}</h1>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center text-sm sm:text-base">
            <div className="flex items-center gap-1 sm:gap-2">
              <img src={Downlads} alt="Downloads" className="w-4 h-4 sm:w-5 sm:h-5" />
              <p>{downloads}M</p>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <img src={Star} alt="Rating" className="w-4 h-4 sm:w-5 sm:h-5" />
              <p>{ratingAvg}</p>
            </div>
            <p>152 MB</p>
          </div>
        </div>
      </div>

      {/* Uninstall button */}
      <button
        onClick={unInstallApp}
        className="bg-[#00D390] px-4 sm:px-5 py-2 text-sm sm:text-base font-semibold text-white rounded-md w-full md:w-auto mt-3 md:mt-0">
        Uninstall
      </button>
    </div>
  );
};

export default AllInstallation;
