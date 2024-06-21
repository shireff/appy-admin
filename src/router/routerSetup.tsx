import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppRoutes from "./index";

const RouterSetup = () => {
  const routes = AppRoutes();
  const router = createBrowserRouter(routes);

  return <RouterProvider router={router} />;
};

export default RouterSetup;
