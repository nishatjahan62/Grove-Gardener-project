import React, { use, useEffect, useState } from "react";
import AuthContext from "../../Provider/AuthContext";
import TipRows from "./TipRows";

const MyTips = () => {
  const { user } = use(AuthContext);
   const [mytip, setMyTip] = useState([]);
  
    useEffect(() => {
      fetch(`http://localhost:3000/my-tip/${user?.email}`)
        .then((res) => res.json())
        .then((data) => setMyTip(data))
        .catch((error) => console.error("error tips:", error));
    }, [user?.email]);
  return (
    <div className="pt-25 lg:pt-30 lg:mx-20 mx-5 ">
      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>Shared Tips</th>
              <th>Topic</th>
              <th>category</th>
              <th>Difficulty</th>
              <th>Status</th>
              <th>edit/delete</th>
            </tr>
          </thead>
          <tbody>{
            mytip?.map((tip)=>(
                <TipRows tip={tip}></TipRows>
            ))}</tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTips;
