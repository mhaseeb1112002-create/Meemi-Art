// Temporary: adds the guide drafts during one production deploy, then removed.
import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

if (process.env.VERCEL_ENV !== "production") process.exit(0);

const run = spawnSync("npm", ["run", "-s", "seed:guides"], { encoding: "utf8" });
process.stdout.write(run.stdout ?? "");
process.stderr.write(run.stderr ?? "");

// Counts only: no host, no titles.
const count = (text) => (run.stdout ?? "").split("\n").filter((line) => line.includes(text)).length;
const created = count("created as DRAFT");
const existing = count("already exists");
writeFileSync("public/seed-result-7f3a9c.txt", `created=${created} existing=${existing}\n`);
if (run.status !== 0 || created + existing !== 15) process.exit(1);
