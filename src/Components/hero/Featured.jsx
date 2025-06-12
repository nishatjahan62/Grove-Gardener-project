import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const Featured = () => {
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    fetch("https://assignment-10-server-sooty-one.vercel.app/active-gardeners")
      .then((res) => res.json())
      .then((data) => setGardeners(data))
      .catch((error) => console.error("error gardeners:", error));
  }, []);

  // like handel
   const handleLike=(id)=>{
    fetch(`https://assignment-10-server-sooty-one.vercel.app/gardener/${id}/like`,{
      method:"PUT",
    }).then((res)=>res.json())
    .then((updateTip)=>{
const updateTips=gardeners.map((tip)=>tip._id ===id? updateTip:tip)
setGardeners(updateTips)
    })
  }
  return (
    <div>
      <div className="lg:mx-20 mx-5 mt-20  ">
        {" "}
        <h2 className="font-bold text-center text-4xl pb-8 font-[quickSand] text-green-600 ">
          <Typewriter
            words={["Featured Gardeners"]}
            loop={0}
            cursor
            cursorStyle="_"
          ></Typewriter>
        </h2>
        <div className="">
          <div className="grid  mx-auto lg:grid-cols-3 grid-cols-1  md:grid-cols-2 space-y-7 lg:space-x-3">
            {gardeners.map((gardeners, index) => (
              <Fade key={gardeners.id} cascade damping={0.1} triggerOnce>
                <div key={index}>
                  <div
                    className="card bg-green-200 
                   lg:w-96 dark:shadow-green-200 dark:shadow-md shadow-xl border border-green-400"
                  >
                    <figure>
                      <img
                        className="h-80 lg:h-60 w-full"
                        src={gardeners.image}
                        alt="Shoes"
                      />
                    </figure>
                    <div className="card-body">
                      <h2 className="card-title font-[quickSand] text-black">
                        {gardeners.name}
                        <div className="badge bg-green-400 text-black border-none">
                          {gardeners.status}
                        </div>
                      </h2>
                      <div className="text-base text-black">
                        <p>
                          located in -{" "}
                          <span className="font-semibold">
                            {gardeners.location}
                          </span>{" "}
                        </p>
                      </div>
                      <div className="flex justify-end pt-4">
                        <button className="flex justify-end ">
                          <div className="relative rounded px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white">
                            <span className="relative font-bold font-[quickSand] tracking-wider ">
                              {gardeners.experience}+ experience
                            </span>
                          </div>
                        </button>
                      </div>
                      <div className="text-xl flex justify-between pt-2">
                        <button
                          onClick={() => handleLike(gardeners._id)}
                          data-tooltip-id="my-tooltip"
                          data-tooltip-content="Click to like this tip!"
                          className="text-yellow-500 cursor-pointer"
                        >
                          <i class="fa-solid fa-thumbs-up"></i>{" "}
                          <span>{gardeners.totalLiked || 0}</span>
                        </button>
                          <Link to={`/gardener/${gardeners._id}`}>  <button
                                data-tooltip-id="tipDetails-tooltip"
                                data-tooltip-content="Click to discover the gardener's profile!"
                                className="text-lg border-b-2 border-b-green-400 cursor-pointer dark:text-black"
                              >
                                vew details
                              </button>{" "}  </Link>

                          <Tooltip id="tipDetails-tooltip" place="bottom" />
                      </div>
                    </div>
                  </div>
                </div>
              </Fade>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
