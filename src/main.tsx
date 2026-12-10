import React from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { I18nProvider } from "./i18n";
import { CommerceAppProvider } from "./commerce";
import "./styles/global.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <I18nProvider>
        <CommerceAppProvider>
          <App />
        </CommerceAppProvider>
      </I18nProvider>
    </HashRouter>
  </React.StrictMode>,
);
