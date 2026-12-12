const fs = require("fs");
let c = fs.readFileSync("src/style.css", "utf8");
// Reorder: move the base .postcards rule so the scoped one wins (or scope it)
// Simplest: scope the later base rule to not apply inside folder-row
c = c.replace(`.postcards {
  padding: 34px 0 16px;
  max-width: 720px;
  margin: 24px auto 0;
}`, `.postcards:not(.folder-row .postcards) {
  padding: 34px 0 16px;
  max-width: 720px;
  margin: 24px auto 0;
}`);
fs.writeFileSync("src/style.css", c);
console.log("scoped");
