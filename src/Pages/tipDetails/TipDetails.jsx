import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import Loading from "../Loading/Loading";

const TipDetails = () => {
  const { id } = useParams();
  console.log(id)
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/tips/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("tip not found");
        return res.json();
      })
      .then((data) => {
        setTip(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, [id]);
  if (loading) {
    return <Loading></Loading>;
  }
  if (error) {
    return <p> error { error }</p> ;
  }
  if (!tip) {
    return <p> tip not found</p>;
  }

  return (
    <div>
      <div>{tip.image}</div>
      <p>{tip.title}</p>
    </div>
  );
};

export default TipDetails;
