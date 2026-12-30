const React = require("react");
const { hydrateRoot } = require("react-dom/client");
const component = require("./components");
const page = JSON.parse(document.getElementById("view-data").textContent);
// Install scene content before starting the motion controllers that read it.
const elements = Array.from(document.querySelectorAll("[data-component]"));
for (const el of elements) {
  const name = el.dataset.component;
  hydrateRoot(el, React.createElement(component(name), page[name]));
}
