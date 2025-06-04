import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const ExploreGardeners = () => {
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/explore-gardeners")
      .then((res) => res.json())
      .then((data) => setGardeners(data))
      .catch((error) => console.error("error gardeners:", error));
  }, []);

  return (
    <div className="lg:pt-20 pt-25 lg:mx-20 px-5">
      <h2 className="text-3xl text-center font-bold text-green-600 pb-5 font-[quickSand]">Explore All Gardeners</h2>
       
      <div className="grid grid-cols-1 lg:grid-cols-3 space-y-10 space-x-3 ">
      
        {gardeners.map((gar, index) => (
          <div key={index} className="card bg-base-100 shadow-sm ">
               
            <figure className="h-100 lg:h-50">
              <img src={gar.image} alt="Shoes" />
            </figure>
            <div className="card-body">
                <div className="flex mx-auto gap-3"><h2 className="card-title text-xl font-[quickSand]">{gar.name}</h2>
                   <button className=" border border-green-400 bg-green-500 px-4 py-1 font-bold text-white text-lg font-[quickSand] rounded-2xl ">
                  {gar.status}
                </button></div>
              
              
              <div className="flex justify-around items-center pt-2">
                
                {" "}
                <div>
                  {" "}
                  <p className="text-base pb-2">located at : <span className="font-semibold">{gar.location}</span></p>
                  <p className="text-base pb-2">gender: <span  className="font-semibold">{gar.gender}</span></p>
                 </div> <div> <p className="text-base pb-2">age: <span  className="font-semibold">{gar.age}</span></p>
                  <p className="text-base pb-2">Tip Shared:
                     <span  className="font-semibold">  {gar.tipsShared}</span>
                  </p>
                </div>
              </div>
              <button className="flex justify-center mx-auto">
                <a
                  href="#_"
                  class="relative  px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white rounded-2xl "
                >
                  <span class="relative font-bold font-[quickSand] tracking-wider ">
                    {gar.experience}+ Experience
                  </span>{" "}
                </a>{" "}
              </button>
              <div className="card-actions justify-end">
             
              </div>
            </div>
          </div>
         
        ))}
      
      </div>
    </div>
  );
};

export default ExploreGardeners;
