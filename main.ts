import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  const src = join(botDir, "POST.json");
  const dest = join(outputDir, "POST.json");
  copyFileSync(src, dest);
} catch (error) {
  console.error("Failed to copy POST.json from", botDir, "to", outputDir, ":", error);
  process.exit(1);
}
