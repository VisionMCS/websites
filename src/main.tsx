import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/tokens.css";
import "./styles/globals.css";

// The generated static HTML already contains every page; React only reattaches
// interactivity (state, filters, dialogs). 生成的静态 HTML 已包含每个页面，
// React 仅重新接管交互（状态、筛选、对话框）。
hydrateRoot(
  document.getElementById("root")!,
  <StrictMode>
    <App />
  </StrictMode>,
);
