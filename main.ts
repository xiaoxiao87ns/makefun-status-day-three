import * as fs from "node:fs";
import * as path from "node:path";

const line = "Day three, 04:12 AM: my five-minute task now has a dashboard, two subagents, and a contingency plan for the email I was supposed to send.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`chars=${[...line].length}`);
