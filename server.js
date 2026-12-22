import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { env } from "node:process";

const routes = new Map(
  [
    ["/", "index.html", "text/html; charset=utf-8"],
    ["/styles.css", "styles.css", "text/css; charset=utf-8"],
    ["/crest.svg", "crest.svg", "image/svg+xml"],
    ["/campus.svg", "campus.svg", "image/svg+xml"],
  ].map(([path, filename, contentType]) => [
    path,
    {
      contentType,
      body: readFileSync(new URL(`./public/${filename}`, import.meta.url)),
    },
  ]),
);

createServer((request, response) => {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end("Method not allowed");
    return;
  }

  const asset = routes.get(request.url.split("?", 1)[0]);
  if (!asset) {
    response.writeHead(404).end("Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": asset.contentType,
    "Content-Length": asset.body.length,
  });
  response.end(request.method === "HEAD" ? undefined : asset.body);
}).listen(Number(env.PORT ?? 3000), "0.0.0.0");
