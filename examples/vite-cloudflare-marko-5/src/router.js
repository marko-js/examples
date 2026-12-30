import Router from "url-router";

const entries = import.meta.glob(
  ["./pages/**/*.{marko,js}", "!**/components/**"],
  { eager: true }
);
const routes = {};

for (const entry in entries) {
  // Below we map file system paths to routes for all of the Marko files found.
  const route = entry
    .replace(/^\.\/pages/, "") // remove ./pages prefix
    .replace(/\.[^\.]+$/, "") // remove extension
    .replace(/[/.]\$/g, "/:") // replace /$param and .$param with /:param
    .replace(/(?:\/index)+(\/|$)/g, "/"); // replace /index with /

  routes[route] = (ctx) => {
    return new Response(entries[entry].default.stream(ctx), {
      status: 200,
      headers: { "content-type": "text/html;charset=UTF-8" },
    });
  };

  // Index pages also match without their trailing slash.
  if (route !== "/" && route.endsWith("/")) {
    routes[route.slice(0, -1)] ??= routes[route];
  }
}

export const router = new Router(routes);
