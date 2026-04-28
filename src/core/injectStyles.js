import bootstrapCSS from "bootstrap/dist/css/bootstrap.min.css?inline";
import biCSS from "bootstrap-icons/font/bootstrap-icons.css?inline";
import styles from "../styles/widget.css?inline";

export function injectStyles(shadowRoot) {

  // ✅ Inject CSS into Shadow DOM
  const style = document.createElement("style");

  style.textContent = `
    ${bootstrapCSS}
    ${biCSS}
    ${styles}
  `;

  shadowRoot.appendChild(style);

  // ✅ Bootstrap Icons CDN (for font files)
  if (!document.getElementById("widget-bi")) {
    const biLink = document.createElement("link");
    biLink.id = "widget-bi";
    biLink.rel = "stylesheet";
    biLink.href =
      "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css";

    document.head.appendChild(biLink);
  }

  // ✅ Google Fonts (Inter)
  if (!document.getElementById("widget-fonts")) {
    const fontLink = document.createElement("link");
    fontLink.id = "widget-fonts";
    fontLink.rel = "stylesheet";
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap";

    document.head.appendChild(fontLink);
  }

  // ✅ Font Awesome
  if (!document.getElementById("widget-fa")) {
    const faLink = document.createElement("link");
    faLink.id = "widget-fa";
    faLink.rel = "stylesheet";
    faLink.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css";

    document.head.appendChild(faLink);
  }
}