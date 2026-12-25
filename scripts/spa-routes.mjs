// Emit SPA index.html per insights route ONLY if no static prerendered page exists.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
const dist = "dist"; const index = join(dist, "index.html");
const routes = new Set(["insights"]);
const content = readFileSync("src/content/insights.ts", "utf8");
for (const match of content.matchAll(/slug:\s*"([a-z0-9-]+)"/g)) routes.add(`insights/${match[1]}`);
let wrote=0, kept=0;
for (const route of routes) {
  const target = join(dist, route, "index.html");
  if (existsSync(target)) { kept++; continue; }
  mkdirSync(dirname(target), { recursive: true }); copyFileSync(index, target); wrote++;
}
console.log(`spa-routes: wrote ${wrote}, kept static ${kept}`);
