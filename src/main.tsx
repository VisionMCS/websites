import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { I18nProvider } from "./i18n";
import { CommerceAppProvider } from "./commerce";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <I18nProvider>
      <CommerceAppProvider>
        <App />
      </CommerceAppProvider>
    </I18nProvider>
  </React.StrictMode>,
);
