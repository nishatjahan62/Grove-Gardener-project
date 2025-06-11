import React from 'react';
import Slider from './slider';
import Featured from './featured';
import Trending from './trending';
import { useLoaderData } from 'react-router';



const Hero = () => {
     const storyData = useLoaderData();
    return (
        <div className='lg:pt-30 pt-28  md:pt-30  '>
               <div className="flex justify-center ">
        <div className=" border flex items-center pl-2 pr-5 lg:pr-20 py-1  gap-2 border-green-400 rounded hover:rounded-2xl hover: focus-within:border-green-600 outline-none focus:outline-none  ">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input
              type="text"
              placeholder="Search gardener"
              className='outline-none focus:outline-none bg-transparent'/>
</div>
        </div>
            <Slider eventData={storyData}></Slider>
            <Featured></Featured>
            <Trending></Trending>
        </div>
    );
};

export default Hero;