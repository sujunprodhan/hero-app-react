import React, { useState, useEffect } from 'react';
import useApps from '../Hook/useApps';
import AppsCard from './AppsCard';
import AppsNotFound from './AppsNotFound';
import Loader from '../Componets/Loader';

const Apps = () => {
  const { apps } = useApps();
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  // loading search
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [search]); 

  const term = search.trim().toLowerCase();
  const searchApps = term
    ? apps.filter((app) => app.title.toLowerCase().includes(term))
    : apps;

  return (
    <div>
      <div className='text-center py-15 space-y-3'>
        <h1 className='text-5xl font-bold text-[#001931]'>Our All Applications</h1>
        <p>Explore All Apps on the Market developed by us. We code for Millions</p>
      </div>

      {/* Search */}
      <div className="md:flex flex-row text-center space-y-2 max-w-[1140px] mx-auto justify-between">
        <p className='md:text-2xl text-xl font-semibold'>({searchApps.length}) Apps Found</p>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-2 md:px-5 py-1 border-1 border-gray-500 rounded-md outline-0"
          type="search"
          placeholder="Search Apps"
        />
      </div>


      <div className="max-w-[1140px] mx-auto min-h-[calc(100vh-285px)] p-3 mt-10">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <Loader text="Loading Apps..." />
          </div>
        ) : searchApps.length === 0 ? (
          <AppsNotFound />
        ) : (
          <div className="grid md:grid-cols-4 grid-cols-1 gap-5">
            {searchApps.map((app) => (
              <div key={app.id}>
                <AppsCard apps={app} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
