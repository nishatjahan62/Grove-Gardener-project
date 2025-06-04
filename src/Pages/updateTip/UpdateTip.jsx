import React, { use, useEffect, useState } from "react";
import AuthContext from "../../Provider/AuthContext";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";
import Swal from "sweetalert2";
import toast from "react-hot-toast";

const UpdateTip = () => {
  const { user } = use(AuthContext);
  const { id } = useParams();
  const [tip, setTip] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data))
      .catch((error) => console.error("error tips:", error));
  }, [id]);

  const {
    topic,
    plantType,
    category,
    image,
    availability,
    description,
    difficulty,
    _id
  } = tip;

//   Update tip
const handleUpdate =(e)=>{
    e.preventDefault()
    const form = e.target;
    const updateTip = {
      topic: form.topic.value,
      plantType: form.plantType.value,
      difficulty: form.difficulty.value,
      description: form.description.value,
      category: form.category.value,
      availability: form.availability.value,
      image: form.image.value,
      userEmail: form.userEmail.value,
      userName: form.userName.value || "Anonymous",
    };

    fetch(`http://localhost:3000/update-tip/${_id}`,{
        method:"PUT",
        headers:{
            "content-type":"application/json",
        },
        body:JSON.stringify(updateTip)
    })
     .then((res) => res.json())
      .then((data) => {
        if(data.modifiedCount > 0){
            Swal.fire({
                      title: "Updated!",
                      text: "You have successfully Updated your tip. ",
                      icon: "success",
                      draggable: true,
                      confirmButtonText: "Continue",
                      customClass: {
                        confirmButton: "custom-button",
                      },
                    });
        }else{
            toast.error("No changes detected ")
        }
      });
}
  return (
    <div>
      <div className="pt-20 lg:pt-25 max-w-4xl lg:mx-auto mx-5">
        <div className="w-full p-6  bg-green-50 rounded-xl shadow-2xl">
          <h2 className="text-center font-bold text-3xl text-green-700 pb-4 ">
            Update Tip Information
          </h2>
          <div className="w-full">
            <form onSubmit={handleUpdate}
              className="flex flex-col justify-center items-center space-y-3 w-full"
              action=""
            >
              <input
                name="topic"
                type="text"
                defaultValue={topic}
                placeholder="Topic"
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
                required
              />
              <input
                name="plantType"
                type="text"
                placeholder="plantType"
                defaultValue={plantType}
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
                required
              />
              <div >
              <select
                name="category"
                value={category}
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
                required
              >
                <option value="Composting">Composting</option>
                <option value="Plant Care">Plant Care</option>
                <option value="Vertical Gardening">Vertical Gardening</option>
                <option value="Water Conservation">Water Conservation</option>
                <option value="Soil Care">Soil Care</option>
                <option value="Indoor Gardening">Indoor Gardening</option>
              </select></div>
              
              <input
                name="image"
                type="image URL"
                placeholder="Plant Image"
                defaultValue={image}
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
                required
              />
              <div>
              <select
                name="availability"
                value={availability}
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
              >
               
                <option value="Hidden">Hidden</option>
                 <option value="Public">Public</option>
              
              </select>
              </div>
              <div>
              <select
                name="difficulty"
            value={difficulty}
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select></div>
              <textarea
                name="description"
                type="text"
                placeholder="description"
                defaultValue={description}
                className="input w-90 md:w-100 lg:w-160  h-20 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
                required
              />
              <input
                name="userEmail"
                type="text"
                placeholder="Type here"
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
                value={user.email}
                readOnly
              />
              <input
                name="userName"
                type="text"
                value={user.displayName}
                placeholder="Type here"
                className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
                readOnly
              />
              <button
                type="submit"
                href="#_"
                class="rounded relative inline-flex group items-center justify-center px-8 py-2 m-1 cursor-pointer border-b-4 border-l-2 active:border-green-600 active:shadow-none shadow-lg bg-gradient-to-tr from-green-600 to-green-500 border-green-700 text-white font-bold text-lg"
              >
                <span class="absolute w-0 h-0 transition-all duration-300 ease-out bg-white rounded-full group-hover:w-32 group-hover:h-32 opacity-10"></span>
                <span class="relative font-[quickSand]">Update Tip</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateTip;
