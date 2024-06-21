import { Toaster } from "react-hot-toast";
import React from "react";
import RouterSetup from "./router/routerSetup";

const App = () => {
  return (
    <main>
      <RouterSetup />
      <Toaster />
    </main>
  );
};

export default App;
