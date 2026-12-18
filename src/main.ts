import { readFileSync } from "node:fs";
import { VERSION, analyze, demo } from "./core.ts";
import { grafico } from "./grafico.ts";
import { serve } from "./servidor.ts";
let args = process.argv.slice(2);
const li = args.indexOf("--lang");
if (li >= 0) {
  const lang = args[li + 1];
  if (!["en", "pt", "es"].includes(lang)) { console.error("invalid --lang"); process.exit(2); }
  args = args.filter((_, i) => i !== li && i !== li + 1);
}
const cmd = args[0];
try {
  if (!cmd || cmd === "-h" || cmd === "--help") console.log("usage: ara2017 demo|board <items.json>|grafico|serve|--version [--lang en|pt|es]");
  else if (cmd === "--version") console.log("ara2017 " + VERSION);
  else if (cmd === "demo") console.log(JSON.stringify(demo(), null, 1));
  else if (cmd === "board") {
    if (!args[1]) { console.error("missing file"); process.exit(2); }
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8")).items), null, 1));
  }
  else if (cmd === "grafico") process.stdout.write(grafico());
  else if (cmd === "serve") serve();
  else { console.error("unknown command: " + cmd); process.exit(2); }
} catch (e: any) { console.error("error: " + (e.message || e)); process.exit(1); }
