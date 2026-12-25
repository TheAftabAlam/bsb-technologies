// Serves out/ the way GitHub Pages does: under the base path, with 404.html for unknown URLs.
// Usage: NEXT_PUBLIC_BASE_PATH=/bsb-technologies npm run build && npm run preview
import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT ?? 4173);
const html = existsSync(join(root, "index.html")) ? readFileSync(join(root, "index.html"), "utf8") : "";
if (!html) {
  console.error("Nothing to preview yet. Run npm run build first.");
  process.exit(1);
}
const base = html.match(/(?:src|href)="([^"]*?)\/_next\//)?.[1] ?? "";
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".json": "application/json",
};

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, "http://x").pathname);
  let file = path.startsWith(`${base}/`) ? join(root, normalize(path.slice(base.length))) : "";
  if (file && existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith("/")) return response.writeHead(301, { Location: `${path}/` }).end();
    file = join(file, "index.html");
  }
  const found = file.startsWith(root) && existsSync(file);
  const target = found ? file : join(root, "404.html");
  response.writeHead(found ? 200 : 404, { "Content-Type": types[extname(target)] ?? "application/octet-stream" });
  createReadStream(target).pipe(response);
}).listen(port, () => console.log(`Preview: http://localhost:${port}${base}/`));
