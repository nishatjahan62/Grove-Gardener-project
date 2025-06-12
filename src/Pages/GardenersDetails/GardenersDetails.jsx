import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";

const GardenersDetails = () => {
  const { id } = useParams();
  const [gardener, setGardener] = useState([]);

  useEffect(() => {
    fetch(`https://assignment-10-server-sooty-one.vercel.app/gardener/${id}`)
      .then((res) => res.json())
      .then((data) => setGardener(data))
      .catch((error) => console.error("error gardeners:", error));
  }, [id]);
  if (!gardener) {
    return <Loading></Loading>;
  }
  return (
    <div className="pt-15 lg:pt-25">
      <div className="hero min-h-screen">
        <div className="hero-content flex-col lg:flex-row justify-between items-center gap-25">
          <div>
            {" "}
            <img className="w-full" src={gardener.image} alt="" />
          </div>
          <div className="space-y-5">
            <div className="text-center flex gap-5 items-center">
              <h1 className="text-2xl font-bold">{gardener.name}</h1>
              <button className=" border border-green-400 bg-green-500 px-4 py-1 font-bold text-white text-lg font-[quickSand] rounded-2xl ">
                {gardener.status}
              </button>
            </div>

            <div className="flex justify-around gap-10 items-center pt-2">
              {" "}
              <div className="">
                <p className="text-base pb-2">
                  located at :{" "}
                  <span className="font-semibold">{gardener.location}</span>
                </p>
                <p className="text-base pb-2">
                  gender:{" "}
                  <span className="font-semibold">{gardener.gender}</span>
                </p>
              </div>{" "}
              <div className="">
                {" "}
                <p className="text-base pb-2">
                  age: <span className="font-semibold">{gardener.age}</span>
                </p>
                <p className="text-base pb-2">
                  Tip Shared:
                  <span className="font-semibold"> {gardener.tipsShared}</span>
                </p>
              </div>
            </div>
            <button className="flex justify-center mx-auto">
              <a
                href="#_"
                class="relative  px-5 py-2.5 overflow-hidden group bg-green-500  hover:bg-gradient-to-r hover:from-green-500 hover:to-green-400 text-white rounded-2xl "
              >
                <span class="relative font-bold font-[quickSand] tracking-wider ">
                  {gardener.experience}+ Experience
                </span>{" "}
              </a>{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GardenersDetails;
