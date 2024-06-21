import React, { useContext } from "react";
import { Route, createRoutesFromElements } from "react-router-dom";
import RootLayout from "./../pages/RootLayout";
import ErrorHandler from "../components/errors/ErrorHandler";
import ProtectedRoute from "../components/auth/ProtectedRoute";
import HomePage from "../pages";
import Login from "../pages/Login";
import Users from "../pages/Users";
import Activities from "../pages/Activities";
import ContactForm from "../pages/ContactForm";
import Country from "../pages/Country";
import City from "../pages/City";
import { AuthContext } from "../context/context";

const AppRoutes = () => {
  const { loggedIn } = useContext(AuthContext);
  return createRoutesFromElements(
    <Route path="/" element={<RootLayout />} errorElement={<ErrorHandler />}>
      <Route
        index
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/users"
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/activities"
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <Activities />
          </ProtectedRoute>
        }
      />
      <Route
        path="/contactForm"
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <ContactForm />
          </ProtectedRoute>
        }
      />
      <Route
        path="/country"
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <Country />
          </ProtectedRoute>
        }
      />
      <Route
        path="/city"
        element={
          <ProtectedRoute isAllowed={loggedIn} redirectPath="/login">
            <City />
          </ProtectedRoute>
        }
      />
      <Route
        path="login"
        element={
          <ProtectedRoute isAllowed={!loggedIn} redirectPath="/">
            <Login />
          </ProtectedRoute>
        }
      />
    </Route>
  );
};

export default AppRoutes;
