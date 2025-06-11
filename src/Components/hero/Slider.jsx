import React from "react";
import { Navigation, Pagination, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

const Slider = ({ eventData }) => {
  const slider = eventData.filter((slide) => slide.section === "slider");
  return (
    <div className="p-5 mx-5 lg:p-8 lg:mx-20 mt-5 lg:mt-10 md:px-8 px-5 bg-green-100 rounded-2xl border border-green-400 shadow-2xl">
      <Swiper
        modules={[Navigation, Pagination, A11y]}
        spaceBetween={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 1.3,
          },
          1024: {
            slidesPerView: 2.5,
          },
        }}
      >
        <div className=" ">
          {slider.map(({ id, image, title, subtitle, buttonText }) => (
            <SwiperSlide key={id}>
              <div className="card h-80 bg-base-100 w-104 shadow-lg relative overflow-hidden rounded-2xl 
              transform duration-200 hover:scale-105 transition-all hover:shadow-green-600">
                <figure>
                  <img
                    src={image}
                    alt="event image"
                    className="absolute w-full h-full object-cover brightness-50 hover:brightness-100 transition duration-500 inset-0 z-0"
                  />
                </figure>
                <div className="absolute inset-0  "></div>
                <div className="relative flex flex-col justify-around py-4 items-center  text-center  z-10 h-full ">
                  <h2 className="card-title  text-center font-[quickSand] text-2xl mx-auto text-white pt-5">
                    {title}
                  </h2>
                  <p className="text-base py-10 text-white dark:text-white ">
                    {subtitle}
                  </p>
                  <div className="card-actions justify-end">
                    <button className="flex justify-center mx-auto">
                      <a
                        href="#_"
                        className="relative rounded px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white hover:ring-2 hover:ring-offset-2 hover:ring-green-400 transition-all ease-out duration-300"
                      >
                        <span className="absolute right-0 w-8 h-32 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                        <span class="relative font-bold font-[quickSand] tracking-wider ">
                          {buttonText}
                        </span>
                      </a>
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </div>
      </Swiper>
    </div>
  );
};

export default Slider;
