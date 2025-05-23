import React from "react";
import Navbar from "../Components/Header/Navbar";
import { Outlet } from "react-router";
import { Toaster } from "react-hot-toast";

const AuthLayout = () => {
  return (
    <div>
      <Toaster></Toaster>
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
};

export default AuthLayout;
