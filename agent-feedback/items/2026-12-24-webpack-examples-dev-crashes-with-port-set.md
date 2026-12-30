---
type: bug
impact: low
effort: low
site: examples/webpack-express-marko-5/webpack.config.mjs › spawnedServer
---

# Let the webpack examples run `npm run dev` with `PORT` set

`webpack.config.mjs` reads `PORT` for `devServer.port`, so setting it looks supported. But `spawn-server-webpack-plugin` starts the app with `Object.assign({ PORT: 0 }, process.env)`, which gives the app the same port as the dev server, and it crashes with `EADDRINUSE`. `examples/webpack-fastify-marko-5` has the same config and problem. Have each config delete `process.env.PORT` once it has read it, or read a different variable for the dev server.

Check: `cp -r examples/webpack-express-marko-5 /tmp/we && cd /tmp/we && npm install && PORT=4321 npm run dev`. The app logs `EADDRINUSE` for port 4321; without `PORT` it serves the page on 3000.
