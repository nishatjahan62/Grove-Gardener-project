import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const BrowseTips = () => {
  const [tips, setTips] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetch("https://assignment-10-server-sooty-one.vercel.app/tips")
      .then((res) => res.json())
      .then((data) => setTips(data))
      .catch((error) => console.error("error tips:", error));
  }, []);

  return (
    <div className="pt-20 lg:pt-30 lg:mx-20 p-0 px-5 ">
      <div>
        {" "}
        <h2 className="text-center font-bold text-3xl text-green-700 pb-4 font-[quickSand] ">
          Browse Tips
        </h2>
      </div>
      <div className="mb-5">
        <label htmlFor="difficulty" className="font-semibold pr-3">
          Select Difficulty
        </label>
        <select
          className="border-2 rounded-2xl px-2 py-0.5 border-green-600 font-[quickSand] "
          name=""
          id="difficulty"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>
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
              .sort((a, b) => {
                if (!filter) return 0;
                if (a.difficulty === filter && b.difficulty !== filter) {
                  return -1;
                }
                if (b.difficulty === filter && a.difficulty !== filter) {
                  return 1;
                }
                return 0;
              })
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
                      <button className="px-5 cursor-pointer">
                        <i class="fa-solid fa-eye"></i>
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
