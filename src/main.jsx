
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { createShadowRoot } from "./core/shadow";
import { injectStyles } from "./core/injectStyles";
import './index.css'
// 👉 DEV MODE (normal React app)
if (import.meta.env.DEV) {
  const root = createRoot(document.getElementById("root"));
  root.render(<App projectId="dev123" />);
}

// 👉 PRODUCTION (widget mode)
if (!window.__MY_WIDGET__) {
  window.__MY_WIDGET__ = true;

  window.MyWidget = {
    init: (options = {}) => {
      const { shadowRoot, mountPoint } = createShadowRoot();
      injectStyles(shadowRoot);

      const root = createRoot(mountPoint);
      root.render(<App {...options} />);
    }
  };
}