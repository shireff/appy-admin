import { Toaster } from "react-hot-toast";
import React from "react";
import RouterSetup from "./router/routerSetup";
import "bootstrap/dist/css/bootstrap.min.css";
const App = () => {
  return (
    <main>
      <RouterSetup />
      <Toaster />
    </main>
  );
};

export default App;
