import React from "react";
import { Navigation, Pagination, Scrollbar } from "swiper/modules";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { Fade } from "react-awesome-reveal";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";



const Story = ({ storyData }) => {
    
  // Button:
  const Button = ({ lavel }) => {
    return (
      <div
        href="#_"
        className="relative inline-flex items-center justify-start px-6 py-3 overflow-hidden font-medium transition-all bg-green-500 rounded-xl group"
      >
        <span className="absolute top-0 right-0 inline-block w-4 h-4 transition-all duration-500 ease-in-out bg-green-700 rounded group-hover:-mr-4 group-hover:-mt-4">
          <span className="absolute top-0 right-0 w-5 h-5 rotate-45 translate-x-1/2 -translate-y-1/2 bg-white"></span>
        </span>
        <span className="absolute bottom-0 left-0 w-full h-full transition-all duration-500 ease-in-out delay-200 -translate-x-full translate-y-full bg-green-600 rounded-2xl group-hover:mb-12 group-hover:translate-x-0"></span>
        <span className="relative w-full text-left text-black font-bold transition-colors duration-200 ease-in-out group-hover:text-white font-[quickSand] tracking-wider">
          {lavel}
        </span>
      </div>
    );
  };

  return (
  <div>
       <Fade cascade damping={0.1} triggerOnce>
    <div className="lg:mt-20 text-center border bg-green-300 border-green-400 px-5 mx-5 mt-10 lg:mx-20 py-10 rounded-2xl shadow-2xl">

      <div className="pb-5 space-y-2">
        <h2 className="text-3xl text-center text-green-800 font-bold font-[quickSand]">
          Growing Together
        </h2>
        <h3 className="text-black font-semibold">
          Discover the Inspiring Gardening Experiences
        </h3>
      </div>
      <Swiper
        modules={[Navigation, Pagination, Scrollbar]}
        spaceBetween={50}
        slidesPerView={3}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 1.5,
          },
          1024: {
            slidesPerView: 2.7,
          },
        }}
      >

        {storyData.map((stories) => {
        
          const { id, name, title, image, speciality, story } = stories;
          const modalId =`story-modal-${id}`
          return (
            <SwiperSlide key={id}>
              <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-4 pt-4 ">
                  <img src={image} alt="Shoes" className="rounded-lg" />
                </figure>
                <div className="card-body items-center text-center">
                  <h2 className="card-title text-green-600 font-[quickSand]">{name}</h2>
                  <p className="font-black pb-2">
                    {" "}
                    Specialized in <span>{speciality}</span>
                  </p>
                  <div className="card-actions">
                    <button
                    data-tooltip-id="story-tooltip" data-tooltip-content="click to discover the story"
                      onClick={() =>
                        document.getElementById(modalId).showModal()
                      }
                      className="cursor-pointer"
                    >
                      <Button lavel="Unfold the Story" />
                    </button>
                    <Tooltip id="story-tooltip" place="bottom-right"></Tooltip>
                    <dialog
                      id={modalId}
                      className="modal modal-bottom sm:modal-middle"
                    >
                      <div className="modal-box">
                        <h3 className="font-bold text-center text-lg font-[lora]">
                          {title}
                        </h3>
                        <p className="py-4">{story}</p>
                        <div className="modal-action">
                          <form method="dialog">
                            <button className="cursor-pointer "><Button  lavel="close" className="btn"></Button>
                           </button> 
                           
                          </form>
                        </div>
                      </div>
                    </dialog>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
    </Fade>
    </div>
  );
};

export default Story;
