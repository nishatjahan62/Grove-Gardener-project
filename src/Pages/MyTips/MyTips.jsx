import React, { use, useEffect, useState } from "react";
import AuthContext from "../../Provider/AuthContext";
import TipRows from "./TipRows";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const MyTips = () => {
  const { user } = use(AuthContext);
  const [myTips, setMyTips] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/my-tip/${user?.email}`)
      .then((res) => res.json())
      .then((data) => setMyTips(data))
      .catch((error) => console.error("error tips:", error));
  }, [user?.email]);

  // delete Tips
  const handleDelete = (id) => {
    const alert = window.confirm("Are you sure you want to delete this Tip?");

    if (alert) {
      fetch(`http://localhost:3000/tip/${id}`, {
        method: "DELETE",
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Delete response:", data);
          if (data.deletedCount > 0) {
            const filteredArray = myTips.filter((tip) => tip._id !== id);
            setMyTips(filteredArray);
           toast.success("Tip deleted successfully ")
          }
        });
    }
  };

  return (
    <div className="pt-25 lg:pt-30 lg:mx-20 mx-5 max-h-screen mb-10">
        <div>  <h2 className="text-center font-bold text-3xl text-green-700 pb-4 font-[quickSand] ">
        My Tips
        </h2></div>
      <div className="overflow-x-auto rounded-box border  max-h-screen border-base-content/5 bg-base-100">
        <table className="table">
          {/* head */}
          <thead>
            <tr className="font-[quickSand] ">
              <th className="font-bold text-base">Shared Tips</th>
              <th className="font-bold text-base">Title</th>
              <th className="font-bold text-base">category</th>
              <th className="font-bold text-base">availability</th>
              <th className="font-bold text-base">edit/delete</th>
            </tr>
          </thead>
          <tbody>
            {myTips?.map((tip, index) => (
              <TipRows
                key={tip._id}
                handleDelete={handleDelete}
                tip={tip}
                index={index}
              ></TipRows>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyTips;
