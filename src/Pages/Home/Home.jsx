import React, { useEffect } from "react";
import FAQ from "../../Components/SelfMadeSections/FAQ";
import { useLoaderData } from "react-router";
import Story from "../../Components/SelfMadeSections/Story";
import Hero from "../../Components/hero/Hero";

const Home = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  const storyData = useLoaderData();
  return (
    <div>
      <Hero ></Hero>
      <FAQ></FAQ>
      <Story storyData={storyData}></Story>
    </div>
  );
};

export default Home;
