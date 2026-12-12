const fs = require("fs");
let c = fs.readFileSync("src/pages/Festival.vue", "utf8");
// Problem found: the folder-row div closes BEFORE the programme section.
// Current: <div folder-row> <div postcards> ... </div> </div> </div>  <section programme> ...
// The two stray </div>s close postcards AND folder-row, so programme falls outside.
// Fix: move the programme section INSIDE folder-row (before its close).
const progStart = c.indexOf('      <section class="wrap programme beside-folder">');
const progEnd = c.indexOf("</section>", progStart) + "</section>".length;
const prog = c.slice(progStart, progEnd);
// Remove the two stray closes and the programme, restructure:
const old = `        </div>
      </div>
    </div>
  
      ${prog}
      </div></section>`;
if (!c.includes(old)) { console.log("structure not matched"); process.exit(1); }
const neu = `        </div>
      </div>
    </div>
      ${prog}
      </div>
    </div>
  </section>`;
c = c.replace(old, neu);
fs.writeFileSync("src/pages/Festival.vue", c);
console.log("programme moved inside folder-row");
