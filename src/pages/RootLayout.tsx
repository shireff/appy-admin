import React from "react";
import Navbar from "../components/ui/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import "./";
const RootLayout = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  return (
    <>
      {!isLoginPage && <Navbar />}
      <div className="container ">
        <Outlet />
      </div>
    </>
  );
};

export default RootLayout;
