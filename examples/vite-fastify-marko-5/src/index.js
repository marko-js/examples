import path from "path";
import fastify from "fastify";

export const app = fastify();

if (process.env.NODE_ENV === "production") {
  app.register(import("@fastify/compress"), { flushOnIdle: true });

  app.register(import("@fastify/static"), {
    root: path.resolve("dist/client/assets"),
    prefix: "/assets",
  });
}

app.register(import("@marko/fastify"));
app.register(import("./pages/index"));
