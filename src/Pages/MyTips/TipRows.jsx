import React from "react";
import { Link } from "react-router";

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
        <td className="px-5 px- py-2  whitespace-nowrap">{index+1}</td>
      <td className="px-5 py-2  whitespace-nowrap">{topic}</td>
      <td className="px-5 py-2  whitespace-nowrap">{category}</td>
      <td className="px-5 py-2 whitespace-nowrap">{availability}</td>
       <td className="px-7 py-2  whitespace-nowrap">
       
            <button  onClick={()=> handleDelete(_id) } className="cursor-pointer"><i class="fa-solid fa-trash"></i></button> / 
            <Link to={`/update-tip/${_id}`}> <button className="cursor-pointer pl-1"> <i class="fa-solid fa-pen-to-square"></i></button></Link>


       </td>
    </tr>
  );
};

export default TipRows;
