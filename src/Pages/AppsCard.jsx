import React from 'react';
import Apps from './Apps';
import Downlads from '../assets/icon-downloads.png'
import Star from '../assets/icon-ratings.png'
import { Link } from 'react-router';

const AppsCard = ({ apps }) => {
  const {downloads, ratingAvg, image } = apps;
  console.log(image);

  return (
  
   <div>
      <Link to={'/apps'}>
      <div className="border-1 border-gray-300 rounded-md shadow-md hover:scale-105 duration-600">
        <img className="w-full p-5 rounded-full" src={image} alt="" />
        <div className='flex justify-between p-3'>
          <button className='px-3 py-1 rounded-md font-semibold bg-gray-300 flex items-center gap-2'>{downloads}<img src={Downlads} alt="" className='object-cover' /></button>
          <button className='px-3 py-1 rounded-md font-semibold bg-gray-300 flex items-center gap-2'>{ratingAvg}<img src={Star} alt=""  /></button>
        </div>
      </div>
      </Link>
    </div>
  
  );
};

export default AppsCard;
