import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";
import UpdateTip from "../updateTip/UpdateTip";

const TipDetails = () => {
  const { id } = useParams();
 
  const [tip, setTip] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data))
  }, [id]);
  if (!tip) {
    return <Loading></Loading>;
  }
  const handleLike=()=>{
    fetch(`http://localhost:3000/tips/${id}/like`,{
      method:"PUT",
    }).then((res)=>res.json())
    .then((updateTip)=>{
setTip(updateTip)
    })
  }
  return (
    <div className="pt-15 lg:pt-20 px-5 lg:px-0">
      <div className="card bg-base-100shadow-sm">
        <figure className="px-10 pt-10">
          <img src={tip.image} alt="Shoes" className="rounded-xl lg:w-[70%]" />
        </figure>
      
        <div className="card-body flex flex-col justify-between ">
          <div>  <div className="text-center"><button onClick={handleLike} className="text-yellow-400 text-center text-xl"><i class="fa-solid fa-thumbs-up"></i> Like </button></div>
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
               <p className=" "> Topic :  <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl"> {tip.topic}</span></p>

            <p className=" "> category :  <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl"> {tip.category}</span></p>
              <p className=" "> Status :  <span className="font-semibold pl-3 hover:bg-green-200 p-2 hover:rounded-xl"> {tip.status}</span></p>


          </div>
          
        </div>
      </div>
    </div>
  );
};

export default TipDetails;

