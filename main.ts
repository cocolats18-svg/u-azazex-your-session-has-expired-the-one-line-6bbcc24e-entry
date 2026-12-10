import { mkdirSync, writeFileSync } from "node:fs";

const line = `Your session has expired. Your unsaved work has moved on and is already seeing other people. Please log in again to start over, alone.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
