import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { App } from "./App";
import { loadBoot } from "./storage";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App boot={loadBoot()} />
  </StrictMode>
);
