import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";

const Featured = () => {
  const [gardeners, setGardeners] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/active-gardeners")
      .then((res) => res.json())
      .then((data) => setGardeners(data))
      .catch((error) => console.error("error gardeners:", error));
  }, []);
  return (
    <div>
      <div className="lg:mx-20 mx-5 mt-20 ">
        {" "}
        <h2 className="font-bold text-center text-4xl pb-8 font-[quickSand] text-green-600">
          <Typewriter words={["Featured Gardeners"]}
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
                <Link to={`/gardener/${gardeners.id}`}>
                  <div className="card bg-green-200 shadow-sm lg:w-96">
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
                      <div className="card-actions justify-end pt-4">
                        <button className="flex justify-center ">
                          <div className="relative rounded px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white">
                            <span className="relative font-bold font-[quickSand] tracking-wider ">
                              {gardeners.experience}+ experience
                            </span>
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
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
