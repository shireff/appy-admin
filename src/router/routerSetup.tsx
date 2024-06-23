

import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./index";

const RouterSetup = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default RouterSetup;
