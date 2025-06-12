import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";
import UpdateTip from "../updateTip/UpdateTip";
import { Tooltip } from "react-tooltip";

const TipDetails = () => {
  const { id } = useParams();

  const [tip, setTip] = useState([]);
  const { image } = tip;

  useEffect(() => {
    fetch(`https://assignment-10-server-sooty-one.vercel.app/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data));
  }, [id]);
  if (!tip) {
    return <Loading></Loading>;
  }
  const handleLike = () => {
    fetch(`https://assignment-10-server-sooty-one.vercel.app/tips/${id}/like`, {
      method: "PUT",
    })
      .then((res) => res.json())
      .then((updateTip) => {
        setTip(updateTip);
      });
  };
  return (
    <div className="pt-15 lg:pt-20 px-5 lg:px-0">
      <div className="card bg-base-100shadow-sm">
        <figure className="px-10 pt-10">
          <img src={image} alt="Shoes" className="rounded-xl lg:w-[70%]" />
        </figure>

        <div className="card-body flex flex-col justify-between ">
          <div>
            {" "}
            <div className="text-center ">
              <button
                data-tooltip-id="tip-like-tooltip"
                data-tooltip-content="Click to like the tip"
                onClick={handleLike}
                className="text-yellow-400 text-center text-xl cursor-pointer "
              >
                <i class="fa-solid fa-thumbs-up"></i> Like{" "}
              </button>
              <Tooltip id="tip-like-tooltip"></Tooltip>
            </div>
            <p className="text-center pt-2 text-base">
              Total Likes : {tip.totalLiked}
            </p>
            <div className=" flex flex-col sm:flex-row justify-center gap-5 items-center pb-6 pt-5 ">
              <h2 className="font-[quickSand] text-black font-bold text-2xl lg:text-3xl overflow-ellipsis whitespace-nowrap text-center ">
                {tip.title}
              </h2>
              <div className="badge bg-green-400 text-black border-none text-lg font-bold font-[quickSand] p-4 ">
                {tip.difficulty}
              </div>
            </div>
            <p className=" text-center text-lg">{tip.description}</p>
          </div>
          <div className="mt-4 text-center text-xl space-y-2">
            <p className=" ">
              {" "}
              Topic :{" "}
              <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl">
                {" "}
                {tip.topic}
              </span>
            </p>

            <p className=" ">
              {" "}
              category :{" "}
              <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl">
                {" "}
                {tip.category}
              </span>
            </p>
            <p className=" ">
              {" "}
              Status :{" "}
              <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl">
                {" "}
                {tip.status}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipDetails;
