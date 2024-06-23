import { Toaster } from "react-hot-toast";
import React from "react";
import RouterSetup from "./router/routerSetup";
import * as serviceWorkerRegistration from "./serviceWorkerRegistration";

const App = () => {
  return (
    <main>
      <RouterSetup />
      <Toaster />
    </main>
  );
};

export default App;
serviceWorkerRegistration.register({
  onUpdate: (registration) => {
    alert("New content is available; please refresh.");
  },
});
