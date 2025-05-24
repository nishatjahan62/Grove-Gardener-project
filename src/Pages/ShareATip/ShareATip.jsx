import React, { use } from "react";
import AuthContext from "../../Provider/AuthContext";
import toast from "react-hot-toast";

const ShareATip = () => {
  const { user } = use(AuthContext);
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const newTip = {
      title: form.title.value,
      plantType: form.plantType.value,
      difficulty: form.difficulty.value,
      description: form.description.value,
      category: form.category.value,
      availability: form.availability.value,
      image: form.image.value,
      userEmail: form.userEmail.value,
      userName: form.userName.value || "Anonymous",
    };

    fetch("http://localhost:3000/tips", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newTip),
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
    <div className="max-w-xl mx-auto p-6  bg-green-50 rounded-xl shadow-2xl">
      <h2>share a garden tip</h2>
      <form onSubmit={handleSubmit} action="">
        <input
          name="title"
          type="text"
          placeholder="Title"
          className="input"
          required
        />

        <input
          name="plantType"
          type="text"
          placeholder="plantType"
          className="input"
          required
        />
        <input
          name="category"
          type="text"
          className="input"
          placeholder="select category"
          list="category"
        />
        <datalist id="category">
          <option value="Composting">Composting</option>
          <option value="Plant Care">Plant Care</option>
          <option value="Vertical Gardening">Vertical Gardening</option>
        </datalist>
        <input
          name="email"
          type="text"
          placeholder="Type here"
          className="input"
          required
        />
        <input
          name="description"
          type="text"
          placeholder="Type here"
          className="input"
          required
        />
        <input
          name="Availability"
          type="text"
          className="input"
          placeholder="select Availability"
          list="browsers"
        />
        <datalist id="browsers">
          <option value="Hidden"></option>
          <option value="Public"></option>
        </datalist>
        <input
          name="difficulty"
          type="text"
          className="input"
          placeholder="select difficulty"
          list="browsers"
        />
        <datalist id="browsers">
          <option value="Easy"></option>
          <option value="Medium"></option>
          <option value="Hard"></option>
        </datalist>
        <input
        name="userEmail"
          type="text"
          placeholder="Type here"
          className="input"
          value={user.email}
          readOnly
        />
        <input 
        name="userName"
        type="text" 
        value={user.displayName}
        placeholder="Type here" className="input" readOnly />
      </form>
    </div>
  );
};

export default ShareATip;
