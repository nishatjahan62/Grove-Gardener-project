import React, { use } from "react";
import AuthContext from "../../Provider/AuthContext";
import toast from "react-hot-toast";

const ShareATip = () => {
  const { user } = use(AuthContext);
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const shareTip = {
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

    fetch("http://localhost:3000/share-tip", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(shareTip),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId || data.acknowledged) {
          toast.success("Tip share successfully");
          form.reset();
        }
      })
      .catch(() => {
        toast.error("something went wrong");
      });
  };
  return (
    <div className="pt-20 lg:pt-25 max-w-4xl lg:mx-auto mx-5">
      <div className="w-full p-6  bg-green-50 rounded-xl shadow-2xl">
        <h2 className="text-center font-bold text-3xl text-green-700 pb-4 font-[quickSand] ">
          share a garden tip
        </h2>
        <div className="w-full">
          <form
            className="flex flex-col justify-center items-center space-y-3 w-full"
            onSubmit={handleSubmit}
            action=""
          >
            <input
              name="topic"
              type="text"
              placeholder="Topic"
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
              required
            />

            <input
              name="plantType"
              type="text"
              placeholder="plantType"
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
              required
            />
            <select
              name="category"
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600 rounded-lg"
              required
            >
            <option value="">Select Category</option>
              <option value="Composting">Composting</option>
              <option value="Plant Care">Plant Care</option>
              <option value="Vertical Gardening">Vertical Gardening</option>
               <option value="Water Conservation">Water Conservation</option>
               <option value="Soil Care">Soil Care</option>
               <option value="Indoor Gardening">Indoor Gardening</option>
              </select>
            <input
              name="image"
              type="image URL"
              placeholder="Pant Image"
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
              required
            />
            <textarea
              name="description"
              type="text"
              placeholder="description"
              className="input w-90 md:w-100 lg:w-160  h-20 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
              required
            />
            <select
              name="availability"  
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
            >
              <option value="">Select Availability</option>
              <option value="Hidden">Hidden</option>
              <option value="Public">Public</option>
           </select>
            <select
              name="difficulty"
             
              className="input w-90 md:w-100 lg:w-160 h-12 hover:bg-green-100 outline-0 focus:outline-0 focus:border-green-600"
            >
             <option value="">Select Difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
         </select>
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
            <button type="submit" href="#_" class="rounded relative inline-flex group items-center justify-center px-8 py-2 m-1 cursor-pointer border-b-4 border-l-2 active:border-green-600 active:shadow-none shadow-lg bg-gradient-to-tr from-green-600 to-green-500 border-green-700 text-white font-bold text-lg">
    <span class="absolute w-0 h-0 transition-all duration-300 ease-out bg-white rounded-full group-hover:w-32 group-hover:h-32 opacity-10"></span>
    <span class="relative font-[quickSand]">submit Tip</span>
</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ShareATip;
