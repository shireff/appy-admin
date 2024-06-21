import React from "react";
import Navbar from "../components/ui/Navbar";
import { Outlet, useLocation } from "react-router-dom";

const RootLayout = () => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  return (
    <>
      {!isLoginPage && <Navbar />}
      <Outlet />
    </>
  );
};

export default RootLayout;
