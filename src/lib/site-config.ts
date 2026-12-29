const local = "http://localhost:3000";
export function siteConfig(env = process.env) {
  let origin = local;
  let valid = false;
  if (env.SITE_URL) {
    try {
      const url = new URL(env.SITE_URL);
      if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password &&
          url.pathname === "/" && !url.search && !url.hash) {
        origin = url.origin;
        valid = url.protocol === "https:" && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
      }
    } catch { /* fail closed */ }
  }
  return { origin, indexable: env.SITE_INDEXABLE === "true" && valid };
}
