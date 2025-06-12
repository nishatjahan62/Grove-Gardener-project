import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";
import { Link } from "react-router";
import { Typewriter } from "react-simple-typewriter";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";

const Trending = () => {
  const [tips, setTips] = useState([]);
 
  useEffect(() => {
    fetch("https://assignment-10-server-sooty-one.vercel.app/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((error) => console.error("error tips:", error));
  }, []);
  
   const handleLike=(id)=>{
    fetch(`https://assignment-10-server-sooty-one.vercel.app/tips/${id}/like`,{
      method:"PUT",
    }).then((res)=>res.json())
    .then((updateTip)=>{
const updateTips=tips.map((tip)=>tip._id ===id? updateTip:tip)
setTips(updateTips)
    })
  }
  return (
    <div>
      <div>
        <div className="lg:mx-20 mx-5 mt-20">
          {" "}
          <h2 className="font-bold text-center text-4xl pb-8 font-[quickSand] text-green-600">
            <Typewriter
              words={["Trending Tips"]}
              loop={0}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            ></Typewriter>
          </h2>
          <div className="">
            <div className="grid  mx-auto lg:grid-cols-3 grid-cols-1  md:grid-cols-2 space-y-7 lg:space-x-4">
              {tips.map((tip, index) => (
                <Fade key={tip._id} cascade damping={0.1} triggerOnce>
                  <div key={index}>
                    <div className="card bg-green-200  shadow-xl lg:w-96 lg:h-[480px] dark:shadow-green-200 dark:shadow-md border border-green-400 ">
                      <figure>
                        <img
                          className="w-full h-70 lg:h-45  "
                          src={tip.image}
                          alt="Shoes"
                        />
                      </figure>
                      <div className="card-body flex flex-col justify-between">
                        <div>
                          <div className=" text-center items-center pb-3">
                            <h2 className="font-[quickSand] text-black font-bold text-xl overflow-ellipsis whitespace-nowrap pb-2 text-center ">
                              {tip.title}
                            </h2>
                            <div className="badge bg-green-400 text-black border-none font-bold font-[quickSand]">
                              {tip.difficulty}
                            </div>
                          </div>

                          <p className="text-base text-center text-black">
                            {tip.description}
                          </p>
                        </div>
                        <div className="mt-4">
                          <button className="flex justify-center mx-auto">
                            <div
                              href="#_"
                              className="relative rounded px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white"
                            >
                              <span className="relative font-bold font-[quickSand] tracking-wider ">
                                {tip.category}
                              </span>
                            </div>
                          </button>
                          <div className="text-xl flex justify-between items-center pt-2">
                            <button 
                           onClick={()=>handleLike(tip._id)}
                              data-tooltip-id="my-tooltip"
                              data-tooltip-content="Click to like this tip!"
                              className="text-yellow-500 cursor-pointer"
                            >
                              <i class="fa-solid fa-thumbs-up"></i>{" "}
                              <span>{tip.totalLiked || 0}</span>
                            </button>
                            <Link to={`/tips/${tip._id}`}>
                              {" "}
                              <div ><button 
                                data-tooltip-id="tipDetails-tooltip"
                                data-tooltip-content="Click to discover the Tip's details!"
                                className="text-lg border-b-2 border-b-green-400 cursor-pointer dark:text-black"
                              >
                                vew details
                              </button>{" "}</div>
                            </Link>
                          </div>
                          <Tooltip id="tipDetails-tooltip" place="bottom" />
                          <Tooltip id="my-tooltip" place="bottom" />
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
    </div>
  );
};

export default Trending;
