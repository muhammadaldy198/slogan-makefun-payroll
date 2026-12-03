import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One short line: the fun is the game, the payroll is the twist.
const slogan = "make.fun: playtime with a payroll.";
const target = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(target, slogan, "utf8");
chmodSync(target, 0o644);
