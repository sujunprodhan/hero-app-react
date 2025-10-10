import { useEffect, useState } from 'react';
import { getIteam } from '../Utilities/Localstorage';
import AllInstallation from './AllInstallation';
import Loader from '../Componets/Loader';
import { toast } from 'react-toastify';
import { Link } from 'react-router';

const Installation = () => {
  const [installData, setInstallData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState('');

  useEffect(() => {
    const data = getIteam();
    setInstallData([...data]);
    setTimeout(() => setLoading(false), 200);
  }, []);

  if (loading) return <Loader text="Loading Installed Apps..." />;

  const handleRemove = (id) => {
    const filtered = installData.filter((app) => app.id !== id);
    setInstallData(filtered);
    toast.success('App removed successfully!');
  };

  const parseDownloads = (value) => {
    if (!value) return 0;
    if (typeof value === 'number') return value;
    return Number(String(value).replace(/,/g, '')) || 0;
  };

  const sortedData = [...installData].sort((a, b) => {
    const downloadsA = parseDownloads(a.downloads);
    const downloadsB = parseDownloads(b.downloads);

    if (sortOrder === 'low') return downloadsA - downloadsB;
    if (sortOrder === 'high') return downloadsB - downloadsA;
    return 0;
  });

  return (
    <div className="px-4 sm:px-6 lg:px-8 max-w-[1140px] mx-auto py-10">
      {/* Header */}
      <div className="text-center py-10 space-y-3">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">Installed Apps</h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-700">
          Explore All Apps you have installed
        </p>
      </div>

      {/* Apps Found & Sort */}
      <div className="flex flex-col sm:flex-row justify-center sm:justify-between items-center mb-6 gap-3 sm:gap-0">
        <p className="text-lg sm:text-xl text-center">
          ({sortedData.length}) <span className="text-2xl font-bold">Apps Found</span>
        </p>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="
    px-4 py-2 rounded w-full sm:w-auto text-center sm:text-left
    border 
    focus:outline-none focus:ring-2 
    bg-white"
        >
          <option value="">Sort by Downloads</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>

      {/* Apps List */}
      <div className="space-y-4">
        {sortedData.length === 0 ? (
          <div className='text-center'>
            <p className="text-center text-[#001931] font-bold text-2xl py-10">Apps Not Funded</p>
            <Link to={'/'}>
              <button className="bg-linear-to-r from-[#814fe8] to-[#9b66ef] px-3 py-2 rounded-md text-[#fff]">Go Back!</button>
            </Link>
          </div>
        ) : (
          sortedData.map((app) => (
            <AllInstallation
              key={app.id}
              setInstallData={setInstallData}
              app={app}
              handleRemove={handleRemove}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Installation;
