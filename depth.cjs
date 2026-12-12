const fs = require("fs");
const c = fs.readFileSync("src/pages/Festival.vue", "utf8");
const lines = c.split("\r\n");
let depth = 0;
const results = [];
for (let i = 0; i < 260; i++) {
  const l = lines[i];
  if (l === undefined) break;
  const opens = (l.match(/<div\b/g) || []).length;
  const closes = (l.match(/<\/div>/g) || []).length;
  depth += opens - closes;
  if (i >= 238) results.push(i + 1 + " depth " + depth + " | " + l.trim().slice(0, 65));
}
fs.writeFileSync("depth.txt", results.join("\r\n"));
