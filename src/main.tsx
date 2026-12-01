import { StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import { initMotion } from "./motion";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/site.css";

function Root() {
  useEffect(() => initMotion(), []);
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

hydrateRoot(document.getElementById("root")!, <Root />);
