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
          <form action="" >
            <input 
              className="dark:text-black border-green-500 border-1 px-5 py-1 pr-25 lg:pr-55 rounded-xl bg-white focus:outline-green-500"
              type="text"
              placeholder="Search gardener"
            />
          </form>
        </div>
            <Slider eventData={storyData}></Slider>
            <Featured></Featured>
            <Trending></Trending>
        </div>
    );
};

export default Hero;