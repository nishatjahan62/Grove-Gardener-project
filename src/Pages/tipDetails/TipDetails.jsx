import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";

const TipDetails = () => {
  const { id } = useParams();
  const [tip, setTip] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3000/tips/${id}`)
      .then((res) => res.json())
      .then((data) => setTip(data))
      .catch((error) => console.error("error tips:", error));
  }, [id]);
  if (!tip) {
    return <Loading></Loading>;
  }
  return (
    <div className="pt-15 lg:pt-20">
      <div className="card bg-base-100shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={tip.image}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">{tip.name}</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default TipDetails;
``;
