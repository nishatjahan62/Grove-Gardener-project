import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="lg:mx-25 md:mx-15 mt-10 mx-5"> 
      {/* dynamic title */}
      <Helmet>
        <title>Error Page</title>
      </Helmet>
  
      <div className="bg-gradient-to-r from-green-500 to-gray-400  text-center  rounded-2xl border-1 border-white shadow-2xl 00 mt-15 pb-8 font-[quickSand]  ">
        <div className= " relative z-10 h-full flex justify-center items-center">
          <div className="hero-content text-neutral-content text-center">
          
            <div className="flex flex-col items-center ">
                  <div>
                <img className="w-45" src="/errorImg2.png" alt="" />
            </div>
              <h1 className="text-4xl font-bold text-red-700">404</h1>
              <p className="mb-5">Page Not Found!</p>
              <p className="font-sm pb-5">The Page you are looking doesn't exist .</p>
              <div>
                <Link to="/">
                 <button>
                    <a href="#_" class="px-5 py-2.5 relative rounded group  text-white font-bold inline-block">
    <span class="absolute top-0 left-0 w-full h-full rounded opacity-50 filter blur-sm bg-gradient-to-br from-green-600 to-green-500"></span>
    <span class="h-full w-full inset-0 absolute mt-0.5 ml-0.5 bg-gradient-to-br filter group-active:opacity-0 rounded opacity-50 from-green-600 to-green-500"></span>
    <span class="absolute inset-0 w-full h-full transition-all duration-200 ease-out rounded shadow-xl bg-gradient-to-br filter group-active:opacity-0 group-hover:blur-sm from-green-600 to-green-500"></span>
    <span class="absolute inset-0 w-full h-full transition duration-200 ease-out rounded bg-gradient-to-br to-green-600 from-green-500"></span>
    <span class="relative">   Back to Home</span>
</a>
                 </button>
                
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
