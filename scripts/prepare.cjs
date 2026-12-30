const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
// Keep deployable files independent from the source media so a clean build works.
fs.cpSync(path.join(root, "public"), path.join(root, "dist"), {
  recursive: true,
});
