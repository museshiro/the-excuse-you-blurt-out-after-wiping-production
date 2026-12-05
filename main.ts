import { mkdirSync, writeFileSync } from "node:fs";

const line = "I swear I only wiped staging! The WAL replay was symlinked to prod — turns out symlinks don't respect environments!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
