const fs = require("fs");
let c = fs.readFileSync("src/pages/Festival.vue", "utf8");
const progStart = c.indexOf('      <section class="wrap programme beside-folder">');
const progEnd = c.indexOf("</section>", progStart) + "</section>".length;
const prog = c.slice(progStart, progEnd).replace(/^      /, "        ");
// Remove the old block entirely (programme + the extra </div> that closed folder-row early)
const old =
  "        </div>\r\n      </div>\r\n    </div>\r\n  \r\n" +
  c.slice(progStart, progEnd) +
  "\r\n      </div></section>";
if (!c.includes(old)) { console.log("structure mismatch"); process.exit(1); }
const neu =
  "        </div>\r\n      </div>\r\n" +
  prog +
  "\r\n    </div>\r\n  </section>";
c = c.replace(old, neu);
fs.writeFileSync("src/pages/Festival.vue", c);
console.log("programme is now inside folder-row");
