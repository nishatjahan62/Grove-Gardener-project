import React from "react";

const TipRows = ({ tip,index,handleDelete }) => {
  const {
    _id,
    topic,
    category,
    availability,
  } = tip;
  console.log(tip);
  return (
    <tr>
        <td className="px-5 py-2 text-black whitespace-nowrap">{index+1}</td>
      <td className="px-5 py-2 text-black whitespace-nowrap">{topic}</td>
      <td className="px-5 py-2 text-black whitespace-nowrap">{category}</td>
      <td className="px-5 py-2 text-black whitespace-nowrap">{availability}</td>
       <td className="px-7 py-2 text-black whitespace-nowrap">
       
            <button  onClick={()=> handleDelete(_id) } className="cursor-pointer"><i class="fa-solid fa-trash"></i></button> / 
             <button   className="cursor-pointer pl-1"> <i class="fa-solid fa-pen-to-square"></i></button>


       </td>
    </tr>
  );
};

export default TipRows;
