import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const BrowseTips = () => {
  const [tips, setTips] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((error) => console.error("error tips:", error));
  }, [tips]);
  
  return (
    <div className="pt-20 lg:pt-30 lg:mx-20 p-0 px-5 ">
      <div></div>
      <div className="overflow-x-auto">
        <table className="table lg:w-full border border-green-700 shadow-2xl ">
          <thead className="bg-green-100 ">
            <tr>
              <th className="font-bold text-lg text-green-600 ">Image</th>
              <th className="font-bold text-lg text-green-600">Title</th>
              <th className="font-bold text-lg text-green-600">Category</th>
              <th className="font-bold text-lg text-green-600">See More</th>
            </tr>
          </thead>

          <tbody className="">
            {tips
              .filter((tip) => tip.status === "public")
              .map((tip) => (
              
                <tr
                  key={tip._id}
                  className="hover:bg-green-50 dark:hover:bg-gray-700 "
                >
                   
                  <td>
                    <div className="avatar mask mask-squircle w-16 h-16 sm:w-25 sm:h-25">
                      <div className="rounded-lg">
                        <img
                          src={tip.image}
                          alt={tip.title}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    </div>
                  </td>

                  <td className="font-semibold lg:text-base ">{tip.title}</td>
                  <td className="lg:text-lg font-semibold">{tip.category}</td>
                  <td>
                    <Link to={`/tips/${tip._id}`}>
                      <button className=" p-1 rounded-xl bg-green-400 text-base text-black font-[quickSand] font-bold lg:py-1.5 lg:px-4 hover:bg-green-600 hover:text-white ">
                        see more
                      </button>{" "}
                    </Link>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BrowseTips;
