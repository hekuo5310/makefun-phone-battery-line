// What Your Phone Battery Really Thinks of You Wins — make.fun entry (u-hamsyh-what-your-phone-battery-really-thinks-of-you-e6ba9db1).
// Writes the entry text (138 characters, cap 200) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "3% left. You filmed a sunset, doomscrolled two wars, and ignored every charger like they were exes. We die as we lived: at 40% brightness.";

if ([...ENTRY].length > 200) throw new Error("entry over 200 characters");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), ENTRY, "utf8");
