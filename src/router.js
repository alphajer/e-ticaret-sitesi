function normalizeHash(hash) {
  if (!hash || hash === "#") {
    return "/";
  }
  return hash.replace(/^#/, "");
}

function parseQuery(queryString = "") {
  if (!queryString) return {};
  const params = new URLSearchParams(queryString);
  const query = {};
  params.forEach((value, key) => {
    query[key] = value;
  });
  return query;
}

function compilePath(path) {
  const keys = [];
  const pattern = path
    .split("/")
    .map((segment) => {
      if (segment.startsWith(":")) {
        keys.push(segment.slice(1));
        return "([^/]+)";
      }
      return segment;
    })
    .join("/");
  return { regex: new RegExp(`^${pattern}$`), keys };
}

export function createRouter({ routes, render, onNotFound }) {
  const compiled = routes.map((route) => ({
    ...route,
    ...compilePath(route.path),
  }));

  function resolve() {
    const normalized = normalizeHash(window.location.hash);
    const [pathOnly, queryString = ""] = normalized.split("?");
    const path = pathOnly || "/";
    const query = parseQuery(queryString);
    const match = compiled.find((candidate) => candidate.regex.test(path));
    if (!match) {
      onNotFound();
      return;
    }

    const values = path.match(match.regex)?.slice(1) || [];
    const params = match.keys.reduce((acc, key, index) => {
      acc[key] = decodeURIComponent(values[index] || "");
      return acc;
    }, {});
    render({ route: match, params, query, path, fullPath: normalized });
  }

  return {
    start() {
      window.addEventListener("hashchange", resolve);
      resolve();
    },
  };
}
