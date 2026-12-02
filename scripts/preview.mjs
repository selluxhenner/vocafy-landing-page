// Serves the static export in ./out the way nginx does on the server (see README, "nginx"):
// /preise -> out/preise.html, unknown paths -> out/404.html with status 404,
// text files gzipped, hashed files under /_next/static cached for a year.
//   npm run build && npm run preview            (port 4300, or PORT=...)
import { createServer } from "node:http"
import { readFile, stat } from "node:fs/promises"
import { extname, join, normalize } from "node:path"
import { fileURLToPath } from "node:url"
import { gzipSync } from "node:zlib"

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..", "out")
const port = Number(process.env.PORT ?? 4300)
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
}

async function isFile(path) {
  try {
    return (await stat(path)).isFile()
  } catch {
    return false
  }
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", "http://localhost")
  const pathname = decodeURIComponent(url.pathname)
  // /preise/ -> /preise where the page exists, as nginx does (see README).
  if (/^\/[A-Za-z0-9/_.-]+\/$/.test(pathname) && (await isFile(join(root, `${pathname.slice(0, -1)}.html`)))) {
    res.writeHead(301, { location: pathname.slice(0, -1) + url.search })
    res.end()
    return
  }
  const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, "")
  const candidates = [join(root, safe), join(root, `${safe}.html`), join(root, safe, "index.html")]
  for (const file of candidates) {
    if (file.startsWith(root) && (await isFile(file))) {
      // The generated share images have no file extension; nginx needs the same hint (see README).
      const type = /\/(opengraph|twitter)-image$/.test(safe) ? "image/png" : (types[extname(file)] ?? "application/octet-stream")
      const headers = { "content-type": type }
      if (safe.startsWith("/_next/static/")) headers["cache-control"] = "public, max-age=31536000, immutable"
      if (safe.startsWith("/app/")) headers["cache-control"] = "public, max-age=2592000"
      let body = await readFile(file)
      const text = /^(text\/|application\/(json|xml)|image\/svg)/.test(type)
      if (text && /\bgzip\b/.test(String(req.headers["accept-encoding"] ?? ""))) {
        body = gzipSync(body)
        headers["content-encoding"] = "gzip"
        headers["vary"] = "Accept-Encoding"
      }
      res.writeHead(200, headers)
      res.end(body)
      return
    }
  }
  res.writeHead(404, { "content-type": types[".html"] })
  res.end(await readFile(join(root, "404.html")))
}).listen(port, () => console.log(`Vocafy static export on http://localhost:${port}`))
