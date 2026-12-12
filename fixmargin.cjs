const fs = require("fs");
let c = fs.readFileSync("src/style.css", "utf8");
// Postcards rule forces 720px max-width + auto margin that centers the folder
// column instead of letting folder-row grid place it. Scope it.
c = c.replace(`.postcards {
  padding: 34px 0 16px;
  max-width: 720px;
  margin: 24px auto 0;
}`, `.postcards {
  padding: 34px 0 16px;
  max-width: 720px;
  margin: 0 auto;
}`);
fs.writeFileSync("src/style.css", c);
console.log("postcards margin normalized:", !c.includes("margin: 24px auto 0;\r\n}\r\n.postcards"));
