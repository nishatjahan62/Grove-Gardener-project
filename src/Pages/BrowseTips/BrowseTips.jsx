import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const navigate=useNavigate()

  useEffect(() => {
    fetch("http://localhost:3000/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((error) => console.error("error tips:", error));
  }, []);
  return (
    <div className="pt-20 lg:pt-30 lg:mx-20 p-0 px-5">
      <div></div>
      <div className="overflow-x-auto">
        <table className="table lg:w-full border border-green-700 shadow-2xl">
          {/* head */}
          <thead className="bg-green-100">
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Category</th>
              <th>See More</th>
            </tr>
          </thead>

          <tbody className="">
            {tips
              .filter((tip) => tip.status === "public")
              .map((tip) => (
                <tr key={tip.id} className="hover:bg-green-50 ">
                  <td>
                    <div className="avatar mask mask-squircle w-16 h-16 sm:w-25 sm:h-25">
                      <div className="rounded-lg">
                        <img src={tip.image} alt={tip.title} 
                        className="object-cover w-full h-full"/>
                      </div>
                    </div>
                  </td>

                  <td className="font-semibold ">{tip.title}</td>
                  <td className="text-">{tip.category}</td>
                  <td>
                   <button onClick={()=>navigate(`/tips-details/${tip.id}`)} className=" p-1 rounded-2xl bg-green-600 text-white ">see more</button> 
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
