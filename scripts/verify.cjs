const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const base = path.join(__dirname, "..");
const dist = path.join(base, "dist");
const items = (folder) =>
  fs
    .readdirSync(folder, { recursive: true })
    .filter((f) => fs.statSync(path.join(folder, f)).isFile())
    .map((f) => f.split(path.sep).join("/"));
const read = (f) => fs.readFileSync(path.join(dist, f), "utf8");
const files = new Set(items(dist));
const check = (file, ref) => {
  if (!ref || /^(?:#|%23|\w+:|\/\/)/.test(ref.trim())) return;
  const url = new URL(ref, "https://example.test/" + file);
  const p = decodeURIComponent(url.pathname.slice(1));
  const target = p.endsWith("/") || p === "" ? p + "index.html" : p;
  assert(
    files.has(target) || files.has(target + "/index.html"),
    file + " links to missing " + ref,
  );
};
const templatePages = items(path.join(base, "src", "pages")).filter((p) =>
  p.endsWith("index.html"),
);
for (const p of templatePages) {
  assert(files.has(p), "Missing " + p);
  assert(!/@@\w+@@/.test(read(p)), "Unrendered component in " + p);
}
for (const f of items(path.join(base, "public"))) {
  assert(files.has(f), "Missing static file " + f);
  assert(
    fs
      .readFileSync(path.join(dist, f))
      .equals(fs.readFileSync(path.join(base, "public", f))),
    "Static file differs from public source " + f,
  );
}
for (const f of files) {
  if (f.endsWith(".html")) {
    const page = read(f).replace(
      /<script\b([^>]*)>[\s\S]*?<\/script>/gi,
      "<script $1></script>",
    );
    for (const m of page.matchAll(/\s(?:href|src|poster)="([^"]*)"/gi))
      check(f, m[1]);
    for (const m of page.matchAll(/\s(?:imagesrcset|srcset)="([^"]*)"/gi)) {
      if (!m[1].startsWith("data:"))
        for (const src of m[1].split(",")) check(f, src.trim().split(/\s+/)[0]);
    }
  }
  if (f.endsWith(".css"))
    for (const m of read(f).matchAll(/url\(\s*["']?([^"'\s)]+)["']?\s*\)/gi))
      check(f, m[1]);
}
const audio = "assets/audio/manifest.json";
const sound = JSON.parse(read(audio));
for (const x of [...Object.values(sound.sfx), ...Object.values(sound.music)])
  check(audio, x.file);
for (const f of [
  "portfolio.js",
  "assets/docs/DANISH-CV.pdf",
  "tools/palette/index.html",
])
  assert(files.has(f), "Missing " + f);
console.log(
  "Verified " +
    templatePages.length +
    " rendered pages, Pixel Palette, local links, static media and audio.",
);

// Keep both the templates and the rendered pages English-only.
for (const page of templatePages) {
  const document = read(page);
  assert(!page.startsWith("id/"), "Unexpected alternate route " + page);
  assert(document.includes('<html lang="en"'), "Check document language " + page);
  assert(!/data-lang-switch|data-lang=|blog-translation|href="\/id\//.test(document),
    "Unexpected language selector or translated link in " + page);
}
