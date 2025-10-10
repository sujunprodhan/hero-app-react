import React, { useState, useEffect } from 'react';
import Downlads from '../assets/icon-downloads.png';
import Star from '../assets/icon-ratings.png';
import Like from '../assets/icon-review.png';
import useApps from '../Hook/useApps';
import { useParams } from 'react-router';
import { getIteam, setIteam } from '../Utilities/Localstorage';
import Loader from '../Componets/Loader';
import { toast } from 'react-toastify';
import {
  Bar,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ComposedChart,
} from 'recharts';
import AppsNotFound from './AppsNotFound';

const AppDetails = () => {
  const { apps } = useApps();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [installed, setInstalled] = useState(false);

  const newApps = apps.find((app) => app.id == id);

  useEffect(() => {
    setTimeout(() => setLoading(false), 200);
    const data = getIteam();
    const exists = data.some((item) => item.id == id);
    setInstalled(exists);
  }, [id]);

  if (loading) return <Loader text="Loading App Details..." />;
  if (!newApps) return <div className="text-center text-xl py-20"><AppsNotFound/> </div>;

  const { image, title, ratingAvg, reviews, companyName, downloads, description, ratings, size } =
    newApps;

  const handleAddInstall = () => {
    if (!installed) {
      setIteam(newApps);
      setInstalled(true);
      toast.success(`${title} Installed Successfully!`);
    } else {
      toast.info(`${title} is already installed`);
    }
  };

  return (
    <div className="md:max-w-[1140px] p-3 w-full mx-auto">
      {/* App Section */}
      <div className="border border-gray-300 md:flex rounded-md mt-10 mb-10 bg-white shadow-md">
        <div className="md:flex flex-row gap-10 p-3 justify-center items-center">
          <img
            className="w-[200px] md:w-[250px] h-[200px] md:h-[250px] object-cover p-5 rounded-full mx-auto"
            src={image}
            alt={title}
          />
          <div className="space-y-3 text-center md:text-left">
            <h1 className="md:text-5xl text-3xl font-bold">{title}</h1>
            <p className="font-semibold">
              Developed by <span className="text-[#6933e4]">{companyName}</span>
            </p>

            <div className="flex justify-center md:justify-start flex-wrap gap-5">
              <button className="px-3 py-1 rounded-md font-semibold md:text-2xl text-xl flex items-center gap-2">
                {downloads}M <img src={Downlads} alt="downloads" className="h-[35px] w-[35px]" />
              </button>
              <button className="font-semibold md:text-2xl text-xl px-3 py-1 rounded-md flex items-center gap-2">
                {ratingAvg} <img src={Star} alt="rating" className="h-[35px] w-[35px]" />
              </button>
              <button className="md:text-2xl text-xl font-semibold px-3 py-1 rounded-md flex items-center gap-2">
                {reviews} <img src={Like} alt="reviews" className="h-[35px] w-[35px]" />
              </button>
            </div>
            {/* Innstall button */}
            <div className="flex flex-col md:flex-row items-center gap-4">
              <button
                onClick={handleAddInstall}
                disabled={installed}
                className={`px-5 py-2 flex gap-2 text-xl rounded-md text-white transition duration-300 ${
                  installed
                    ? 'bg-[#01a876] opacity-50 cursor-not-allowed'
                    : 'bg-[#00D390] hover:opacity-90'
                }`}
              >
                {installed ? 'Installed' : `Install Now (${size} MB)`}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Chart */}
      {ratings && ratings.length > 0 && (
        <div className="my-10">
          <h2 className="text-3xl font-bold mb-5 text-[#001931] text-center md:text-left">
            Ratings
          </h2>

          <div className="max-w-7xl mx-auto">
            <ResponsiveContainer width={500} height={400}>
              <ComposedChart
                layout="vertical"
                data={[...ratings].sort((a, b) => parseInt(b.name) - parseInt(a.name))}
                margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
              >
                <CartesianGrid stroke="#f5f5f5" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" />
                <Tooltip />
                <Bar dataKey="count" fill="#ff7300" barSize={20} radius={[10, 10, 10, 10]} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Description */}
      <div className="mt-5 text-lg leading-relaxed">
        <span className="font-bold text-[#6933e4] text-xl">Description: </span>
        {description}
      </div>
    </div>
  );
};

export default AppDetails;
