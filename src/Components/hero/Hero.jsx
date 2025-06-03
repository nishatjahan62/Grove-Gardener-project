import React from 'react';
import Slider from './slider';
import Featured from './featured';
import Trending from './trending';
import { useLoaderData } from 'react-router';



const Hero = () => {
     const storyData = useLoaderData();
    return (
        <div className='lg:pt-25 pt-20 md:pt-20'>
               <div className="flex justify-center pb-5">
        <label className="input text-black border-green-500 border-1 px-5 py-1 pr-25 lg:pr-55 rounded-xl  bg-white ">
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
  <input className=""
              type="text"
              placeholder="Search gardener"/>
</label>
        </div>
            <Slider eventData={storyData}></Slider>
            <Featured></Featured>
            <Trending></Trending>
        </div>
    );
};

export default Hero;