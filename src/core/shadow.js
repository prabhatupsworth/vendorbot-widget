// src/core/shadow.js
export function createShadowRoot() {
    const host = document.createElement("div");
    host.id = "my-widget-host";
    document.body.appendChild(host);

    const shadowRoot = host.attachShadow({ mode: "open" });

    const mountPoint = document.createElement("div");
    mountPoint.id = "widget-root";
    shadowRoot.appendChild(mountPoint);

    return { shadowRoot, mountPoint };
}