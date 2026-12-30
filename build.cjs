process.env.NODE_ENV = "production";
const fs = require("node:fs");
const path = require("node:path");
const esbuild = require("esbuild");
const React = require("react");
const { renderToString } = require("react-dom/server");
global.IntersectionObserver = class {};
global.ResizeObserver = class {};
const component = require("./src/components");
const data = require("./src/profile.json");
const root = path.resolve(__dirname, "src/pages");
const output = path.resolve(__dirname, "dist");
const html = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
function render(componentName, props) {
  const element = React.createElement(component(componentName), props);
  const body = renderToString(element).replace(
    /<link rel="preload"[^>]+\/>/g,
    "",
  );
  return '<div data-component="' + componentName + '">' + body + "</div>";
}
// Render both About and the home timeline from the same translated data.
function numberCards() {
  return data.numbers
    .map(
      (item, i) => `
 <li class="feature feature--${item.tone} tunnel__card" style="--i:${i}">
  <span class="tunnel__no" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
  <span class="label">${html(item.label.en)}</span>
  <span class="feature__big" data-count-up="true">${html(item.value)}</span>
  <span class="tunnel__text"><strong>${html(item.title.en)}</strong><span>${html(item.body.en)}</span></span>
 </li>`,
    )
    .join("");
}
let count = 0;
function build(dir) {
  const source = path.join(dir, "index.html");
  if (fs.existsSync(source)) {
    const props = JSON.parse(
      fs.readFileSync(path.join(dir, "components.json"), "utf8"),
    );
    const json = JSON.stringify(props).replaceAll("<", "\\u003c");
    const target = path.join(output, path.relative(root, dir));
    fs.mkdirSync(target, { recursive: true });
    const document = fs
      .readFileSync(source, "utf8")
      .replace(/@@(\w+)@@/g, (_, key) => render(key, props[key]))
      .replace(
        /(<ol [^>]*data-highlights[^>]*>)(<\/ol>)/g,
        (_, open, close) => open + numberCards() + close,
      )
      .replace(
        "</body>",
        () =>
          '<script type="application/json" id="view-data">' +
          json +
          "</script></body>",
      );
    fs.writeFileSync(path.join(target, "index.html"), document);
    count++;
  }
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }))
    if (entry.isDirectory()) build(path.join(dir, entry.name));
}
build(root);
esbuild.buildSync({
  entryPoints: ["src/client.js"],
  bundle: true,
  minify: true,
  outfile: "dist/portfolio.js",
  target: "es2020",
  define: { "process.env.NODE_ENV": '"production"' },
  nodePaths: process.env.NODE_PATH ? [process.env.NODE_PATH] : [],
});
console.log("Built", count, "pages,", data.projects.length, "project profiles");
