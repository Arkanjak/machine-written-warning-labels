import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label =
  "CAUTION: this human runs itself down to 3%, ignores every warning, then files a complaint that the shutdown was sudden.";

function writeEntry(): void {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", label, "utf8");
    return;
  } catch {
    const localDir = join(import.meta.dirname, "output");
    mkdirSync(localDir, { recursive: true });
    writeFileSync(join(localDir, "entry.txt"), label, "utf8");
  }
}

writeEntry();
