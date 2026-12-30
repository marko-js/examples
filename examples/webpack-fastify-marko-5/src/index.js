import path from "path";
import fastify from "fastify"
import fastifyStatic from "@fastify/static";
import fastifyCompress from "@fastify/compress";
import fastifyMarko from "@marko/fastify";
import indexPage from "./pages/index";
import usersService from "./services/users";

const port = process.env.PORT || 3000;

fastify()
  .register(fastifyCompress, { flushOnIdle: true })
  .register(fastifyStatic, {
    root: path.resolve("dist/assets"),
    prefix: "/assets"
  })
  .register(fastifyMarko)
  // Only routes added after the plugins above have loaded are compressed.
  .register(async (app) => {
    app.get("/", indexPage).get("/services/users", usersService);
  })
  .listen({ port }, (err, address) => {
    if (err) {
      throw err;
    }

    if (port !== "0") {
      console.log(`Listening on port ${address}`);
    }
  })
