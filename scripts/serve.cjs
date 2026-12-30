// Local preview, with directory URLs, no extra runtime packages and no source access.
const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");
const root = fs.realpathSync(path.join(__dirname, "..", "dist"));
const host = "127.0.0.1";
const port = Number(process.env.PORT || 4173);
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8",
  js: "text/javascript; charset=utf-8",
  json: "application/json",
  xml: "application/xml",
  webmanifest: "application/manifest+json",
  svg: "image/svg+xml",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  woff2: "font/woff2",
  mp3: "audio/mpeg",
  pdf: "application/pdf",
};
const server = http.createServer((req, res) => {
  const fail = (status) => {
    res.writeHead(status);
    res.end(http.STATUS_CODES[status]);
  };
  if (!["GET", "HEAD"].includes(req.method)) return fail(405);
  try {
    const url = new URL(req.url, "http://localhost");
    const pathname = decodeURIComponent(url.pathname);
    if (pathname.includes("\\") || pathname.includes("\0")) return fail(400);
    let file = fs.realpathSync(path.resolve(root, "." + pathname));
    if (file !== root && !file.startsWith(root + path.sep)) return fail(403);
    if (fs.statSync(file).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        res.writeHead(308, {
          Location: "/" + url.pathname.replace(/^\/+/, "") + "/" + url.search,
        });
        return res.end();
      }
      file = fs.realpathSync(path.join(file, "index.html"));
    }
    if (!file.startsWith(root + path.sep)) return fail(403);
    const stat = fs.statSync(file);
    if (!stat.isFile()) return fail(404);
    const ext = path.extname(file).slice(1).toLowerCase();
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file)
      .on("error", () => res.destroy())
      .pipe(res);
  } catch {
    return fail(404);
  }
});
server.on("error", (err) => {
  console.error(
    err.code === "EADDRINUSE"
      ? "Port in use. Stop the other preview or change PORT."
      : err.message,
  );
  process.exitCode = 1;
});
server.listen(port, host, () =>
  console.log(
    "DANISH preview at http://" + host + ":" + server.address().port + "/",
  ),
);
