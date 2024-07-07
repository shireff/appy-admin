import React, { useContext, useEffect } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import RootLayout from "./../pages/RootLayout";
import ErrorHandler from "../components/errors/ErrorHandler";
import HomePage from "../pages";
import Login from "../pages/Login";
import Users from "../pages/Users";
import Activities from "../pages/Activities";
import ContactForm from "../pages/ContactForm";
import Country from "../pages/Country";
import City from "../pages/City";
import { AuthContext } from "../context/context";
import Dashboard from "../pages/Dashboard";

import axiosInstance from "./../config/axios.config";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "./../hooks/useGetCookie";
import { setCookie } from "./../hooks/useSetCookie";
import Env from "../pages/Env";

const AppRoutes = () => {
  const navigate = useNavigate();
  const { loggedIn, refreshToken, setAccessToken, setLoggedIn } =
    useContext(AuthContext);

  useEffect(() => {
    const refreshAccessToken = async () => {
      if (!loggedIn && refreshToken) {
        try {
          const { data } = await axiosInstance.post(`${API.REFRESH_TOKEN}`, {
            token: refreshToken,
          });
          setCookie("accessToken", data.accessToken);
          setAccessToken(data.accessToken);
          setLoggedIn(true);
        } catch (error) {
          console.error("Error refreshing access token:", error);
        }
      }
    };

    refreshAccessToken();
  }, [loggedIn, refreshToken, setAccessToken, setLoggedIn]);

  useEffect(() => {
    const savedAccessToken = getCookie("accessToken");
    if (!loggedIn && !savedAccessToken) {
      navigate("/login");
    }
  }, [loggedIn, navigate]);

  return (
    <Routes>
      <Route path="/" element={<RootLayout />} errorElement={<ErrorHandler />}>
        <Route index element={<HomePage />} errorElement={<ErrorHandler />} />
        <Route path="/users" element={<Users />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/contactForm" element={<ContactForm />} />
        <Route path="/country" element={<Country />} />
        <Route path="/city" element={<City />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/env" element={<Env />} />
        <Route path="login" element={<Login />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
