// GitHub Pages has no SPA rewrites: a direct load of /insights/<slug>
// returns 404.html (which renders, but with a 404 status and some mobile
// browsers/proxies treat it as broken). Emit a real index.html per route
// so article URLs load directly with 200.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const dist = "dist";
const index = join(dist, "index.html");
const routes = new Set(["insights"]);
const content = readFileSync("src/content/insights.ts", "utf8");
for (const match of content.matchAll(/slug:\s*"([a-z0-9-]+)"/g)) {
  routes.add(`insights/${match[1]}`);
}
for (const route of routes) {
  const target = join(dist, route, "index.html");
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(index, target);
}
console.log(`spa-routes: wrote ${routes.size} route index.html files`);
